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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";

import { RecipientField } from "@/components/compose/compose_recipients";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
  use_translation: () => ({ t: (key: string) => key }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { show_encryption_indicators: false },
  }),
}));

vi.mock("@/services/api/keys", () => ({
  is_internal_email: () => false,
  discover_external_keys_batch: vi.fn(async () => ({ data: [] })),
}));

vi.mock("@/services/recipient_existence", () => ({
  is_unregistered_aster_address: vi.fn(async () => false),
}));

vi.mock("@/hooks/use_peer_profile", () => ({
  use_peer_profile: () => null,
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => <span />,
}));

class StubResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

const PASTED_SENTENCE =
  "please send the quarterly report to sam@example.com before friday thanks";

let container: HTMLDivElement;
let root: Root;
let recipients_seen: string[];

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    globalThis.ResizeObserver ?? StubResizeObserver,
  );
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(1000);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  recipients_seen = [];
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function FieldHarness({
  initial_recipients,
  initial_text,
}: {
  initial_recipients: string[];
  initial_text: string;
}) {
  const [recipients, set_recipients] = useState(initial_recipients);
  const [text, set_text] = useState(initial_text);

  recipients_seen = recipients;

  return (
    <RecipientField
      input_value={text}
      label="To"
      on_add_recipient={(email) => set_recipients((prev) => [...prev, email])}
      on_input_change={set_text}
      on_remove_last={() => set_recipients((prev) => prev.slice(0, -1))}
      on_remove_recipient={(email) =>
        set_recipients((prev) => prev.filter((r) => r !== email))
      }
      recipients={recipients}
    />
  );
}

function render_field(initial_recipients: string[], initial_text: string) {
  act(() => {
    root.render(
      <FieldHarness
        initial_recipients={initial_recipients}
        initial_text={initial_text}
      />,
    );
  });
}

function get_input(): HTMLInputElement {
  return container.querySelector("input")!;
}

function press_backspace(repeat: boolean): void {
  const input = get_input();
  const event = new KeyboardEvent("keydown", {
    key: "Backspace",
    repeat,
    bubbles: true,
    cancelable: true,
  });

  act(() => {
    input.dispatchEvent(event);
  });

  if (event.defaultPrevented || input.value.length === 0) return;

  const set_value = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )!.set!;

  act(() => {
    set_value.call(input, input.value.slice(0, -1));
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function hold_backspace(repeats: number): void {
  press_backspace(false);
  for (let i = 0; i < repeats; i++) press_backspace(true);
}

describe("held Backspace in a recipient field", () => {
  it("deletes multi-word text one character at a time through every word", () => {
    render_field([], PASTED_SENTENCE);

    const lengths: number[] = [];

    press_backspace(false);
    lengths.push(get_input().value.length);
    while (get_input().value.length > 0 && lengths.length < 500) {
      press_backspace(true);
      lengths.push(get_input().value.length);
    }

    expect(get_input().value).toBe("");
    expect(lengths.length).toBe(PASTED_SENTENCE.length);
    lengths.forEach((length, index) => {
      expect(length).toBe(PASTED_SENTENCE.length - index - 1);
    });
    expect(recipients_seen).toEqual([]);
  });

  it("does not turn an address inside the text into a recipient while deleting", () => {
    render_field([], "sam@example.com and more words");

    hold_backspace(40);

    expect(get_input().value).toBe("");
    expect(recipients_seen).toEqual([]);
  });

  it("stops at the recipient boundary when a held key empties the text", () => {
    render_field(["one@example.com", "two@example.com"], "hello there world");

    hold_backspace(60);

    expect(get_input().value).toBe("");
    expect(recipients_seen).toEqual(["one@example.com", "two@example.com"]);
  });

  it("removes the last recipient on a fresh press after the key is released", () => {
    render_field(["one@example.com", "two@example.com"], "hello");

    hold_backspace(20);
    expect(recipients_seen).toEqual(["one@example.com", "two@example.com"]);

    press_backspace(false);

    expect(recipients_seen).toEqual(["one@example.com"]);
    expect(get_input().value).toBe("two@example.com");
  });

  it("ignores held repeats on an empty field so recipients are not removed", () => {
    render_field(["one@example.com", "two@example.com"], "");

    for (let i = 0; i < 10; i++) press_backspace(true);

    expect(recipients_seen).toEqual(["one@example.com", "two@example.com"]);
  });
});
