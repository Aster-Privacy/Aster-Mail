//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//

import { describe, it, expect } from "vitest";

import {
  block_remote_fonts,
  sanitize_css_block,
  sanitize_style,
  strip_css_comments,
  strip_css_urls,
} from "./html_sanitizer_css";

const TARGET = "https://collector.example/p.png";

const LINE_BREAKS: Array<[string, string]> = [
  ["a line feed", "\n"],
  ["a form feed", "\f"],
  ["a carriage return", "\r"],
  ["a carriage return and line feed", "\r\n"],
  ["an escaped form feed", "\\c "],
  ["an escaped carriage return", "\\d "],
];

describe("a line break ends an unclosed string", () => {
  for (const [name, line_break] of LINE_BREAKS) {
    it(`strips a url() after ${name} in a style attribute`, () => {
      const out = sanitize_style(
        `font-family:"x${line_break};background:url(${TARGET})`,
        false,
      );

      expect(out).not.toContain("collector.example");
    });

    it(`strips a url() after ${name} in a style block`, () => {
      const out = strip_css_urls(
        sanitize_css_block(
          `a{font-family:"x${line_break};background:url(${TARGET})}`,
        ),
      );

      expect(out).not.toContain("collector.example");
    });

    it(`blocks a remote font after ${name}`, () => {
      const out = block_remote_fonts(
        sanitize_css_block(
          `a{content:"x${line_break}}@font-face{font-family:f;src:url(${TARGET})}`,
        ),
      );

      expect(out).not.toContain("collector.example");
    });

    it(`keeps positioning in flow after ${name}`, () => {
      const out = sanitize_style(
        `font-family:"x${line_break};position:absolute;top:-9999px`,
        false,
      );

      expect(out).not.toMatch(/position\s*:\s*absolute/i);
    });
  }

  it("does not treat a comment opener after the break as part of a string", () => {
    expect(strip_css_comments('a:"x\n;/* note */b:1')).not.toContain("note");
  });
});
