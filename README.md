# Abhishek Arun Dixit — Personal Portfolio

Open `index.html` in a browser. Keep `index.html`, `styles.css`, and `script.js` in the same folder when uploading the portfolio to your web host. The site uses plain HTML, CSS, and JavaScript with no build step.

## Languages

Choose **EN** or **DE** next to the theme button. First-time visitors see English by default. The page remembers the last button pressed in browser storage when available. It keeps the theme, selected project filter, and unsent form text when changing languages.

- Append `?lang=de` to open the German version or `?lang=en` for English. A language in the link overrides the saved preference.
- To link directly to the German project list, use `?lang=de#projects`.
- On a web host, selecting a language updates the address so you can copy the link. Some browsers restrict changing local file addresses.

## Editing the translations

- `index.html` contains the English text. For each text element, the `data-i18n` value identifies its German translation in the `DE` object in `script.js`. For a translated attribute, `data-i18n-attr` names the attribute to change.
- The two introductory paragraphs use paired `data-localized` elements in `index.html` so their bold emphasis can differ between languages.
- `script.js` contains project details in `PROJECTS` and `PROJECTS_DE`. Match their project keys. Dates are shared. The `UI` object contains interactive messages and the wording of email drafts.
- `styles.css` controls the layout and both color themes.

## Contact and privacy

The contact form prepares a message in the visitor’s email app. It does not send anything automatically. The site omits the private addresses, telephone numbers, and reference email addresses in the CVs.

To use a portrait, put the image at `assets/profile.jpg`, uncomment the portrait image in `index.html`, and remove the monogram fallback.
