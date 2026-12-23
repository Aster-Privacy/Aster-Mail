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
// @vitest-environment jsdom
import { describe, expect, it } from "vitest";

import { pre_process_email_html } from "@/components/email/email_pre_process";

const QUOTE =
  '<div class="aster_quote"><div class="aster_quote_attr">On Monday, Sam wrote:</div><blockquote class="aster_quote_body">Earlier</blockquote></div>';

function render(html: string): HTMLElement {
  const body = document.createElement("div");

  body.innerHTML = pre_process_email_html(html, {
    load_remote_content: false,
    preserve_formatting: false,
    forwarded_label: "Forwarded",
    show_trimmed_label: "Show",
  } as Parameters<typeof pre_process_email_html>[1]);

  return body;
}

describe("leading blank lines in a received reply", () => {
  it("starts the message at its first text", () => {
    const body = render(
      `<div><br></div><div><br></div><br><div>Hi</div><br><br>${QUOTE}`,
    );

    expect(body.innerHTML.startsWith("<div>Hi</div>")).toBe(true);
  });

  it("trims empty lines nested inside the first block", () => {
    const body = render(`<div><div><br></div><br>Hi</div>${QUOTE}`);

    expect(body.innerHTML.startsWith("<div>Hi</div>")).toBe(true);
  });

  it("keeps empty lines between paragraphs", () => {
    const body = render(`<div>One</div><div><br></div><div>Two</div>${QUOTE}`);

    expect(
      body.innerHTML.startsWith("<div>One</div><div><br></div><div>Two</div>"),
    ).toBe(true);
  });
});
