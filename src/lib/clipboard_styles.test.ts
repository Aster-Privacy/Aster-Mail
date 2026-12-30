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

import { is_neutral_color } from "./clipboard_styles";

import { sanitize_compose_paste } from "@/lib/html_sanitizer";

const paste = (html: string) =>
  sanitize_compose_paste(html, { from_clipboard: true });

describe("pasted text styles", () => {
  it.each([
    "rgb(55, 65, 81)",
    "#6b7280",
    "#1f2328",
    "rgba(0, 0, 0, 0.6)",
    "#172b4d",
    "hsl(220, 9%, 46%)",
    "oklch(0.37 0.03 260)",
    "windowtext",
    "#fff",
  ])("treats %s as the default text color", (color) => {
    expect(is_neutral_color(color)).toBe(true);
    expect(paste(`<span style="color: ${color}">Hello</span>`)).toBe(
      "<span>Hello</span>",
    );
  });

  it.each(["rgb(220, 38, 38)", "#0969da", "green", "#7c3aed"])(
    "keeps the chosen color %s",
    (color) => {
      expect(paste(`<span style="color: ${color}">Hello</span>`)).toContain(
        "color:",
      );
    },
  );

  it("removes a neutral page background along with its text color", () => {
    expect(
      paste(
        '<div style="color: rgb(230, 237, 243); background-color: rgb(13, 17, 23)">Hi</div>',
      ),
    ).toBe("<div>Hi</div>");
  });

  it("keeps the text color on highlighted text", () => {
    expect(
      paste(
        '<span style="background-color: #fff176"><span style="color: #000000">Hi</span></span>',
      ),
    ).toContain("color: #000000");
  });

  it.each([
    "#f4cccc",
    "#d9ead3",
    "#d0e0e3",
    "#d9d2e9",
    "#cfe2f3",
    "#dbeafe",
    "#dcfce7",
  ])("keeps the pastel highlight %s", (color) => {
    expect(
      paste(`<span style="background-color: ${color}">Hi</span>`),
    ).toContain(`background-color: ${color}`);
  });

  it.each([
    '<table><tbody><tr><td style="background-color: #333333; color: #ffffff">Hi</td></tr></tbody></table>',
    '<table><tbody><tr><td bgcolor="#1a73e8"><span style="color: #ffffff">Hi</span></td></tr></tbody></table>',
  ])("keeps light text on a filled table cell", (html) => {
    expect(paste(html)).toContain("color: #ffffff");
  });

  it("removes gray text from a white table cell", () => {
    expect(
      paste(
        '<table><tbody><tr><td style="background-color: #ffffff; color: #6b7280">Hi</td></tr></tbody></table>',
      ),
    ).not.toContain("; color:");
  });

  it("gives pasted paragraphs the spacing shown while composing", () => {
    expect(paste('<p>One</p><p style="margin-bottom: 8px">Two</p>')).toBe(
      '<p style="margin: 0">One</p><p style="margin-bottom: 8px">Two</p>',
    );
  });

  it("leaves restored drafts untouched", () => {
    expect(sanitize_compose_paste('<p style="color: #6b7280">Hi</p>')).toBe(
      '<p style="color: #6b7280">Hi</p>',
    );
  });
});
