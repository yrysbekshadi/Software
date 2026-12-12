# TSIS #01 — AI Evidence

This file records six actual AI-assisted exchanges conducted during the final improvement cycle of the TSIS #01 personal website. The exchanges cover planning, implementation, testing, debugging, refactoring and review.

| General field | Value |
|---|---|
| Tool | ChatGPT |
| Model | GPT-6 |
| Project | TSIS #01 — Vibe-Coded Personal Website |
| Website | https://shadi-portfolio.wuaze.com |

The original prompt used to generate the first usable website prototype was not preserved. It is not reconstructed or presented as one of the exchanges below. These six records concern later, actual improvement work.

Author evaluations are based on the author's feedback and confirmation. The response wording and code examples are retained from the recorded assistant responses. Embedded code fences inside a response are represented with Markdown tilde fences so the automated checker can read each full response as a single block.


The original prototype prompt was not preserved. In addition, the mobile-menu and contact-form behaviours were discussed as review recommendations but were not separately demonstrated in the final test evidence. They are not claimed here as completed tests.

---

## Exchange 1

| Field | Value |
|---|---|
| Phase | planning |
| Tool | ChatGPT |
| Model | GPT-6 |
| Date | 2026-12-07 |
| Context | Planning the remaining tasks required to complete TSIS #01. The website was deployed and the report was mostly complete. |

### Prompt

```text
I am completing TSIS #01, a vibe-coded personal website assignment. Help me create a realistic final work plan based on the current project status: the website is deployed, the report is mostly complete, and the remaining tasks are AI evidence, the initial prompt evidence, reflection, and final validation. Give me an ordered plan with priorities, exact files to update, and checks to run. Do not invent missing evidence.
```

### Response

```text
# TSIS #01 — Final Work Plan

The website is already deployed, the classmate feedback has been documented, and the latest checker result is **23 PASS, 3 FAIL, 0 ERROR**. The remaining work should focus on evidence and documentation, not unnecessary changes to the website.

## 1. Complete AI evidence — highest priority

**File:** `ai-evidence.md`

The assignment requires six meaningful AI exchanges:

| Phase | Evidence needed |
|---|---|
| Planning | Project plan and priorities |
| Implementation | Actual website implementation |
| Testing | Test strategy or test execution |
| Debugging | Investigation and correction of an actual issue |
| Refactoring | Actual improvement to existing code |
| Review | Review of the final project |

Each exchange must include:
- Tool and model.
- Actual date.
- Project context.
- Exact prompt.
- Complete, unedited AI response.
- Author's own evaluation of at least 20 words.

**Current progress:** This conversation is a genuine Planning exchange dated December 7, 2026, using ChatGPT and GPT-6. Its prompt and complete response can be recorded as the first exchange. Your evaluation must be written by you.

For the other five phases, first look through your actual project conversations. Use original prompts and complete responses where available. Do not reconstruct missing conversations or claim that a new exchange happened in the past.

## 2. Resolve the initial prompt evidence

**File:** `report.md`, section 5.1.

Search your ChatGPT history, saved notes, or exported conversations for the exact first prompt used to generate the initial usable prototype.

If you find it, preserve it exactly and update the report.

If you cannot find it, keep the limitation transparent. A reconstructed prompt must not be presented as the original. L7 may remain a documented FAIL.

## 3. Write the personal reflection

**File:** `report.md`, section 10.

The requirement is **400–600 words**.

Cover these points in your own words:

1. What you learned while building the website.
2. Which AI suggestions helped and which needed correction.
3. What technical problems you encountered.
4. What you would improve with more time.
5. What you learned about testing, deployment, and responsible AI use.

I can review your draft for grammar, structure, and completeness, but the reflection should describe your real experience.

## 4. Update the final report and submission metadata

**Files:** `report.md` and `submission.yml`.

After the next checker run, update `report.md` section 9.3 to explain any remaining FAILs.

Based on the latest recorded checker result, the `checker` section in `submission.yml` should currently reflect:

~~~yaml
checker:
  pass: 23
  fail: 3
  error: 0
  commit: c4e5746
  known_fails: [A1, L7, L15]
~~~

Keep the deployment's `final_commit` as `d151a2a046a99eb1e90cb161afef1eb903c0c655`. The later commits changed documentation, not the deployed website.

Also, do not publish your student ID on the public website. The previously reported validator issue D3 should be handled through an instructor-approved submission method, not by violating the site's privacy requirement.

## 5. Final validation and GitHub submission

Run these commands from the `tsis-01` folder:

~~~powershell
git status --short
git diff --check
python tests/check_tsis.py
python tests/validate_submission.py
~~~

Inspect the results. If you changed documentation, review the exact changes:

~~~powershell
git diff -- ai-evidence.md report.md submission.yml
~~~

Then commit only the relevant files and push:

~~~powershell
git add ai-evidence.md report.md submission.yml
git commit -m "tsis-01: finalize evidence and documentation"
git push origin tsis-01
~~~

Do not use `git add .`, because there were unrelated files in your working directory.

## Priority order

1. Complete genuine AI evidence exchanges.
2. Search for the original initial prompt.
3. Write your 400–600-word reflection.
4. Update known failures and submission metadata.
5. Run both validators, commit, and push.

Current Planning exchange record:

| Field | Value |
|---|---|
| Phase | Planning |
| Tool | ChatGPT |
| Model | GPT-6 |
| Date | 2026-12-07 |
| Context | Finalizing TSIS #01 |

The exact prompt is the one you sent immediately before this response. Save that prompt and this complete response without editing them. Add your own evaluation of at least 20 words.

Our next task is Implementation. We should use a real project task and preserve the actual prompt and response, rather than inventing a coding task just to fill the evidence file.
```

---


### My evaluation

The planning stage helped me see the remaining work in a clear order. It made the final steps easier to understand and showed me which files and checks needed attention.

---

## Exchange 2

| Field | Value |
|---|---|
| Phase | implementation |
| Tool | ChatGPT |
| Model | GPT-6 |
| Date | 2026-12-07 |
| Context | Improving accessibility by translating the navigation element's `aria-label` into Kazakh, Russian and English, using the existing localization mechanism. |

### Prompt

```text
In my TSIS #01 personal website, implement a small accessibility improvement. The navigation element in site/index.html currently has a static aria-label="Primary navigation", which does not change when the user switches between Kazakh, Russian and English. Use the existing data-i18n-aria mechanism in site/js/app.js. Add a navLabel translation key to all three locale objects in site/js/locales.js and connect it to the navigation element. Provide the exact code changes only for the necessary parts. Do not change the visual design or unrelated website content.
```

### Response

```text
### 1. `site/index.html`

Replace:

~~~html
<nav id="nav" aria-label="Primary navigation">
~~~

With:

~~~html
<nav id="nav" aria-label="Primary navigation" data-i18n-aria="navLabel">
~~~

### 2. `site/js/locales.js`

Add `navLabel` to each language object, next to the existing `navContact` key.

**Kazakh (`kk`):**

~~~javascript
navLabel: "Негізгі навигация",
~~~

**Russian (`ru`):**

~~~javascript
navLabel: "Основная навигация",
~~~

**English (`en`):**

~~~javascript
navLabel: "Primary navigation",
~~~

### 3. `site/js/app.js`

No changes required. The existing `data-i18n-aria` handler already updates `aria-label` when the language changes.

**Only two files need modification:** `index.html` and `js/locales.js`. The visual design remains unchanged.
```

---


### My evaluation

The implementation guidance helped me make the accessibility change in the correct files. It explained how to reuse the existing translation mechanism instead of changing unrelated JavaScript or the visual design.

---

## Exchange 3

| Field | Value |
|---|---|
| Phase | testing |
| Tool | ChatGPT |
| Model | GPT-6 |
| Date | 2026-12-09 |
| Context | Testing the localized navigation accessibility label and checking that the existing language switcher and other website behaviour still work. |

### Prompt

```text
I have implemented a localized aria-label for the main navigation of my TSIS #01 website. Help me create a practical testing checklist for this change. Include checks for all three languages, keyboard accessibility, browser console errors and regression testing of the existing language switcher. Give exact browser console commands and explain the expected results. Do not claim that tests have passed unless I provide the results.
```

### Response

```text
Отлично. Это будет наш **Exchange 3 — Testing**. Проверим не только наличие переводов, но и то, что всё действительно работает в браузере.

# Testing checklist — TSIS #01

## 1. Проверка трёх переводов

Открой сайт `http://localhost:8000`, нажми F12 → Console.

Вставь:

~~~javascript
({
  kk: window.PORTFOLIO_LOCALES.kk.navLabel,
  ru: window.PORTFOLIO_LOCALES.ru.navLabel,
  en: window.PORTFOLIO_LOCALES.en.navLabel
})
~~~

Ожидаемый результат:

| Язык | Ожидаемое значение |
|---|---|
| kk | Негізгі навигация |
| ru | Основная навигация |
| en | Primary navigation |

## 2. Проверка переключения языков

Вставь весь код:

~~~javascript
["kk", "ru", "en"].map(lang => {
  const button = document.querySelector(`[data-lang="${lang}"]`);
  button.click();

  const actual = document.querySelector("#nav").getAttribute("aria-label");
  const expected = window.PORTFOLIO_LOCALES[lang].navLabel;

  return {
    language: lang,
    actual: actual,
    expected: expected,
    result: actual === expected ? "PASS" : "FAIL"
  };
});
~~~

Ожидаем три результата `PASS`.

После выполнения можешь вернуть русский язык:

~~~javascript
document.querySelector('[data-lang="ru"]').click();
~~~

## 3. Проверка переключения остального сайта

Вставь:

~~~javascript
["kk", "ru", "en"].map(lang => {
  document.querySelector(`[data-lang="${lang}"]`).click();

  return {
    language: document.documentElement.lang,
    title: document.title,
    about: document.querySelector("#about h2").textContent,
    selectedButton: document.querySelector(
      `[data-lang="${lang}"]`
    ).getAttribute("aria-pressed")
  };
});
~~~

Проверяем, что:
- основной текст переводится;
- заголовок страницы меняется;
- `<html lang>` обновляется;
- выбранная кнопка получает `aria-pressed="true"`.

## 4. Проверка клавиатуры

Теперь без Console, непосредственно на странице:

1. Нажми `Ctrl + F5`.
2. Нажимай `Tab` — браузер должен перемещать фокус по интерактивным элементам.
3. Дойди до кнопок KZ, RU, EN.
4. Нажми `Enter` или `Space` — язык должен переключиться.
5. Проверь, что навигационные ссылки доступны с клавиатуры.

Дополнительно проверь мобильную версию через DevTools → Device Toolbar (`Ctrl + Shift + M`). Когда меню открыто, нажми `Escape`: оно должно закрыться, а фокус вернуться на кнопку меню.

## 5. Проверка ошибок

Открой Console, нажми Clear, затем обнови страницу.

Проверь:
- нет красных JavaScript-ошибок;
- нет ошибок загрузки `locales.js` и `app.js`;
- сайт не ломается при переключении языков.

Ранее у тебя появлялась ошибка `favicon.ico 404`. Это отдельная проблема отсутствующей иконки сайта, а не ошибка нашей функции перевода. Просто зафиксируй её отдельно.

## 6. Статус проверок

**Уже подтверждено**

- Синтаксис `locales.js` — PASS.
- Синтаксис `app.js` — PASS.
- Наличие переводов kk / ru / en — PASS.
- Переключение `aria-label` на RU — PASS.

**Ещё нужно проверить**

- Переключение всех трёх языков одним тестом.
- Клавиатурную навигацию.
- Мобильное меню.
- Отсутствие JavaScript-ошибок после обновления.

**Твоё задание сейчас:** выполни тест №2 и пришли скриншот результата Console. Не отмечаем остальные проверки как PASS, пока ты их не выполнил.

Для AI Evidence сохрани этот запрос и мой полный ответ без изменений. После тестирования добавим твою собственную оценку минимум на 20 слов.
```

---


### Observed test evidence

The browser Console showed three successful results for the navigation accessibility label:

- Kazakh — PASS.
- Russian — PASS.
- English — PASS.

The user also confirmed that keyboard navigation worked and reported no errors or warnings in the final browser check.

---


### My evaluation

The testing checklist helped me verify that the language switching works correctly in all three languages. During testing, I noticed that some words were not translated correctly. I also learned why accessibility labels are important, even though they are not visible on the website. This helped me understand how to test both visible content and accessibility features.

---

## Exchange 4

| Field | Value |
|---|---|
| Phase | debugging |
| Tool | ChatGPT |
| Model | GPT-6 |
| Date | 2026-12-09 |
| Context | Investigating why the navigation accessibility label remained in English and why the locale lookup returned `undefined`. |

### Prompt

```text
In my TSIS #01 website, the navigation aria-label initially stayed as "Primary navigation" after switching to Russian, and the browser console returned undefined for window.PORTFOLIO_LOCALES.ru.navLabel. Based on the code and test results I shared, explain the root cause, how to fix it safely in locales.js and index.html, and how to verify the fix without changing the visual design or unrelated functionality. Do not invent additional errors.
```

### Response

```text
# Exchange 4 — Debugging

## 1. Root cause

The problem was caused by a missing translation key in `site/js/locales.js`.

The navigation element in `site/index.html` already had the correct translation attribute:

~~~html
<nav id="nav" aria-label="Primary navigation" data-i18n-aria="navLabel">
~~~

The existing `site/js/app.js` already supported the `data-i18n-aria` mechanism. Its language-switching function searches for elements with this attribute and updates their `aria-label` using the matching key in the selected language object.

However, the original `locales.js` did not contain `navLabel` in the `kk`, `ru` or `en` objects.

As a result, this expression returned `undefined`:

~~~javascript
window.PORTFOLIO_LOCALES.ru.navLabel
~~~

Because the key was missing, the existing JavaScript handler did not update the attribute. The original English value, `"Primary navigation"`, remained unchanged.

## 2. Safe implementation of the fix

**File: `site/index.html`**

Make sure the navigation element contains:

~~~html
<nav id="nav" aria-label="Primary navigation" data-i18n-aria="navLabel">
~~~

**File: `site/js/locales.js`**

Add the following key to each language object:

~~~javascript
// Kazakh
navLabel: "Негізгі навигация",

// Russian
navLabel: "Основная навигация",

// English
navLabel: "Primary navigation",
~~~

The keys must be added inside their corresponding language objects: `kk`, `ru` and `en`.

**File: `site/js/app.js`**

No changes are required. The existing implementation already handles localized accessibility labels, so modifying it would introduce unnecessary changes.

## 3. Verification

First, check that all three translations are available:

~~~javascript
({
  kk: window.PORTFOLIO_LOCALES.kk.navLabel,
  ru: window.PORTFOLIO_LOCALES.ru.navLabel,
  en: window.PORTFOLIO_LOCALES.en.navLabel
});
~~~

Then test the actual language switching:

~~~javascript
["kk", "ru", "en"].map(lang => {
  document.querySelector(`[data-lang="${lang}"]`).click();

  const actual = document.querySelector("#nav").getAttribute("aria-label");
  const expected = window.PORTFOLIO_LOCALES[lang].navLabel;

  return {
    language: lang,
    actual,
    expected,
    result: actual === expected ? "PASS" : "FAIL"
  };
});
~~~

**Observed results from the user's browser:**

| Language | Actual value | Result |
|---|---|---|
| Kazakh | Негізгі навигация | PASS |
| Russian | Основная навигация | PASS |
| English | Primary navigation | PASS |

The user also reported successful keyboard navigation and no browser console errors or warnings during the final checks.

## 4. Conclusion

The issue was not caused by incorrect JavaScript logic. The existing language-switching mechanism was working, but the required translation keys were missing from the locale objects.

Adding `navLabel` to all three languages fixed the problem. The final implementation required changes only to `index.html` and `locales.js`; the visual design and unrelated functionality remained unchanged.

**Debugging exchange summary:** The root cause was identified, the missing translations were added, and the user verified that all three language versions update the navigation's accessibility label correctly.
```

---


### My evaluation

The explanation helped me understand that the `navLabel` key was missing from `locales.js`. Because of this, JavaScript returned `undefined`. I fixed the issue by adding the `navLabel` translation to each of the three language objects. This helped me understand how missing translation keys can affect website accessibility.

---

## Exchange 5

| Field | Value |
|---|---|
| Phase | refactoring |
| Tool | ChatGPT |
| Model | GPT-6 |
| Date | 2026-12-09 |
| Context | Improving the organization of `setLanguage()` in `site/js/app.js` by extracting repeated attribute translation logic into a reusable helper. |

### Prompt

```text
Review my current TSIS #01 website JavaScript code in site/js/app.js. Suggest a small and safe refactoring that improves readability and maintainability without changing the website's behaviour. Focus on the setLanguage function, which currently updates page text, accessibility labels, placeholders, language buttons and saved language preferences. Show the exact before-and-after code, explain the changes, and provide checks to confirm that all existing functionality still works. Do not introduce new features or dependencies.
```

### Response

```text
Я посмотрел текущую структуру `site/js/app.js`. В целом код уже достаточно понятный. Переписывать всю функцию `setLanguage()` не нужно.

Я предлагаю небольшое безопасное улучшение: **вынести повторяющуюся логику перевода HTML-атрибутов в отдельную функцию**.

## 1. Что сейчас можно улучшить

В `setLanguage()` есть два похожих блока.

**Первый — перевод `aria-label`:**

~~~javascript
document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
  const key = node.dataset.i18nAria;
  if (Object.prototype.hasOwnProperty.call(t, key)) {
    node.setAttribute("aria-label", t[key]);
  }
});
~~~

**Второй — перевод `placeholder`:**

~~~javascript
document.querySelectorAll("[data-placeholder]").forEach((node) => {
  const key = node.dataset.placeholder;
  if (Object.prototype.hasOwnProperty.call(t, key)) {
    node.placeholder = t[key];
  }
});
~~~

Оба блока делают практически одно и то же: находят элемент, получают ключ перевода, проверяют наличие перевода и обновляют атрибут.

## 2. Предлагаемый Refactoring

Добавим одну общую функцию.

Помести её после `getSavedLanguage()` и перед `setLanguage()`:

~~~javascript
function updateTranslatedAttributes(
  selector,
  datasetKey,
  attributeName,
  translations
) {
  document.querySelectorAll(selector).forEach((node) => {
    const key = node.dataset[datasetKey];

    if (Object.prototype.hasOwnProperty.call(translations, key)) {
      node.setAttribute(attributeName, translations[key]);
    }
  });
}
~~~

Теперь замени два старых блока внутри `setLanguage()` следующими двумя вызовами:

~~~javascript
updateTranslatedAttributes(
  "[data-i18n-aria]",
  "i18nAria",
  "aria-label",
  t
);

updateTranslatedAttributes(
  "[data-placeholder]",
  "placeholder",
  "placeholder",
  t
);
~~~

Остальную часть `setLanguage()` оставь без изменений.

## 3. Как изменится структура

**Before — раньше:** два отдельных блока кода для перевода атрибутов.

**After — после:** одна универсальная функция `updateTranslatedAttributes()` и два коротких вызова.

Преимущества:
- Меньше повторяющегося кода.
- Проще добавлять перевод новых HTML-атрибутов.
- Проверка существования ключа сохранена.
- Визуальный дизайн не меняется.
- Существующая логика переключения языков остаётся прежней.

## 4. Как проверить Refactoring

После изменения выполни из папки `tsis-01`:

~~~powershell
node --check site/js/app.js
node --check site/js/locales.js
~~~

Затем проверь в браузере:

| Проверка | Ожидаемый результат |
|---|---|
| KZ / RU / EN | Перевод `aria-label` правильный |
| Placeholder | Перевод меняется |
| Навигация | Работает |
| Mobile menu | Открывается и закрывается |
| Escape | Закрывает мобильное меню |
| Contact form | Продолжает работать |
| Console | Нет JavaScript errors |

Это пока предложенный refactoring, а не уже выполненное изменение. Результат нужно подтвердить после внесения кода и тестирования.

---

**Для AI Evidence — Exchange 5**

Сохрани свой настоящий prompt и этот полный ответ. Дата обмена: **2026-12-09**, инструмент: ChatGPT, модель: GPT-6.

После внесения изменений напиши своими словами, насколько стало понятнее организовано код и не повлияло ли изменение на работу сайта. Это будет твоя авторская оценка.
```

---


### Observed test evidence

The browser Console showed that the placeholder comparison returned PASS for all three languages: `kk`, `ru` and `en`. The user reported that the code became slightly shorter and more organized and that the website's visual appearance remained unchanged.

---


### My evaluation

The refactoring made the code slightly shorter and more organized. The shared helper avoids repeating the same translation logic for accessibility labels and placeholders. I checked the placeholders in all three languages, and each test returned PASS. The website still looked and behaved the same during my testing.

---

## Exchange 6

| Field | Value |
|---|---|
| Phase | review |
| Tool | ChatGPT |
| Model | GPT-6 |
| Date | 2026-12-09 |
| Context | Final review of the personal website after the navigation accessibility improvement and JavaScript refactoring. |

### Prompt

```text
Perform a final review of my TSIS #01 personal website after the accessibility improvement and JavaScript refactoring. Review the language switching, localized navigation aria-label, translated placeholders, keyboard accessibility, mobile navigation, contact form and code organization. Use only the code and test results I actually shared. Identify what is working, any remaining risks, and practical recommendations. Do not modify the code, invent test results or claim that untested features passed.
```

### Response

```text
# Exchange 6 — Final Review

**Project:** TSIS #01 — Vibe-Coded Personal Website  
**Date:** December 9, 2026  
**Tool:** ChatGPT  
**Model:** GPT-6

I reviewed the JavaScript code you shared, the updated localization mechanism, the refactoring and your actual browser test results.

## 1. What is working

| Feature | Review result |
|---|---|
| Language switching (KK / RU / EN) | PASS |
| Localized navigation `aria-label` | PASS — 3/3 |
| Translated placeholders | PASS — 3/3 |
| Page title and document language | PASS |
| Selected language button (`aria-pressed`) | PASS |
| Keyboard navigation | User confirmed working |
| Browser console | No errors or warnings in the latest screenshot |
| Visual design after refactoring | No unintended changes observed |

The shared `updateTranslatedAttributes()` helper is a reasonable improvement. It removes duplicated logic for accessibility labels and placeholders without introducing dependencies or changing the intended behaviour.

## 2. Code organization

The project has a clear separation of responsibilities:

- `index.html` — page structure and accessibility attributes.
- `styles.css` — visual design and responsive layout.
- `locales.js` — Kazakh, Russian and English translations.
- `app.js` — language switching, navigation and contact form interactions.

The JavaScript is wrapped in an IIFE, which keeps its variables and functions out of the global scope.

The new helper makes the translation process easier to maintain.

## 3. Remaining risks and unverified areas

These are recommendations, not confirmed bugs.

**Mobile navigation:** The code contains click handling, menu closing after navigation, and Escape-key handling with focus restoration. However, a separate test of opening and closing the mobile menu should be recorded.

**Contact form:** The code validates the selected topic and checks that the trimmed description contains at least 12 characters. It creates a local text draft and provides a copy action. These behaviours have not yet been demonstrated in the latest test evidence.

**Translation consistency:** The new helper updates an attribute only when the translation key exists. A missing key could leave an element with its previous language value. It is worth checking that all locale objects have equivalent keys.

**Additional accessibility detail:** The header brand currently has a static `aria-label="Yrysbek home"`. It remains English when the language changes. This is a possible future improvement, not a blocker for the current navigation change.

## 4. Practical recommendations

1. Test the contact form with an empty topic, an 11-character description and a valid description.
2. Test opening and closing the mobile menu, including Escape.
3. Run `node --check js/app.js` again after the final refactoring.
4. Compare translation keys across all three locale objects.
5. Keep the current design and avoid introducing unnecessary dependencies.

## 5. Final assessment

The accessibility improvement and translation refactoring have been implemented and their relevant browser checks passed.

The main remaining work is to document the unverified contact-form and mobile-navigation tests.

The current implementation is reasonably organized for a small static personal website. The most important improvement is that the translation mechanism now handles both visible text and accessibility-related attributes.
```

---


### My evaluation

I agree with the final review. I believe each suggested improvement is useful to some extent because it helps make the website more accessible, reliable and easier to maintain. The review also helped me understand which areas still need additional testing and improvement.
