// Decides what to study next and builds the list of steps in a session.

const REVIEW_FROM = 20; // this many words due: offer a review session
const REVIEW_SIZE = 20; // words in a review session
const WARM_UP_SIZE = 6; // words reviewed at the start of a vocabulary lesson
const COMBINED_NUMBERS = 4; // numbers to build, and again to hear, in a number lesson

/** The running session: { unit, steps, at, newCount, oldCount, missed, lessonId, lessonMistakes } */
let session = null;

function shuffle(list) {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** The unit finished most recently on this device, as its place in the course. */
const LAST_KEY = "sv-last";
function rememberFinished(unit) {
  try {
    localStorage.setItem(LAST_KEY, unit.lesson || `t${unit.theme}`);
  } catch {
    // The furthest finished lesson is used instead.
  }
}
function lastFinishedPlace() {
  let code = null;
  try {
    code = localStorage.getItem(LAST_KEY);
  } catch {
    // Storage is blocked.
  }
  const place = COURSE.findIndex((unit) => (unit.lesson || `t${unit.theme}`) === code);
  return place >= 0 && isDone(COURSE[place]) ? place : COURSE.findLastIndex(isDone);
}

/** The lesson after the one just finished. Finished lessons are passed over, and the end leads back to any gaps. */
function nextUnit() {
  const place = lastFinishedPlace();
  const isOpen = (unit) => !isDone(unit);
  const open = COURSE.slice(place + 1).find(isOpen) || COURSE.find(isOpen);
  if (open) return open;
  if (dueWords().length) return { review: true };
  const lastPractised = THEMES.map((theme) => Math.max(...theme.ids.map((id) => progress[id].t)));
  return { theme: lastPractised.indexOf(Math.min(...lastPractised)) };
}

/** Exercises of a lesson. They are also what comes back when the lesson is reviewed. */
function lessonExercises(id) {
  const lesson = LESSONS_BY_ID[id];
  const each = (list, kind) => list.map((_, n) => ({ kind, id, n }));
  switch (id[0]) {
    case "g":
      return each(lesson.exercises, "grammar");
    case "d":
      return each(lesson.lines, "reply").filter((step) => lesson.lines[step.n].who === "B");
    case "r":
      return each(lesson.lines, "textGap").filter((step) => lesson.lines[step.n].form);
    case "l":
      return each(lesson.ask, "question");
    case "f":
      return each(lesson.items, "quickReply");
    default:
      return [{ kind: "compose", id }];
  }
}

function lessonSteps(id) {
  const lesson = LESSONS_BY_ID[id];
  const exercises = lessonExercises(id);
  if (id[0] === "g") {
    return lesson.parts.flatMap((part, n) => [
      { kind: "rule", id, n },
      ...exercises.slice(part.from, part.to),
    ]);
  }
  const steps = newWordsIn(id).length ? [{ kind: "newWords", id }] : [];
  if (id[0] === "l") return [...steps, ...exercises, { kind: "text", id }];
  if (id[0] === "f") return [...steps, ...shuffle(exercises)];
  if (id[0] === "m") return [...steps, ...exercises];
  const read = { kind: id[0] === "d" ? "dialogue" : "text", id };
  return [...steps, read, ...lesson.ask.map((_, n) => ({ kind: "question", id, n })), ...exercises];
}

const wordSteps = (kind, ids) => ids.map((id) => ({ kind, id }));

function vocabularySteps(ids) {
  const newIds = ids.filter((id) => !progress[id]);
  const steps = [];
  for (let i = 0; i < newIds.length; i += 4) {
    const few = newIds.slice(i, i + 4);
    steps.push(...wordSteps("meet", few), ...wordSteps("card", shuffle(few)));
  }
  if (!newIds.length) steps.push(...wordSteps("card", shuffle(ids)));
  const mixed = shuffle(ids);
  return [
    ...steps,
    ...wordSteps("hear", mixed.slice(0, 4)),
    ...wordSteps("dictate", mixed.slice(4, 8)),
    ...wordSteps("gap", shuffle(ids)),
    ...wordSteps("write", shuffle(ids).slice(0, 4)),
  ];
}

function randomNumbers([low, high], count) {
  const numbers = new Set();
  while (numbers.size < count) {
    const n = low + Math.floor(Math.random() * (high - low + 1));
    if (n % 10 || n > 100) numbers.add(n);
  }
  return [...numbers];
}

/** Numbers, days and months: shown in order as a list, then practised. */
function orderedSetSteps(theme) {
  const { ids, group } = THEMES[theme];
  const isNumbers = group.set === "numbers";
  const steps = [];
  let from = 0;
  for (const size of group.chunks) {
    const chunk = ids.slice(from, from + size);
    from += size;
    steps.push({ kind: "list", ids: chunk }, ...wordSteps(isNumbers ? "numberWord" : "name", shuffle(chunk)));
  }
  if (!isNumbers) {
    return [
      ...steps,
      ...wordSteps("dictate", shuffle(ids).slice(0, 4)),
      ...wordSteps("gap", shuffle(ids).slice(0, 4)),
    ];
  }
  if (!group.combine) return [...steps, ...wordSteps("hearNumber", shuffle(ids).slice(0, 6))];
  const numbers = randomNumbers(group.combine, COMBINED_NUMBERS * 2);
  const combined = (kind, list) => list.map((number) => ({ kind, number }));
  return [
    ...steps,
    { kind: "numberRule", theme },
    ...combined("numberWord", numbers.slice(0, COMBINED_NUMBERS)),
    ...combined("hearNumber", numbers.slice(COMBINED_NUMBERS)),
  ];
}

function buildSession(unit) {
  const ids = wordIds(unit);
  const newCount = ids.filter((id) => !progress[id]).length;
  const limit = unit.review ? REVIEW_SIZE : WARM_UP_SIZE;
  const old = dueWords()
    .filter((id) => newCount || !ids.includes(id))
    .slice(0, limit);
  const steps = wordSteps("recall", shuffle(old));

  let lessonId = unit.lesson || null;
  if (lessonId) {
    steps.push(...lessonSteps(lessonId));
  } else {
    // A vocabulary or review session also brings back a little of one older lesson.
    lessonId = dueLessons()[0] || null;
    if (lessonId) steps.push(...shuffle(lessonExercises(lessonId)).slice(0, 4));
    if (ids.length)
      steps.push(...(THEMES[unit.theme].group?.set ? orderedSetSteps(unit.theme) : vocabularySteps(ids)));
  }
  return { unit, steps, at: 0, newCount, oldCount: old.length, missed: [], lessonId, lessonMistakes: 0 };
}

/** Records a mistake and brings the step back a little later. Returns a function that undoes it. */
function recordMistake() {
  const step = session.steps[session.at];
  const { id } = step;
  const before = progress[id] && { ...progress[id] };
  const wasMissed = session.missed.includes(id);
  const mistakes = session.lessonMistakes;
  const position = Math.min(session.at + 4, session.steps.length);

  if (LESSONS_BY_ID[id]) {
    if (!step.again) session.lessonMistakes++;
  } else if (id) {
    if (!wasMissed) session.missed.push(id);
    setLevel(id, 1);
  }
  if (!step.again) session.steps.splice(position, 0, { ...step, again: true });

  return () => {
    if (!step.again) session.steps.splice(position, 1);
    session.lessonMistakes = mistakes;
    if (!wasMissed) session.missed = session.missed.filter((missedId) => missedId !== id);
    if (before && WORDS_BY_ID[id]) setRecord({ ...before, t: Date.now() });
  };
}

function setRecord(record) {
  progress[record.id] = record;
  storeProgress();
  onProgressSaved(record.id);
}

/** Updates the lesson that was studied or reviewed in this session. */
function finishLesson() {
  const { lessonId, lessonMistakes } = session;
  if (!lessonId) return;
  if (!progress[lessonId]) setLevel(lessonId, 1);
  else if (isDue(lessonId)) lessonMistakes < 2 ? raiseLevel(lessonId) : setLevel(lessonId, 1);
}
