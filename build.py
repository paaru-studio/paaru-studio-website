#!/usr/bin/env python3
"""Minify all CSS and JS assets into .min.css and .min.js files."""
import os
from csscompressor import compress as css_minify
from jsmin import jsmin

ROOT = os.path.dirname(os.path.abspath(__file__))

CSS_TARGETS = [
    ("fonts.css", "fonts.min.css"),
    ("popup-form.css", "popup-form.min.css"),
    ("custom-overrides.css", "custom-overrides.min.css"),
]

JS_TARGETS = [
    ("script.js", "script.min.js"),
    ("popup-form.js", "popup-form.min.js"),
    ("scripts-extra.js", "scripts-extra.min.js"),
]


def main():
    for src, dst in CSS_TARGETS:
        src_path = os.path.join(ROOT, src)
        dst_path = os.path.join(ROOT, dst)
        with open(src_path, encoding="utf-8") as f:
            raw = f.read()
        minified = css_minify(raw)
        with open(dst_path, "w", encoding="utf-8") as f:
            f.write(minified)
        print(f"CSS: {src} ({len(raw):,} B) -> {dst} ({len(minified):,} B)")

    for src, dst in JS_TARGETS:
        src_path = os.path.join(ROOT, src)
        dst_path = os.path.join(ROOT, dst)
        with open(src_path, encoding="utf-8") as f:
            raw = f.read()
        minified = jsmin(raw, quote_chars="'\"`")
        with open(dst_path, "w", encoding="utf-8") as f:
            f.write(minified)
        print(f"JS:  {src} ({len(raw):,} B) -> {dst} ({len(minified):,} B)")


if __name__ == "__main__":
    main()
