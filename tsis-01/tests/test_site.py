"""Static acceptance checks for the TSIS portfolio.

Run from the tsis-01 directory: python tests/test_site.py
These tests inspect source structure; they do not replace manual browser checks.
"""
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
HTML = (SITE / "index.html").read_text(encoding="utf-8")
CSS = (SITE / "styles.css").read_text(encoding="utf-8")
APP = (SITE / "js" / "app.js").read_text(encoding="utf-8")
LOCALES = (SITE / "js" / "locales.js").read_text(encoding="utf-8")
REPORT = (ROOT / "report.md").read_text(encoding="utf-8")


class PortfolioAcceptanceTests(unittest.TestCase):
    # Navigation
    def test_01_primary_sections_exist(self):
        ids = set(re.findall('id="([^"]+)"', HTML))
        for section in ("home", "about", "education", "skills", "projects", "contact"):
            self.assertIn(section, ids)

    def test_02_navigation_links_resolve(self):
        ids = set(re.findall('id="([^"]+)"', HTML))
        hrefs = re.findall('href="#([^"]+)"', HTML)
        self.assertTrue(hrefs)
        self.assertTrue(all(target in ids for target in hrefs))

    # Language switching
    def test_03_three_language_controls_exist(self):
        langs = set(re.findall('data-lang="(.*?)"', HTML))
        self.assertEqual(langs, {"kk", "ru", "en"})

    def test_04_locale_dictionaries_have_matching_keys(self):
        sections = {}
        for code, next_code in (("kk", "ru"), ("ru", "en")):
            pattern = code + r":\s*\{(.*?)\n\},\s*" + next_code + r":"
            match = re.search(pattern, LOCALES, re.S)
            self.assertIsNotNone(match, "Missing locale " + code)
            keys = re.findall(r"(?:^|,)\s*([A-Za-z][A-Za-z0-9]*):", match.group(1))
            sections[code] = set(keys)
        match = re.search(r"en:\s*\{(.*?)\n\}\s*\n\};", LOCALES, re.S)
        self.assertIsNotNone(match, "Missing en locale")
        sections["en"] = set(re.findall(r"(?:^|,)\s*([A-Za-z][A-Za-z0-9]*):", match.group(1)))
        self.assertEqual(sections["kk"], sections["ru"])
        self.assertEqual(sections["ru"], sections["en"])

    # Responsive layout
    def test_05_mobile_and_tablet_breakpoints_exist(self):
        self.assertIn("@media(max-width:900px)", CSS)
        self.assertIn("@media(max-width:640px)", CSS)

    # Links
    def test_06_external_links_use_safe_rel(self):
        links = re.findall(r'<a\b([^>]*href="https?://[^"]+"[^>]*)>', HTML, re.I)
        self.assertTrue(links)
        for attrs in links:
            self.assertIn('target="_blank"', attrs)
            self.assertIn('rel="noopener noreferrer"', attrs)
            self.assertIn('referrerpolicy="no-referrer"', attrs)

    # Forms
    def test_07_message_form_has_required_fields(self):
        self.assertIn('id="briefForm"', HTML)
        self.assertIn('<select id="topic" required>', HTML)
        self.assertIn('minlength="12" maxlength="500" required', HTML)

    def test_08_form_is_local_only_and_prevented(self):
        self.assertIn("event.preventDefault()", APP)
        self.assertIn("output.textContent", APP)
        self.assertNotIn("action=", HTML)
        self.assertNotIn("fetch(", APP)
        self.assertNotIn("XMLHttpRequest", APP)

    # Accessibility
    def test_09_form_labels_and_live_errors_exist(self):
        self.assertIn('for="topic"', HTML)
        self.assertIn('for="details"', HTML)
        self.assertIn('role="alert" aria-live="polite"', HTML)
        self.assertIn('role="status" aria-live="polite"', HTML)

    def test_10_menu_has_accessible_state_and_focus_is_not_removed(self):
        self.assertIn('aria-expanded="false"', HTML)
        self.assertIn('aria-controls="nav"', HTML)
        self.assertNotIn("outline:none", CSS)

    # Browser compatibility
    def test_11_no_external_runtime_dependencies(self):
        self.assertNotIn("cdn.", HTML.lower())
        self.assertNotIn("https://fonts.googleapis.com", HTML)
        self.assertIn('charset="utf-8"', HTML)

    # Error handling
    def test_12_optional_browser_apis_fail_safely(self):
        self.assertGreaterEqual(APP.count("catch (_)"), 3)
        self.assertIn('document.addEventListener("keydown"', APP)
        self.assertIn('event.key === "Escape"', APP)

    def test_13_language_group_has_localized_accessible_name(self):
        self.assertIn('data-i18n-aria="languageLabel"', HTML)
        self.assertIn('data-i18n-aria', APP)
        for translation in ("Тіл", "Язык", "Language"):
            self.assertIn('languageLabel:"' + translation + '"', LOCALES)

    def test_14_keyboard_focus_and_referrer_policy_are_explicit(self):
        self.assertIn(':focus-visible{outline:3px solid var(--orange)', CSS)
        links = re.findall(r'<a\b([^>]*href="https?://[^"]+"[^>]*)>', HTML, re.I)
        self.assertTrue(links)
        for attrs in links:
            self.assertIn('referrerpolicy="no-referrer"', attrs)

    def test_15_public_content_avoids_location_and_uses_verified_project_paths(self):
        self.assertNotIn("ALMATY / 2026", HTML)
        self.assertIn('data-i18n="heroMeta"', HTML)
        self.assertIn("Software/tree/sis-04/sis-04/app", HTML)
        self.assertIn("Software/tree/sis-05/sis-05/project", HTML)
        self.assertIn("Data-Mining/tree/part3/notebooks/airline_satisfaction.ipynb", HTML)

    def test_16_tag_labels_have_all_three_locale_keys(self):
        for key in ("tagTesting", "tagValidation", "tagTests", "tagDataMining", "tagVisualisation"):
            self.assertIn(key + ":", LOCALES)
            self.assertIn('data-i18n="' + key + '"', HTML)

    # Deployed-site check: expected to fail until CP5 hosting is completed.
    def test_15_deployed_https_url_recorded(self):
        if "### 9.1" not in REPORT or "### 9.2" not in REPORT:
            self.fail("Launch record headings are incomplete")
        section = REPORT.split("### 9.1", 1)[1].split("### 9.2", 1)[0]
        self.assertRegex(section, r"https://[^\s)]+", "No deployed HTTPS URL recorded in report.md §9.1")


if __name__ == "__main__":
    unittest.main(verbosity=2)
