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

const h = vi.hoisted(() => ({
  handler: null as unknown,
  vault_listeners: new Set<(event: { same_owner: boolean }) => void>(),
}));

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
vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  on_vault_cleared: (listener: (event: { same_owner: boolean }) => void) => {
    h.vault_listeners.add(listener);

    return () => h.vault_listeners.delete(listener);
  },
}));

import { KeyTrustChangePrompt } from "./key_trust_change_prompt";

let container: HTMLDivElement;
let root: Root;
let other_listeners = 0;

beforeEach(async () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  container = document.body.appendChild(document.createElement("div"));
  root = createRoot(container);
  other_listeners = h.vault_listeners.size;
  await act(async () => root.render(<KeyTrustChangePrompt />));
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  vi.useRealTimers();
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

const CONFIRM_KEY = "common.key_trust_unconfirmed_confirm";
const CHANGE_KEY = "common.key_trust_change_confirm";

function key_change(
  email: string,
  owner_public_key: string,
  extra: Partial<KeyFingerprintChange> = {},
): KeyFingerprintChange {
  return {
    email,
    prior_fingerprint: "",
    new_fingerprint: owner_public_key,
    source: "",
    observed_at: "2026-12-25T00:00:00.000Z",
    keys: { pin_id: email, binding: null, scoped: false, owner_public_key },
    ...extra,
  } as KeyFingerprintChange;
}

async function ask(changes: KeyFingerprintChange[]) {
  const asked = { answer: null as boolean | null };

  await act(async () => {
    void (h.handler as PromptHandler)(changes).then((trusted) => {
      asked.answer = trusted;
    });
  });

  return asked;
}

async function pause(ms = 500) {
  await act(async () => {
    vi.advanceTimersByTime(ms);
  });
}

async function find_button(key: string): Promise<HTMLButtonElement> {
  const { en } = await import("@/lib/i18n/translations/en");
  const label = (en.common as unknown as Record<string, string>)[
    key.replace("common.", "")
  ];
  const buttons = [
    ...document.querySelectorAll<HTMLButtonElement>(
      '[role="alertdialog"] button',
    ),
  ].filter((button) => button.textContent === label);

  expect(buttons).toHaveLength(1);

  return buttons[0];
}

async function press(key: string) {
  const button = await find_button(key);

  await act(async () => button.click());
}

async function press_enter(repeat: boolean) {
  const target = document.activeElement as HTMLElement;
  const event = new KeyboardEvent("keydown", {
    key: "Enter",
    bubbles: true,
    cancelable: true,
    repeat,
  });

  await act(async () => {
    if (target.dispatchEvent(event)) target.click();
  });
}

function shown_text(): string {
  return document.querySelector('[role="alertdialog"]')?.textContent ?? "";
}

const confirm_prompt = () => [
  key_change("dana@astermail.org", "key-dana", { unconfirmed: true }),
];
const send_prompt = () => [key_change("erin@astermail.org", "key-erin")];

it("names a first file as a first check", async () => {
  await ask([
    key_change("dana@astermail.org", "key-dana", {
      unconfirmed: true,
      first_files: true,
    }),
  ]);

  const text = document.body.textContent ?? "";

  expect(text).toContain("Sending files for the first time");
  expect(text).toContain("You haven't sent files to dana@astermail.org");
  expect(text).not.toContain("changed");
  expect(text).not.toContain("Encryption key not confirmed");
});

it("names a key saved before the update as a check", async () => {
  await ask([
    key_change("dana@astermail.org", "key-dana", {
      unconfirmed: true,
      earlier_contact: true,
    }),
  ]);

  const text = document.body.textContent ?? "";

  expect(text).toContain("Check the key before you send files");
  expect(text).toContain("To check the encryption key for dana@astermail.org");
  expect(text).not.toContain("changed");
  expect(text).not.toContain("for the first time");
  expect(text).not.toContain("Encryption key not confirmed");
});

it("keeps a confirm prompt open when a send asks about another contact", async () => {
  const confirming = await ask(confirm_prompt());
  const sending = await ask(send_prompt());

  expect(confirming.answer).toBeNull();
  expect(shown_text()).toContain("dana@astermail.org");

  await press(CONFIRM_KEY);

  expect(confirming.answer).toBe(true);
  expect(sending.answer).toBeNull();
  expect(shown_text()).toContain("erin@astermail.org");

  await pause();
  await press(CHANGE_KEY);

  expect(sending.answer).toBe(true);
});

it("keeps a send prompt open when a confirm asks about another contact", async () => {
  const sending = await ask(send_prompt());
  const confirming = await ask(confirm_prompt());

  expect(sending.answer).toBeNull();
  expect(shown_text()).toContain("erin@astermail.org");

  await press("common.cancel");

  expect(sending.answer).toBe(false);
  expect(confirming.answer).toBeNull();
  expect(shown_text()).toContain("dana@astermail.org");

  await pause();
  await press(CONFIRM_KEY);

  expect(confirming.answer).toBe(true);
});

it("does not ask again about a key that was accepted", async () => {
  const confirming = await ask(confirm_prompt());
  const same_key = await ask(confirm_prompt());
  const mixed = await ask([...confirm_prompt(), ...send_prompt()]);
  const other_key = await ask([
    key_change("dana@astermail.org", "key-dana-2", { unconfirmed: true }),
  ]);

  await press(CONFIRM_KEY);

  expect(confirming.answer).toBe(true);
  expect(same_key.answer).toBe(true);
  expect(mixed.answer).toBeNull();
  expect(shown_text()).toContain("erin@astermail.org");
  expect(shown_text()).not.toContain("dana@astermail.org");

  await pause();
  await press(CHANGE_KEY);

  expect(mixed.answer).toBe(true);
  expect(other_key.answer).toBeNull();

  await pause();
  await press("common.cancel");

  expect(other_key.answer).toBe(false);
});

it("asks again about the same key after a decline", async () => {
  const first = await ask(confirm_prompt());
  const second = await ask(confirm_prompt());

  await press("common.cancel");

  expect(first.answer).toBe(false);
  expect(second.answer).toBeNull();
  expect(shown_text()).toContain("dana@astermail.org");
});

it("asks for each message that goes out without encryption", async () => {
  const external = () => [
    key_change("dana@customer.example", "", {
      now_external: true,
      keys: undefined,
    }),
  ];
  const first = await ask(external());
  const second = await ask(external());

  await press("common.key_trust_missing_confirm");

  expect(first.answer).toBe(true);
  expect(second.answer).toBeNull();
});

it("declines every waiting prompt when it unmounts", async () => {
  const first = await ask(confirm_prompt());
  const second = await ask(send_prompt());

  await act(async () => root.unmount());

  expect(first.answer).toBe(false);
  expect(second.answer).toBe(false);
  expect(h.handler).toBeNull();
  expect(h.vault_listeners.size).toBe(other_listeners);
});

it("declines every waiting prompt when the account changes", async () => {
  const first = await ask(confirm_prompt());
  const second = await ask(send_prompt());

  await act(async () =>
    h.vault_listeners.forEach((listener) => listener({ same_owner: true })),
  );
  expect(first.answer).toBeNull();

  await act(async () =>
    h.vault_listeners.forEach((listener) => listener({ same_owner: false })),
  );

  expect(first.answer).toBe(false);
  expect(second.answer).toBe(false);
  expect(shown_text()).toBe("");
});

const other_confirm_prompt = () => [
  key_change("finn@astermail.org", "key-finn", { unconfirmed: true }),
];

it("answers a single prompt at once", async () => {
  const only = await ask(confirm_prompt());

  expect((await find_button(CONFIRM_KEY)).disabled).toBe(false);
  await press(CONFIRM_KEY);

  expect(only.answer).toBe(true);
  expect(shown_text()).toBe("");
});

it("accepts only the first prompt on a double click", async () => {
  const first = await ask(confirm_prompt());
  const second = await ask(other_confirm_prompt());

  await press(CONFIRM_KEY);
  await press(CONFIRM_KEY);

  expect(first.answer).toBe(true);
  expect(second.answer).toBeNull();
  expect(shown_text()).toContain("finn@astermail.org");
  expect((await find_button(CONFIRM_KEY)).disabled).toBe(true);

  await pause(499);
  await press(CONFIRM_KEY);
  expect(second.answer).toBeNull();

  await pause(1);
  await press(CONFIRM_KEY);
  expect(second.answer).toBe(true);
});

it("answers one prompt when the same button is clicked twice", async () => {
  const first = await ask(confirm_prompt());
  const second = await ask(other_confirm_prompt());
  const button = await find_button(CONFIRM_KEY);

  await act(async () => {
    button.click();
    button.click();
  });

  expect(first.answer).toBe(true);
  expect(second.answer).toBeNull();
});

it("declines only the first prompt on a double click", async () => {
  const first = await ask(confirm_prompt());
  const second = await ask(other_confirm_prompt());

  await press("common.cancel");
  await press("common.cancel");

  expect(first.answer).toBe(false);
  expect(second.answer).toBeNull();

  await pause();
  await press("common.cancel");

  expect(second.answer).toBe(false);
});

it("ignores a held Enter key on the next prompt", async () => {
  const first = await ask(confirm_prompt());
  const second = await ask(other_confirm_prompt());

  (await find_button(CONFIRM_KEY)).focus();
  await press_enter(false);
  expect(first.answer).toBe(true);

  await press_enter(true);
  expect(second.answer).toBeNull();

  await pause();
  (await find_button(CONFIRM_KEY)).focus();
  await press_enter(true);
  expect(second.answer).toBeNull();

  await press_enter(false);
  expect(second.answer).toBe(true);
});

it("holds a prompt that arrives right after an answer", async () => {
  await ask(confirm_prompt());
  await press(CONFIRM_KEY);
  await pause(400);

  const next = await ask(other_confirm_prompt());

  await pause(400);
  await press(CONFIRM_KEY);
  expect(next.answer).toBeNull();

  await pause(100);
  await press(CONFIRM_KEY);
  expect(next.answer).toBe(true);
});

it("keeps focus in place when the next prompt can be answered", async () => {
  await ask(confirm_prompt());
  await ask(other_confirm_prompt());
  await press(CONFIRM_KEY);

  const cancel = await find_button("common.cancel");

  expect(document.activeElement).toBe(cancel);
  await pause();

  expect((await find_button(CONFIRM_KEY)).disabled).toBe(false);
  expect(document.activeElement).toBe(cancel);
});

it("does not hold a new prompt after the account changes", async () => {
  await ask(confirm_prompt());
  await ask(other_confirm_prompt());
  await press(CONFIRM_KEY);
  await act(async () =>
    h.vault_listeners.forEach((listener) => listener({ same_owner: false })),
  );

  const next = await ask(send_prompt());

  await press(CHANGE_KEY);

  expect(next.answer).toBe(true);
});
