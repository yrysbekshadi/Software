# Personal Website

A single-page personal website in Kazakh, Russian and English, presenting education, programming activities, work experience, skills, projects, interests and goals. It uses semantic HTML, responsive CSS and vanilla JavaScript. No build step, framework, package manager, analytics, backend or external runtime library is required.

## Run locally

Open `index.html` in a modern browser, or run a local static server from this directory:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy

Upload the **contents** of this folder to the document root of the free InfinityFree hosting account. Enable the free SSL certificate and test the HTTPS URL. Confirm that all language buttons, section links, keyboard interactions, the local message-draft helper and the mobile layout work on the deployed website.

## Structure

- `index.html` — semantic content, personal profile sections and accessible controls.
- `styles.css` — original responsive layout and CSS-only graphics.
- `js/locales.js` — visitor-facing text in `kk`, `ru` and `en`.
- `js/app.js` — language switching, mobile navigation and local-only message draft.
- `first-output/` — the initial prototype preserved separately and unchanged.

## Privacy

The message helper validates input and creates a text draft in the browser only. It does not transmit or store form data on a server. The website does not collect visitor analytics. No phone number, home address, student ID, grades, certificates or credentials are included. The author must verify all content and repository links before public launch.

## Reused assets and licences

No external images, icons, fonts, templates, frameworks or runtime libraries are used. Decorative visuals are authored with CSS and HTML. System fonts are used.

## Acceptance criteria

- About, education, activities, skills, projects, interests, goals and contact sections are reachable with the navigation.
- Language switching updates text, document language, title and description without changing the current section.
- Mobile navigation is keyboard operable and reports expanded state.
- The message-draft helper validates input, reports errors and creates local text only.
- Layout adapts to narrow and wide screens without horizontal overflow.
