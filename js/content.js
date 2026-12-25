// Turns the plain text in the data folder into lookup tables.

const lines = (text) => text.split("\n").map((line) => line.split("|"));

/** Every word by id. "t5w2" is line 2 of theme 5, both counted from 0. */
const WORDS_BY_ID = {};

/** Vocabulary themes: { name, ids, group } */
const THEMES = Object.entries(window.WORDS).map(([name, text], theme) => {
  const ids = lines(text).map(([sv, en, marked, sentence, alt], line) => {
    const id = `t${theme}w${line}`;
    WORDS_BY_ID[id] = {
      id,
      sv,
      en,
      sentence,
      alt,
      full: marked.replace(/[{}]/g, ""),
      gap: marked.replace(/\{.+\}/, "_____"),
      form: marked.match(/\{(.+)\}/)[1],
    };
    return id;
  });
  const group = window.GROUPS[theme];
  if (!group) return { name, ids };
  return { name, group, ids: group.words.split(" ").map((key) => `t${key.replace(".", "w")}`) };
});

/** Lessons that are not vocabulary, by id. The first letter gives the kind. */
const LESSONS_BY_ID = {};
const KIND = {
  g: "Grammar",
  d: "Dialogue",
  r: "Reading",
  l: "Listening",
  f: "Quick replies",
  m: "Writing",
};

const questions = (text) => lines(text).map(([q, ...answers]) => ({ q, answers }));
const addLessons = (letter, list, convert) =>
  list.forEach((item, n) => {
    const id = letter + n;
    LESSONS_BY_ID[id] = { id, name: item.name, ...convert(item) };
  });

addLessons("g", window.LESSONS, (item) => {
  const exercises = [];
  const parts = item.parts.map((part) => {
    const from = exercises.length;
    lines(part.ex).forEach(([text, en, answer, note]) => exercises.push({ text, en, answer, note }));
    return { title: part.t, text: part.p, rows: lines(part.rows), from, to: exercises.length };
  });
  return { parts, exercises };
});
addLessons("d", window.DIALOGUES, (item) => ({
  lines: lines(item.lines).map(([who, sv, en, alt]) => ({ who, sv, en, alt: alt ? alt.split("~") : [] })),
  ask: questions(item.ask),
}));
addLessons("r", window.TEXTS, (item) => ({
  lines: lines(item.lines).map(([marked, en]) => ({
    en,
    sv: marked.replace(/[{}]/g, ""),
    gap: marked.replace(/\{.+\}/, "_____"),
    form: marked.match(/\{(.+)\}/)?.[1],
  })),
  ask: questions(item.ask),
}));
addLessons("l", window.LISTEN, (item) => ({
  lines: lines(item.lines).map(([sv, en]) => ({ sv, en })),
  ask: questions(item.ask),
}));
addLessons("f", window.REPLIES, (item) => ({
  items: lines(item.items).map(([sv, en, ...answers]) => ({ sv, en, answers })),
}));
addLessons("m", window.WRITE, (item) => ({
  task: item.task,
  points: item.points,
  phrases: lines(item.phrases),
  model: lines(item.model),
}));

/** The course: parts, each a list of units. A unit is { theme } or { lesson }. */
const PARTS = window.PATH.split(" / ").map((part) =>
  part.split(" ").map((code) => (code[0] === "t" ? { theme: Number(code.slice(1)) } : { lesson: code })),
);
const COURSE = PARTS.flat();

const isKnownId = (id) => Boolean(WORDS_BY_ID[id] || LESSONS_BY_ID[id]);
const wordIds = (unit) => (unit.theme >= 0 ? THEMES[unit.theme].ids : []);
const unitName = (unit) =>
  unit.review ? "Review" : unit.lesson ? LESSONS_BY_ID[unit.lesson].name : THEMES[unit.theme].name;
const unitKind = (unit) => (unit.lesson ? KIND[unit.lesson[0]] : "Vocabulary");

/** Swedish number words, from 0 to 999,999. */
const ONES =
  "noll ett två tre fyra fem sex sju åtta nio tio elva tolv tretton fjorton femton sexton sjutton arton nitton".split(
    " ",
  );
const TENS = "tjugo trettio fyrtio femtio sextio sjuttio åttio nittio".split(" ");
function numberWord(n) {
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10) - 2] + (n % 10 ? ONES[n % 10] : "");
  if (n < 1000) {
    const hundreds = Math.floor(n / 100);
    return (hundreds > 1 ? ONES[hundreds] : "") + "hundra" + (n % 100 ? numberWord(n % 100) : "");
  }
  const thousands = Math.floor(n / 1000);
  return (
    (thousands > 1 ? numberWord(thousands) : "") + "tusen" + (n % 1000 ? " " + numberWord(n % 1000) : "")
  );
}
const DIGITS = { "en miljon": 1000000, tusen: 1000 };
for (let n = 0; n <= 100; n++) DIGITS[numberWord(n)] = n;
const showNumber = (n) => n.toLocaleString("en-GB");
