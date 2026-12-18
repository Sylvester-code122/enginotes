# EngiNotes

A revision website for first-year engineering students. Pick a topic, read a worked example and check your understanding with a six-question quiz.

## Getting started

Open `index.html` in a browser. The pages, illustrations, font and quiz work offline. Keep the two folders alongside the HTML files.

| File | Purpose |
| --- | --- |
| `index.html` | Links to the six study topics |
| `notes.html` | Explains each formula with a worked example |
| `quiz.html` | Contains six labelled number inputs and two buttons |
| `style.css` | Uses Flexbox for navigation and Grid for the topics |
| `script.js` | Opens the mobile menu, checks entries and marks the quiz |
| `images/` and `fonts/` | Contain the illustrations, icons and typeface |

## Testing the site

1. Open Basic electricity on the home page. The notes should open at Ohm’s law.
2. Narrow the window to 650 pixels or less. Use Menu to visit the quiz.
3. Leave a box blank and check the answers. The browser should focus the missing value.
4. Fill all six boxes and submit. Each question shows its calculation. Edit a number to clear the previous mark, or choose Start over to clear the form.

The quiz runs in the browser. It does not send or store answers.

## References

- [Logical Web Class](https://logicalwebclass.vercel.app/lessons.html) covers the HTML, CSS and JavaScript techniques used here.
- [Plus Jakarta Sans](https://github.com/tokotype/PlusJakartaSans) is included under the [SIL Open Font License](fonts/OFL.txt).
- The cover illustration was generated with ChatGPT. The diagrams are local SVG images.
