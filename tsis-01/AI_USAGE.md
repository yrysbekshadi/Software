# AI Usage Disclosure — TSIS #01

AI-use level: **D — AI-integrated, disclosure required**.

This file records AI assistance used for the current branch work. It must be updated whenever another AI tool, assistant or model changes this project.

| Tool / platform | Exact model | Used for | Files affected |
| --- | --- | --- | --- |
| ChatGPT | GPT-6 | Interpreting the supplied TSIS brief and checker criteria; drafting requirements and privacy tables; creating the sitemap, wireframes and Mermaid diagrams; generating the initial HTML/CSS prototype and the later static multilingual website; writing Kazakh, Russian and English interface strings; adding JavaScript interactions; preparing static tests and a GitHub Actions workflow; reviewing the source for accessibility, privacy and maintainability; drafting report and disclosure documentation | `report.md`, `AI_USAGE.md`, `ai-evidence.md`, `submission.yml`, `design/*`, `site/*`, `tests/test_site.py`, `.github/workflows/tsis-01-tests.yml` |

## Platform and cost disclosure

- The code and written materials in this branch were generated or edited with ChatGPT GPT-6.
- The ChatGPT account used for this work has existing ChatGPT Go access. This is **not a free plan**; therefore the assignment's free-only vibe-coding constraint is not satisfied by this tool use.
- No separate tokens, custom domain or hosting were purchased for this project. InfinityFree hosting has not yet been configured.
- No other AI coding platform has been used in this work so far.

## What AI generated or changed

- A first HTML/CSS prototype preserved under `site/first-output/`.
- A responsive personal website in HTML5, CSS3 and vanilla JavaScript, expanded to cover education, competitions, work experience, interests, goals and projects.
- The three locale dictionaries and translated interface text in `site/js/locales.js`.
- A desktop and mobile wireframe in SVG and two editable Mermaid diagram sources.
- Source-level acceptance tests, a GitHub Actions workflow, and report/disclosure drafts.
- Three accessibility/privacy changes after source review: visible `:focus-visible` styling, a localized accessible name for the language selector, and `referrerpolicy="no-referrer"` on external links.

## Human responsibility and unresolved checks

The author must review every personal fact, profile link, project title, contribution statement and translation before publication. The website has not yet been deployed, and the report explicitly records the pending hosting, manual user test, translation review, official checker and reflection tasks. The first generation prompt was not captured at the time and is not reconstructed.

The six-exchange evidence requirement is **not yet met**. `ai-evidence.md` must contain exact prompts, complete unedited responses and the author's own evaluation for planning, implementation, testing, debugging, refactoring and review. This disclosure does not replace that evidence.

## Author declarations

- Free plans and free tokens only: **No** (existing ChatGPT Go access was used).
- Every personal fact and project description is true and approved for publication: **pending author verification**.
- No prohibited private data is present in the current website source: **yes, based on current source inspection**.
- Permissions for third-party content: **not applicable so far; no third-party photos or personal information are used**.
- Every translation reviewed by the author: **no, pending**.
- Prompts, responses and test results recorded unedited: **no, AI exchange evidence is incomplete**.
- AI usage fully disclosed for the complete project: **no, disclosure is updated but the six required exchanges are missing**.

**Anything accepted from AI without understanding:** the author must not submit the project until able to explain the site structure, translation switch, storage behaviour, form validation and test suite.

Signed by author: pending
Disclosure date: 2026-12-07
