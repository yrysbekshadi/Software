(() => {
  const locales = window.PORTFOLIO_LOCALES || {};
  const supported = ["kk", "ru", "en"];
  const buttons = [...document.querySelectorAll("[data-lang]")];
  const menu = document.getElementById("menu");
  const nav = document.getElementById("nav");
  const form = document.getElementById("briefForm");
  const topic = document.getElementById("topic");
  const details = document.getElementById("details");
  const error = document.getElementById("formError");
  const result = document.getElementById("draftResult");
  const output = document.getElementById("draftText");
  const copy = document.getElementById("copyDraft");
  const copyStatus = document.getElementById("copyStatus");
  let current = "kk";

  function getSavedLanguage() {
    try {
      const saved = localStorage.getItem("portfolio-language");
      return supported.includes(saved) ? saved : "kk";
    } catch (_) {
      return "kk";
    }
  }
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
  function setLanguage(code) {
    if (!supported.includes(code) || !locales[code]) return;
    const t = locales[code];
    current = code;
    document.documentElement.lang = code;
    document.title = t.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = t.description;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(t, key)) node.textContent = t[key];
    });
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
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.lang === code)));
    try { localStorage.setItem("portfolio-language", code); } catch (_) { /* storage is optional */ }
    error.textContent = "";
    copyStatus.textContent = "";
    if (!result.hidden) result.hidden = true;
  }
  buttons.forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.lang)));
  menu.addEventListener("click", () => {
    const expanded = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("open", !expanded);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
      menu.focus();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const t = locales[current];
    if (!topic.value) {
      error.textContent = t.formErrorTopic;
      topic.focus();
      return;
    }
    if (details.value.trim().length < 12) {
      error.textContent = t.formErrorDetails;
      details.focus();
      return;
    }
    error.textContent = "";
    const subject = topic.options[topic.selectedIndex].textContent;
    output.textContent = subject + "\n\n" + details.value.trim();
    result.hidden = false;
    copyStatus.textContent = "";
  });
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(output.textContent);
      copyStatus.textContent = locales[current].copyDone;
    } catch (_) {
      copyStatus.textContent = locales[current].copyFail;
      const range = document.createRange();
      range.selectNodeContents(output);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
  });
  setLanguage(getSavedLanguage());
})();