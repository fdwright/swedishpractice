// The pages: start, session, end of session, and words and progress.

const PAGES = ["home", "run", "done", "words"];
function showPage(id) {
  for (const page of PAGES) byId(page).hidden = page !== id;
  scrollTo(0, 0);
}
const isShown = (page) => !byId(page).hidden;
const joined = (...parts) => parts.filter(Boolean).join(", ");

// Start -------------------------------------------------------------------------

function showHome() {
  const unit = nextUnit();
  const due = dueWords().length;
  const newCount = wordIds(unit).filter((id) => !progress[id]).length;
  byId("theme").textContent = unitName(unit);
  byId("sum").textContent = joined(
    unit.review ? "" : unitKind(unit),
    newCount && `${newCount} new words`,
    due && `${due} to review`,
  );
  byId("review").hidden = unit.review || due < REVIEW_FROM;
  byId("review").textContent = `Review ${Math.min(due, REVIEW_SIZE)} words`;
  showPage("home");
}

// Session -------------------------------------------------------------------------

function startSession(unit) {
  session = buildSession(unit);
  draft = "";
  showPage("run");
  showStep();
}

function endSession() {
  const { unit, at, steps, newCount, oldCount, missed } = session;
  const isComplete = steps.length > 0 && at >= steps.length;
  if (isComplete) {
    finishLesson();
    if (!unit.review) rememberFinished(unit);
  }
  byId("doneI").hidden = !isComplete;
  byId("doneT").textContent = isComplete ? "Done" : "Session ended";
  byId("doneS").textContent = isComplete
    ? joined(
        unit.lesson && `${unitKind(unit)}: ${unitName(unit)}`,
        newCount && `${newCount} new words`,
        oldCount && `${oldCount} reviewed`,
      ) || "Theme practised"
    : "What you practised so far is saved.";
  byId("doneM").textContent = missed.length
    ? `Coming back soon: ${missed.map((id) => WORDS_BY_ID[id].sv).join(", ")}`
    : "";
  session = null;
  showPage("done");
  byId("again").focus();
}

// Words and progress ----------------------------------------------------------------

/** Rough levels, shown above the part where each begins. */
const LEVEL_HEADINGS = { 0: "Beginner, about A1", 6: "Elementary, about A2" };
const openParts = new Set();

function progressBar(share) {
  const bar = box("fillbar", make("i"));
  bar.firstChild.style.width = `${share * 100}%`;
  return bar;
}

/** Skipped units count as learnt and come back for a check after a week. */
function markAsKnown(unit) {
  const ids = unit.lesson ? [unit.lesson] : wordIds(unit);
  ids.filter((id) => !progress[id]).forEach((id) => setLevel(id, LEVEL_SKIPPED));
  rememberFinished(unit);
  showWords();
}

function wordRow(id) {
  const word = WORDS_BY_ID[id];
  const record = progress[id];
  const isKnown = record?.box >= LEVEL_KNOWN_WELL && !isDue(id);
  const state = !record ? "New" : isDue(id) ? "Review" : isKnown ? "Known" : "Learning";
  return box(
    "w",
    swedish(word.sv, "", "span"),
    make("span", word.en, "dim"),
    make("span", state, isKnown ? "good" : "dim"),
  );
}

function unitRow(unit, isNext) {
  const share = unitDone(unit);
  const ids = wordIds(unit);
  const state = share === 1 ? "done" : isNext ? "next" : "";
  const dot = make("span", null, `dot ${share > 0 && share < 1 ? "" : state}`);
  dot.style.setProperty("--p", `${share * 100}%`);
  dot.setAttribute("aria-hidden", "true");

  let label = unitKind(unit);
  if (share === 1) label += ", done";
  else if (isNext) label = "Next";
  else if (share > 0) label = `${ids.filter((id) => progress[id]).length} of ${ids.length}`;

  const row = make("details", null, `unit ${state}`);
  const summary = make("summary");
  summary.append(dot, make("span", unitName(unit), "n"), make("span", label, "dim"));
  const actions = box(
    "row",
    button(unit.lesson ? "Open" : "Practise", () => startSession(unit), "link"),
  );
  if (share < 1) actions.append(button("I know this already", () => markAsKnown(unit), "link"));
  row.append(summary, box("in", ...ids.map(wordRow), actions));
  return row;
}

function partRow(units, n, next) {
  const done = units.filter(isDone).length;
  const isComplete = done === units.length;
  const title = make("p");
  title.append(
    make("b", window.GOALS[n]),
    make("span", isComplete ? "Done" : `${done} of ${units.length}`, isComplete ? "good" : "dim"),
  );
  const summary = make("summary");
  summary.append(title, progressBar(done / units.length));
  const row = make("details", null, "part");
  row.append(summary);

  const fill = () => {
    if (row.children.length === 1) row.append(...units.map((unit) => unitRow(unit, unit === next)));
  };
  if (openParts.has(n)) {
    row.open = true;
    fill();
  }
  row.ontoggle = () => {
    if (row.open) {
      fill();
      openParts.add(n);
    } else {
      openParts.delete(n);
    }
  };
  return row;
}

function showWords() {
  const next = nextUnit();
  const done = COURSE.filter(isDone).length;
  const total = Object.keys(WORDS_BY_ID).length;
  const started = Object.keys(progress).filter((id) => WORDS_BY_ID[id]);
  const known = started.filter((id) => progress[id].box >= LEVEL_KNOWN_WELL).length;
  byId("stat").replaceChildren(
    make("p", `${done} of ${COURSE.length} lessons done`, "sent"),
    progressBar(done / COURSE.length),
    make("p", `${started.length} of ${total} words started, ${known} known well`, "en"),
  );
  byId("list").replaceChildren(
    ...PARTS.flatMap((units, n) => {
      const row = partRow(units, n, next);
      return LEVEL_HEADINGS[n] ? [make("h2", LEVEL_HEADINGS[n], "level"), row] : [row];
    }),
  );
  if (!isShown("words")) showPage("words");
}

function openWords() {
  openParts.clear();
  openParts.add(
    Math.max(
      0,
      PARTS.findIndex((units) => units.includes(nextUnit())),
    ),
  );
  showWords();
}

// Backup --------------------------------------------------------------------------

async function copyBackup() {
  const code = progressToCode();
  try {
    await navigator.clipboard.writeText(code);
    byId("moved").textContent = "Copied. Paste the code into a note, or into the site on another device.";
  } catch {
    byId("code").value = code;
    byId("code").select();
    byId("moved").textContent = "Select the code and copy it.";
  }
}

function restoreBackup() {
  const records = codeToRecords(byId("code").value);
  if (!Array.isArray(records)) {
    byId("moved").textContent = "This code is not complete. Copy it again.";
    return;
  }
  const changed = mergeProgress(records);
  changed.forEach((id) => onProgressSaved(id));
  showWords();
  byId("code").value = "";
  byId("moved").textContent = changed.length
    ? `${changed.length} items updated.`
    : "Nothing newer in this code.";
}

// Start-up --------------------------------------------------------------------------

byId("start").onclick = byId("again").onclick = () => startSession(nextUnit());
byId("stop").onclick = byId("back").onclick = showHome;
byId("review").onclick = () => startSession({ review: true });
byId("quit").onclick = endSession;
byId("toWords").onclick = openWords;
byId("copy").onclick = copyBackup;
byId("restore").onclick = restoreBackup;

/** Continues a session that was open before a reload, if it still fits the course. */
function resumeSession(saved) {
  const fits = saved?.session?.steps?.every(
    (step) => STEPS[step.kind] && (step.id === undefined || isKnownId(step.id)),
  );
  if (!fits) return;
  session = saved.session;
  draft = saved.draft || "";
  showPage("run");
  showStep();
}

loadProgress();
showHome();
