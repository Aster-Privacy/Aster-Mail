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
import type {
  DraftOptionsPromptHandler,
  DraftSendQuestion,
} from "@/services/draft_options_consent";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({ handler: null as unknown }));

vi.mock("@/lib/i18n/context", async () => {
  const { en } = await import("@/lib/i18n/translations/en");
  const common: Record<string, string> = { ...en.common };

  return {
    use_i18n: () => ({
      t: (key: string, params: Record<string, unknown> = {}) =>
        Object.entries(params).reduce(
          (text, [name, value]) => text.replace(`{{${name}}}`, String(value)),
          common[key.replace("common.", "")] ?? key,
        ),
    }),
  };
});
vi.mock("@/services/draft_options_consent", () => ({
  set_draft_options_prompt_handler: (handler: unknown) => {
    h.handler = handler;
  },
}));

import { DraftOptionsSendPrompt } from "./draft_options_send_prompt";

import { en } from "@/lib/i18n/translations/en";

let container: HTMLDivElement;
let root: Root;
let answer: Promise<boolean>;

async function ask(
  expiry: boolean,
  password: boolean,
  files: Pick<DraftSendQuestion, "attachments" | "missing_files"> = {},
): Promise<string> {
  await act(async () => {
    answer = (h.handler as DraftOptionsPromptHandler)({
      expiry,
      password,
      ...files,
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
  container = document.body.appendChild(document.createElement("div"));
  root = createRoot(container);
  await act(async () => root.render(<DraftOptionsSendPrompt />));
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

describe("the prompt before a draft is sent without its options", () => {
  it.each([
    ["both", true, true, en.common.draft_options_send_both],
    ["the password", false, true, en.common.draft_options_send_password],
    ["the expiry", true, false, en.common.draft_options_send_expiry],
  ])("names %s", async (_label, expiry, password, message) => {
    const text = await ask(expiry, password);

    expect(text).toContain(en.common.draft_options_send_title);
    expect(text).toContain(message);
  });

  it("names missing files without the options", async () => {
    const text = await ask(false, false, { attachments: true });

    expect(text).toContain(en.common.draft_files_send_title);
    expect(text).toContain(en.common.draft_files_missing);
    expect(text).not.toContain(en.common.draft_options_send_expiry);

    await press(en.common.draft_files_send_confirm);
    await expect(answer).resolves.toBe(true);
  });

  it.each([
    [
      "the names when all are known",
      { names: ["report.pdf", "notes.txt"], count: 2 },
      en.common.draft_files_missing_named.replace(
        "{{names}}",
        "report.pdf, notes.txt",
      ),
    ],
    [
      "how many when a name is unknown",
      { names: ["report.pdf"], count: 3 },
      en.common.draft_files_missing_count.replace("{{count}}", "3"),
    ],
  ])("shows %s", async (_label, missing_files, message) => {
    const text = await ask(false, false, { attachments: true, missing_files });

    expect(text).toContain(message);
    expect(text).not.toContain(en.common.draft_files_missing);
  });

  it("names missing files and options together", async () => {
    const text = await ask(false, true, { attachments: true });

    expect(text).toContain(en.common.draft_files_options_send_title);
    expect(text).toContain(en.common.draft_options_send_password);
    expect(text).toContain(en.common.draft_files_missing);

    await press("Cancel");
    await expect(answer).resolves.toBe(false);
  });

  it("returns the answer", async () => {
    await ask(true, true);
    await press("Cancel");
    await expect(answer).resolves.toBe(false);

    await ask(true, true);
    await press(en.common.draft_options_send_confirm);
    await expect(answer).resolves.toBe(true);
  });

  it("answers no when a second prompt replaces the first", async () => {
    await ask(true, true);
    const first = answer;

    await ask(false, true);

    await expect(first).resolves.toBe(false);
  });
});
