//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the AGPLv3 as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// AGPLv3 for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { describe, expect, it } from "vitest";

import { bounded_markup } from "./bounded_markup";
import {
  css_nesting_exceeds,
  html_nesting_exceeds_limits,
  MAX_CSS_NESTING,
  MAX_ELEMENT_NESTING,
} from "./html_nesting";
import { sanitize_html, sanitize_preview_html } from "./html_sanitizer";
import { html_to_readable_plain_text, strip_html_tags } from "./html_text";

const deep_rules = "a{".repeat(5000);

describe("css nesting", () => {
  it("accepts nesting up to the limit", () => {
    const rules = "a{".repeat(MAX_CSS_NESTING) + "}".repeat(MAX_CSS_NESTING);

    expect(css_nesting_exceeds(rules, MAX_CSS_NESTING)).toBe(false);
    expect(css_nesting_exceeds(`a{${rules}}`, MAX_CSS_NESTING)).toBe(true);
  });

  it.each([
    ["a comment", "a{/*}*/"],
    ["a string", 'a{b:"}";'],
    ["an escape", "a{\\};"],
    ["an unquoted url", "a{b:url(});"],
    ["a mismatched bracket", "a{)"],
  ])("ignores a closer inside %s", (_name, unit) => {
    expect(css_nesting_exceeds(unit.repeat(1000), MAX_CSS_NESTING)).toBe(true);
  });

  it("does not count sibling rules", () => {
    expect(
      css_nesting_exceeds("a{color:red}".repeat(20_000), MAX_CSS_NESTING),
    ).toBe(false);
  });
});

describe("message nesting", () => {
  it.each([
    ["a style block", `<style>${deep_rules}</style>`],
    ["an unclosed style block", `<style>${deep_rules}`],
    ["a style attribute", `<p style="width:${"calc(".repeat(5000)}">x</p>`],
    [
      "an encoded style attribute",
      `<p style="width:${"calc&#40;".repeat(5000)}">x</p>`,
    ],
    ["an svg style", `<svg><style>${"a&#123;".repeat(5000)}</style></svg>`],
    [
      "a second style block",
      `<style>a{color:red}</style><style>${deep_rules}</style>`,
    ],
    ["elements", "<div>".repeat(MAX_ELEMENT_NESTING + 1)],
    [
      "elements with closers in attributes",
      '<div title="</div>">'.repeat(MAX_ELEMENT_NESTING + 1),
    ],
    [
      "elements with closers in comments",
      "<div><!--</div>-->".repeat(MAX_ELEMENT_NESTING + 1),
    ],
    [
      "elements with unrelated closers",
      "<div></b>".repeat(MAX_ELEMENT_NESTING + 1),
    ],
  ])("finds too much nesting in %s", (_name, html) => {
    expect(html_nesting_exceeds_limits(html)).toBe(true);
  });

  it.each([
    ["nothing", ""],
    ["plain text", "2 < 3 and 5 > 4"],
    [
      "a long newsletter",
      `<style>@media screen{a{color:red}}</style>${'<table><tr><td style="color:red"><p>Hi<br><img src="x"></td></tr></table>'.repeat(5000)}`,
    ],
    ["unclosed paragraphs", "<p>line<br>".repeat(5000)],
    ["a quoted thread", "<blockquote>".repeat(200) + "hello"],
  ])("accepts %s", (_name, html) => {
    expect(html_nesting_exceeds_limits(html)).toBe(false);
  });

  it.each([
    ["style blocks", "<style>"],
    ["comments", "<!--"],
    ["open tags", "<a "],
    ["svg styles", "<svg><style>"],
    ["parentheses", "<p style='("],
  ])("scans repeated %s in linear time", (_name, unit) => {
    const started = performance.now();

    html_nesting_exceeds_limits(unit.repeat(100_000));
    expect(performance.now() - started).toBeLessThan(3000);
  });
});

describe("a message with too much nesting", () => {
  const message = `<p>readable body</p><style>${deep_rules}</style>`;

  it("is shown as text", () => {
    const { html } = sanitize_html(message);

    expect(html).toContain("readable body");
    expect(html).not.toContain("<style");
    expect(html).not.toContain("a{a{");
    expect(sanitize_preview_html(message)).toContain("readable body");
  });

  it("is not parsed for its text", () => {
    expect(html_to_readable_plain_text(message)).toBe("");
    expect(strip_html_tags(message)).toBe("");
  });
});

describe("bounded_markup", () => {
  it("leaves ordinary markup untouched and flattens extreme nesting", () => {
    const ordinary = "<table><tr><td>Hello</td></tr></table>";
    const nested = `${"<div>".repeat(5000)}Hello${"</div>".repeat(5000)}`;

    expect(bounded_markup(ordinary)).toBe(ordinary);
    expect(bounded_markup(undefined)).toBeUndefined();
    expect(bounded_markup(nested)).toBe("<div>Hello</div>");
  });
});
