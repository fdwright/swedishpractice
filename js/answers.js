// Compares what the learner typed with the right answer.

const clean = (text) =>
  text
    .normalize("NFC")
    .toLowerCase()
    .replace(/[.,!?;:"]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\bi dag\b/g, "idag")
    .replace(/\bi morgon\b/g, "imorgon")
    .replace(/\bi går\b/g, "igår")
    .replace(/\bi kväll\b/g, "ikväll");

/** For single words, "att" may be left out. */
const cleanWord = (text) => clean(text).replace(/^att /, "");

/** For number words, spaces and "ett" before hundra and tusen are optional. */
const cleanNumber = (text) =>
  clean(text)
    .replace(/\s/g, "")
    .replace(/(^|tusen)ett(?=hundra|tusen)/g, "$1")
    .replace(/oen$/, "oett");

/** Sentences count as equal if they differ only in these words. */
const SAME_MEANING = [
  [/\bprata(r|de|t|)\b/g, "tala$1"],
  [/\bjobba(r|de|t|)\b/g, "arbeta$1"],
  [/\bhejdå\b/g, "hej då"],
  [/\b(väldigt|jätte) ?/g, "mycket "],
  [/\bbutik/g, "affär"],
  [/\bsen\b(?= (går|måndag))/g, "sedan"],
  [/\bmail\b/g, "mejl"],
  [/\bgillar\b/g, "tycker om"],
  [/\bskulle vilja\b/g, "vill"],
];
const sameMeaning = (text) =>
  SAME_MEANING.reduce((result, [from, to]) => result.replace(from, to), clean(text));

/** Number of letters to add, remove or change to get from a to b. */
function distance(a, b) {
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      const change = previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1);
      current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, change);
    }
    previous = current;
  }
  return previous[b.length];
}

/** Real words of the course. Typing another real word is a mistake, not a slip of the finger. */
const COURSE_WORDS = new Set(
  Object.values(WORDS_BY_ID).flatMap((word) => [cleanWord(word.sv), clean(word.form)]),
);

/** Returns advice if the answer is nearly right, otherwise null. */
function nearMiss(typed, right, isGrammar) {
  const withoutArticle = (text) => text.replace(/^(en|ett) /, "");
  if (/^(en|ett) /.test(right) && withoutArticle(typed) === withoutArticle(right)) {
    return "Check en or ett. Try once more.";
  }
  const sorted = (text) => text.split(" ").sort().join(" ");
  if (right.includes(" ") && sorted(typed) === sorted(right)) {
    return "Right words, check the order. Try once more.";
  }
  if (!isGrammar && COURSE_WORDS.has(typed)) return null;
  const allowed = right.length < 4 ? 1 : right.length < 20 ? 2 : 3;
  const letters = distance(typed, right);
  if (letters > allowed || letters >= right.length / 2) return null;
  return isGrammar ? "Nearly right. Try once more." : "Small spelling mistake. Try once more.";
}
