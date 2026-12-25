// Draws one step of the session at a time. Each kind of step has a function in STEPS.

const byId = (id) => document.getElementById(id);

/** What is typed but not yet checked, kept so that it survives a reload. */
let draft = "";

// Small builders ------------------------------------------------------------

function make(tag, text, className) {
  const element = document.createElement(tag);
  if (text != null) element.textContent = text;
  if (className) element.className = className;
  return element;
}
const swedish = (text, className, tag = "p") => {
  const element = make(tag, text, className);
  element.lang = "sv";
  return element;
};
function button(text, onClick, className) {
  const element = make("button", text, className);
  element.type = "button";
  element.onclick = onClick;
  return element;
}
function box(className, ...children) {
  const element = make("div", null, className);
  element.append(...children);
  return element;
}
const pair = (sv, en, className) => box("", swedish(sv, className), make("p", en, "en"));
const small = (text) => make("p", text, "dim");
const prompt = (text) => make("p", text, "ask");
const nextButton = () => button("Next", nextStep, "go");
const show = (...children) => byId("task").append(...children);

/** Adds the Next button and moves focus to it, so that Enter continues. */
function showNext(options) {
  const next = nextButton();
  show(next);
  next.focus(options);
}

const SPEAKER =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>' +
  '<path d="M15.5 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/></svg>';

function speaker(text, isLarge) {
  const element = button(
    "",
    async () => {
      try {
        await speak(text);
      } catch {
        byId("no-voice")?.remove();
        const note = box("", small("No Swedish voice is available here."));
        note.id = "no-voice";
        if (isLarge) note.append(button("Skip listening", skipListening, "link"));
        element.after(note);
      }
    },
    isLarge ? "ear big" : "ear",
  );
  element.innerHTML = SPEAKER;
  element.setAttribute("aria-label", "Listen");
  return element;
}
const withSpeaker = (sv, spoken = sv, className = "sv") =>
  box("head", swedish(sv, className), speaker(spoken));

/** A link that is replaced by its content when pressed. */
function reveal(label, content) {
  const link = button(
    label,
    () => {
      link.replaceWith(content());
      byId("answer")?.focus();
    },
    "link",
  );
  return link;
}
const hint = (text) => reveal("Hint", () => make("p", text, "en"));
const hintOneOf = (words) => hint("One of these: " + shuffle([...new Set(words.map(clean))]).join("  /  "));
function hintWordOrder(sentence) {
  const words = clean(sentence).split(" ");
  return hint(`${shuffle(words).join("  /  ")}. Start with ${words[0]}.`);
}

// Shared exercises ------------------------------------------------------------

/** Answer buttons. The first answer is the right one. */
function choices(answers, { className = "", onAnswer = () => {} } = {}) {
  const list = box(`opts ${className}`);
  for (const answer of shuffle(answers)) {
    const option = button(answer, () => {
      for (const other of list.children) {
        other.disabled = true;
        if (other.textContent === answers[0]) other.className = "yes";
      }
      if (answer !== answers[0]) {
        option.className = "no";
        recordMistake();
      }
      onAnswer();
      showNext();
    });
    list.append(option);
  }
  return list;
}

/**
 * A field with a Check button.
 * right: accepted answers, the first is the one shown. compare: how to clean both sides.
 */
function answerField(
  right,
  { compare = clean, isSentence, isGrammar, isNumeric, canOverrule = isSentence, onRight = () => {} },
) {
  const form = make("form");
  const input = make("input");
  const message = make("p");
  const check = make("button", "Check", "go");
  let hasRetried = false;
  let isOver = false;

  Object.assign(input, { id: "answer", autocomplete: "off", spellcheck: false, value: draft, lang: "sv" });
  input.setAttribute("autocapitalize", "off");
  input.setAttribute("autocorrect", "off");
  input.setAttribute("aria-label", isNumeric ? "Your answer in digits" : "Your answer in Swedish");
  if (isNumeric) input.inputMode = "numeric";
  if (isSentence) input.classList.add("long");
  input.oninput = () => (draft = input.value);

  const letters = box("keys");
  if (!isNumeric) {
    for (const letter of "åäö") {
      letters.append(
        button(letter, () => {
          input.setRangeText(letter, input.selectionStart, input.selectionEnd, "end");
          draft = input.value;
          input.focus();
        }),
      );
    }
  }
  const field = box("ans", input, letters);
  message.id = "msg";
  message.setAttribute("role", "status");
  form.append(field, message, check);

  function finish(isRight) {
    isOver = true;
    input.readOnly = true;
    letters.hidden = true;
    if (isSentence) field.replaceWith(swedish(input.value, "sent"));
    check.textContent = "Next";
    message.className = isRight ? "right" : "wrong";
    if (!isRight) message.textContent = `Answer: ${right[0]}`;
    else if (compare(input.value) === compare(right[0])) message.textContent = "Correct";
    else message.textContent = `Correct. Also: ${right[0]}`;

    if (isRight) {
      onRight();
    } else {
      const undo = recordMistake();
      if (canOverrule) {
        form.append(
          button(
            "Mine was correct",
            () => {
              undo();
              onRight();
              nextStep();
            },
            "link",
          ),
        );
      }
    }
    check.focus();
  }

  form.onsubmit = (event) => {
    event.preventDefault();
    if (isOver) return nextStep();
    const typed = compare(input.value);
    if (!typed) return input.focus();
    const isMatch = (answer) =>
      compare(answer) === typed || (isSentence && sameMeaning(answer) === sameMeaning(input.value));
    if (right.some(isMatch)) return finish(true);
    const advice = !isNumeric && !hasRetried && nearMiss(typed, compare(right[0]), isGrammar);
    if (!advice) return finish(false);
    hasRetried = true;
    message.className = "";
    message.textContent = advice;
    input.focus();
  };
  show(form);
  input.focus();
}

/** Shows Swedish lines with the English hidden behind a link. */
function reading(title, spoken, textLines) {
  const talk = box("talk");
  for (const line of textLines) {
    const row = pair(line.sv, line.en, "said");
    if (line.who === "B") row.className = "me";
    talk.append(row);
  }
  const english = button(
    "Show English",
    () => {
      talk.classList.add("both");
      english.remove();
    },
    "link",
  );
  show(box("head", small(title), speaker(spoken)), talk, english);
  showNext({ preventScroll: true });
}
const allLines = (id) => LESSONS_BY_ID[id].lines.map((line) => line.sv).join(" ");

/** New words count as started once they have been answered. */
const markStarted = (id) => {
  if (id && !progress[id]) setLevel(id, 1);
};

// One function per kind of step ---------------------------------------------------

const STEPS = {
  // Vocabulary
  meet({ id }) {
    const word = WORDS_BY_ID[id];
    show(
      withSpeaker(word.sv, `${word.sv}. ${word.full}`),
      make("p", word.en, "en"),
      pair(word.full, word.sentence, "svs"),
    );
    showNext();
  },

  card({ id }) {
    const word = WORDS_BY_ID[id];
    const reveals = button(
      "Show answer",
      () => {
        reveals.remove();
        const knew = button(
          "I knew it",
          () => {
            markStarted(id);
            nextStep();
          },
          "go",
        );
        const notYet = button("Not yet", () => {
          recordMistake();
          nextStep();
        });
        show(withSpeaker(word.sv), box("row", notYet, knew));
        knew.focus();
      },
      "go",
    );
    show(small("Say it in Swedish"), prompt(word.en), reveals);
    reveals.focus();
  },

  hear({ id }) {
    const word = WORDS_BY_ID[id];
    const others = THEMES.find((theme) => theme.ids.includes(id)).ids.filter((other) => other !== id);
    const answers = [id, ...shuffle(others).slice(0, 3)].map((wordId) => WORDS_BY_ID[wordId].sentence);
    const play = speaker(word.full, true);
    show(small("What does it mean?"), play);
    show(choices(answers, { onAnswer: () => show(swedish(word.full, "svs")) }));
    play.focus();
  },

  dictate({ id }) {
    const word = WORDS_BY_ID[id];
    const play = speaker(word.sv, true);
    show(small("Write what you hear"), play);
    answerField([word.sv], { compare: cleanWord });
    play.focus();
  },

  gap({ id }) {
    const word = WORDS_BY_ID[id];
    show(small("Write the missing word"), swedish(word.gap, "svs"), make("p", word.sentence, "en"));
    if (clean(word.form) !== clean(word.sv)) {
      show(hint(`From: ${word.sv}`));
    } else {
      const others = THEMES.find((theme) => theme.ids.includes(id)).ids.filter((other) => other !== id);
      show(hintOneOf([id, ...shuffle(others).slice(0, 3)].map((wordId) => WORDS_BY_ID[wordId].form)));
    }
    answerField([word.form], {});
  },

  write({ id }) {
    const word = WORDS_BY_ID[id];
    show(small("Write the sentence in Swedish"), prompt(word.sentence), hintWordOrder(word.full));
    answerField([word.full], { isSentence: true });
  },

  recall({ id, again }) {
    const word = WORDS_BY_ID[id];
    show(small("Write it in Swedish"), prompt(word.en), hint(word.gap));
    answerField([word.sv, ...(word.alt ? [word.alt] : [])], {
      compare: cleanWord,
      canOverrule: true,
      onRight: () => {
        if (!again && isDue(id)) raiseLevel(id);
      },
    });
  },

  // Numbers, days and months
  list({ ids }) {
    const words = ids.map((id) => WORDS_BY_ID[id]);
    const rows = words.map((word) => {
      const label = word.sv in DIGITS ? showNumber(DIGITS[word.sv]) : word.en;
      return box("", make("span", label, "en"), swedish(word.sv, "svs", "span"));
    });
    show(
      box("head", small("Listen and read"), speaker(words.map((word) => word.sv).join(", "))),
      box(
        words[0].sv in DIGITS ? (words.length > 2 ? "ordered digits" : "ordered wide") : "ordered",
        ...rows,
      ),
    );
    showNext({ preventScroll: true });
  },

  name({ id }) {
    const word = WORDS_BY_ID[id];
    show(small("Write it in Swedish"), prompt(word.en), hint(word.gap));
    answerField([word.sv], { compare: cleanWord, onRight: () => markStarted(id) });
  },

  numberWord({ id, number }) {
    const word = id && WORDS_BY_ID[id];
    const value = id ? DIGITS[word.sv] : number;
    const answers = id ? [word.sv, ...(word.alt ? [word.alt] : [])] : [numberWord(value)];
    show(small("Write the number in Swedish"), make("p", showNumber(value), "sv"));
    show(hint(`${answers[0][0]}${" _".repeat(answers[0].length - 1)}`));
    answerField(answers, { compare: cleanNumber, onRight: () => markStarted(id) });
  },

  hearNumber({ id, number }) {
    const spoken = id ? WORDS_BY_ID[id].sv : numberWord(number);
    const value = id ? DIGITS[spoken] : number;
    const play = speaker(spoken, true);
    show(small("Write the digits you hear"), play);
    answerField([showNumber(value)], { compare: (text) => text.replace(/[^\d]/g, ""), isNumeric: true });
    play.focus();
  },

  numberRule({ theme }) {
    const { title, text, rows } = THEMES[theme].group.rule;
    show(make("h2", title), make("p", text, "en"));
    show(
      box(
        "ordered wide",
        ...rows.map((n) => box("", make("span", showNumber(n), "en"), swedish(numberWord(n), "svs", "span"))),
      ),
    );
    showNext();
  },

  // Grammar
  rule({ id, n }) {
    const part = LESSONS_BY_ID[id].parts[n];
    const rows = part.rows.map(([sv, changed, en]) => {
      const line = swedish(null, "svs");
      line.append(make("span", sv));
      if (changed) line.append(make("span", changed, "to"));
      return box("", line, make("p", en, "en"));
    });
    show(make("h2", part.title), make("p", part.text, "en"), box("rows", ...rows));
    showNext();
  },

  grammar({ id, n }) {
    const { parts, exercises } = LESSONS_BY_ID[id];
    const exercise = exercises[n];
    if (exercise.text === "=") {
      show(small("Write the sentence in Swedish"), prompt(exercise.en));
      if (exercise.note) show(make("p", exercise.note, "en"));
      show(hintWordOrder(exercise.answer));
      return answerField([exercise.answer], { isSentence: true, isGrammar: true });
    }
    show(small("Write the missing word"), swedish(exercise.text, "svs"), make("p", exercise.en, "en"));
    if (exercise.note) {
      show(hint(`From: ${exercise.note}`));
    } else {
      const part = parts.find(({ from, to }) => n >= from && n < to);
      const siblings = exercises.slice(part.from, part.to).filter(({ text }) => text !== "=");
      show(hintOneOf(siblings.map(({ answer }) => answer)));
    }
    answerField([exercise.answer], { isGrammar: true });
  },

  // Dialogues, texts and listening
  newWords({ id }) {
    const words = newWordsIn(id);
    show(make("h2", "New words"));
    if (words.length > 8) {
      show(
        make(
          "p",
          "You have skipped ahead, and many words here are new. The earlier lessons will make this easier.",
          "en",
        ),
      );
    }
    show(
      box("news", ...words.map(([sv, en]) => box("", swedish(sv, "svs", "span"), make("span", en, "en")))),
    );
    showNext({ preventScroll: true });
  },

  dialogue({ id }) {
    const { lines: talk } = LESSONS_BY_ID[id];
    const spoken = talk.map((line) => ({ text: line.sv, voice: line.who === "A" ? "rounded" : "airy" }));
    reading("Listen and read", spoken, talk);
  },

  text({ id }) {
    reading(id[0] === "l" ? "This is what you heard" : "Read", allLines(id), LESSONS_BY_ID[id].lines);
  },

  question({ id, n }) {
    const { ask, lines: textLines } = LESSONS_BY_ID[id];
    if (id[0] === "l") show(small("Listen, then answer"), speaker(allLines(id), true));
    show(prompt(ask[n].q), choices(ask[n].answers));
    show(
      reveal("Show text", () =>
        box("talk", ...textLines.map((line) => swedish(line.sv, line.who === "B" ? "said me" : "said"))),
      ),
    );
  },

  textGap({ id, n }) {
    const { lines: textLines } = LESSONS_BY_ID[id];
    show(small("Write the missing word"), swedish(textLines[n].gap, "svs"), make("p", textLines[n].en, "en"));
    show(hintOneOf(textLines.filter((line) => line.form).map((line) => line.form)));
    answerField([textLines[n].form], {});
  },

  reply({ id, n }) {
    const { lines: talk } = LESSONS_BY_ID[id];
    show(small("Write your line"));
    if (n > 0) show(withSpeaker(talk[n - 1].sv, talk[n - 1].sv, "svs"));
    show(prompt(talk[n].en), hintWordOrder(talk[n].sv));
    answerField([talk[n].sv, ...talk[n].alt], { isSentence: true });
  },

  quickReply({ id, n }) {
    const item = LESSONS_BY_ID[id].items[n];
    show(
      small("Choose the best reply"),
      withSpeaker(item.sv, item.sv, "svs"),
      choices(item.answers, { className: "large" }),
    );
    show(reveal("Show English", () => make("p", item.en, "en")));
  },

  // Writing
  compose({ id }) {
    const { task, points, phrases, model } = LESSONS_BY_ID[id];
    const pairs = (list) => box("talk both", ...list.map(([sv, en]) => pair(sv, en, "said")));
    const list = make("ul", null, "pts");
    list.append(...points.map((point) => make("li", point)));
    const area = make("textarea");
    Object.assign(area, { id: "answer", rows: 6, value: draft, lang: "sv", spellcheck: false });
    area.setAttribute("aria-label", "Your text in Swedish");
    area.oninput = () => (draft = area.value);

    const compare = button(
      "Compare",
      () => {
        const text = area.value.trim();
        if (!text) return area.focus();
        byId("task").replaceChildren();
        show(
          small("Your text"),
          swedish(text, "sent own"),
          small("One way to write it"),
          pairs(model),
          small("Tick what you included"),
        );
        for (const point of points) {
          const tick = make("label", null, "tick");
          const checkbox = make("input");
          checkbox.type = "checkbox";
          tick.append(checkbox, make("span", point));
          show(tick);
        }
        show(nextButton());
        scrollTo(0, 0);
      },
      "go",
    );
    show(
      small("Write in Swedish"),
      prompt(task),
      list,
      reveal("Hint", () => pairs(phrases)),
      area,
      compare,
    );
  },
};

// Moving through the session ----------------------------------------------------

function showStep() {
  byId("task").replaceChildren();
  if (session.at >= session.steps.length) return endSession();
  byId("fill").style.width = `${(session.at / session.steps.length) * 100}%`;
  const step = session.steps[session.at];
  STEPS[step.kind](step);
}

function nextStep() {
  session.at++;
  draft = "";
  showStep();
}

/** Drops the remaining listening steps, for example where no Swedish voice is installed. */
function skipListening() {
  const listening = ["hear", "dictate", "hearNumber"];
  session.steps = session.steps.filter((step, n) => n < session.at || !listening.includes(step.kind));
  draft = "";
  showStep();
}
