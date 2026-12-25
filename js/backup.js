// Packs all progress into a short code, and reads it back.
//
// Example: SV2.0:ABCDaaaaaaa.g:a--a.n9
// A section starts with a theme number, or with the letter of a kind of lesson, and has one entry for each
// line or lesson in order. "-" means not started. A capital letter A to E is level 1 to 5, followed by the
// time in three characters. A small letter is a level with the same time as the entry before it.
// The last section is the number of entries, which shows whether the whole code was copied.

const CODE_START = "SV2";
const CODE_DIGITS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_~";
const HOUR = 60 * 60 * 1000;
const FIRST_HOUR = Date.UTC(2026, 0, 1) / HOUR;

const hourToText = (hour) =>
  CODE_DIGITS[(hour >> 12) & 63] + CODE_DIGITS[(hour >> 6) & 63] + CODE_DIGITS[hour & 63];
const textToHour = (text) => [...text].reduce((total, digit) => total * 64 + CODE_DIGITS.indexOf(digit), 0);

function progressToCode() {
  const sections = {};
  for (const id of Object.keys(progress)) {
    const [, theme, line] = id.match(/^t(\d+)w(\d+)$/) || [null, id[0], id.slice(1)];
    (sections[theme] ||= [])[Number(line)] = progress[id];
  }
  let count = 0;
  let previous = null;
  const packed = Object.entries(sections).map(([name, records]) => {
    const entries = Array.from(records, (record) => {
      if (!record) return "-";
      count++;
      const hour = Math.max(0, Math.floor(record.t / HOUR) - FIRST_HOUR);
      const isSame = hour === previous;
      previous = hour;
      return isSame ? "abcde"[record.box - 1] : "ABCDE"[record.box - 1] + hourToText(hour);
    });
    return `${name}:${entries.join("")}`;
  });
  return [CODE_START, ...packed, `n${count}`].join(".");
}

/** Returns a list of records, or null if the code is damaged or incomplete. */
function codeToRecords(code) {
  const text = code.replace(/\s/g, "");
  if (text.startsWith("[")) return oldBackup(text);
  const [start, ...sections] = text.split(".");
  const count = sections.pop();
  if (start !== CODE_START) return null;

  const records = [];
  let hour = 0;
  for (const section of sections) {
    const [name, entries = ""] = section.split(":");
    let line = 0;
    for (let i = 0; i < entries.length; i++, line++) {
      if (entries[i] === "-") continue;
      const box = "abcde".indexOf(entries[i].toLowerCase()) + 1;
      if (!box) return null;
      if (entries[i] < "a") {
        hour = textToHour(entries.slice(i + 1, i + 4));
        i += 3;
      }
      const t = (hour + FIRST_HOUR) * HOUR;
      const id = /^\d+$/.test(name) ? `t${name}w${line}` : name + line;
      records.push({ id, box, t, due: startOfDay(DAYS_UNTIL_REVIEW[box], t) });
    }
  }
  return count === `n${records.length}` ? records : null;
}

/** Backups made before the short code were plain lists of records. */
function oldBackup(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
