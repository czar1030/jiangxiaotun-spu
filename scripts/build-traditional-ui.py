"""Build Traditional Chinese coverage for fixed text in the local site."""
import json
import re
from html.parser import HTMLParser
from pathlib import Path

from opencc import OpenCC

root = Path(__file__).resolve().parents[1] / "public"
converter = OpenCC("s2twp")
strings = set()


def collect(text):
    text = text.strip()
    if len(text) <= 2500 and "${" not in text and re.search(r"[\u4e00-\u9fff]", text):
        strings.add(text)


class Text(HTMLParser):
    def handle_data(self, value):
        collect(value)

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if value and key in {"alt", "title", "aria-label", "placeholder"}:
                collect(value)


pages = ["index.html", "community-story.html", "mascot.html", *sorted(p.name for p in root.glob("wuhan-*.html"))]
for name in pages:
    Text().feed((root / name).read_text(encoding="utf-8"))

modules = [
    "answer-layout.mjs", "app.js", "chat-sessions.mjs", "city-experience.mjs",
    "journey-list.mjs", "module-scrolls.mjs", "presenter.mjs", "presenter-content.mjs",
    "presenter-speaker.mjs", "site-layout.mjs", "weather-curation.mjs", "wuhan-chapters.mjs",
    "wuhan-story.mjs",
]
for name in modules:
    code = (root / name).read_text(encoding="utf-8")
    for match in re.finditer(r"""(['"`])((?:\\.|(?!\1)[\s\S])*?)\1""", code):
        fragment = match[2].replace("\\n", "\n")
        if "<" in fragment:
            Text().feed(fragment)
        else:
            collect(fragment)
    for match in re.finditer(r">([^<>\n]+)<", code):
        collect(match[1])

output = {}
for source in sorted(strings):
    for term in (source, re.sub(r"\s*[↗→↖←↓＋▶]$", "", source)):
        target = converter.convert(term)
        if term != target:
            output[term] = target

(root / "locales/zh-TW-editorial.json").write_text(
    json.dumps(output, ensure_ascii=False, sort_keys=True, indent=2) + "\n", encoding="utf-8"
)
