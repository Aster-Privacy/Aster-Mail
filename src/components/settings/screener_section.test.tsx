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
import type { ReactNode } from "react";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const api = vi.hoisted(() => ({
  get_screener_settings: vi.fn(),
  save_screener_settings: vi.fn(),
  list_held_senders: vi.fn(),
}));
const decisions = vi.hoisted(() => ({
  load_decisions: vi.fn(),
  change_decision: vi.fn(),
}));
const addresses = vi.hoisted(() => ({ load_screen_addresses: vi.fn() }));
const toast = vi.hoisted(() => ({ show_toast: vi.fn() }));

vi.mock("@/services/api/screener", () => api);
vi.mock("@/services/api/blocked_senders", () => ({}));
vi.mock("@/components/screener/held_items", () => ({
  load_held_items: vi.fn(async () => []),
}));
vi.mock("@/components/screener/release_contacts", () => ({
  release_contact_senders: vi.fn(async () => []),
}));
vi.mock(
  "@/components/screener/screener_decisions",
  async (import_original) => ({
    ...(await import_original<
      typeof import("@/components/screener/screener_decisions")
    >()),
    load_decisions: decisions.load_decisions,
    change_decision: decisions.change_decision,
  }),
);
vi.mock(
  "@/components/screener/screener_addresses",
  async (import_original) => ({
    ...(await import_original<
      typeof import("@/components/screener/screener_addresses")
    >()),
    load_screen_addresses: addresses.load_screen_addresses,
  }),
);
vi.mock("@/components/toast/simple_toast", () => toast);
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { email: "me@me.example" } }),
}));
vi.mock("@/lib/i18n/context", async () => {
  const { en_translate } = await import("@/tests/en_translate");

  return { use_i18n: () => ({ t: en_translate }) };
});
vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));
vi.mock("@aster/ui", async (import_original) => {
  const actual = await import_original<typeof import("@aster/ui")>();

  return {
    ...actual,
    SettingToggleRow: ({
      label,
      description,
      note,
      checked,
      on_change,
      disabled,
    }: {
      label: string;
      description?: ReactNode;
      note?: ReactNode;
      checked: boolean;
      on_change: (value: boolean) => void;
      disabled?: boolean;
    }) => (
      <div>
        <button
          aria-checked={checked}
          aria-label={label}
          disabled={disabled}
          role="switch"
          type="button"
          onClick={() => on_change(!checked)}
        />
        <span>{description}</span>
        <span>{note}</span>
      </div>
    ),
  };
});
vi.mock("@/components/ui/select", () => ({
  Select: ({
    value,
    onValueChange,
    disabled,
    children,
  }: {
    value: string;
    onValueChange: (v: string) => void;
    disabled?: boolean;
    children: ReactNode;
  }) => (
    <select
      disabled={disabled}
      value={value}
      onChange={(e) => onValueChange(e.currentTarget.value)}
    >
      {children}
    </select>
  ),
  SelectTrigger: () => null,
  SelectValue: () => null,
  SelectContent: ({ children }: { children: ReactNode }) => <>{children}</>,
  SelectItem: ({ value, children }: { value: string; children: ReactNode }) => (
    <option value={value}>{children}</option>
  ),
}));

import { ScreenerSection } from "./screener_section";

import { reset_screener_store } from "@/stores/screener_store";

const SETTINGS = {
  enabled: true,
  screen_all_addresses: true,
  address_ids: [] as string[],
  undecided: "keep",
  notify: false,
  bypass: { contacts: true, sent_to: true, replies: true, allowlist: true },
};

let container: HTMLDivElement;
let root: Root;

async function flush() {
  await act(async () => {
    for (let i = 0; i < 8; i++) await Promise.resolve();
  });
}

async function render() {
  await act(async () => {
    root.render(<ScreenerSection />);
  });
  await flush();
}

function toggle(label: string): HTMLButtonElement {
  const found = container.querySelector(
    `[role='switch'][aria-label="${label}"]`,
  );

  if (!found) throw new Error(`no switch ${label}`);

  return found as HTMLButtonElement;
}

function select_with(value: string): HTMLSelectElement {
  const found = Array.from(container.querySelectorAll("select")).find((s) =>
    Array.from(s.options).some((o) => o.value === value),
  );

  if (!found) throw new Error(`no select with ${value}`);

  return found;
}

async function choose(select: HTMLSelectElement, value: string) {
  await act(async () => {
    select.value = value;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  });
  await flush();
}

beforeEach(() => {
  reset_screener_store();
  api.get_screener_settings.mockResolvedValue({ status: "ok", data: SETTINGS });
  api.list_held_senders.mockResolvedValue({ status: "ok", data: [] });
  api.save_screener_settings.mockImplementation(async (s) => ({
    status: "ok",
    data: s,
  }));
  addresses.load_screen_addresses.mockResolvedValue([
    { id: "primary", address: "me@me.example", pinned: false },
    { id: "a1", address: "travel@me.example", pinned: false },
    { id: "a2", address: "shop@me.example", pinned: true },
  ]);
  decisions.load_decisions.mockResolvedValue({
    status: "ok",
    items: [
      {
        id: "d1",
        email: "deals@northwind.example",
        kind: "let_in",
        mode: null,
        is_domain: false,
        decided_at: "2026-12-16T09:00:00Z",
      },
      {
        id: "d2",
        email: "billing@fabrikam-payments.example",
        kind: "block",
        mode: "spam",
        is_domain: false,
        decided_at: "2026-12-15T09:00:00Z",
      },
    ],
    next_cursor: "c2",
  });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.clearAllMocks();
});

describe("ScreenerSection", () => {
  it("toggling the main switch saves settings", async () => {
    await render();

    await act(async () => {
      toggle("Hold mail from new senders").click();
    });
    await flush();

    expect(api.save_screener_settings).toHaveBeenCalledWith({
      ...SETTINGS,
      enabled: false,
    });
  });

  it("dependent rows are disabled when off", async () => {
    api.get_screener_settings.mockResolvedValue({
      status: "ok",
      data: { ...SETTINGS, enabled: false },
    });

    await render();

    expect(toggle("Notify me about new senders").disabled).toBe(true);
    expect(toggle("People in your contacts").disabled).toBe(true);
    expect(select_with("delete_30").disabled).toBe(true);
    expect(toggle("Hold mail from new senders").disabled).toBe(false);
  });

  it("explains that contacts stay on the device", async () => {
    await render();

    expect(container.textContent).toContain(
      "This is checked on your device. Your contacts never leave it.",
    );
  });

  it("saves the undecided choice", async () => {
    await render();

    await choose(select_with("delete_90"), "delete_90");

    expect(api.save_screener_settings).toHaveBeenLastCalledWith(
      expect.objectContaining({ undecided: "delete_90" }),
    );
  });

  it("pinned aliases are disabled in the address picker", async () => {
    await render();

    await choose(select_with("some"), "some");

    expect(api.save_screener_settings).toHaveBeenLastCalledWith(
      expect.objectContaining({
        screen_all_addresses: false,
        address_ids: ["primary", "a1"],
      }),
    );
    expect(toggle("shop@me.example").disabled).toBe(true);
    expect(container.textContent).toContain(
      "Sender pinning already decides who reaches this alias",
    );

    await act(async () => {
      toggle("travel@me.example").click();
    });
    await flush();

    expect(api.save_screener_settings).toHaveBeenLastCalledWith(
      expect.objectContaining({ address_ids: ["primary"] }),
    );
  });

  it("waits for the address list before the scope can change", async () => {
    addresses.load_screen_addresses.mockReturnValue(new Promise(() => {}));

    await render();

    expect(select_with("some").disabled).toBe(true);
  });

  it("warns instead of screening no address when every alias is pinned", async () => {
    addresses.load_screen_addresses.mockResolvedValue([
      { id: "a2", address: "shop@me.example", pinned: true },
    ]);

    await render();
    api.save_screener_settings.mockClear();

    await choose(select_with("some"), "some");

    expect(api.save_screener_settings).not.toHaveBeenCalled();
    expect(container.textContent).toContain(
      "Pick at least one address, or screen all of them.",
    );
  });

  it("warns instead of saving an empty address list", async () => {
    api.get_screener_settings.mockResolvedValue({
      status: "ok",
      data: { ...SETTINGS, screen_all_addresses: false, address_ids: ["a1"] },
    });

    await render();
    api.save_screener_settings.mockClear();

    await act(async () => {
      toggle("travel@me.example").click();
    });
    await flush();

    expect(api.save_screener_settings).not.toHaveBeenCalled();
    expect(container.textContent).toContain(
      "Pick at least one address, or screen all of them.",
    );
  });

  it("lists decisions and filters them by search", async () => {
    await render();

    expect(container.textContent).toContain("deals@northwind.example");
    expect(container.textContent).toContain(
      "billing@fabrikam-payments.example",
    );

    const search = container.querySelector(
      "input[type='search']",
    ) as HTMLInputElement;

    await act(async () => {
      const setter = Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value",
      )?.set;

      setter?.call(search, "fabrikam");
      search.dispatchEvent(new Event("input", { bubbles: true }));
    });

    expect(container.textContent).not.toContain("deals@northwind.example");

    await act(async () => {
      const setter = Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value",
      )?.set;

      setter?.call(search, "nobody");
      search.dispatchEvent(new Event("input", { bubbles: true }));
    });

    expect(container.textContent).toContain("No senders match your search.");
  });

  it("changing a decision calls the API and confirms", async () => {
    decisions.change_decision.mockResolvedValue({
      id: "d1",
      email: "deals@northwind.example",
      kind: "block",
      mode: "block",
      is_domain: false,
      decided_at: "2026-12-16T09:00:00Z",
    });

    await render();

    const first = Array.from(container.querySelectorAll("select")).find(
      (s) => s.value === "let_in",
    ) as HTMLSelectElement;

    await choose(first, "block");

    expect(decisions.change_decision).toHaveBeenCalledWith(
      expect.objectContaining({ id: "d1" }),
      "block",
    );
    expect(toast.show_toast).toHaveBeenCalledWith(
      "Decision updated",
      "success",
    );
    expect(first.value).toBe("block");
  });

  it("keeps the old decision when the change fails", async () => {
    decisions.change_decision.mockResolvedValue(null);

    await render();

    const first = Array.from(container.querySelectorAll("select")).find(
      (s) => s.value === "let_in",
    ) as HTMLSelectElement;

    await choose(first, "spam");

    expect(first.value).toBe("let_in");
    expect(toast.show_toast).toHaveBeenCalledWith(expect.any(String), "error");
  });

  it("loads more decisions", async () => {
    await render();

    decisions.load_decisions.mockResolvedValueOnce({
      status: "ok",
      items: [
        {
          id: "d3",
          email: "late@other.example",
          kind: "let_in",
          mode: null,
          is_domain: false,
          decided_at: "2026-12-10T09:00:00Z",
        },
      ],
      next_cursor: null,
    });

    const more = Array.from(container.querySelectorAll("button")).find(
      (b) => b.textContent === "Show more",
    ) as HTMLButtonElement;

    await act(async () => {
      more.click();
    });
    await flush();

    expect(decisions.load_decisions).toHaveBeenLastCalledWith("c2");
    expect(container.textContent).toContain("late@other.example");
    expect(
      Array.from(container.querySelectorAll("button")).some(
        (b) => b.textContent === "Show more",
      ),
    ).toBe(false);
  });

  it("shows an empty decisions list", async () => {
    decisions.load_decisions.mockResolvedValue({
      status: "ok",
      items: [],
      next_cursor: null,
    });

    await render();

    expect(container.textContent).toContain(
      "You haven't decided about anyone yet.",
    );
  });

  it("offers a retry when settings fail to load", async () => {
    api.get_screener_settings.mockResolvedValueOnce({
      status: "error",
      message: "x",
    });

    await render();

    expect(container.textContent).toContain("Couldn't load screener settings.");
  });
});
