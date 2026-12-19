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
  detect_unsubscribe_info,
  is_mailing_list_mail,
} from "@/utils/unsubscribe_detector";

const UNSUB = "https://news.example.com/unsubscribe?u=42";
const UNSUB_ANCHOR = `<a href="${UNSUB}">Unsubscribe</a>`;

function time_ms(run: () => void) {
  const started = performance.now();

  run();

  return performance.now() - started;
}

describe("body unsubscribe scan skips quoted content", () => {
  it("ignores a link inside a blockquote", () => {
    const html = `<p>Thanks, see you there.</p><blockquote><p>Our news</p>${UNSUB_ANCHOR}</blockquote>`;

    expect(detect_unsubscribe_info(html, "").has_unsubscribe).toBe(false);
  });

  it("ignores a link inside a reply quote container", () => {
    const html = `<p>Sounds good.</p><br><br><div class="aster_quote"><div class="aster_quote_attr">On Mon, Dec 1, 2026, News &lt;news@news.example.com&gt; wrote:</div><blockquote class="aster_quote_body"><div>${UNSUB_ANCHOR}</div></blockquote></div>`;

    expect(detect_unsubscribe_info(html, "").has_unsubscribe).toBe(false);
  });

  it("ignores a link inside nested quotes after the inner quote closes", () => {
    const html = `<p>Reply</p><blockquote><blockquote>older</blockquote>${UNSUB_ANCHOR}</blockquote>`;

    expect(detect_unsubscribe_info(html, "").has_unsubscribe).toBe(false);
  });

  it("ignores a link inside a nested div of a quote container", () => {
    const html = `<p>Reply</p><div class="other aster_quote"><div><p>x</p></div><div>${UNSUB_ANCHOR}</div></div>`;

    expect(detect_unsubscribe_info(html, "").has_unsubscribe).toBe(false);
  });

  it("ignores a link inside forwarded content", () => {
    const html = `<p>Have a look</p><div class='aster-forwarded-content'>${UNSUB_ANCHOR}</div>`;

    expect(detect_unsubscribe_info(html, "").has_unsubscribe).toBe(false);
  });

  it("ignores a link after an On ... wrote: attribution", () => {
    const html = `<div>Count me in.</div><div>On Mon, Dec 1, 2026 at 9:00 AM News wrote:</div><div>${UNSUB_ANCHOR}</div>`;

    expect(detect_unsubscribe_info(html, "").has_unsubscribe).toBe(false);
  });

  it("ignores a link in quoted plain text", () => {
    const text = [
      "Count me in.",
      "",
      "On Mon, Dec 1, 2026 at 9:00 AM News wrote:",
      `> Unsubscribe: ${UNSUB}`,
    ].join("\n");

    expect(detect_unsubscribe_info("", text).has_unsubscribe).toBe(false);
  });

  it("ignores a link on a quoted plain text line without attribution", () => {
    const text = `Count me in.\n> Unsubscribe here ${UNSUB}`;

    expect(detect_unsubscribe_info("", text).has_unsubscribe).toBe(false);
  });

  it("does not mark a reply with a quoted newsletter as a mailing list", () => {
    const html = `<p>Reply</p><blockquote>${UNSUB_ANCHOR}</blockquote>`;
    const info = detect_unsubscribe_info(html, "");

    expect(is_mailing_list_mail(info, html, "")).toBe(false);
  });

  it("still finds the footer link after a quote inside the newsletter", () => {
    const html = `<p>Readers say:</p><blockquote>Great issue.</blockquote><p>${UNSUB_ANCHOR}</p>`;
    const info = detect_unsubscribe_info(html, "");

    expect(info.has_unsubscribe).toBe(true);
    expect(info.unsubscribe_link).toBe(UNSUB);
  });

  it("still finds a link in the sender's own plain text", () => {
    const text = `News of the week.\nUnsubscribe: ${UNSUB}`;

    expect(detect_unsubscribe_info("", text).unsubscribe_link).toBe(UNSUB);
  });

  it("keeps trusting the List-Unsubscribe header", () => {
    const html = `<p>Reply</p><blockquote>${UNSUB_ANCHOR}</blockquote>`;
    const info = detect_unsubscribe_info(html, "", {
      list_unsubscribe: "<https://news.example.com/header-unsub>",
    });

    expect(info.has_unsubscribe).toBe(true);
    expect(info.unsubscribe_link).toBe("https://news.example.com/header-unsub");
  });
});

describe("quoted content stripping stays linear", () => {
  const SIZE = 1_000_000;
  const hostile_bodies = [
    "<blockquote>".repeat(SIZE / 12),
    "<div class='aster_quote'>".repeat(SIZE / 25),
    "<div class=".repeat(SIZE / 11),
    "<div class='" + "x ".repeat(SIZE / 2),
    ">On ".repeat(SIZE / 4),
    "\nOn " + "a".repeat(SIZE),
    "<b".repeat(SIZE / 2),
  ];

  for (const [index, html] of hostile_bodies.entries()) {
    it(`strips hostile html body ${index} quickly`, () => {
      expect(
        time_ms(() => detect_unsubscribe_info(html + UNSUB_ANCHOR, "")),
      ).toBeLessThan(1500);
    });
  }

  it("strips a hostile quoted text body quickly", () => {
    const text = "> ".repeat(SIZE / 2) + "\n" + ">On ".repeat(SIZE / 4);

    expect(time_ms(() => detect_unsubscribe_info("", text))).toBeLessThan(
      1500,
    );
  });
});
