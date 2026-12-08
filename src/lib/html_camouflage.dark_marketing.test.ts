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

import { html_text_is_camouflaged } from "./html_camouflage";
import { renderable_html_part } from "./message_markup";

const TEXT_PART =
  "Save on gifts that sparkle and shine\n\nShop now: https://l.example.test/a1b2c3\n\nUnsubscribe: https://l.example.test/z9y8x7";

const store_promo_html = `<!DOCTYPE html><html><head><meta name="color-scheme" content="light dark"><style>
body,.bg{background-color:#ffffff}
.t{color:#202124}
a[x-apple-data-detectors]{color:inherit !important}
@media (prefers-color-scheme: dark){.bg{background-color:#202124 !important}.t{color:#e8eaed !important}}
@media screen and (max-width:600px){.hero{background-color:#ffffff !important}.mobile-hide{display:none !important}}
</style></head>
<body class="bg" style="margin:0;padding:0">
<table role="presentation" width="100%" class="bg" bgcolor="#ffffff" style="background-color:#ffffff;background-image:linear-gradient(#000000,#000000)">
<tr><td class="hero" background="https://cdn.example.test/hero.jpg" bgcolor="#ffffff" style="color:#ffffff;font-family:'Google Sans',Arial">
<h1 style="color:#ffffff">Save on gifts that sparkle and shine</h1>
<img src="https://cdn.example.test/pixel.gif" width="1" height="1" alt="">
</td></tr>
<tr><td class="t" style="color:#202124">Holiday deals on phones, speakers and more.</td></tr>
<tr><td style="background-color:#ffffff;background-image:linear-gradient(#000000,#000000)"><a href="https://l.example.test/a1b2c3" style="color:#ffffff;background-color:#1a73e8">Shop now</a></td></tr>
</table></body></html>`;

const NBSP_RUN = "&nbsp;".repeat(120);

const dark_store_promo_html = `<div style="font-family: &quot;Google Sans&quot;, Roboto, Arial, sans-serif">
<div style="display:none">Gifts they will love, delivered in time for the holidays.</div>
<div style="display:none; max-height:0px; overflow:hidden">${NBSP_RUN}</div>
<div data-aster-keep-bg="1" style="background-color: rgb(0, 0, 0)">
<table data-aster-keep-bg="1" role="presentation" width="100%" style="background-color: rgb(9,3,4)"><tr>
<td style="display:none">&nbsp;</td>
<td><img src="https://cdn.example.test/hero.jpg" width="600" alt="Holiday gifts"><img src="https://cdn.example.test/hero_mobile.jpg" style="display:none" alt="Holiday gifts"></td>
<td style="display:none">&nbsp;</td>
</tr></table>
<div data-aster-keep-bg="1" style="background-color: rgb(31,9,11)">
<table role="presentation" width="100%"><tr><td>
<h1 style="color: rgb(255,255,255)">Save on gifts that sparkle and shine</h1>
<p style="color: rgb(255, 255, 255)">Holiday deals on phones, speakers and more.</p>
</td></tr></table>
</div>
<table data-aster-keep-bg="1" role="presentation" width="100%" style="background-color: rgb(55,10,12)"><tr><td align="center">
<img src="https://cdn.example.test/phone.png" width="280" alt="Phone"><img src="https://cdn.example.test/phone_mobile.png" style="display:none" alt="Phone">
<p style="color: rgb(255,255,255)">Free shipping on every order.</p>
<a href="https://l.example.test/shop" style="display:inline-block; background-color: rgb(255,255,255); border-radius:24px; padding:12px 24px; text-decoration:none"><span style="color: rgb(25,28,29)">Shop now</span></a>
</td></tr></table>
<div data-aster-keep-bg="1" style="background-color: rgb(0,0,0)">
<table role="presentation" width="100%"><tr><td style="color: rgb(25,28,29); font-size:12px">
<a href="https://l.example.test/privacy" style="color: rgb(255,255,255)">Privacy</a>
<a href="https://l.example.test/unsubscribe" style="color: rgb(255,255,255)">Unsubscribe</a>
</td></tr></table>
</div>
</div>
</div>`;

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

  it("keeps a black store promotion with white text on ancestor backgrounds", () => {
    expect(html_text_is_camouflaged(dark_store_promo_html)).toBe(false);
    expect(renderable_html_part(dark_store_promo_html, TEXT_PART)).toBe(
      dark_store_promo_html,
    );
  });

  it("still flags a white on white span with no dark ancestor", () => {
    const phishing_html = `<div style="background-color: rgb(255,255,255)"><span style="color: rgb(255, 255, 255)">Your account is locked, confirm your password here</span></div>`;

    expect(html_text_is_camouflaged(phishing_html)).toBe(true);
    expect(renderable_html_part(phishing_html, TEXT_PART)).toBeUndefined();
  });
});
