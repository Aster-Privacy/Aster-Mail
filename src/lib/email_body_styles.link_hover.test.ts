// @vitest-environment jsdom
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
import { describe, it, expect, beforeEach } from "vitest";

import {
  PLAIN_LINK_HOVER_SELECTOR,
  build_link_hover_css,
} from "./email_body_styles";

const at_rest = PLAIN_LINK_HOVER_SELECTOR.replace(/:hover$/, "");

function link_from(html: string): HTMLAnchorElement {
  document.body.innerHTML = html;

  return document.body.querySelector("a") as HTMLAnchorElement;
}

describe("link hover styles", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  it("targets the hover state in the injected rule", () => {
    const css = build_link_hover_css("#123456", "#654321");

    expect(PLAIN_LINK_HOVER_SELECTOR.endsWith(":hover")).toBe(true);
    expect(css).toContain(`${PLAIN_LINK_HOVER_SELECTOR}, `);
    expect(css).toContain("color: #123456 !important;");
    expect(css).toContain("outline: 2px solid #654321 !important;");
  });

  it("recolors a plain link that uses the default link color", () => {
    expect(
      link_from('<p><a href="https://example.com">Read more</a></p>').matches(
        at_rest,
      ),
    ).toBe(true);
  });

  it("recolors a plain link that only removes its underline", () => {
    expect(
      link_from(
        '<a href="https://example.com" style="text-decoration: none">Footer</a>',
      ).matches(at_rest),
    ).toBe(true);
  });

  it("leaves a link with its own inline color alone", () => {
    expect(
      link_from(
        '<a href="https://example.com" style="color: #ffffff; text-decoration: none; padding: 12px 24px">Confirm</a>',
      ).matches(at_rest),
    ).toBe(false);
  });

  it("leaves a link with an inline background alone", () => {
    expect(
      link_from(
        '<a href="https://example.com" style="background: #1a73e8">Open</a>',
      ).matches(at_rest),
    ).toBe(false);
  });

  it("leaves a link inside a colored table cell alone", () => {
    expect(
      link_from(
        '<table><tr><td bgcolor="#1a73e8"><a href="https://example.com">Verify</a></td></tr></table>',
      ).matches(at_rest),
    ).toBe(false);
  });

  it("leaves a link whose label carries its own color alone", () => {
    expect(
      link_from(
        '<a href="https://example.com"><span style="color: #ffffff">Get started</span></a>',
      ).matches(at_rest),
    ).toBe(false);
    expect(
      link_from(
        '<a href="https://example.com"><font color="#ffffff">Get started</font></a>',
      ).matches(at_rest),
    ).toBe(false);
  });

  it("leaves a link styled as a button by its label alone", () => {
    expect(
      link_from(
        '<a href="https://example.com"><span style="background-color: #0b57d0; padding: 10px">Pay now</span></a>',
      ).matches(at_rest),
    ).toBe(false);
  });

  it("leaves a link marked as a button alone", () => {
    expect(
      link_from(
        '<a href="https://example.com" data-aster-link-button="">Join</a>',
      ).matches(at_rest),
    ).toBe(false);
  });
});
