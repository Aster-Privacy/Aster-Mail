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
import type { HeldSenderWire } from "@/services/api/screener";
import type { HeldItemData } from "@/components/screener/screener_model";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const api = vi.hoisted(() => ({
  get_screener_settings: vi.fn(),
  list_held_senders: vi.fn(),
  release_held_sender: vi.fn(),
  block_held_sender: vi.fn(),
  undo_screener_decision: vi.fn(),
}));
const blocked = vi.hoisted(() => ({
  block_sender: vi.fn(),
  unblock_sender_by_token: vi.fn(),
  get_default_block_mode: vi.fn(),
}));
const items = vi.hoisted(() => ({ load_held_items: vi.fn() }));
const prefs = vi.hoisted(() => ({
  value: {
    inbox_categories_enabled: true,
    enabled_categories: ["updates"],
  } as Record<string, unknown>,
}));

vi.mock("@/services/api/screener", () => api);
vi.mock("@/services/api/blocked_senders", () => blocked);
vi.mock("@/components/screener/held_items", () => items);
vi.mock("@/components/screener/release_contacts", () => ({
  release_contact_senders: vi.fn(async () => []),
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));
vi.mock("@/lib/i18n/context", async () => {
  const { en_translate } = await import("@/tests/en_translate");

  return { use_i18n: () => ({ t: en_translate }) };
});
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: prefs.value }),
}));
vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: ({ name }: { name: string }) => (
    <span data-testid="avatar">{name}</span>
  ),
}));
vi.mock("@/components/ui/option_select", () => ({
  OptionSelect: ({
    options,
    value,
    on_value_change,
    "aria-label": label,
  }: {
    options: { value: string; label: string }[];
    value: string;
    on_value_change: (next: string) => void;
    "aria-label"?: string;
  }) => (
    <select
      aria-label={label}
      value={value}
      onChange={(event) => on_value_change(event.target.value)}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  ),
}));
vi.mock("@/components/ui/dropdown_menu", async () => {
  const { createContext, useContext } = await import("react");
  const Choose = createContext<{
    value?: string;
    on_change?: (value: string) => void;
  }>({});
  const Pass = ({ children }: { children?: ReactNode }) => <>{children}</>;
  const RadioGroup = ({
    children,
    value,
    onValueChange,
  }: {
    children?: ReactNode;
    value?: string;
    onValueChange?: (value: string) => void;
  }) => (
    <Choose.Provider value={{ value, on_change: onValueChange }}>
      <div role="group">{children}</div>
    </Choose.Provider>
  );
  const RadioItem = ({
    children,
    value,
  }: {
    children?: ReactNode;
    value: string;
  }) => {
    const group = useContext(Choose);

    return (
      <button
        aria-checked={group.value === value}
        data-value={value}
        role="menuitemradio"
        type="button"
        onClick={() => group.on_change?.(value)}
      >
        {children}
      </button>
    );
  };

  return {
    DropdownMenu: Pass,
    DropdownMenuTrigger: Pass,
    DropdownMenuContent: Pass,
    DropdownMenuLabel: Pass,
    DropdownMenuSeparator: () => null,
    DropdownMenuRadioGroup: RadioGroup,
    DropdownMenuRadioItem: RadioItem,
  };
});

const toasts = vi.hoisted(() => ({ show_action_toast: vi.fn() }));

vi.mock("@/components/toast/action_toast", () => toasts);
vi.mock("@/components/mobile/swipe_actions", () => ({
  SwipeActions: ({
    children,
    left_action,
    right_action,
    disabled,
  }: {
    children?: ReactNode;
    left_action?: { on_trigger: () => void };
    right_action?: { on_trigger: () => void };
    disabled?: boolean;
  }) => (
    <div data-swipe-disabled={disabled ? "true" : "false"}>
      {!disabled && right_action && (
        <button type="button" onClick={right_action.on_trigger}>
          swipe-right
        </button>
      )}
      {!disabled && left_action && (
        <button type="button" onClick={left_action.on_trigger}>
          swipe-left
        </button>
      )}
      {children}
    </div>
  ),
}));
vi.mock("@/components/mobile/mobile_bottom_sheet", () => ({
  MobileBottomSheet: ({
    is_open,
    on_close,
    children,
    aria_label,
  }: {
    is_open: boolean;
    on_close: () => void;
    children?: ReactNode;
    aria_label?: string;
  }) =>
    is_open ? (
      <div aria-label={aria_label} role="dialog">
        <button type="button" onClick={on_close}>
          Dismiss sheet
        </button>
        {children}
      </div>
    ) : null,
}));

import {
  NewSendersContent,
  SCREENER_SETTINGS_PATH,
} from "./new_senders_content";

import { reset_screener_store } from "@/stores/screener_store";

const SETTINGS = {
  enabled: true,
  screen_all_addresses: true,
  address_ids: [],
  undecided: "keep",
  notify: false,
  bypass: { contacts: true, sent_to: true, replies: true, allowlist: true },
};

function held(
  id: string,
  address: string,
  first_held_at: string,
  count = 2,
): HeldSenderWire {
  return {
    id,
    address,
    item_ids: [`${id}-1`, `${id}-2`],
    count,
    first_held_at,
    latest_at: first_held_at,
    delivered_to: id === "h1" ? "travel@me.example" : null,
  };
}

function preview(id: string, name: string, email: string, subject: string) {
  return {
    id,
    subject,
    preview: `${subject} preview`,
    body: `${subject} full body`,
    sent_at: "2026-12-16T09:00:00Z",
    from_name: name,
    from_email: email,
  } satisfies HeldItemData;
}

let container: HTMLDivElement;
let root: Root;
let navigate_events: string[];

function text(): string {
  return container.textContent ?? "";
}

function button(name: string | RegExp): HTMLButtonElement {
  const found = Array.from(container.querySelectorAll("button")).find((b) => {
    const label = b.getAttribute("aria-label") ?? b.textContent ?? "";

    return typeof name === "string" ? label === name : name.test(label);
  });

  if (!found) throw new Error(`no button ${String(name)}`);

  return found as HTMLButtonElement;
}

function card(index: number): HTMLElement {
  return container.querySelectorAll("article")[index] as HTMLElement;
}

function set_query(input: HTMLInputElement, value: string) {
  act(() => {
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )!.set!.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function flush() {
  await act(async () => {
    for (let i = 0; i < 6; i++) await Promise.resolve();
  });
}

async function render() {
  await act(async () => {
    root.render(<NewSendersContent />);
  });
  await flush();
}

function press(key: string, init: KeyboardEventInit = {}, target?: Element) {
  act(() => {
    (target ?? document.body).dispatchEvent(
      new KeyboardEvent("keydown", { key, bubbles: true, ...init }),
    );
  });
}

beforeEach(() => {
  vi.useFakeTimers({ now: new Date("2026-12-17T10:00:00Z"), toFake: ["Date"] });
  reset_screener_store();
  api.get_screener_settings.mockResolvedValue({ status: "ok", data: SETTINGS });
  api.list_held_senders.mockResolvedValue({
    status: "ok",
    data: [
      held("h3", "jordan.lee@gmail.com", "2026-12-15T09:00:00Z", 1),
      held("h1", "travel@northwind.example", "2026-12-11T09:00:00Z", 4),
      held("h2", "billing@fabrikam-payments.example", "2026-12-13T09:00:00Z"),
    ],
  });
  items.load_held_items.mockImplementation(async (ids: string[]) => {
    const all = [
      preview("h1-1", "Northwind Travel", "travel@northwind.example", "Trip"),
      preview("h1-2", "Northwind Travel", "travel@northwind.example", "Deal"),
      preview(
        "h2-1",
        "Fabrikam Billing",
        "billing@fabrikam-payments.example",
        "Invoice",
      ),
      preview("h3-1", "Jordan Lee", "jordan.lee@gmail.com", "Hi"),
    ];
    const wanted = new Set(ids);

    return all.filter((entry) => wanted.has(entry.id));
  });
  api.release_held_sender.mockResolvedValue({
    status: "ok",
    data: { decision_id: "d1", moved: 4 },
  });
  api.block_held_sender.mockResolvedValue({
    status: "ok",
    data: { decision_id: "d2", moved: 4 },
  });
  api.undo_screener_decision.mockResolvedValue({
    status: "ok",
    data: { restored: 4 },
  });
  blocked.block_sender.mockResolvedValue({
    data: { id: "b1", sender_token: "tok" },
  });
  blocked.get_default_block_mode.mockResolvedValue("block");
  navigate_events = [];
  window.addEventListener("astermail:navigate", record_navigation);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

function record_navigation(event: Event) {
  navigate_events.push(String((event as CustomEvent<string>).detail));
}

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  window.removeEventListener("astermail:navigate", record_navigation);
  vi.useRealTimers();
  vi.clearAllMocks();
});

describe("NewSendersContent", () => {
  it("provides an inbox exit for unsupported deep links", async () => {
    api.get_screener_settings.mockResolvedValue({ status: "unsupported" });

    await render();

    expect(container.querySelector("article")).toBeNull();
    act(() => button("Back to inbox").click());
    expect(navigate_events).toContain("/");
  });

  it("lists senders oldest first with their wait and count", async () => {
    await render();

    const names = Array.from(container.querySelectorAll("article h2")).map(
      (h) => h.textContent,
    );

    expect(names).toEqual([
      "Northwind Travel",
      "Fabrikam Billing",
      "Jordan Lee",
    ]);
    expect(text()).toContain("3 waiting, oldest first.");
    expect(card(0).textContent).toContain("Waiting 6 days");
    expect(card(0).textContent).toContain("travel@northwind.example");
    expect(card(0).textContent).toContain("Show all 4 emails");
  });

  it("keeps keyboard decisions in the displayed order after sorting", async () => {
    await render();
    const order = container.querySelector<HTMLSelectElement>(
      ".review_tools select",
    )!;
    act(() => {
      order.value = "sender";
      order.dispatchEvent(new Event("change", { bubbles: true }));
    });
    expect(card(0).dataset.senderId).toBe("h2");
    press("j", {}, card(0));
    expect(document.activeElement).toBe(card(1));
    expect(card(1).dataset.senderId).toBe("h3");
    act(() => {
      order.value = "newest";
      order.dispatchEvent(new Event("change", { bubbles: true }));
    });
    expect(card(0).dataset.senderId).toBe("h3");
    expect(text()).not.toContain("oldest first.");
  });

  it("expands and collapses previews without deciding for any sender", async () => {
    await render();
    act(() => button("Expand all").click());
    expect(
      container.querySelectorAll('.review_preview[aria-expanded="true"]'),
    ).toHaveLength(3);
    act(() => button("Collapse all").click());
    expect(
      container.querySelectorAll('.review_preview[aria-expanded="true"]'),
    ).toHaveLength(0);
    expect(api.release_held_sender).not.toHaveBeenCalled();
    expect(api.block_held_sender).not.toHaveBeenCalled();
  });

  it("names each card for screen readers", async () => {
    await render();

    const article = card(0);
    const heading = article.querySelector("h2");

    expect(article.getAttribute("aria-labelledby")).toBe(heading?.id);
  });

  it("let in sends address scope and the inbox by default", async () => {
    await render();

    await act(async () => {
      button("Let in").click();
    });
    await flush();

    expect(api.release_held_sender).toHaveBeenCalledWith("h1", {
      scope: "address",
      destination: "inbox",
      address: "travel@northwind.example",
    });
    expect(card(0).textContent).toContain(
      "Let in Northwind Travel. 4 emails moved to Inbox.",
    );
  });

  it("menu offers everyone at the domain and a category", async () => {
    await render();

    const menu = card(0);
    const everyone = menu.querySelector("[data-value='domain']") as HTMLElement;

    expect(everyone.textContent).toContain("Everyone at @northwind.example");
    act(() => everyone.click());
    act(() =>
      (menu.querySelector("[data-value='updates']") as HTMLElement).click(),
    );
    await act(async () => {
      button("Let in").click();
    });
    await flush();

    expect(api.release_held_sender).toHaveBeenCalledWith("h1", {
      scope: "domain",
      destination: "updates",
      address: "travel@northwind.example",
    });
    expect(text()).toContain(
      "Let in everyone at @northwind.example. 4 emails moved to Notifications.",
    );
  });

  it("menu hides the domain option for personal providers", async () => {
    await render();

    expect(card(2).querySelector("[data-value='domain']")).toBeNull();
  });

  it("respects the mailbox picture preference", async () => {
    const previous = prefs.value;
    try {
      prefs.value = { ...previous, show_profile_pictures: false };
      await render();
      expect(card(0).querySelector("[data-testid='avatar']")).toBeNull();
    } finally {
      prefs.value = previous;
    }
  });

  it("hides categories when they are off", async () => {
    prefs.value = { inbox_categories_enabled: false, enabled_categories: [] };
    await render();

    expect(card(0).querySelector("[data-value='updates']")).toBeNull();
    prefs.value = {
      inbox_categories_enabled: true,
      enabled_categories: ["updates"],
    };
  });

  it("block uses the default block mode", async () => {
    await render();

    await act(async () => {
      button("Block").click();
    });
    await flush();

    expect(api.block_held_sender).toHaveBeenCalledWith("h1", {
      scope: "address",
      mode: "block",
      address: expect.any(String),
    });
    expect(card(0).textContent).toContain(
      "Blocked Northwind Travel. 4 emails moved to Trash.",
    );
  });

  it("block can send to Spam instead", async () => {
    await render();

    act(() =>
      (card(0).querySelector("[data-value='spam']") as HTMLElement).click(),
    );
    await act(async () => {
      button("Block").click();
    });
    await flush();

    expect(api.block_held_sender).toHaveBeenCalledWith("h1", {
      scope: "address",
      mode: "spam",
      address: expect.any(String),
    });
  });

  it("shows Undo after a decision and restores the card", async () => {
    await render();

    await act(async () => {
      button("Let in").click();
    });
    await flush();

    const undo = button("Undo");

    expect(document.activeElement).toBe(undo);
    await act(async () => {
      undo.click();
    });
    await flush();

    expect(api.undo_screener_decision).toHaveBeenCalledWith("d1");
    expect(card(0).textContent).not.toContain("moved to");
  });

  it("ignores decisions outside a card and while a dialog is open", async () => {
    await render();
    press("y");
    press("n");
    const dialog = document.createElement("dialog");

    dialog.open = true;
    document.body.append(dialog);
    try {
      press("y", {}, card(0));
      press("n", {}, card(0));
      await flush();
      expect(api.release_held_sender).not.toHaveBeenCalled();
      expect(api.block_held_sender).not.toHaveBeenCalled();
    } finally {
      dialog.remove();
    }
  });

  it("limits keyboard decisions to senders matching a search", async () => {
    await render();
    const input = container.querySelector<HTMLInputElement>(
      'input[type="search"]',
    )!;

    set_query(input, " FABRIKAM ");
    expect(container.querySelectorAll("article")).toHaveLength(1);
    expect(card(0).dataset.senderId).toBe("h2");
    expect(card(0).querySelector("time svg")).toBeTruthy();
    expect(card(0).querySelectorAll(".review_preview bdi")).toHaveLength(2);
    press("j");
    expect(document.activeElement).toBe(card(0));
    press("y", {}, card(0));
    await flush();
    expect(api.release_held_sender).toHaveBeenCalledWith(
      "h2",
      expect.anything(),
    );
  });

  it("keeps focus in search when a keyboard decision finishes", async () => {
    let finish!: () => void;

    api.release_held_sender.mockReturnValueOnce(
      new Promise((resolve) => {
        finish = () =>
          resolve({ status: "ok", data: { decision_id: "d1", moved: 4 } });
      }),
    );
    await render();
    const input = container.querySelector<HTMLInputElement>(
      'input[type="search"]',
    )!;

    act(() => card(0).focus());
    press("y", {}, document.activeElement!);
    await flush();
    expect(api.release_held_sender).toHaveBeenCalledWith(
      "h1",
      expect.anything(),
    );
    act(() => input.focus());
    await act(async () => finish());
    await flush();

    expect(button("Undo").isConnected).toBe(true);
    expect(document.activeElement).toBe(input);
    press("n", {}, document.activeElement!);
    press("y", {}, document.activeElement!);
    await flush();
    expect(api.block_held_sender).not.toHaveBeenCalled();
    expect(api.release_held_sender).toHaveBeenCalledTimes(1);
  });

  it("keeps focus in search when a completed card returns after filtering", async () => {
    await render();
    await act(async () => button("Let in").click());
    await flush();
    const undo = button("Undo");
    const input = container.querySelector<HTMLInputElement>(
      'input[type="search"]',
    )!;

    act(() => input.focus());
    set_query(input, "Fabrikam");
    expect(undo.isConnected).toBe(false);
    expect(card(0).dataset.senderId).toBe("h2");
    set_query(input, "");
    await flush();
    expect(button("Undo")).not.toBe(undo);
    expect(document.activeElement).toBe(input);
  });

  it("ignores repeated decisions and input method composition", async () => {
    await render();

    press("y", { repeat: true });
    press("n", { repeat: true });
    press("n", { isComposing: true });
    await flush();

    expect(api.release_held_sender).not.toHaveBeenCalled();
    expect(api.block_held_sender).not.toHaveBeenCalled();
  });

  it("y lets in the focused card and moves focus on", async () => {
    await render();

    press("y", {}, card(0));
    await flush();

    expect(api.release_held_sender).toHaveBeenCalledWith(
      "h1",
      expect.objectContaining({ scope: "address" }),
    );
  });

  it("j and k move between cards", async () => {
    await render();

    press("j");
    expect(document.activeElement).toBe(card(1));
    press("j");
    press("j");
    expect(document.activeElement).toBe(card(2));
    press("k");
    expect(document.activeElement).toBe(card(1));

    press("n", {}, card(1));
    await flush();

    expect(api.block_held_sender).toHaveBeenCalledWith("h2", expect.anything());
  });

  it("n acts on the card the user clicked into", async () => {
    await render();

    const inside = card(2).querySelector("button") ?? card(2);

    act(() => {
      (inside as HTMLElement).focus();
    });
    press("n", {}, inside);
    await flush();

    expect(api.block_held_sender).toHaveBeenCalledWith("h3", expect.anything());
  });

  it("mod+z undoes the last decision", async () => {
    await render();

    press("y", {}, card(0));
    await flush();
    press("z", { ctrlKey: true });
    await flush();

    expect(api.undo_screener_decision).toHaveBeenCalledWith("d1");
  });

  it("keys are ignored while typing", async () => {
    await render();

    const input = document.createElement("input");

    container.appendChild(input);
    press("y", {}, input);
    press("y", { metaKey: true });
    await flush();

    expect(api.release_held_sender).not.toHaveBeenCalled();
  });

  it("opens the latest email as plain text", async () => {
    await render();

    const open = card(0).querySelector(
      "button[aria-expanded]",
    ) as HTMLButtonElement;

    expect(open.getAttribute("aria-expanded")).toBe("false");
    act(() => open.click());

    expect(open.getAttribute("aria-expanded")).toBe("true");
    expect(card(0).textContent).toContain("Trip full body");
  });

  it("shows all emails on request", async () => {
    await render();

    act(() => button("Show all 4 emails").click());

    expect(card(0).textContent).toContain("Deal");
    expect(card(0).textContent).toContain("Trip");
  });

  it("shows the sender warning for a lookalike", async () => {
    api.list_held_senders.mockResolvedValue({
      status: "ok",
      data: [
        held("h4", "billing@paypa1-secure.example", "2026-12-11T09:00:00Z"),
      ],
    });
    items.load_held_items.mockResolvedValue([
      preview("h4-1", "PayPal", "billing@paypa1-secure.example", "Account"),
    ]);

    await render();

    expect(
      card(0).querySelector(
        "[role='alert'], [data-testid='sender-trust-banner']",
      ),
    ).not.toBeNull();
  });

  it("shows the empty state when nobody is waiting", async () => {
    api.list_held_senders.mockResolvedValue({ status: "ok", data: [] });

    await render();

    expect(text()).toContain("Nobody's waiting");
    act(() => button("Back to inbox").click());
    expect(navigate_events).toContain("/");
  });

  it("offers a retry when loading fails", async () => {
    api.get_screener_settings.mockResolvedValueOnce({
      status: "error",
      message: "offline",
    });

    await render();

    expect(text()).toContain("Couldn't load new senders.");
    await act(async () => {
      button("Retry").click();
    });
    await flush();

    expect(container.querySelectorAll("article")).toHaveLength(3);
  });

  it("explains when the screener is off", async () => {
    api.get_screener_settings.mockResolvedValue({
      status: "ok",
      data: { ...SETTINGS, enabled: false },
    });

    await render();

    expect(text()).toContain("The screener is off");
  });

  it("shows a domain decision once for every sender it covers", async () => {
    api.list_held_senders.mockResolvedValue({
      status: "ok",
      data: [
        held("h1", "travel@northwind.example", "2026-12-11T09:00:00Z", 4),
        held("h5", "news@northwind.example", "2026-12-12T09:00:00Z"),
      ],
    });

    await render();
    act(() =>
      (card(0).querySelector("[data-value='domain']") as HTMLElement).click(),
    );
    await act(async () => {
      button("Let in").click();
    });
    await flush();

    expect(container.querySelectorAll("article")).toHaveLength(1);
  });
});

describe("NewSendersContent on phones", () => {
  let paths: string[];

  async function render_compact() {
    paths = [];
    await act(async () => {
      root.render(
        <NewSendersContent
          compact
          on_navigate={(path) => paths.push(path)}
          settings_path="/settings/screener"
        />,
      );
    });
    await flush();
  }

  function sheet(): HTMLElement {
    const found = container.querySelector("[role='dialog']");

    if (!found) throw new Error("no sheet");

    return found as HTMLElement;
  }

  function in_sheet(name: string): HTMLButtonElement {
    const found = Array.from(sheet().querySelectorAll("button")).find(
      (b) => (b.getAttribute("aria-label") ?? b.textContent ?? "") === name,
    );

    if (!found) throw new Error(`no sheet button ${name}`);

    return found as HTMLButtonElement;
  }

  it("a right swipe lets the sender in", async () => {
    await render_compact();

    await act(async () => {
      card(0).parentElement?.querySelector("button")?.click();
    });
    await flush();

    expect(api.release_held_sender).toHaveBeenCalledWith(
      "h1",
      expect.objectContaining({ scope: "address", destination: "inbox" }),
    );
  });

  it("a left swipe blocks the sender", async () => {
    await render_compact();

    const left = Array.from(
      card(0).parentElement?.querySelectorAll("button") ?? [],
    ).find((b) => b.textContent === "swipe-left");

    await act(async () => {
      left?.click();
    });
    await flush();

    expect(api.block_held_sender).toHaveBeenCalledWith(
      "h1",
      expect.objectContaining({ scope: "address", mode: "block" }),
    );
  });

  it("the more button opens a sheet with the same choices", async () => {
    await render_compact();

    await act(async () => {
      button("More choices for Northwind Travel").click();
    });

    expect(sheet().textContent).toContain("Everyone at @northwind.example");
    expect(sheet().textContent).toContain("Notifications");
    expect(sheet().textContent).toContain("Send to Spam");
  });

  it("blocks only the address on swipe after dismissing a domain choice", async () => {
    await render_compact();
    act(() => button("More choices for Northwind Travel").click());
    const domain = Array.from(
      sheet().querySelectorAll<HTMLElement>("[role='radio']"),
    ).find((radio) =>
      radio.textContent?.includes("Everyone at @northwind.example"),
    )!;

    act(() => domain.click());
    expect(domain.getAttribute("aria-checked")).toBe("true");
    act(() => in_sheet("Dismiss sheet").click());
    expect(container.querySelector("[role='dialog']")).toBeNull();
    expect(api.block_held_sender).not.toHaveBeenCalled();
    expect(api.release_held_sender).not.toHaveBeenCalled();
    await act(async () => button("swipe-left").click());
    await flush();

    expect(api.block_held_sender).toHaveBeenCalledWith(
      "h1",
      expect.objectContaining({
        scope: "address",
        address: "travel@northwind.example",
      }),
    );
  });

  it("choices made in the sheet are used by its buttons", async () => {
    await render_compact();

    await act(async () => {
      button("More choices for Northwind Travel").click();
    });

    const domain = Array.from(
      sheet().querySelectorAll("[role='radio']"),
    ).filter((r) => r.textContent?.includes("Everyone at"));

    expect(domain).toHaveLength(1);

    await act(async () => {
      (domain[0] as HTMLElement).click();
    });
    await act(async () => {
      (
        Array.from(sheet().querySelectorAll("[role='radio']")).find((r) =>
          r.textContent?.includes("Send to Spam"),
        ) as HTMLElement
      ).click();
    });
    expect(domain[0].getAttribute("aria-checked")).toBe("true");

    await act(async () => {
      in_sheet("Block").click();
    });
    await flush();

    expect(api.block_held_sender).toHaveBeenCalledWith(
      "h1",
      expect.objectContaining({ scope: "domain", mode: "spam" }),
    );
    expect(container.querySelector("[role='dialog']")).toBeNull();
  });

  it("a decision shows an undo toast and the card leaves the list", async () => {
    await render_compact();

    expect(container.querySelectorAll("article")).toHaveLength(3);

    await act(async () => {
      button("Let in").click();
    });
    await flush();

    expect(container.querySelectorAll("article")).toHaveLength(2);
    expect(toasts.show_action_toast).toHaveBeenCalledWith(
      expect.objectContaining({
        message: expect.stringContaining("Northwind Travel"),
        on_undo: expect.any(Function),
      }),
    );

    const config = toasts.show_action_toast.mock.calls[0][0];

    await act(async () => {
      await config.on_undo();
    });
    await flush();

    expect(api.undo_screener_decision).toHaveBeenCalledWith("d1");
    expect(container.querySelectorAll("article")).toHaveLength(3);
  });

  it("the toast can still undo after leaving the page", async () => {
    await render_compact();

    await act(async () => {
      button("Let in").click();
    });
    await flush();

    const config = toasts.show_action_toast.mock.calls[0][0];

    act(() => root.unmount());
    root = createRoot(container);

    await act(async () => {
      await config.on_undo();
    });

    expect(api.undo_screener_decision).toHaveBeenCalledWith("d1");
  });

  it("does not show keyboard hints", async () => {
    await render_compact();

    expect(text()).not.toContain("Next or previous");
  });

  it("settings opens the phone screener tab", async () => {
    await render_compact();

    await act(async () => {
      button("Screener settings").click();
    });

    expect(paths).toEqual(["/settings/screener"]);
  });
});

describe("screener settings link", () => {
  it("opens the screener page", () => {
    expect(SCREENER_SETTINGS_PATH).toBe("/settings/screener");
  });
});
