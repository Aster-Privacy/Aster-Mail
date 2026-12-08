//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, useState, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";

import { RecipientField } from "@/components/compose/compose_recipients";
import type { RecipientFieldName } from "@/components/compose/recipient_chip_actions";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const copy_text_mock = vi.fn(async (_value: string) => true);
const show_toast_mock = vi.fn();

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

vi.mock("@/utils/copy_text", () => ({
  copy_text: (value: string) => copy_text_mock(value),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: (...args: unknown[]) => show_toast_mock(...args),
}));

vi.mock("@/components/ui/dropdown_menu", () => ({
  DropdownMenu: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  DropdownMenuTrigger: ({ children }: { children: ReactNode }) => (
    <>{children}</>
  ),
  DropdownMenuContent: ({ children }: { children: ReactNode }) => (
    <div role="menu">{children}</div>
  ),
  DropdownMenuItem: ({
    children,
    onSelect,
  }: {
    children: ReactNode;
    onSelect?: () => void;
  }) => (
    <button role="menuitem" type="button" onClick={() => onSelect?.()}>
      {children}
    </button>
  ),
  DropdownMenuSeparator: () => <hr />,
}));

vi.mock("@/components/common/email_autocomplete", () => ({
  EmailAutocomplete: ({
    value,
    on_change,
    on_select,
  }: {
    value: string;
    on_change: (value: string) => void;
    on_select: (email: string) => void;
  }) => (
    <input
      data-main-input
      value={value}
      onChange={(e) => on_change(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") on_select(value);
      }}
    />
  ),
}));

class StubResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

let container: HTMLDivElement;
let root: Root;
let recipients_seen: string[];
let moves: [string, RecipientFieldName][];
let added: string[];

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
  moves = [];
  added = [];
  copy_text_mock.mockClear();
  show_toast_mock.mockClear();
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function FieldHarness({
  field,
  initial,
  others = [],
}: {
  field: RecipientFieldName;
  initial: string[];
  others?: string[];
}) {
  const [recipients, set_recipients] = useState(initial);
  const [text, set_text] = useState("");

  recipients_seen = recipients;

  return (
    <RecipientField
      all_recipients={[...recipients, ...others]}
      field={field}
      input_value={text}
      label="To"
      on_add_recipient={(email) => {
        added.push(email);
        set_recipients((prev) => [...prev, email]);
      }}
      on_input_change={set_text}
      on_move_recipient={(email, target) => {
        moves.push([email, target]);
        set_recipients((prev) => prev.filter((r) => r !== email));
      }}
      on_remove_last={() => set_recipients((prev) => prev.slice(0, -1))}
      on_remove_recipient={(email) =>
        set_recipients((prev) => prev.filter((r) => r !== email))
      }
      on_replace_recipient={(from, email) =>
        set_recipients((prev) => prev.map((r) => (r === from ? email : r)))
      }
      recipients={recipients}
    />
  );
}

function render_field(
  field: RecipientFieldName,
  initial: string[],
  others: string[] = [],
) {
  act(() => {
    root.render(<FieldHarness field={field} initial={initial} others={others} />);
  });
}

function menu_labels(email: string): string[] {
  const chip = container.querySelector(`[data-recipient-chip="${email}"]`)!;
  const menu = chip.parentElement!.querySelector('[role="menu"]')!;

  return Array.from(menu.querySelectorAll('[role="menuitem"]')).map(
    (item) => item.textContent ?? "",
  );
}

function click_item(email: string, label: string) {
  const chip = container.querySelector(`[data-recipient-chip="${email}"]`)!;
  const item = Array.from(
    chip.parentElement!.querySelectorAll<HTMLElement>('[role="menuitem"]'),
  ).find((el) => el.textContent === label)!;

  act(() => {
    item.click();
  });
}

function edit_input(): HTMLInputElement | null {
  return container.querySelector<HTMLInputElement>("[data-recipient-edit]");
}

function type_into(input: HTMLInputElement, value: string) {
  const set_value = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )!.set!;

  act(() => {
    set_value.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function press(target: HTMLElement, key: string) {
  act(() => {
    target.dispatchEvent(
      new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
    );
  });
}

describe("recipient chip menu", () => {
  it("lists edit, copy, the other two fields, and remove", () => {
    render_field("to", ["ana@example.com"]);

    expect(menu_labels("ana@example.com")).toEqual([
      "common.edit",
      "common.copy_address",
      "mail.move_to_cc_field",
      "mail.move_to_bcc_field",
      "common.remove",
    ]);
  });

  it("offers To and Bcc from the Cc field", () => {
    render_field("cc", ["ana@example.com"]);

    expect(menu_labels("ana@example.com")).toEqual([
      "common.edit",
      "common.copy_address",
      "mail.move_to_to_field",
      "mail.move_to_bcc_field",
      "common.remove",
    ]);
  });

  it("copies the address and shows the copied toast", async () => {
    render_field("to", ["ana@example.com"]);

    click_item("ana@example.com", "common.copy_address");
    await act(async () => {
      await Promise.resolve();
    });

    expect(copy_text_mock).toHaveBeenCalledWith("ana@example.com");
    expect(show_toast_mock).toHaveBeenCalledWith(
      "common.copied_to_clipboard",
      "success",
    );
  });

  it("moves the address to the chosen field", () => {
    render_field("to", ["ana@example.com", "ben@example.com"]);

    click_item("ben@example.com", "mail.move_to_bcc_field");

    expect(moves).toEqual([["ben@example.com", "bcc"]]);
    expect(recipients_seen).toEqual(["ana@example.com"]);
  });

  it("removes the address and keeps focus in the field", async () => {
    render_field("to", ["ana@example.com"]);

    click_item("ana@example.com", "common.remove");
    await act(async () => {
      await new Promise((resolve) => requestAnimationFrame(resolve));
    });

    expect(recipients_seen).toEqual([]);
    expect(document.activeElement).toBe(
      container.querySelector("[data-main-input]"),
    );
  });
});

describe("editing a recipient chip", () => {
  it("opens the address for editing and commits a corrected one on Enter", () => {
    render_field("to", ["ana@exmaple.com", "ben@example.com"]);

    click_item("ana@exmaple.com", "common.edit");
    const input = edit_input()!;

    expect(input.value).toBe("ana@exmaple.com");
    expect(document.activeElement).toBe(input);

    type_into(input, "ana@example.com");
    press(input, "Enter");

    expect(edit_input()).toBeNull();
    expect(recipients_seen).toEqual(["ana@example.com", "ben@example.com"]);
  });

  it("keeps an invalid address open with an error instead of dropping it", () => {
    render_field("to", ["ana@example.com"]);

    click_item("ana@example.com", "common.edit");
    type_into(edit_input()!, "ana@");
    press(edit_input()!, "Enter");

    expect(edit_input()).not.toBeNull();
    expect(edit_input()!.getAttribute("aria-invalid")).toBe("true");
    expect(container.querySelector('[role="alert"]')?.textContent).toBe(
      "common.enter_valid_email",
    );
    expect(recipients_seen).toEqual(["ana@example.com"]);
  });

  it("restores the chip on Escape", () => {
    render_field("to", ["ana@example.com"]);

    click_item("ana@example.com", "common.edit");
    type_into(edit_input()!, "someone@else.com");
    press(edit_input()!, "Escape");

    expect(edit_input()).toBeNull();
    expect(recipients_seen).toEqual(["ana@example.com"]);
  });

  it("commits on a comma and removes the recipient when cleared", () => {
    render_field("to", ["ana@example.com", "ben@example.com"]);

    click_item("ana@example.com", "common.edit");
    type_into(edit_input()!, "");
    press(edit_input()!, ",");

    expect(recipients_seen).toEqual(["ben@example.com"]);
  });
});

describe("recipient chip keyboard", () => {
  it("moves between chips with the arrow keys and removes one with Delete", () => {
    render_field("to", ["ana@example.com", "ben@example.com"]);
    const first = container.querySelector<HTMLElement>(
      '[data-recipient-chip="ana@example.com"]',
    )!;

    act(() => first.focus());
    press(first, "ArrowRight");

    const second = container.querySelector<HTMLElement>(
      '[data-recipient-chip="ben@example.com"]',
    )!;

    expect(document.activeElement).toBe(second);

    press(second, "Delete");

    expect(recipients_seen).toEqual(["ana@example.com"]);
  });
});

describe("adding a recipient", () => {
  it("skips an address already present in another field regardless of case", () => {
    render_field("bcc", [], ["Ana@Example.com"]);
    const input = container.querySelector<HTMLInputElement>("[data-main-input]")!;

    type_into(input, "ana@example.com");
    press(input, "Enter");

    expect(added).toEqual([]);
    expect(input.value).toBe("");
  });
});
