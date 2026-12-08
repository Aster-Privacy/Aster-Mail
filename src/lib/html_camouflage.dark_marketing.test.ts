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
const CAMOUFLAGE_SCAN_LIMIT = 200_000;
const NON_CONTENT_SELECTOR = "script, style, template, head, title, noscript";
import { describe, expect, it } from "vitest";

import { html_text_is_camouflaged } from "./html_camouflage";
import { renderable_html_part } from "./message_markup";

const TEXT_PART =
  "Save on gifts that sparkle and shine\n\nShop now: https://c.gle/a1b2c3\n\nUnsubscribe: https://c.gle/z9y8x7";

const store_promo_html = `<!DOCTYPE html><html><head><meta name="color-scheme" content="light dark"><style>
body,.bg{background-color:#ffffff}
.t{color:#202124}
a[x-apple-data-detectors]{color:inherit !important}
@media (prefers-color-scheme: dark){.bg{background-color:#202124 !important}.t{color:#e8eaed !important}}
@media screen and (max-width:600px){.hero{background-color:#ffffff !important}.mobile-hide{display:none !important}}
</style></head>
<body class="bg" style="margin:0;padding:0">
<table role="presentation" width="100%" class="bg" bgcolor="#ffffff" style="background-color:#ffffff;background-image:linear-gradient(#000000,#000000)">
<tr><td class="hero" background="https://lh3.googleusercontent.com/hero.jpg" bgcolor="#ffffff" style="color:#ffffff;font-family:'Google Sans',Arial">
<h1 style="color:#ffffff">Save on gifts that sparkle and shine</h1>
<img src="https://lh3.googleusercontent.com/pixel.gif" width="1" height="1" alt="">
</td></tr>
<tr><td class="t" style="color:#202124">Holiday deals on Pixel, Nest and more.</td></tr>
<tr><td style="background-color:#ffffff;background-image:linear-gradient(#000000,#000000)"><a href="https://c.gle/a1b2c3" style="color:#ffffff;background-color:#1a73e8">Shop now</a></td></tr>
</table></body></html>`;

describe("dark marketing html is not mistaken for hidden text", () => {
  it("keeps the html part of a dark store promotion", () => {
    expect(renderable_html_part(store_promo_html, TEXT_PART)).toBe(
      store_promo_html,
    );
  });

  it("treats a gradient or image background as a painted background", () => {
    expect(
      html_text_is_camouflaged(
        `<table style="background-color:#ffffff;background-image:linear-gradient(#000000,#000000)"><tr><td style="color:#ffffff">Save on gifts</td></tr></table>`,
      ),
    ).toBe(false);
    expect(
      html_text_is_camouflaged(
        `<table bgcolor="#ffffff" background="https://a.test/hero.jpg"><tr><td style="color:#ffffff">Save on gifts</td></tr></table>`,
      ),
    ).toBe(false);
  });

  it("ignores rules that only apply inside a media query", () => {
    expect(
      html_text_is_camouflaged(
        `<style>.bg{background-color:#ffffff}@media (prefers-color-scheme: dark){.bg{background-color:#202124 !important}.t{color:#e8eaed !important}}</style><div class="bg"><p class="t" style="color:#202124">Save on gifts</p></div>`,
      ),
    ).toBe(false);
  });

  it("lets an important style sheet color win over the inline color", () => {
    expect(
      html_text_is_camouflaged(
        `<style>.t{color:#ffffff !important}</style><table bgcolor="#000000"><tr><td class="t" style="color:#000000">Save on gifts</td></tr></table>`,
      ),
    ).toBe(false);
  });

  it("still flags text painted in its own background color", () => {
    expect(
      html_text_is_camouflaged(
        `<style>@media screen{.x{color:red}}.t{color:#ffffff}</style><div style="background-color:#ffffff"><p class="t">You are invited</p></div>`,
      ),
    ).toBe(true);
    expect(
      html_text_is_camouflaged(
        `<style>.t{color:#000000 !important}</style><table bgcolor="#000000"><tr><td class="t" style="color:#ffffff">You are invited</td></tr></table>`,
      ),
    ).toBe(true);
  });
});
