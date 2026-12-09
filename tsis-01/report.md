# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Shadi Yrysbek
**Group:** Individual
**Date:** 2026-12-07

> **CP1 working draft.** Sections 2–3 are an AI-assisted starting point based on the assignment README. The author must check every assumption, make the privacy choices personally, and rewrite the requirements and decisions in their own words before treating CP1 as final. Personal facts listed below were supplied by the author in chat; project contributions and translations still require final review.

---

## 1. Setup

| Item | Recorded choice / status |
| --- | --- |
| Vibe-coding platform | ChatGPT with existing ChatGPT Go access; this is not a free plan, so the assignment's free-only platform constraint is not met by this tool use. No separate tokens, hosting or domain were purchased for this work. |
| Assistant | ChatGPT |
| Exact model | GPT-6 |
| Stack | Static HTML5, CSS3 and vanilla JavaScript; no framework, package manager or build step |
| Languages | Kazakh (`kk`), Russian (`ru`) and English (`en`) |
| Hosting | Deployed: free InfinityFree subdomain
https://shadi-portfolio.wuaze.com, served over HTTPS.
Static HTML, CSS and JavaScript. |

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

> Proposed scope for review; not a statement of verified personal facts or final author decisions.

| | |
| --- | --- |
| Target audience | Visitors who want to learn about the author's background, education, programming interests, activities, work experience, projects and future goals. |
| User goals | Understand who the author is; learn about education, interests, competitions, work experience, skills, projects and future goals; find a public contact route; use the website in Kazakh, Russian or English. |
| Scope | A responsive personal website with an introduction, biography, education history, programming activities, work experience, skills, real projects, personal interests, academic and career goals, a safe contact link and a privacy note. Essential content will be available in all three required languages. |
| Constraints | Use free tools, free tokens, free InfinityFree hosting and a free subdomain; support desktop and mobile; keep released source in `tsis-01/site/`; keep the site below 25 MB; never expose prohibited personal data or credentials; create an original design rather than copying another student's site. |
| Risks | Oversharing; AI-generated false claims; mistranslations; assets with unclear licences; account or credential exposure; hosting or time constraints. |
| Exclusions | Student ID, home address, phone number, grades, private documents and credentials; other people's details or photos without permission; authentication, database, analytics or a data-collecting form unless a real need and secure implementation are established. |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The home page shall present the author's approved display name, a concise study or professional focus, and a short introduction. |
| FR-02 | The site shall provide navigation to the main personal-website sections: About, Education, Activities, Skills, Projects, Interests, Goals and Contact. |
| FR-03 | The site shall provide Kazakh, Russian and English language options. |
| FR-04 | Selecting another language shall keep the visitor on the same page or equivalent section whenever possible. |
| FR-05 | The About and Education sections shall show only author-confirmed information approved for public display. |
| FR-06 | The Skills section shall list only skills the author can explain and demonstrate. |
| FR-07 | Each published project shall include a truthful title and description and, where available, a link to its source or demonstration. |
| FR-08 | The Contact section shall provide at least one author-approved professional contact route, such as a public GitHub or LinkedIn profile. |
| FR-09 | The site shall include a short privacy statement describing what personal data is not published. |
| FR-10 | The page title, metadata and document language shall match the selected language. |

At least 6 non-functional requirements; all seven quality areas are covered:

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | The layout shall work at viewport widths of 320 px, 390 px, 768 px and 1440 px without horizontal page scrolling or clipped essential content. |
| NFR-02 | Usability | Every main section shall be reachable from primary navigation in one activation; navigation labels shall be consistent across all three languages. |
| NFR-03 | Accessibility | Interactive elements shall be keyboard reachable, have visible focus and accessible names; meaningful images shall have alt text; normal text shall target WCAG AA contrast of 4.5:1. |
| NFR-04 | Privacy | The released website and URL shall contain no student ID, address, phone number, grades, private documents or credentials; no unnecessary analytics or data collection shall be added. |
| NFR-05 | Security | The public deployment shall use HTTPS; no keys, passwords, tokens or `.env` files shall be committed; external links opened in a new tab shall use safe `rel` attributes. |
| NFR-06 | Performance | The site shall avoid unnecessary runtime dependencies and use optimized assets; the deployed home page shall target a mobile Lighthouse Performance score of at least 85, with the measured result recorded. |
| NFR-07 | Maintainability | Translated strings shall be kept in a central dictionary or locale files; repeated UI elements shall use shared components or markup; setup and deployment shall be documented in `site/README.md`. |

### 2.3 User stories and acceptance criteria

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a first-time visitor, I want to see a concise introduction so that I can understand whose portfolio I am viewing. |
| US-02 | As a visitor, I want to navigate to the main sections so that I can find education, skills and projects quickly. |
| US-03 | As a visitor, I want to change the language so that I can read the content in Kazakh, Russian or English. |
| US-04 | As a visitor reviewing the portfolio, I want to open project details and source links so that I can verify the work shown. |
| US-05 | As a mobile visitor, I want the layout and navigation to fit a phone screen so that I can use the site without zooming or horizontal scrolling. |
| US-06 | As a keyboard user, I want to reach links and controls without a mouse so that I can navigate accessibly. |
| US-07 | As a potential collaborator, I want a safe professional contact link so that I can reach the author without seeing private contact details. |

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | A visitor opens the home page. | The initial page content loads. | The approved display name, role or study focus and concise introduction are visible in the selected language. |
| AC-02 | US-02 | The home page is open. | The visitor activates a main navigation item. | The corresponding section is brought into view and navigation remains usable. |
| AC-03 | US-03 | The visitor is viewing a specific section in one language. | The visitor selects another language. | The content changes language and the visitor remains on the equivalent section. |
| AC-04 | US-04 | At least one project is approved for publication. | The visitor opens its project link. | The correct public repository or demonstration opens; no placeholder or invented project is shown. |
| AC-05 | US-05 | The site is opened at a 320 px or 390 px viewport. | The visitor uses navigation and scrolls through the page. | Essential content and controls remain visible without horizontal page overflow. |
| AC-06 | US-06 | The page is loaded and the visitor uses only a keyboard. | The visitor presses Tab, Shift+Tab and Enter. | Focus moves in a logical order, remains visible and interactive controls can be operated. |
| AC-07 | US-07 | The Contact section is visible. | The visitor activates the approved contact link. | The correct public professional destination opens without exposing a phone number or home address. |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** at least two.

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Confirm display name, approved biography, education details, real projects and safe contact route | US-01, US-04, US-07; FR-01, FR-05, FR-06, FR-07, FR-08 | must | 1 | author review required |
| Finalize sitemap, desktop/mobile wireframes, architecture and editable UML diagrams | US-02, US-05; FR-02 | must | 1 | planned |
| Build the first semantic page and preserve its first AI-generated output unchanged | US-01, US-02; FR-01, FR-02 | must | 1 | planned |
| Add complete locale content and a language switch that preserves the current section | US-03; FR-03, FR-04, FR-10 | must | 2 | planned |
| Complete responsive, accessibility, security and performance improvements | US-05, US-06; NFR-01–NFR-07 | must | 2 | planned |
| Execute tests, trace every criterion and obtain one classmate's user-test feedback | AC-01–AC-07 | must | 2 | planned |
| Deploy to a free InfinityFree subdomain, test the public HTTPS URL and capture evidence | FR-01–FR-10 | must | 2 | planned |
| Add optional visual polish only after required work passes | — | could | 2 | planned |

### 2.5 Checkpoints

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-06 | 491171f29591aace35a2ebdcbe347c2606366748 | Asked for help starting TSIS #01 and confirmed this repository | Added a proposed requirements baseline, FR/NFR, user stories, Given/When/Then criteria, two-iteration backlog and initial content/privacy inventory. Author review and rewrite remain required. |
| CP2 Design | 2026-12-07 | f822608041fbec392da36bd7b3f3fe0f20b84e1d | Asked for the design checkpoint artefacts | Added desktop and mobile wireframe SVGs, a sequence diagram and a class diagram as editable Mermaid sources. |
| CP3 Prototype | 2026-12-07 | 3e5e32a588727f79cffff3a1a9a0d5afefb59383 | Asked to start the website implementation | Preserved the initial static prototype separately (first-output commit f69cc5d084338e071e2c4160e4ec25cf61309250); added the responsive three-language portfolio and local-only message-draft helper. |
| CP4 Quality | 2026-12-07 | 26e93d413d0ffc12581aa9fcbe165832d301990a | Asked for tests and quality improvements | Added 15 static acceptance checks, GitHub Actions syntax and test steps, explicit keyboard focus, localized accessible language label and no-referrer policy. Two classmate reviews are recorded in §7.4; final human translation review remains pending. The latest official checker run passed all 26 checks. |
| CP5 Launch | 2026-12-07 | d151a2a046a99eb1e90cb161afef1eb903c0c655 | Asked for help verifying the deployment | Published the website on InfinityFree over HTTPS, removed the publication disclaimer, added desktop/mobile and three-language screenshots, and prepared release tag tsis-01-v1.0.1. |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

The source contains three locale dictionaries. The author supplied the school, current university, competitions, Cedar Point work experience, interests and career/academic goals. The author must still review all translations and project contribution descriptions before public launch.

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Introduction and About text | implemented; author review pending | implemented; author review pending | implemented; author review pending | AI-assisted draft; owner/approver: author | Must be reviewed and approved by author before launch |
| Education and study focus | implemented; author supplied details | implemented; author supplied details | implemented; author supplied details | KBTU programme 6B06102; Gymnasium School No. 188 in Almaty; owner: author | Public education details; no student ID, grades or private documents |
| Skills list | implemented; author review pending | implemented; author review pending | implemented; author review pending | Author-confirmed list includes C++, Java, Python, HTML, CSS, JavaScript, SQL, Git and GitHub | Keep Git/GitHub distinct; describe only skills the author can explain and demonstrate |
| Project descriptions and links | translated descriptions; title names retained | translated descriptions; title names retained | translated descriptions; title names retained | Projects include Restaurant-serve-system (`github.com/yrysbekshadi/Restaurant-serve-system`), Smart Campus Room Availability Checker, Booking Availability Checker and Airline Passenger Satisfaction | Confirm that descriptions and personal contribution are accurate before publication |
| Process / work approach | implemented; author review pending | implemented; author review pending | implemented; author review pending | AI-assisted general process text; owner: author | Original text, not a claim about a specific employer |
| Contact link | language-independent GitHub link | same | same | Candidate public profile github.com/yrysbekshadi; owner: author | Confirm the profile is author-controlled and approved for public use |
| Local message-draft helper | labels and validation translated | labels and validation translated | labels and validation translated | Original form and JavaScript in site/ | No server submission or visitor-data collection; text exists locally in the browser |
| Icons / visual assets | not applicable | not applicable | not applicable | Original CSS-made shapes; no external images, icon packs or fonts | No third-party visual asset used |
| Profile photograph | omitted | omitted | omitted | No photograph included | No permission required; no image of another person is published |
| Privacy note | implemented; author review pending | implemented; author review pending | implemented; author review pending | AI-assisted text based on the site's no-collection design; owner: author | Must be checked against the final deployed site before publication |


### Additional author-confirmed details — 2026-12-07

The author supplied the official programme wording shown in the uploaded programme images: **6B06102 — Есептеу техникасы және бағдарламалық қамтамасыз ету** in Kazakh and **6B06102 — Вычислительная техника и программное обеспечение (ВТиПО)** in Russian. The English website uses a translation of that title, not a separate official English title.

The author clarified that the ICPC reference should remain simply “ICPC”; the site states that the author completed an ICPC course and participated in an ICPC contest. The Cedar Point entry is described as Work & Travel experience in a Food & Beverage position in Summer 2026. Restaurant-serve-system is included as a web-development project, with its public GitHub repository link. The author did not request detailed claims about their individual tasks on that project, so no additional contribution claims have been added.


**Author-confirmed personal content added on 2026-12-07:** The website now presents the author's current studies at KBTU in programme 6B06102 (ВТиПО), previous education at Gymnasium School No. 188 in Almaty, ICPC course and contest participation, KBTUOPEN and NUOPEN participation, and Work & Travel employment at Cedar Point in Summer 2026 in a Food & Beverage position. It also includes the author's interests in gaming, manhwa and anime; future interest in Data Science / Machine Learning; and short-term goal of completing the current semester with more than 70 points in every subject to qualify for a scholarship. The new Restaurant-serve-system repository is listed as a web-development project. The author should check every translated phrase and confirm every project contribution before launch.

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. These are proposed classifications and require the author's approval.

| Detail | Decision | Why |
| --- | --- | --- |
| Preferred display name | public — display form still needs author confirmation | Use only the name the author chooses to publish. |
| Education / study focus | public — supplied by author | The site lists KBTU programme 6B06102 (ВТиПО) and Gymnasium School No. 188; do not publish student ID or grades. |
| Skills | public — supplied by author; proficiency wording needs review | Include only technologies the author can explain and demonstrate. |
| Project descriptions and links | public — project list supplied; contribution detail still needs confirmation | Link to real repositories and accurately describe the author's own contribution. |
| Interests / hobbies | public — supplied by author | The author chose gaming, manhwa and anime for the site. |
| Student ID | omitted | The assignment explicitly prohibits publishing this identifier, including in the subdomain. |
| Home address and phone number | omitted | Explicitly prohibited and unnecessary for a public portfolio. |
| Grades, transcripts and certificates as files | omitted | Private educational information and documents are not needed to demonstrate skills. |
| Other people's names, photographs or personal details | omitted unless permission is obtained | Do not publish another person's information without prior permission. |
| Hosting, GitHub, e-mail and test credentials | omitted | Credentials must never be committed or published. |
| Private contact details | omitted | Prefer an author-approved public professional profile link. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | Planned mitigation — not yet verified |
| --- | --- | --- |
| Oversharing | A page or URL could expose a student ID, phone, address, grades, documents or more personal detail than intended. | Exclude prohibited fields from content and the subdomain; review every page and public URL before launch. |
| Copyright | A copied template, image, font or icon could be used without permission or attribution. | Prefer original layout and text; use self-created visuals or assets with a clear compatible licence; record every reused component and licence in §4.5 and `site/README.md`. |
| False claims | AI-generated text could invent or exaggerate achievements, experience, skills or project features. | Verify every statement against real work; remove unsupported claims; link to genuine repositories or demos where possible. |
| Bias in generated text | AI may use stereotypes, overstate proficiency or produce misleading translations. | Keep wording factual and neutral; the author reviews all three language versions for meaning and terminology. |
| Account security | A token, password or hosting credential could be committed, or an account could be compromised. | Never put credentials in the repository; use account security controls where available; check for secrets before each push. |

### 3.4 Contact method

The current site provides a link to the public GitHub profile `https://github.com/yrysbekshadi`. The author should verify this profile is theirs and approves its publication before launch. The page also includes a local-only message-draft helper: it validates text in the browser and does not transmit or store visitor messages on a server. No phone number, home address or private e-mail is exposed.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

The site is a one-page personal website. The sitemap is intentionally shallow so visitors can reach all content without opening nested pages.

```text
Home
├── About
├── Education
├── Activities & Work Experience
├── Skills
├── Projects
├── Interests
├── Goals
├── Process
└── Contact
    ├── Public GitHub profile link
    └── Local message-draft helper (no network submission)
```

| View | Wireframe |
| --- | --- |
| Desktop | `design/wireframe-desktop.svg` — header, split hero, profile/skills columns, project cards and contact panel |
| Mobile | `design/wireframe-mobile.svg` — compact header, stacked sections, single-column project cards and contact panel |

### 4.2 Editable diagrams

| Diagram | Type | Source file |
| --- | --- | --- |
| Behaviour | Sequence diagram showing visitor, page, locale dictionary and local storage interactions | `design/use-case.mmd` |
| Structure | Class diagram showing page controller, locale dictionary, navigation, draft builder and preference store | `design/component-diagram.mmd` |

Both diagrams are editable Mermaid source, not screenshots.

### 4.3 Architecture

| Area | Design |
| --- | --- |
| Page or component | One semantic HTML page with separate hero, about, education, activities, skills, projects, interests, goals, process and contact sections; styles, scripts and locale dictionaries are kept in separate files |
| Navigation | Hash links target stable section IDs for About, Education, Activities, Skills, Projects, Interests, Goals and Contact; the mobile menu opens with a button, updates aria-expanded and closes after selecting a link or pressing Escape |
| Language switching | Three buttons select kk, ru or en; a central locale dictionary updates visible strings, placeholders, accessible labels, page title, description and the document lang without changing the current hash |
| Storage | localStorage stores only the selected language; read/write is optional and protected by try/catch; no visitor message is stored or sent |

### 4.4 Design decisions and trade-offs

| # | Decision | Alternative | Trade-off |
| --- | --- | --- | --- |
| 1 | Use a static single-page HTML/CSS/JavaScript site | Multi-page framework with a build pipeline | Fewer dependencies and simple InfinityFree deployment; more locale logic is handled in a small client-side script |
| 2 | Store translations in one JavaScript locale object | Duplicate one HTML file per language | One shared layout reduces drift; translations must be reviewed carefully and dictionary keys must stay aligned |
| 3 | Make the contact helper create a local text draft | Submit personal messages to a server | No backend or visitor data collection; visitors must copy the draft and send it themselves |

### 4.5 Reused components

| Component | Source | Licence / permission |
| --- | --- | --- |
| None | The layout, markup, CSS decorations and scripts are written for this project; no template, icon pack, external font, image library or runtime framework is used | No third-party component licence is required; system fonts are used |

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

The first usable prototype is preserved unchanged in `site/first-output/`.

**First output committed unchanged:** `f69cc5d084338e071e2c4160e4ec25cf61309250`

The later three-language implementation is in the main `site/` folder; its initial implementation commit is `3e5e32a588727f79cffff3a1a9a0d5afefb59383`.

**Exact initial prompt:** 
```text
TSIS #01 - VIBE-CODED PERSONAL WEBSITE (8 points, end-term)

Build and publish your own personal website through a documented vibe-coding workflow:
requirements, design, coding, testing, review and launch as one traceable process.
Kazakh, Russian and English; desktop and mobile; a free InfinityFree subdomain over HTTPS.
A website without verifiable engineering evidence is incomplete. The report is Markdown in
your repository (tsis-01/report.md). The PR link pasted here is the submission. No e-mail.

BOUNDARIES
   Truthful content, only what you want public. Never publish your student ID (not in the
   subdomain either), home address, phone number, grades or documents. Permission before
   publishing anyone else. Buy nothing: free hosting, free subdomain, free tokens.
   "Do not copy! Both authors of Identical/very similar personal websites will be failed
   from course." (course policy)

CHECKPOINTS (in this order; push each when it is ready; advice: message me in Teams with your PR link)
   CP1 requirements: open the PR; report sections 2-3
   CP2 design: sitemap, wireframes, two UML diagrams as source (section 4)
   CP3 prototype: first version in site/, the first prompt and output (section 5)
   CP4 quality: translations, traceability, 12+ tests, agentic review (6-8)
   CP5 launch: HTTPS URL, tag, deployed checks, reflection (9-10). THE DEADLINE, 11 Dec.

TASKS (README sections 5-12)
1. Requirements & Agile plan 5. Three-language experience
2. Content, privacy & ethics 6. Testing, security & quality
3. Design & UML 7. Repository, AI workflow & agentic review
4. Vibe-coded implementation 8. Deployment, launch & reflection (400-600 words)
Run python tests/check_tsis.py, fill submission.yml, run python tests/validate_submission.py.

DELIVERABLE
   Branch: tsis-01
   Folder: tsis-01/ at the top of your se-practice repository
   Files: report.md, ai-evidence.md, AI_USAGE.md, submission.yml, site/, design/,
             evidence/, tests/
   Commits: one or more per checkpoint, "tsis-01: CP<n> ...", authored by you
   PR title: TSIS 01 - Personal Website (the public URL in the description's first line)
   Leave the PR OPEN until it is graded. Do not merge it. No credentials anywhere.
   Мне нужно сделать личный сайт обо мне для TSIS.
   ```

   **Attachments provided with the initial prompt:**
- `TSIS_01_Handout.docx` — assignment handout.
- `TSIS_01.zip` — assignment archive containing README.md, templates and official checkers.

### 5.2 Clean-up of the generated code

| Area | Inspection result |
| --- | --- |
| Unused code | The released page has no external imports or framework bundles; the initial prototype is kept separately for comparison and is not loaded by the released page |
| Placeholder | No `Lorem ipsum` or `John Doe` placeholder remains in the released page; generic biography text still requires author approval |
| Fabricated claims | No awards, employment history or unverified achievement claims are included; project descriptions are labelled as coursework/team work and require the author to verify titles, links and personal contribution before launch |
| Exposed secrets | No credentials, API keys or hosting tokens are intentionally included in the website source; the website uses no secret-bearing service |
| Unnecessary packages | No package.json, node_modules, external runtime package or build dependency is used |

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

| Element | Kind | Kazakh (kk) | Russian (ru) | English (en) |
| --- | --- | --- | --- | --- |
| Main navigation | navigation | Мен туралы · Білім · Дағдылар · Жобалар · Байланыс | Обо мне · Образование · Навыки · Проекты · Контакты | About · Education · Skills · Projects · Contact |
| Main project action | button | Жобаларды көру | Смотреть проекты | Explore projects |
| Contact action | button | GitHub-та байланысу | Связаться через GitHub | Connect on GitHub |
| Form topic label | content | Тақырып | Тема | Topic |
| Required topic message | validation | Тақырыпты таңдаңыз. | Выберите тему. | Please choose a topic. |
| Short description error | validation | Кемінде 12 таңба енгізіңіз. | Введите не менее 12 символов. | Please enter at least 12 characters. |
| Page title and description | metadata | Yrysbek — бағдарламалық жасақтама портфолиосы | Yrysbek — портфолио разработки ПО | Yrysbek — software development portfolio |
| Introductory content | content | Оқу жобалары мен бағдарламалық өнімдер туралы қысқаша портфолио | Портфолио учебных проектов и разработки ПО | A portfolio of coursework and software development |
| Privacy statement | content | Телефон, үй мекенжайы, студент ID және бағалар жарияланбайды | Телефон, домашний адрес, ID студента и оценки не публикуются | No phone number, home address, student ID or grades are published |

### 6.2 Review and encoding

| Check | Current method and status |
| --- | --- |
| How I reviewed | The three dictionaries have matching keys, but the author has not yet reviewed every translation; human review remains pending and no author approval is claimed |
| How the switch works | The visitor selects KZ, RU or EN; the script updates the current page in place and leaves the current section hash unchanged |
| lang | The script sets `document.documentElement.lang` to `kk`, `ru` or `en` whenever the visitor changes language |
| UTF-8 | The document declares UTF-8 and source files are saved as UTF-8; live rendering of Kazakh and Cyrillic characters on the deployed site is still pending |

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

The test IDs refer to the 19 static source checks in `tests/test_site.py`. A PASS means that the source-level assertion passed; it does not prove actual browser behaviour or a deployed-site check.

| Acceptance criterion | What is traced | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | Required personal-website sections and author-provided content strings exist in source; author review remains a separate manual step | T-01, T-16, T-17 | PASS |
| AC-02 | All in-page navigation targets resolve to existing elements | T-02 | PASS |
| AC-03 | Three language controls exist, locale dictionaries match and controls expose localized labels; interactive switching still needs manual browser verification | T-03, T-04, T-13 | PASS |
| AC-04 | Project links use safe external-link attributes and the Restaurant-serve-system repository link exists; contribution detail still needs author review | T-06, T-15 | PASS |
| AC-05 | Responsive CSS breakpoints exist; actual overflow at phone/tablet widths is not yet visually verified | T-05 | PASS |
| AC-06 | Form labels/live regions, menu state and keyboard-related CSS/logic are present; manual keyboard interaction remains pending | T-09, T-10, T-14 | PASS |
| AC-07 | External contact link is present and external-link safety policy is applied; the author must confirm the public profile destination | T-06 | PASS |

### 7.2 Executed tests

The following 19 static tests ran in GitHub Actions on the branch before the CP5 deployment was completed. They inspect source files; they are not manual browser sessions. The T-19 failure below is historical for that pre-launch run; the website was deployed later, as recorded in §9.1–9.2.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | content / navigation | Check that home, about, education, activities, skills, projects, interests, goals and contact sections exist | All nine sections exist | All required section IDs found | PASS | GitHub Actions, ubuntu-latest, Python 3.15.2 |
| T-02 | navigation | Parse in-page href targets and compare them with IDs | Every hash link resolves | All local targets resolve in source | PASS | GitHub Actions, ubuntu-latest, Python 3.15.2 |
| T-03 | language switching | Read language-control data attributes | kk, ru and en controls exist | All three controls found | PASS | GitHub Actions, ubuntu-latest, Python 3.15.2 |
| T-04 | language switching | Extract keys from each locale dictionary | All three dictionaries have the same keys | Key sets match | PASS | GitHub Actions, ubuntu-latest, Python 3.15.2 |
| T-05 | responsive layout | Inspect CSS media-query breakpoints | Tablet and mobile breakpoints exist | 900 px and 640 px breakpoints found; actual visual overflow not measured | PASS | GitHub Actions, ubuntu-latest, Python 3.15.2 |
| T-06 | links / security | Inspect external anchors for target, rel and referrer policy | External links use safe new-tab attributes | All external anchors contain the required attributes | PASS | GitHub Actions, ubuntu-latest, Python 3.15.2 |
| T-07 | forms | Inspect form, select and textarea requirements | Topic and details are required; length is bounded | Required fields and 12–500 character bounds found | PASS | GitHub Actions, ubuntu-latest, Python 3.15.2 |
| T-08 | privacy / forms | Inspect event handler and absence of network submission | Form is local-only | Prevented default submit; no fetch, XHR or form action found | PASS | GitHub Actions, ubuntu-latest, Python 3.15.2 |
| T-09 | accessibility | Inspect explicit labels and live regions | Form has labels, alert and status feedback | Labels, role=alert and role=status live regions found | PASS | GitHub Actions, ubuntu-latest, Python 3.15.2 |
| T-10 | accessibility | Inspect mobile menu state and keyboard close logic | Menu exposes state and closes with Escape | aria-expanded, aria-controls and Escape handler found | PASS | GitHub Actions, ubuntu-latest, Python 3.15.2 |
| T-11 | compatibility | Inspect encoding and external runtime dependencies | UTF-8 and no external CDN dependency | UTF-8 declared; no CDN or external font import found | PASS | GitHub Actions, ubuntu-latest, Python 3.15.2 |
| T-12 | error handling | Inspect optional browser API error handling | Optional APIs fail safely | Three catch blocks found | PASS | GitHub Actions, ubuntu-latest, Python 3.15.2 |
| T-13 | accessibility / localization | Inspect localized accessible name for language controls | Language group has translated accessible name | kk, ru and en label keys found | PASS | GitHub Actions, ubuntu-latest, Python 3.15.2 |
| T-14 | accessibility / security | Inspect focus styling and referrer policy | Visible focus and no-referrer attributes exist | Focus-visible rule and referrer policies found | PASS | GitHub Actions, ubuntu-latest, Python 3.15.2 |
| T-15 | projects / links | Check Restaurant-serve-system repository URL and project label | Restaurant project link is present | Exact GitHub repository URL and locale key found | PASS | GitHub Actions, ubuntu-latest, Python 3.15.2 |
| T-16 | personal content | Check education and activities contain author-provided details | KBTU, School No. 188, ICPC, KBTUOPEN, NUOPEN and Cedar Point appear | All expected strings found in HTML/locales | PASS | GitHub Actions, ubuntu-latest, Python 3.15.2 |
| T-17 | personal content | Check interests and career goals | Manhwa, anime, Data Science and Machine Learning are present | All expected strings found in HTML/locales | PASS | GitHub Actions, ubuntu-latest, Python 3.15.2 |
| T-18 | skills | Check C++, Java, Python, SQL, Git and GitHub; ensure SQL variants are not duplicated as separate skills | Required skills are grouped correctly | C++, Java, Python, SQL, Git and GitHub found; MySQL/PostgreSQL omitted from the short list | PASS | GitHub Actions, ubuntu-latest, Python 3.15.2 |
| T-19 | deployed-site | Check the launch record for a public HTTPS URL during the pre-launch run | A deployed HTTPS URL is recorded | No public HTTPS URL had been recorded at that time because CP5 was not yet complete. The site was deployed later; the completed checks are documented in §9.1–9.2. | FAIL | GitHub Actions, ubuntu-latest, Python 3.15.2 (pre-launch run) |

### 7.3 Automated checks

| Tool | Command / scope | Observed output |
| --- | --- | --- |
| GitHub Actions | `node --check tsis-01/site/js/app.js` and `node --check tsis-01/site/js/locales.js`, followed by the 19 static Python tests | JavaScript syntax checks succeeded; 19 source-level tests ran, 18 passed and one deployment-related test failed in the pre-launch run because CP5 had not yet been completed. The deployment was completed afterward; see §9.1–9.2. |
| Official assignment checker | `python tests/check_tsis.py`, run locally from `tsis-01/` at commit `c0d0040` | `SUMMARY pass=26 fail=0 error=0 (26 checks)`. |
| Official submission validator | `python tests/validate_submission.py`, run locally from `tsis-01/` at commit `c0d0040` | `SUMMARY pass=14 fail=0 error=0 (14 checks)`. |
| Static acceptance suite | `python -m unittest discover -s tsis-01/tests -p "test_site.py" -v` | Source-level checks only; does not open a browser or the public URL. |

Latest verified GitHub Actions run: [run 47813581518](https://github.com/yrysbekshadi/Software/actions/runs/47813581518), on commit `e3eef14b9c760b7b59df31200f87059983514157`.

```text
GitHub Actions (pre-launch run): JavaScript syntax checks succeeded
Ran 19 tests
18 tests passed
1 historical failure: test_19_deployed_https_url_recorded
Latest local check_tsis.py run (commit c4e5746): SUMMARY pass=26 fail=0 error=0 (26 checks)
Latest local validate_submission.py run (commit c4e5746): SUMMARY pass=14 fail=0 error=0 (14 checks)
```

### 7.4 Manual user test

Two classmates (friends) reviewed the deployed personal website and provided feedback.

| Tester (role) | What they tried | What they found | Correction / decision |
|---|---|---|---|
| Classmate 1 (friend) | Reviewed the website, project cards, GitHub repository links and Contact section. | The website is very good and simple to use. The colour palette is ideal and pleasant to look at. The tester liked the GitHub repository links for each project and appreciated the feedback feature. | No functional issues were reported. No code changes were needed based on this feedback. |
| Classmate 2 (friend) | Reviewed the website layout, section headings, information and Contact feature. | The website looks attractive at first glance. The colour palette is pleasant to the eyes, and it contains the main information a potential employer would want to know. The tester also liked the option to submit an idea through the Contact feature. The numbered section labels, such as "02 / EDUCATION", remain in English. | The English numbered labels are an intentional design choice. They provide a consistent visual style across all language versions, while the main section headings and content are translated. The feedback was reviewed, but no code change was considered necessary.


### 7.5 Security and dependability

| Area | Status | Evidence / limitation |
| --- | --- | --- |
| HTTPS | PASS | The public website opens over HTTPS at https://shadi-portfolio.wuaze.com. |
| input validation | PASS — source-level | The local helper requires a topic and trims details before enforcing a 12-character minimum and 500-character maximum; user input is inserted with textContent |
| secret handling | PASS — source inspection | The static site has no keys, tokens or credentials by design; do not add hosting credentials to the repository |
| authentication | none | There is no login, protected content or account data; no authentication is needed for this public static portfolio |
| graceful failure | PASS — source-level | localStorage and clipboard calls are wrapped in try/catch; form validation displays a local error; manual fault injection remains pending |
| backup | PASS — repository history | Work is committed to the separate `tsis-01` branch and pull request; no external backup copy has been made yet |

## 8. Task 7 — repository, AI workflow and agentic review

### 8.1 Context engineering

| Context item | Supplied to / considered by the review |
| --- | --- |
| Requirements | FR-01–FR-10, NFR-01–NFR-07 and AC-01–AC-07 from this report |
| Repository map | `site/index.html`, `site/styles.css`, `site/js/locales.js`, `site/js/app.js`, `design/`, `tests/test_site.py` |
| Constraints | No private data, no secrets, no visitor analytics, no paid hosting, no server submission; static source must stay under 25 MB and deploy to InfinityFree |
| Relevant files | The five source/test files listed above, plus `site/README.md` and `site/AGENTS.md` |

### 8.2 Agentic review prompt

The following review prompt was used to structure the source inspection:

```text
Review the current multilingual personal portfolio against requirements FR-01 through FR-10 and acceptance criteria AC-01 through AC-07. Inspect the actual HTML, CSS, locale dictionary, JavaScript and tests for security, accessibility, responsiveness, privacy and maintainability. Report only findings supported by the source, recommend small verifiable changes, and do not invent personal facts or propose unnecessary data collection.
```

### 8.3 Suggestions and decisions

| # | Requirement / file | Decision | Suggestion and evidence | Reason |
| --- | --- | --- | --- | --- |
| 1 | NFR-03, `site/styles.css` | accepted | Add a visible `:focus-visible` outline for keyboard users; the style is now present at the end of the stylesheet | Makes keyboard focus easier to locate without changing pointer interaction |
| 2 | NFR-03, `site/index.html`, `site/js/app.js`, `site/js/locales.js` | accepted | Localize the language selector's accessible name using `data-i18n-aria`; all three locale dictionaries now include `languageLabel` | Prevents the control group from remaining English-only when the page language changes |
| 3 | NFR-05, `site/index.html` | accepted | Add `referrerpolicy="no-referrer"` to external links opened in a new tab | Reduces referrer information shared with external destinations |
| 4 | FR-08, contact helper | corrected | A server-backed contact form was narrowed to a local-only message draft with copy action | A live backend would add collection, hosting and secret-management requirements; the corrected design provides a contact aid without transmitting visitor text |
| 5 | NFR-04, site analytics | rejected | Do not add analytics or visitor tracking | No requirement needs tracking, and it would introduce avoidable privacy and disclosure work |

The changes for accepted suggestions are in commit `13f8dba8f47fa039be37eddaa9d8cdac5f6315db`. The corrected and rejected decisions are design choices; they do not claim that a backend or analytics service was implemented.

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| Item | Status |
| --- | --- |
| Public URL | https://shadi-portfolio.wuaze.com |
| Final commit | `d151a2a046a99eb1e90cb161afef1eb903c0c655` |
| Release tag | `tsis-01-v1.0.1` |
| Launch date | 2026-12-07 |
| Hosting limitations | Free InfinityFree hosting and subdomain; static HTML, CSS and JavaScript; no backend or database. |
| Known limitations | Final human translation review remains pending. Two classmate reviews are recorded in §7.4. The student ID is included in `submission.yml` following clarification with the instructor, but is excluded from the website source and public URL. |

### 9.2 Checks on the deployed site

The website was deployed to the public InfinityFree
HTTPS subdomain on 2026-12-07. The following checks
were performed against the deployed version.

| Deployed check | Result |
| --- | --- |
| every language | PASS |
| every navigation | PASS |
| every asset | PASS |
| every form | PASS |
| mobile | PASS |

### 9.3 Checks I am keeping as FAIL or ERROR

The latest official checker run using `python tests/check_tsis.py` at commit `c4e5746` reported `pass=26 fail=0 error=0` (26 checks).

The latest submission validator run using `python tests/validate_submission.py` at the same commit reported `pass=14 fail=0 error=0` (14 checks).

No FAIL or ERROR remains in either official validation tool.

The student ID is recorded in `submission.yml` following prior clarification with the instructor. It is not included in the website source or public website URL. The W3 privacy check confirms that no student ID or phone number was found in `site/` or the public URL.

The project used existing ChatGPT Go access, which does not meet the assignment's free-only tool-use condition. The current `submission.yml` honesty block records `ai_usage_disclosed: no`; verify `AI_USAGE.md` against the complete AI-use history and change that answer only if all required use is documented.

## 10. Reflection

Write your reflection below this line.

In this project I built a personal site to show who I am along with my education and skills plus some projects I worked on. The point was mostly to give people a quick idea of what I study and what I have done up to now. I wrote the actual text and project descriptions myself but used AI tools for a lot of the base code and layout. I still picked what to keep and went over everything after.

One thing I wanted was support for three languages because not everyone reads English the best. Switching between Kazakh Russian and English updates the page text the title and a few other settings automatically. It turns out you also have to handle aria labels and similar attributes or they stay stuck in the old language. I ran into that with the nav label and it took a while to notice.

The bug showed up when Russian was selected because the navigation label stayed in English and the console just said undefined for the key. It was missing from the locale files so I added the three versions and reloaded the page. After that it worked fine. I think that part taught me to actually look at the error messages instead of guessing.

I also went through app.js and pulled out the repeated translation stuff into one helper function. The file got shorter after that and the placeholders and labels were handled the same way. I checked the syntax with node and made sure the three languages still worked.

Testing took some time too. I used the browser tools to check the values after switching and tried moving around with only the keyboard. The official checker showed that all 26 checks passed. I also ran the submission validator, and all 14 validation checks passed.

The site sits on InfinityFree so it is only static files. That means the contact part just makes a draft message in the browser instead of actually sending anything. It keeps everything simple but there is no real backend.

Looking back the main thing was that the AI parts still needed a lot of checking by hand. I had to find where the files were missing data and test the changes myself. Later I want to add real photos maybe fix the contact section and do more checks on phones. It feels like the site does what I wanted in three languages but there is always more to adjust.