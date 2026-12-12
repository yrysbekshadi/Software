"""Static acceptance checks for the TSIS personal website.
Run from the tsis-01 directory: python tests/test_site.py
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


class PersonalWebsiteTests(unittest.TestCase):
    def test_01_required_sections_exist(self):
        ids = set(re.findall(r'id="([^"]+)"', HTML))
        for section in ("home", "about", "education", "activities", "skills", "projects", "interests", "goals", "contact"):
            self.assertIn(section, ids)

    def test_02_navigation_links_resolve(self):
        ids = set(re.findall(r'id="([^"]+)"', HTML))
        hrefs = re.findall(r'href="#([^"]+)"', HTML)
        self.assertTrue(hrefs)
        self.assertTrue(all(target in ids for target in hrefs))

    def test_03_three_language_controls_exist(self):
        self.assertEqual(set(re.findall(r'data-lang="(.*?)"', HTML)), {"kk", "ru", "en"})

    def test_04_locale_dictionaries_have_matching_keys(self):
        sections = {}
        for code, next_code in (("kk", "ru"), ("ru", "en")):
            match = re.search(code + r":\s*\{(.*?)\n\},\s*" + next_code + r":", LOCALES, re.S)
            self.assertIsNotNone(match, "Missing locale " + code)
            sections[code] = set(re.findall(r"(?:^|,)\s*([A-Za-z][A-Za-z0-9]*):", match.group(1)))
        match = re.search(r"en:\s*\{(.*?)\n\}\s*\n\};", LOCALES, re.S)
        self.assertIsNotNone(match, "Missing en locale")
        sections["en"] = set(re.findall(r"(?:^|,)\s*([A-Za-z][A-Za-z0-9]*):", match.group(1)))
        self.assertEqual(sections["kk"], sections["ru"])
        self.assertEqual(sections["ru"], sections["en"])

    def test_05_responsive_breakpoints_exist(self):
        self.assertIn("@media(max-width:900px)", CSS)
        self.assertIn("@media(max-width:640px)", CSS)

    def test_06_external_links_are_safe(self):
        links = re.findall(r'<a\b([^>]*href="https?://[^"]+"[^>]*)>', HTML, re.I)
        self.assertTrue(links)
        for attrs in links:
            self.assertIn('target="_blank"', attrs)
            self.assertIn('rel="noopener noreferrer"', attrs)
            self.assertIn('referrerpolicy="no-referrer"', attrs)

    def test_07_message_form_is_present(self):
        self.assertIn('id="briefForm"', HTML)
        self.assertIn('<select id="topic" required>', HTML)
        self.assertIn('minlength="12" maxlength="500" required', HTML)

    def test_08_form_is_local_only(self):
        self.assertIn("event.preventDefault()", APP)
        self.assertIn("output.textContent", APP)
        self.assertNotIn("action=", HTML)
        self.assertNotIn("fetch(", APP)
        self.assertNotIn("XMLHttpRequest", APP)

    def test_09_accessible_form_labels_and_live_regions(self):
        self.assertIn('for="topic"', HTML)
        self.assertIn('for="details"', HTML)
        self.assertIn('role="alert" aria-live="polite"', HTML)
        self.assertIn('role="status" aria-live="polite"', HTML)

    def test_10_menu_state_and_keyboard_support(self):
        self.assertIn('aria-expanded="false"', HTML)
        self.assertIn('aria-controls="nav"', HTML)
        self.assertNotIn("outline:none", CSS)
        self.assertIn('event.key === "Escape"', APP)

    def test_11_no_external_runtime_dependencies(self):
        self.assertNotIn("cdn.", HTML.lower())
        self.assertNotIn("https://fonts.googleapis.com", HTML)
        self.assertIn('charset="utf-8"', HTML)

    def test_12_optional_browser_apis_fail_safely(self):
        self.assertGreaterEqual(APP.count("catch (_)"), 3)

    def test_13_language_group_has_localized_accessible_name(self):
        self.assertIn('data-i18n-aria="languageLabel"', HTML)
        for translation in ("Тіл", "Язык", "Language"):
            self.assertIn('languageLabel:"' + translation + '"', LOCALES)

    def test_14_focus_style_and_referrer_policy_exist(self):
        self.assertIn(':focus-visible{outline:3px solid var(--orange)', CSS)
        self.assertIn('referrerpolicy="no-referrer"', HTML)

    def test_15_restaurant_system_project_link_exists(self):
        self.assertIn('href="https://github.com/yrysbekshadi/Restaurant-serve-system"', HTML)
        self.assertIn("projectRestaurant", LOCALES)

    def test_16_education_and_activities_are_personalized(self):
        for text in ("Gymnasium School No. 188", "KBTU", "ICPC", "KBTUOPEN", "NUOPEN", "Cedar Point"):
            self.assertIn(text, HTML + LOCALES)

    def test_17_interests_and_goals_exist(self):
        for text in ("Manhwa", "Anime", "Data Science", "Machine Learning"):
            self.assertIn(text, HTML + LOCALES)

    def test_18_git_and_github_are_separate_skills(self):
        self.assertIn("<span>C++</span><span>Java</span><span>Python</span>", HTML)
        self.assertIn("<span>Git</span><span>GitHub</span>", HTML)
        self.assertIn("<span>SQL</span>", HTML)
        self.assertNotIn("<span>MySQL</span>", HTML)
        self.assertNotIn("<span>PostgreSQL</span>", HTML)

    def test_19_deployed_https_url_recorded(self):
        if "### 9.1" not in REPORT or "### 9.2" not in REPORT:
            self.fail("Launch record headings are incomplete")
        section = REPORT.split("### 9.1", 1)[1].split("### 9.2", 1)[0]
        self.assertRegex(section, r"https://[^\s)]+", "No deployed HTTPS URL recorded in report.md §9.1")


if __name__ == "__main__":
    unittest.main(verbosity=2)
