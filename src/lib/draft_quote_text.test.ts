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
  draft_has_quote,
  draft_quote_pieces,
  draft_still_quotes,
  quote_matches_source,
} from "./draft_quote_text";

const labels = ["From:", "Date:", "Subject:"];
const header =
  "---------- Forwarded message ---------<br>From: Sam<br>Date: Monday<br>Subject: Plans<br><br>";

describe("quoted text in a draft", () => {
  it("reads the wrapped quote and not the reply", () => {
    expect(
      draft_quote_pieces(
        '<p>My reply</p><div class="aster_quote"><div class="aster_quote_attr">Sam wrote</div><blockquote class="aster_quote_body"><p>Earlier words</p></blockquote></div>',
        labels,
        true,
      ),
    ).toEqual(["Earlier words"]);
  });

  it("reads the text after a forward header", () => {
    expect(
      draft_quote_pieces(`Note<br>${header}<p>Earlier words</p>`, labels, true),
    ).toEqual(["Earlier words"]);
    expect(draft_quote_pieces(`Note<br>${header}`, labels, true)).toEqual([]);
  });

  it("reads plain text quote lines only when the draft has an original", () => {
    const draft = "My reply<br>&gt; Earlier words";

    expect(draft_quote_pieces(draft, labels, true)).toEqual([
      "> Earlier words",
    ]);
    expect(draft_quote_pieces(draft, labels, false)).toEqual([]);
  });

  it("follows the quote through edits until it is removed", () => {
    const pieces = ["Earlier words of the message", "Ok"];

    expect(
      draft_still_quotes("<b>Earlier words</b> of the message", pieces),
    ).toBe(true);
    expect(draft_still_quotes("<p>Ok, my reply</p>", pieces)).toBe(false);
    expect(draft_still_quotes("<p>My reply</p>", [])).toBe(false);
  });

  it("follows short lines after the long ones are removed", () => {
    const pieces = ["Earlier words of the message", "482913", "Room B"];

    expect(draft_still_quotes("<p>It says 482913</p>", pieces)).toBe(true);
    expect(draft_still_quotes("<p>Hi</p><p>Room B</p>", pieces)).toBe(true);
    expect(draft_still_quotes("<p>Hi</p>", pieces)).toBe(false);
  });

  it("tells a reply with a quote from one without", () => {
    expect(draft_has_quote("<p>My reply</p>", labels)).toBe(false);
    expect(draft_has_quote("My reply<br>&gt; Earlier", labels)).toBe(true);
    expect(
      draft_has_quote('<div class="aster_quote">Earlier</div>', labels),
    ).toBe(true);
  });
});

describe("quoted text and the message it is saved under", () => {
  const quoted = (body: string, line = "Sam wrote") =>
    `<p>My reply</p><div class="aster_quote"><div class="aster_quote_attr">${line}</div><blockquote class="aster_quote_body">${body}</blockquote></div>`;
  const matches = (draft: string, source: string) =>
    quote_matches_source(draft, labels, source, (line) => line === "Sam wrote");

  it.each([
    ["the same text", quoted("<p>Earlier words</p>", "Lee wrote"), true],
    ["other text", quoted("<p>Something else</p>", "Lee wrote"), false],
    ["other text under the same line", quoted("<p>Something else</p>"), false],
    [
      "an answer between its lines",
      quoted("<p>Earlier words</p><p>Friday works</p>"),
      true,
    ],
    [
      "added text under another line",
      quoted("<p>Earlier words</p><p>Friday works</p>", "Lee wrote"),
      false,
    ],
    [
      "a matching line inside the quote",
      quoted(
        '<p>Earlier words</p><p>Something else</p><div class="aster_quote_attr">Sam wrote</div>',
        "Lee wrote",
      ),
      false,
    ],
    ["plain lines", "My reply<br>&gt; Earlier words", true],
    ["other plain lines", "My reply<br>&gt; Something else", false],
    ["part of a short word", quoted("<p>Earl</p>", "Lee wrote"), false],
    [
      "a picture it cannot compare",
      quoted('<p>Earlier words</p><img src="cid:a">', "Lee wrote"),
      false,
    ],
    [
      "a picture in the reply only",
      `<img src="cid:a">${quoted("<p>Earlier words</p>", "Lee wrote")}`,
      true,
    ],
  ])("compares %s", (_kind, draft, is_match) => {
    expect(matches(draft, "<p>Earlier words</p><p>More</p>")).toBe(is_match);
  });
});
