# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** To be completed by the author
**Group:** To be completed by the author
**Date:** 2026-12-06

> **CP1 working draft.** Sections 2–3 below are an AI-assisted starting point based on the assignment README. The author must check every assumption, make the privacy choices personally, and rewrite the requirements and decisions in their own words before treating CP1 as final. No website content has been approved for publication yet.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (free) | Not selected at CP1 |
| Assistant (tool) | ChatGPT |
| Exact model | GPT-6 |
| Stack | Not selected at CP1 |
| Languages of the site | Kazakh, Russian and English (required target) |
| Hosting | InfinityFree free subdomain over HTTPS (not created yet) |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

> Proposed scope for review; not a statement of verified personal facts or final author decisions.

| | |
| --- | --- |
| Target audience | Visitors interested in the author's development work: classmates, instructors, internship recruiters and potential project collaborators. |
| User goals | Understand the author's professional interests; review selected skills and real projects; find an author-approved public contact route; use the website in Kazakh, Russian or English. |
| Scope | A responsive personal portfolio with an introduction, short biography, approved education details, skills, selected real projects, optional interests, a safe contact link and a short privacy note. Essential content will be available in all three required languages. |
| Constraints | Use free tools, free tokens, free InfinityFree hosting and a free subdomain; support desktop and mobile; keep released source in `tsis-01/site/`; keep the site below 25 MB; never expose prohibited personal data or credentials; create an original design rather than copying another student's site. |
| Risks | Oversharing; AI-generated false claims; mistranslations; assets with unclear licences; account or credential exposure; hosting or time constraints. |
| Exclusions | Student ID, home address, phone number, grades, private documents and credentials; other people's details or photos without permission; authentication, database, analytics or a data-collecting form unless a real need and secure implementation are established. |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The home page shall present the author's approved display name, a concise study or professional focus, and a short introduction. |
| FR-02 | The site shall provide navigation to the main portfolio sections: About, Education, Skills, Projects and Contact. |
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
| CP1 Requirements | 2026-12-06 | PENDING — update after the first CP1 commit | Asked for help starting TSIS #01 and confirmed this repository | Added a proposed requirements baseline, FR/NFR, user stories, Given/When/Then criteria, two-iteration backlog and initial content/privacy inventory. Author review and rewrite remain required. |
| CP2 Design | not started | not started | — | Not completed. |
| CP3 Prototype | not started | not started | — | Not completed. |
| CP4 Quality | not started | not started | — | Not completed. |
| CP5 Launch | not started | not started | — | Not completed. |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

The rows below are proposed content items. Language content does not exist yet; the author must approve each item before publication.

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Introduction and About text | planned | planned | planned | Author supplies and verifies facts; owner: author | Original text; author approval required |
| Education details | planned | planned | planned | Author's confirmed education information; owner: author | Publish only institution/programme details the author approves |
| Skills list | planned | planned | planned | Author's own verified skills; owner: author | Include only skills the author can explain and demonstrate |
| Project descriptions and links | planned | planned | planned | Author's real repositories and project notes; owner: author | Original descriptions; project code and third-party assets retain their own licences |
| Interests / extracurricular activities (optional) | planned | planned | planned | Author chooses what to share; owner: author | Author approval required |
| Contact link | n/a | n/a | n/a | Candidate: author's own public professional profile; exact URL not selected | Use only an account controlled by the author |
| Icons / visual assets | n/a | n/a | n/a | Prefer CSS-made shapes or a documented icon library | Record exact library and licence before use |
| Profile photograph | n/a | n/a | n/a | No photograph planned for the first version | Omitted unless the author later chooses and approves one |
| Privacy note | planned | planned | planned | Written after the site's actual data practices are known; owner: author | Original text |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. These are proposed classifications and require the author's approval.

| Detail | Decision | Why |
| --- | --- | --- |
| Preferred display name | public — pending author approval | Publish only the display form the author explicitly chooses. |
| Education / study focus | public — pending author approval | Publish only verified details the author is comfortable sharing; no student ID or grades. |
| Skills | public — pending verification | Include only technologies the author can explain and demonstrate. |
| Project descriptions and links | public — pending approval | Include only real projects and accurately describe the author's contribution. |
| Interests / hobbies | public — optional | Publish only interests the author deliberately chooses to share. |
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

**Not selected yet.** A link to an author-owned public professional profile (for example, GitHub or LinkedIn) is a proposed option because it avoids exposing a phone number, home address or private e-mail. The author must choose and verify the exact URL. The initial plan is not to collect visitor data and not to add a contact form or backend.

---

## 4. Task 3 — software design and UML

Not started — CP2. Keep the required sitemap, wireframes, two editable UML sources, architecture, design trade-offs and licence inventory here and in `design/`.

### 4.1 Sitemap and wireframes

### 4.2 Diagrams

### 4.3 Architecture

### 4.4 Design decisions

### 4.5 Reused components

---

## 5. Task 4 — vibe-coded implementation

Not started — CP3. Preserve the exact first prompt and first usable output unchanged.

### 5.1 The first version

### 5.2 Clean-up of the generated code

---

## 6. Task 5 — the three-language experience

Not started — CP4.

### 6.1 Essential elements in every language

### 6.2 Review and encoding

---

## 7. Task 6 — testing, security and quality

Not started — CP4.

### 7.1 Traceability

### 7.2 Executed tests

### 7.3 Automated checks

### 7.4 Manual user test

### 7.5 Security and dependability

---

## 8. Task 7 — AI workflow and agentic review

Not started — CP4. Record exact prompts and complete responses in `ai-evidence.md`; do not reconstruct or invent past exchanges.

### 8.1 Context engineering

### 8.2 The agentic review

### 8.3 Suggestions and decisions

---

## 9. Task 8 — deployment and launch

Not started — CP5.

### 9.1 Launch record

### 9.2 Checks on the deployed site

### 9.3 Checks I am keeping as FAIL or ERROR

---

## 10. Reflection

Not started — CP5. This 400–600-word reflection must be written by the author, without the assistant.
