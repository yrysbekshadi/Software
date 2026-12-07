# Instructions for AI coding agents

## Scope
Maintain this static personal portfolio. Keep content truthful, private-by-default and complete in Kazakh (`kk`), Russian (`ru`) and English (`en`). Do not invent personal facts, achievements, education details or project contributions.

## Commands
- Local preview: `python -m http.server 8000` from this directory.
- JavaScript syntax: `node --check js/app.js && node --check js/locales.js`.
- Assignment checks: run `python tests/check_tsis.py` from the parent `tsis-01/` directory.

## Conventions
- Use semantic HTML, keyboard-operable controls, visible focus and meaningful labels.
- Keep all translated visitor-facing text in `js/locales.js`; use the same keys in all three languages.
- Keep interaction logic in `js/app.js` and presentation in `styles.css`.
- Use relative asset paths. Do not add analytics, a backend or external runtime dependencies without an explicit requirement.
- Never add a phone number, home address, student ID, grades, private documents, credentials or another person's information.

## Acceptance criteria
- Navigation works on desktop and mobile and can be used by keyboard.
- Language switching updates all essential content and page metadata while preserving the current section.
- All three locales contain equivalent essential content.
- The message-draft helper validates inputs and does not transmit user-entered content.
- Images, if added, must have meaningful alt text; no unlicensed assets or secrets may be committed.
