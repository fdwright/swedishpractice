// What the learner knows, and when it is due again.
//
// Spaced repetition: each word and lesson has a level from 1 to 5. A correct review moves it up one
// level and a mistake moves it back to level 1. The level decides how many days pass before it returns.

const DAYS_UNTIL_REVIEW = [0, 1, 3, 7, 16, 35];
const LEVEL_KNOWN_WELL = 4;
const LEVEL_SKIPPED = 3; // "I know this already": check again after a week
const STORAGE_KEY = "sv-progress";

/** id -> { id, box: level, due: time, t: time of last change } */
let progress = {};

/** Runs after every change.. */
let onProgressSaved = () => {};

/** Keeps only records that make sense, whatever was stored or pasted. */
function validRecord(record) {
  return (
    record &&
    isKnownId(record.id) &&
    DAYS_UNTIL_REVIEW[record.box] > 0 &&
    Number.isFinite(record.due) &&
    Number.isFinite(record.t)
  );
}

/** Merges records from elsewhere. The newest record for each id wins. Returns the ids that changed. */
function mergeProgress(records) {
  const changed = [];
  for (const record of records) {
    if (!validRecord(record) || progress[record.id]?.t >= record.t) continue;
    const { id, box, due, t } = record;
    progress[id] = { id, box, due, t };
    changed.push(id);
  }
  storeProgress();
  return changed;
}

function storeProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage is full or blocked. Progress then lasts until the page closes.
  }
}

function loadProgress() {
  try {
    mergeProgress(Object.values(JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}));
  } catch {
    progress = {};
  }
}

/** Midnight at the start of the day that comes some days after a time. */
function startOfDay(daysAhead, from = Date.now()) {
  const date = new Date(from);
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + daysAhead);
  return date.getTime();
}

function setLevel(id, box) {
  progress[id] = { id, box, due: startOfDay(DAYS_UNTIL_REVIEW[box]), t: Date.now() };
  storeProgress();
  onProgressSaved(id);
}

const raiseLevel = (id) => setLevel(id, Math.min(progress[id].box + 1, DAYS_UNTIL_REVIEW.length - 1));
const isDue = (id) => Boolean(progress[id]) && progress[id].due <= Date.now();
const byDueDate = (a, b) => progress[a].due - progress[b].due;
const dueWords = () =>
  Object.keys(progress)
    .filter((id) => WORDS_BY_ID[id] && isDue(id))
    .sort(byDueDate);
const dueLessons = () =>
  Object.keys(progress)
    .filter((id) => LESSONS_BY_ID[id] && id[0] !== "m" && isDue(id))
    .sort(byDueDate);

/** How much of a unit is done, from 0 to 1. */
function unitDone(unit) {
  if (unit.lesson) return progress[unit.lesson] ? 1 : 0;
  const ids = wordIds(unit);
  return ids.filter((id) => progress[id]).length / ids.length;
}
const isDone = (unit) => unitDone(unit) === 1;

/** Words in a dialogue, text or task that no finished lesson has taught: [Swedish, English] pairs. */
function newWordsIn(lessonId) {
  if (progress[lessonId] || !window.NEW[lessonId]) return [];
  return lines(window.NEW[lessonId])
    .filter(([, , taughtBy]) => !taughtBy.split(" ").some((id) => progress[id]))
    .map(([sv, en, taughtBy]) => {
      if (en) return [sv, en];
      const word = WORDS_BY_ID[taughtBy.split(" ")[0]];
      return [word.sv, word.en];
    });
}
