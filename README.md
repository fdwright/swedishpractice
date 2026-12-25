# Swedish practice

A website for learning Swedish from beginner level, in short lessons. It has no accounts, no tracking and no
outside services. Progress is saved only in the browser that you use.

## Use it

- **Online:** open the address of the site. After the first visit it also works offline.
- **On a phone:** add the site to the home screen and open it from there. On iPhone this also protects saved progress,
  since Safari may delete a site's data after seven days of use without a visit.
- **From a folder:** open `index.html` in a browser. Nothing needs to be installed.

Listening uses the Swedish voice installed on the device. If there is none, the site says so and you can skip it.

**Back up now and then:** Words and progress, then _Back up or move progress_, then _Copy my code_. Paste the code into the
same place on another device to move your progress there.

## Files

| Path                                                  | Content                                                      |
| ----------------------------------------------------- | ------------------------------------------------------------ |
| `index.html`                                          | The page itself                                              |
| `css/style.css`                                       | All styling                                                  |
| `js/content.js`                                       | Turns the data files into lookup tables                      |
| `js/progress.js`                                      | Saved progress and spaced repetition                         |
| `js/backup.js`                                        | The short code for backing up and moving progress            |
| `js/session.js`                                       | What to study next, and the steps of a session               |
| `js/exercises.js`                                     | How each kind of exercise looks and works                    |
| `js/answers.js`                                       | How answers are compared                                     |
| `js/speech.js`                                        | Reading aloud                                                |
| `js/app.js`                                           | The pages and buttons                                        |
| `js/offline.js`, `sw.js`                              | Offline use                                                  |
| `data/words.js`                                       | Vocabulary                                                   |
| `data/lessons.js`                                     | Grammar                                                      |
| `data/dialogues.js`, `data/texts.js`, `data/tasks.js` | Dialogues, reading, and listening, quick replies and writing |
| `data/path.js`                                        | The order of the course                                      |

## Change things

- **Fix a word or sentence:** edit its line in `data/`. Keep the order of the lines, since saved progress refers to them.
- **Add a word:** add it as the last line of its theme, or add a new theme at the end.
- **Add a theme to the course:** put its number, such as `t124`, where you want it in `data/path.js`.
- **Slower or faster speech:** change `SPEED` in `js/speech.js`.
- **Days between reviews:** change `DAYS_UNTIL_REVIEW` in `js/progress.js`.

## About the content

The Swedish was written with AI and has not been checked by a native speaker. Words, articles and word forms were compared
with [Folkets lexikon](https://folkets-lexikon.csc.kth.se/folkets/om.en.html), the
[Swedish Kelly list](https://spraakbanken.gu.se/en/resources/kelly) and a Swedish spelling dictionary.
The people and events in the examples are invented.
