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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { PostQuantumPromptHandler } from "@/services/post_quantum_consent";

const h = vi.hoisted(() => ({ handler: null as unknown }));

vi.mock("@/lib/i18n/context", async () => {
  const { en } = await import("@/lib/i18n/translations/en");
  const common: Record<string, string> = { ...en.common };

  return {
    use_i18n: () => ({
      t: (key: string, params: Record<string, string> = {}) =>
        Object.entries(params).reduce(
          (text, [name, value]) => text.replace(`{{${name}}}`, value),
          common[key.replace("common.", "")] ?? key,
        ),
    }),
  };
});
vi.mock("@/services/post_quantum_consent", () => ({
  set_post_quantum_prompt_handler: (handler: unknown) => {
    h.handler = handler;
  },
}));

import { PostQuantumSendPrompt } from "./post_quantum_send_prompt";

import { en } from "@/lib/i18n/translations/en";

const NOT_PUBLISHED = "has not published post-quantum keys yet";
const NOT_CONFIRMED = "could not confirm post-quantum keys for";
const DOWNGRADED = "found none it can confirm for this message";
const PLAIN_TITLE = "Send without post-quantum encryption?";
const DOWNGRADE_TITLE = "Send without the expected post-quantum keys?";

let container: HTMLDivElement;
let root: Root;
let answer: Promise<boolean>;

async function ask(
  recipients: string[],
  downgraded: string[] = [],
  unverified: string[] = [],
): Promise<string> {
  await act(async () => {
    answer = (h.handler as PostQuantumPromptHandler)(
      recipients,
      downgraded,
      unverified,
    );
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
  await act(async () => root.render(<PostQuantumSendPrompt />));
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

describe("post-quantum send prompt", () => {
  it("says the recipient has not published keys only when that is the reason", async () => {
    const text = await ask(["ana@astermail.org"]);

    expect(text).toContain(PLAIN_TITLE);
    expect(text).toContain(`ana@astermail.org ${NOT_PUBLISHED}`);
    expect(text).not.toContain(NOT_CONFIRMED);
    expect(text).not.toContain(DOWNGRADED);
  });

  it("says the keys could not be confirmed", async () => {
    const text = await ask(["ana@astermail.org"], [], ["ana@astermail.org"]);

    expect(text).toContain(PLAIN_TITLE);
    expect(text).toContain(`${NOT_CONFIRMED} ana@astermail.org`);
    expect(text).not.toContain(NOT_PUBLISHED);
  });

  it("says the expected keys are missing", async () => {
    const text = await ask(["ana@astermail.org"], ["ana@astermail.org"]);

    expect(text).toContain(DOWNGRADE_TITLE);
    expect(text).toContain(DOWNGRADED);
    expect(text).not.toContain(NOT_PUBLISHED);
  });

  it("gives every recipient of a group send their own reason", async () => {
    const text = await ask(
      ["new@astermail.org", "old@astermail.org", "odd@astermail.org"],
      ["old@astermail.org"],
      ["odd@astermail.org"],
    );

    expect(text).toContain(DOWNGRADE_TITLE);
    expect(text).toContain("old@astermail.org publishes post-quantum keys");
    expect(text).toContain(`${NOT_CONFIRMED} odd@astermail.org`);
    expect(text).toContain(`new@astermail.org ${NOT_PUBLISHED}`);
    for (const [message, recipient] of [
      [en.common.post_quantum_downgrade_message, "old@astermail.org"],
      [en.common.post_quantum_unverified_message, "odd@astermail.org"],
      [en.common.post_quantum_unavailable_message, "new@astermail.org"],
    ]) {
      expect(text).toContain(message.replace("{{recipients}}", recipient));
      expect(text.split(recipient)).toHaveLength(2);
    }
  });

  it("returns the answer for an unverified recipient", async () => {
    await ask(["ana@astermail.org"], [], ["ana@astermail.org"]);
    await press("Cancel");
    await expect(answer).resolves.toBe(false);

    await ask(["ana@astermail.org"], [], ["ana@astermail.org"]);
    await press("Send anyway");
    await expect(answer).resolves.toBe(true);
  });
});
