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

import { pre_process_email_html } from "@/components/email/email_pre_process";

const options = {
  forwarded_label: "Forwarded message",
  show_trimmed_label: "Show trimmed content",
  preserve_formatting: false,
  load_remote_content: false,
  proxy_base: "",
};

function render(html: string): Document {
  return new DOMParser().parseFromString(
    pre_process_email_html(html, options),
    "text/html",
  );
}

describe("quote wrappers with an empty first blockquote", () => {
  for (const wrapper of ["gmail_quote", "yahoo_quoted", "aster_quote"]) {
    it(`keeps the content of a ${wrapper} wrapper`, () => {
      const doc = render(
        `<div>See below.</div><div class="${wrapper}"><div>Earlier header</div><blockquote></blockquote><div>The forwarded details</div></div>`,
      );

      expect(doc.body.textContent).toContain("The forwarded details");
      expect(doc.querySelector(".aster-quote-toggle")).not.toBe(null);
    });
  }

  it("keeps content held by a later blockquote", () => {
    const doc = render(
      `<div>See below.</div><div class="gmail_quote"><blockquote>&nbsp;</blockquote><blockquote>Second block text</blockquote></div>`,
    );

    expect(doc.body.textContent).toContain("Second block text");
  });

  it("keeps a forwarded message that has no other text", () => {
    const doc = render(
      `<div class="gmail_quote"><blockquote></blockquote><div>Only forwarded text</div></div>`,
    );

    expect(doc.body.textContent).toContain("Only forwarded text");
  });

  for (const attribution of ["aster_quote_attr", "gmail_attr"]) {
    it(`still drops a quote that holds only a ${attribution} line`, () => {
      const doc = render(
        `<div>Hi,</div><div class="gmail_quote"><div class="${attribution}">On Mon, Bob wrote:</div><blockquote><div><br></div></blockquote></div>`,
      );

      expect(doc.querySelector(".aster-quote-toggle")).toBe(null);
      expect(doc.body.textContent).not.toContain("Bob wrote");
    });
  }
});
