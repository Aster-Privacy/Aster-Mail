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

import {
  count_embedded_images,
  envelope_shows_attachment,
  has_embedded_images,
} from "./embedded_images";

const PNG = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

function elapsed_ms(run: () => void): number {
  const started = performance.now();

  run();

  return performance.now() - started;
}

describe("count_embedded_images", () => {
  it("counts data and cid images", () => {
    const html = `<p>Hi</p><img alt="logo" src="${PNG}"><IMG SRC='cid:part1@local'><img src=${PNG}>`;

    expect(count_embedded_images(html)).toBe(3);
  });

  it("ignores remote, svg, and text-only sources", () => {
    expect(
      count_embedded_images(
        '<img src="https://example.test/a.png"><img src="data:image/svg+xml;base64,PHN2Zz4="><p>src="cid:x"</p><img data-src="cid:x">',
      ),
    ).toBe(0);
    expect(has_embedded_images("")).toBe(false);
    expect(has_embedded_images(null)).toBe(false);
  });

  it("stays linear on hostile markup", () => {
    const size = 256 * 1024;

    for (const attack of [
      "<img src=" + " ".repeat(size),
      "<img ".repeat(size / 5),
      "<img src ".repeat(size / 9),
      "<img src=' ".repeat(size / 11) + ">",
    ]) {
      expect(elapsed_ms(() => count_embedded_images(attack))).toBeLessThan(500);
    }
  });
});

describe("envelope_shows_attachment", () => {
  it("trusts the stored flag", () => {
    expect(envelope_shows_attachment(true, null)).toBe(true);
  });

  it("counts attachment metadata", () => {
    expect(
      envelope_shows_attachment(false, { attachment_metadata: [{}] }),
    ).toBe(true);
  });

  it("counts an embedded image in either html field", () => {
    expect(
      envelope_shows_attachment(false, { body_html: `<img src="${PNG}">` }),
    ).toBe(true);
    expect(
      envelope_shows_attachment(undefined, {
        html_body: '<img src="cid:a@b">',
      }),
    ).toBe(true);
  });

  it("ignores remote images and empty envelopes", () => {
    expect(
      envelope_shows_attachment(false, {
        body_html: '<img src="https://example.com/a.png">',
        attachment_metadata: [],
      }),
    ).toBe(false);
    expect(envelope_shows_attachment(undefined, undefined)).toBe(false);
  });
});
