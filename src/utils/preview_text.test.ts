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
import { describe, it, expect } from "vitest";

import {
  ELLIPSIS,
  PREVIEW_SOURCE_CHAR_CAP,
  build_body_preview,
  build_list_preview,
  extract_preheader_text,
  strip_preview_filler,
  truncate_with_ellipsis,
  clip_with_ellipsis,
} from "./preview_text";

describe("truncate_with_ellipsis", () => {
  it("returns an empty string for empty input", () => {
    expect(truncate_with_ellipsis("", 10)).toBe("");
  });

  it("collapses whitespace runs", () => {
    expect(truncate_with_ellipsis("  a \n\n b  ", 100)).toBe("a b");
  });

  it("leaves short text untouched and adds no ellipsis", () => {
    expect(truncate_with_ellipsis("short message", 100)).toBe("short message");
  });

  it("appends an ellipsis when it cuts", () => {
    const result = truncate_with_ellipsis("x".repeat(50), 10);

    expect(result.endsWith(ELLIPSIS)).toBe(true);
    expect(result.length).toBeLessThanOrEqual(11);
  });

  it("cuts on a word boundary when one is close to the cap", () => {
    expect(truncate_with_ellipsis("alpha beta gamma delta", 17)).toBe(
      `alpha beta gamma${ELLIPSIS}`,
    );
  });

  it("cuts mid-word when the last space is too far back", () => {
    expect(truncate_with_ellipsis(`ab ${"c".repeat(40)}`, 20)).toBe(
      `ab ${"c".repeat(17)}${ELLIPSIS}`,
    );
  });

  it("returns an empty string for a non-positive cap", () => {
    expect(truncate_with_ellipsis("anything", 0)).toBe("");
  });
});

describe("build_list_preview", () => {
  it("never emits a bare cut without an ellipsis", () => {
    const long = "word ".repeat(400);
    const preview = build_list_preview(long);

    expect(preview.endsWith(ELLIPSIS)).toBe(true);
    expect(preview.length).toBeLessThanOrEqual(PREVIEW_SOURCE_CHAR_CAP + 1);
  });

  it("carries more than the row cap so the row can truncate itself", () => {
    expect(PREVIEW_SOURCE_CHAR_CAP).toBeGreaterThan(400);
  });

  it("passes through preview text that fits", () => {
    expect(build_list_preview("a short preview")).toBe("a short preview");
  });

  it("drops the footer and quoted history from a reply preview", () => {
    expect(
      build_list_preview(
        "8 is perfect. I will bring snacks. Secured by Aster Mail On Fri, Sep 25, 2026, 11:30 AM, sam <sam@example.org> wrote: Dinner at 7?",
      ),
    ).toBe("8 is perfect. I will bring snacks.");
  });

  it("drops a trailing footer", () => {
    expect(build_list_preview("See you soon Secured by Aster Mail")).toBe(
      "See you soon",
    );
  });

  it("keeps text that mentions the product name in a sentence", () => {
    expect(build_list_preview("I moved to Aster Mail last week")).toBe(
      "I moved to Aster Mail last week",
    );
  });
});

describe("strip_preview_filler", () => {
  it("removes zero-width and padding filler characters", () => {
    expect(
      strip_preview_filler(
        "Get 30% off\u200c\u200b\u200d\u2060\ufeff\u034f\u00ad\u00a0 today",
      ),
    ).toBe("Get 30% off today");
  });

  it("removes object replacement characters left by inline images", () => {
    expect(strip_preview_filler("￼￼ Your Apple Account")).toBe(
      "Your Apple Account",
    );
  });

  it("collapses fixed-width spaces used to pad a preheader", () => {
    const padded = `Tune in for a special Apple Event.${" ".repeat(200)}`;

    expect(strip_preview_filler(padded)).toBe(
      "Tune in for a special Apple Event.",
    );
  });

  it("collapses braille blanks used to pad a preheader", () => {
    expect(strip_preview_filler(`Watch now${"⠀".repeat(120)}hidden`)).toBe(
      "Watch now hidden",
    );
  });

  it("keeps words apart when a non-breaking space separates them", () => {
    expect(strip_preview_filler("Apple Event")).toBe("Apple Event");
  });

  it("keeps the joiner inside an emoji sequence", () => {
    expect(strip_preview_filler("\u{1f468}‍\u{1f4bb} Dev update")).toBe(
      "\u{1f468}‍\u{1f4bb} Dev update",
    );
    expect(strip_preview_filler("\u{1f3f3}️‍\u{1f308}")).toBe(
      "\u{1f3f3}️‍\u{1f308}",
    );
  });

  it("keeps a non-joiner between two letters", () => {
    expect(strip_preview_filler("می‌خوام")).toBe(
      "می‌خوام",
    );
  });

  it("drops joiners that pad the edges of a word", () => {
    expect(strip_preview_filler("Sale‌ ‌ ‍")).toBe(
      "Sale",
    );
    expect(strip_preview_filler("‌".repeat(40))).toBe("");
  });

  it("removes interlinear annotation markers", () => {
    expect(strip_preview_filler("a￹b￺c￻d")).toBe("abcd");
  });
});

describe("truncate_with_ellipsis", () => {
  it("does not split an astral character at the cap", () => {
    const value = `${"a".repeat(9)}\u{1f600}tail`;

    expect(truncate_with_ellipsis(value, 10)).toBe(
      `${"a".repeat(9)}${ELLIPSIS}`,
    );
  });
});

describe("extract_preheader_text", () => {
  it("reads a display:none preheader", () => {
    const html =
      '<body><div style="display:none">Get 30% off your next 3 meals.</div><table><tr><td>Visible header</td></tr></table></body>';

    expect(extract_preheader_text(html)).toBe("Get 30% off your next 3 meals.");
  });

  it("reads a max-height:0 preheader", () => {
    const html =
      '<body><span style="max-height:0px;overflow:hidden;mso-hide:all">Your order shipped today.</span><p>Hello there</p></body>';

    expect(extract_preheader_text(html)).toBe("Your order shipped today.");
  });

  it("reads a font-size:0 preheader", () => {
    const html =
      '<body><div style="font-size:0;line-height:0;color:#ffffff">Two seats left for the workshop.</div><h1>Workshop</h1></body>';

    expect(extract_preheader_text(html)).toBe(
      "Two seats left for the workshop.",
    );
  });

  it("descends through empty wrappers to reach the preheader", () => {
    const html =
      '<body><div><div></div><div style="opacity:0">Weekend deals inside.</div><p>Shop now</p></div></body>';

    expect(extract_preheader_text(html)).toBe("Weekend deals inside.");
  });

  it("drops zwnj padding that follows the preheader", () => {
    const padding = "\u200c\u00a0".repeat(60);
    const html = `<body><div style="display:none">Free shipping this week.${padding}</div><p>Body</p></body>`;

    expect(extract_preheader_text(html)).toBe("Free shipping this week.");
  });

  it("ignores a hidden block that holds only filler", () => {
    const html = `<body><div style="display:none">${"\u200c".repeat(40)}</div><p>Body</p></body>`;

    expect(extract_preheader_text(html)).toBe("");
  });

  it("returns nothing when the first content is visible", () => {
    const html = "<body><p>Hi Sam, here are the notes from today.</p></body>";

    expect(extract_preheader_text(html)).toBe("");
  });

  it("returns nothing for plain text", () => {
    expect(extract_preheader_text("just a normal message")).toBe("");
  });

  it("ignores overflow hidden in a style attribute", () => {
    const html =
      '<body><div style="overflow: hidden; color: red">Not a preheader</div><p>Body</p></body>';

    expect(extract_preheader_text(html)).toBe("");
  });

  it("reads a block marked with the hidden attribute", () => {
    const html = "<body><div hidden>Real preheader</div><p>Body</p></body>";

    expect(extract_preheader_text(html)).toBe("Real preheader");
  });

  it("keeps reading past a boilerplate hidden block", () => {
    const html =
      '<body><div style="display:none">View this email in your browser</div><div style="display:none">Get 30% off your next 3 meals.</div><h1>Weekly menu</h1></body>';

    expect(extract_preheader_text(html)).toBe(
      "View this email in your browser Get 30% off your next 3 meals.",
    );
  });

  it("reads a preheader hidden by a stylesheet rule", () => {
    const html =
      '<html><head><style>.ph{display:none;max-height:0}</style></head><body><div class="ph">Two seats left for the workshop.</div><h1>Workshop</h1></body></html>';

    expect(extract_preheader_text(html)).toBe(
      "Two seats left for the workshop.",
    );
  });

  it("reads a preheader hidden by a stylesheet id rule", () => {
    const html =
      '<html><head><style>#lead{font-size:0}</style></head><body><div id="lead">Your order shipped today.</div><p>Hello</p></body></html>';

    expect(extract_preheader_text(html)).toBe("Your order shipped today.");
  });

  it("ignores a rule that only hides inside a media query", () => {
    const html =
      '<html><head><style>@media (max-width:600px){.mobile{display:none}}</style></head><body><div class="mobile">Visible on desktop</div><p>Body</p></body></html>';

    expect(extract_preheader_text(html)).toBe("");
  });

  it("reads a preheader that sits past the old parse cap", () => {
    const bloat = `<div style="${"padding:0;".repeat(1200)}"></div>`;
    const html = `<body>${bloat}<div style="display:none">Weekend deals inside.</div><p>Shop now</p></body>`;

    expect(extract_preheader_text(html)).toBe("Weekend deals inside.");
  });

  it("stops accumulating once the hidden run is long enough", () => {
    const block = '<div style="display:none">alpha beta gamma delta</div>';
    const html = `<body>${block.repeat(80)}<p>Body</p></body>`;

    expect(extract_preheader_text(html).length).toBeLessThan(700);
  });
});

describe("build_body_preview", () => {
  it("prefers the preheader over the visible body", () => {
    const html =
      '<body><div style="display:none">Get 30% off your next 3 meals.</div><h1>Weekly menu</h1><p>Pick your meals</p></body>';

    expect(build_body_preview("Weekly menu Pick your meals", html)).toBe(
      "Get 30% off your next 3 meals.",
    );
  });

  it("falls back to visible html text when there is no preheader", () => {
    const html = "<body><h1>Weekly menu</h1><p>Pick your meals</p></body>";

    expect(build_body_preview("", html)).toBe("Weekly menu Pick your meals");
  });

  it("keeps plain text bodies unchanged", () => {
    expect(build_body_preview("Lunch at one?", "")).toBe("Lunch at one?");
  });

  it("strips filler characters from a plain text body", () => {
    expect(build_body_preview("Lunch\u200b\u00a0at one?", "")).toBe(
      "Lunch at one?",
    );
  });
});

describe("clip_with_ellipsis", () => {
  it("returns short values untouched", () => {
    expect(clip_with_ellipsis("hello", 10)).toBe("hello");
  });

  it("never splits a surrogate pair", () => {
    const value = "ab" + "\u{1f600}".repeat(5);
    const result = clip_with_ellipsis(value, 5);

    expect(result).toBe("ab\u{1f600}…");
    expect(result).not.toContain("�");
  });
});

describe("build_body_preview spacing", () => {
  it("separates headings, paragraphs and buttons inside a hidden preheader", () => {
    const html =
      '<div style="display:none"><h1>Sign in to Claude</h1><p>Click the button below to finish signing in. This link expires in 10 minutes.</p><table><tr><td><a href="https://x.test">Sign in</a></td></tr></table><p>If you did not request this email, ignore it.</p></div><p>Body</p>';

    expect(build_body_preview("", html)).toBe(
      "Sign in to Claude Click the button below to finish signing in. This link expires in 10 minutes. Sign in If you did not request this email, ignore it.",
    );
  });

  it("separates block elements in a plain html body", () => {
    expect(
      build_body_preview(
        "",
        "<div>Thanks for trying</div><section><span>Pro</span></section><ul><li>One</li><li>Two</li></ul>",
      ),
    ).toBe("Thanks for trying Pro One Two");
  });

  it("drops a leading repeat of the subject", () => {
    expect(
      build_body_preview(
        "",
        '<div style="display:none">Your 7 days of free Pro start now<p>Thanks for trying Claude Pro!</p></div>',
        "Your 7 days of free Pro start now",
      ),
    ).toBe("Thanks for trying Claude Pro!");
  });

  it("keeps the preview when it only repeats the subject", () => {
    expect(
      build_body_preview("Hello there friend", "", "Hello there friend"),
    ).toBe("Hello there friend");
  });
});
