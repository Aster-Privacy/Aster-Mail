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
import type { DraftOriginPromptHandler } from "@/services/draft_origin";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({ handler: null as unknown }));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/services/draft_origin", () => ({
  set_draft_origin_prompt_handler: (handler: unknown) => {
    h.handler = handler;
  },
}));

import { DraftOriginNotice } from "./draft_origin_notice";
import { DraftOriginSendPrompt } from "./draft_origin_send_prompt";

let container: HTMLDivElement;
let root: Root;
let answer: Promise<boolean>;

async function ask(): Promise<string> {
  await act(async () => {
    answer = (h.handler as DraftOriginPromptHandler)({
      from: "me@astermail.org",
      to: ["to@example.com"],
      cc: ["cc@example.com"],
      bcc: ["bcc@example.com"],
      files: ["report.pdf", "notes.txt"],
    });
  });

  return document.body.textContent ?? "";
}

async function press(label: string): Promise<void> {
  const button = Array.from(document.querySelectorAll("button")).find(
    (item) => item.textContent === label,
  );

  await act(async () => button?.click());
}

beforeEach(async () => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  container = document.body.appendChild(document.createElement("div"));
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

describe("a draft that is not confirmed as yours", () => {
  it("lists the sender, every recipient, and the files before it is sent", async () => {
    await act(async () => root.render(<DraftOriginSendPrompt />));
    const text = await ask();

    for (const value of [
      "me@astermail.org",
      "to@example.com",
      "cc@example.com",
      "bcc@example.com",
      "mail.attachments (2)",
      "report.pdf, notes.txt",
    ]) {
      expect(text).toContain(value);
    }

    await press("common.draft_origin_send_confirm");
    await expect(answer).resolves.toBe(true);
  });

  it("announces the notice to screen readers", async () => {
    await act(async () => root.render(<DraftOriginNotice />));

    expect(container.querySelector('[role="status"]')?.textContent).toBe(
      "common.draft_origin_notice",
    );
  });
});
