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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, string>) =>
      params?.names ? `${key} ${params.names}` : key,
  }),
}));

import { QuoteChoiceModal } from "./quote_choice_modal";

import { ask_quote_choice } from "@/services/quote_choice_request";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let container: HTMLDivElement;

function button(label: string): HTMLButtonElement | undefined {
  return Array.from(document.querySelectorAll("button")).find(
    (node) => node.textContent === label,
  );
}

beforeEach(async () => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => root.render(<QuoteChoiceModal />));
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

describe("the choice to include the original text", () => {
  it("names the files that go with the text", async () => {
    let choice!: Promise<string>;

    await act(async () => {
      choice = ask_quote_choice("text", Promise.resolve(["report.pdf"]));
    });

    expect(document.body.textContent).toContain(
      "mail.quote_choice_body_with_attachments report.pdf",
    );
    await act(async () =>
      button("mail.include_text_and_attachments")?.click(),
    );
    await expect(choice).resolves.toBe("include");
  });

  it("asks about the text alone when there are no files", async () => {
    let choice!: Promise<string>;

    await act(async () => {
      choice = ask_quote_choice("text", Promise.resolve([]));
    });

    expect(document.body.textContent).toContain("mail.quote_choice_body");
    expect(document.body.textContent).not.toContain("with_attachments");
    await act(async () => button("mail.include_quoted_text")?.click());
    await expect(choice).resolves.toBe("include");
  });
});
