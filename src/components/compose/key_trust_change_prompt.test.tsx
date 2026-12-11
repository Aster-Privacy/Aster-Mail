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
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import type { KeyFingerprintChange } from "@/services/key_trust_consent";

type PromptHandler = (changes: KeyFingerprintChange[]) => Promise<boolean>;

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
vi.mock("@/services/key_trust_consent", () => ({
  set_key_trust_prompt_handler: (handler: unknown) => {
    h.handler = handler;
  },
}));

import { KeyTrustChangePrompt } from "./key_trust_change_prompt";

let container: HTMLDivElement;
let root: Root;

beforeEach(async () => {
  container = document.body.appendChild(document.createElement("div"));
  root = createRoot(container);
  await act(async () => root.render(<KeyTrustChangePrompt />));
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

it("says that the server can read a message to a contact reported as external", async () => {
  let answer!: Promise<boolean>;

  await act(async () => {
    answer = (h.handler as PromptHandler)([
      {
        email: "dana@customer.example",
        prior_fingerprint: "",
        new_fingerprint: "",
        source: "",
        observed_at: new Date().toISOString(),
        now_external: true,
      },
    ]);
  });

  const text = document.body.textContent ?? "";

  expect(text).toContain("Send without end-to-end encryption?");
  expect(text).toContain("record for dana@customer.example");
  expect(text).toContain("the server can read it");
  expect(text).not.toContain("fingerprint");

  const confirm = [...document.querySelectorAll("button")].find(
    (button) => button.textContent === "Send without encryption",
  );

  await act(async () => confirm?.click());

  await expect(answer).resolves.toBe(true);
});
