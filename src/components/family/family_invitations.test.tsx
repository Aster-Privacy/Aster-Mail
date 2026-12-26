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
import type { FamilyInvitation } from "@/services/api/family";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { make_invitation } from "@/tests/family_invitation_fixture";

const h = vi.hoisted(() => ({
  list: vi.fn(),
  accept: vi.fn(),
  decline: vi.fn(),
  show_toast: vi.fn(),
  user: { id: "kim" } as { id: string } | null,
}));

vi.mock("@/services/api/family", () => ({
  list_family_invitations: h.list,
  accept_family_invitation: h.accept,
  decline_family_invitation: h.decline,
}));

vi.mock("@/contexts/auth/use_auth_hook", () => ({
  use_auth: () => ({ is_authenticated: h.user !== null, user: h.user }),
}));

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string, params?: Record<string, unknown>) =>
    params ? `${key}(${Object.values(params).join("|")})` : key;

  return { use_i18n: () => ({ t }) };
});

vi.mock("@/hooks/use_plan_limits", () => ({
  clear_plan_limits_cache: vi.fn(),
}));

vi.mock("@/hooks/use_mail_stats", () => ({ invalidate_mail_stats: vi.fn() }));

vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({ format_date: () => "Dec 27" }),
}));

vi.mock("@/hooks/use_accent_contrast_text", () => ({
  use_accent_contrast_text: () => "#ffffff",
}));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: h.show_toast,
}));

vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: (props: {
    is_open: boolean;
    message: string;
    extra_content?: React.ReactNode;
    on_confirm: () => void;
    on_cancel: () => void;
  }) =>
    props.is_open ? (
      <div role="dialog">
        {props.message}
        {props.extra_content}
        <button onClick={props.on_confirm}>confirm</button>
        <button onClick={props.on_cancel}>cancel</button>
      </div>
    ) : null,
}));

vi.mock("@aster/ui", async (load_original) => ({
  ...(await load_original<typeof import("@aster/ui")>()),
  StatusBanner: (props: {
    is_visible: boolean;
    message: string;
    actions: { label: string; on_click: () => void }[];
  }) =>
    props.is_visible ? (
      <div data-testid="banner">
        {props.message}
        {props.actions.map((action) => (
          <button key={action.label} onClick={action.on_click}>
            {action.label}
          </button>
        ))}
      </div>
    ) : null,
}));

const { FamilyInvitationBanner } = await import("./family_invitation_banner");
const { FamilyInvitationCards } = await import("./family_invitation_cards");
const { emit_family_changed } = await import("@/hooks/mail_events");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const ACCEPT = "settings.family_invitation_accept";
const DECLINE = "settings.family_invitation_decline";
const CHANNEL = "aster-family-invitations";

let root: Root;
let container: HTMLDivElement;

async function settle() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 20));
  });
}

async function show(is_suppressed = false) {
  act(() =>
    root.render(
      <>
        <FamilyInvitationBanner is_suppressed={is_suppressed} />
        <FamilyInvitationCards />
      </>,
    ),
  );
  await settle();
}

function banner() {
  return container.querySelector<HTMLElement>('[data-testid="banner"]');
}

function cards() {
  return container.querySelector<HTMLElement>("section");
}

function dialog() {
  return container.querySelector<HTMLElement>('[role="dialog"]');
}

function button(area: HTMLElement | null, label: string) {
  return Array.from(area?.querySelectorAll("button") ?? []).find(
    (item) => item.textContent === label,
  );
}

async function press(area: HTMLElement | null, label: string) {
  const target = button(area, label);

  expect(target, label).toBeDefined();
  act(() => target!.click());
  await settle();
}

function list(...invitations: Partial<FamilyInvitation>[]) {
  h.list.mockResolvedValue({
    data: { invitations: invitations.map(make_invitation) },
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  h.user = { id: "kim" };
  h.accept.mockResolvedValue({ data: { group_id: "g" } });
  h.decline.mockResolvedValue({ data: { id: "invitation-1" } });
  list({});
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("family invitations in the app", () => {
  it("names the owner in both places from one request", async () => {
    await show();

    const message = "settings.family_invitation_message(Sam|Nova)";

    expect(banner()?.textContent).toContain(message);
    expect(cards()?.textContent).toContain(message);
    expect(h.list).toHaveBeenCalledTimes(1);
  });

  it("shows nothing without an invitation or while signed out", async () => {
    list();
    await show();
    expect(container.textContent).toBe("");

    h.user = null;
    h.list.mockClear();
    await show();
    expect(h.list).not.toHaveBeenCalled();
    expect(container.textContent).toBe("");
  });

  it("disappears everywhere after an accept", async () => {
    await show();
    list();
    await press(banner(), ACCEPT);

    expect(h.accept).toHaveBeenCalledWith("invitation-1", false, undefined);
    expect(banner()).toBeNull();
    expect(cards()).toBeNull();
    expect(h.show_toast).toHaveBeenCalledWith(
      "settings.family_invitation_joined(Nova)",
      "success",
    );
  });

  it("disappears everywhere after a decline", async () => {
    await show();
    list();
    await press(cards(), DECLINE);

    expect(h.decline).toHaveBeenCalledWith("invitation-1");
    expect(banner()).toBeNull();
    expect(cards()).toBeNull();
  });

  it("sends one request for a double click", async () => {
    await show();
    const target = button(banner(), ACCEPT)!;

    act(() => {
      target.click();
      target.click();
    });
    await settle();

    expect(h.accept).toHaveBeenCalledTimes(1);
  });

  it("tells other tabs, and clears when another tab answers", async () => {
    const other_tab = new BroadcastChannel(CHANNEL);
    const heard = vi.fn();

    other_tab.addEventListener("message", (event) => heard(event.data));
    list({}, { id: "invitation-2", owner_name: "Ada" });
    await show();
    list({ id: "invitation-2", owner_name: "Ada" });
    await press(banner(), DECLINE);
    await settle();
    expect(heard).toHaveBeenCalledWith({ account_id: "kim", joined: false });
    expect(banner()?.textContent).toContain("(Ada|Nova)");

    list();
    other_tab.postMessage({ account_id: "someone-else", joined: true });
    await settle();
    expect(banner()).not.toBeNull();

    other_tab.postMessage({ account_id: "kim", joined: true });
    await settle();
    await settle();
    expect(banner()).toBeNull();
    other_tab.close();
  });

  it("follows a change that the server announces", async () => {
    list();
    await show();
    list({});
    act(() => emit_family_changed());
    await settle();

    expect(banner()).not.toBeNull();
  });

  it("asks before a paid plan ends", async () => {
    list({
      needs_confirmation: true,
      replaces_plan: { name: "Star", billing: "lifetime" },
    });
    await show();
    await press(cards(), ACCEPT);

    expect(h.accept).not.toHaveBeenCalled();
    expect(dialog()?.textContent).toContain(
      "settings.family_invitation_ends_lifetime(Star)",
    );

    await press(dialog(), "cancel");
    expect(dialog()).toBeNull();
    expect(h.accept).not.toHaveBeenCalled();

    await press(cards(), ACCEPT);
    await press(dialog(), "confirm");
    expect(h.accept).toHaveBeenCalledWith("invitation-1", true, undefined);
  });

  it("asks again when a plan appears behind another confirmation", async () => {
    list({ needs_confirmation: true, shares_main_address: true });
    await show();
    await press(cards(), ACCEPT);
    expect(dialog()?.textContent).not.toContain(
      "settings.family_invitation_ends_",
    );

    list({
      needs_confirmation: true,
      shares_main_address: true,
      replaces_plan: { name: "Star", billing: "card" },
    });
    await press(dialog(), "confirm");

    expect(h.accept).not.toHaveBeenCalled();
    expect(dialog()?.textContent).toContain(
      "settings.family_invitation_ends_card(Star)",
    );

    await press(dialog(), "confirm");
    expect(h.accept).toHaveBeenCalledTimes(1);
    expect(h.accept).toHaveBeenCalledWith("invitation-1", true, undefined);
  });

  it("sends the ending plans key that the dialog showed", async () => {
    list({
      needs_confirmation: true,
      replaces_plan: { name: "Star", billing: "card" },
      ending_plans_key: "key-1",
    });
    await show();
    await press(cards(), ACCEPT);
    await press(dialog(), "confirm");

    expect(h.accept.mock.calls).toEqual([
      ["invitation-1", true, undefined, "key-1"],
    ]);
  });

  it("sends the shown key even when the list has a newer one", async () => {
    list({
      needs_confirmation: true,
      shares_main_address: true,
      ending_plans_key: "key-1",
    });
    await show();
    await press(cards(), ACCEPT);
    list({
      needs_confirmation: true,
      shares_main_address: true,
      ending_plans_key: "key-2",
    });
    await press(dialog(), "confirm");

    expect(h.accept.mock.calls).toEqual([
      ["invitation-1", true, undefined, "key-1"],
    ]);
  });

  it("asks again with the new key when another plan would end", async () => {
    list({
      needs_confirmation: true,
      replaces_plan: { name: "Star", billing: "card" },
      ending_plans_key: "key-1",
    });
    await show();
    await press(cards(), ACCEPT);
    h.accept.mockResolvedValueOnce({
      error: "confirm",
      server_code: "FAMILY_CONFIRMATION_REQUIRED",
      status: 409,
    });
    list({
      needs_confirmation: true,
      replaces_plan: { name: "Supernova", billing: "app_store" },
      ending_plans_key: "key-2",
    });
    await press(dialog(), "confirm");

    expect(h.accept.mock.calls).toEqual([
      ["invitation-1", true, undefined, "key-1"],
    ]);
    expect(dialog()?.textContent).toContain("(Supernova)");

    await press(dialog(), "confirm");
    expect(h.accept).toHaveBeenCalledTimes(2);
    expect(h.accept.mock.calls[1]).toEqual([
      "invitation-1",
      true,
      undefined,
      "key-2",
    ]);
  });

  it("names the invitation and confirms it when no plan ends", async () => {
    list({ needs_confirmation: true, ending_plans_key: "key-none" });
    await show();
    await press(cards(), ACCEPT);

    expect(h.accept).not.toHaveBeenCalled();
    expect(dialog()?.textContent).toContain(
      "settings.family_invitation_message(Sam|Nova)",
    );

    await press(dialog(), "confirm");
    expect(h.accept.mock.calls).toEqual([
      ["invitation-1", true, undefined, "key-none"],
    ]);
  });

  it("doesn't ask again when a refusal comes without a visible change", async () => {
    list({ needs_confirmation: true, ending_plans_key: "key-none" });
    await show();
    await press(cards(), ACCEPT);
    h.accept.mockResolvedValueOnce({
      error: "confirm",
      server_code: "FAMILY_CONFIRMATION_REQUIRED",
      status: 409,
    });
    await press(dialog(), "confirm");

    expect(h.accept).toHaveBeenCalledTimes(1);
    expect(dialog()).toBeNull();
    expect(h.show_toast).toHaveBeenCalledWith(
      "settings.family_invitation_retry",
      "error",
    );
  });

  it.each([
    ["no key", {}],
    ["an empty key", { ending_plans_key: null }],
  ] as const)(
    "joins as before when the server gives %s",
    async (_case, key) => {
      list({
        needs_confirmation: true,
        replaces_plan: { name: "Star", billing: "card" },
        ...key,
      });
      await show();
      await press(cards(), ACCEPT);
      await press(dialog(), "confirm");

      expect(h.accept.mock.calls).toEqual([["invitation-1", true, undefined]]);
    },
  );

  it("joins after another confirmation when no plan ends", async () => {
    list({ needs_confirmation: true, shares_main_address: true });
    await show();
    await press(cards(), ACCEPT);
    await press(dialog(), "confirm");

    expect(h.accept).toHaveBeenCalledTimes(1);
    expect(h.accept).toHaveBeenCalledWith("invitation-1", true, undefined);
  });

  it("asks when the server requires it after the list loaded", async () => {
    await show();
    h.accept.mockResolvedValueOnce({
      error: "confirm",
      server_code: "FAMILY_CONFIRMATION_REQUIRED",
    });
    list({
      needs_confirmation: true,
      replaces_plan: { name: "Star", billing: "card" },
    });
    await press(banner(), ACCEPT);

    expect(dialog()?.textContent).toContain(
      "settings.family_invitation_ends_card(Star)",
    );
  });

  it("removes a revoked invitation and says that it changed", async () => {
    await show();
    list();
    h.accept.mockResolvedValue({
      error: "gone",
      server_code: "FAMILY_INVITE_GONE",
    });
    await press(banner(), ACCEPT);

    expect(banner()).toBeNull();
    expect(h.show_toast).toHaveBeenCalledWith(
      "settings.family_invitation_changed",
      "info",
    );
  });

  it("keeps the invitation when the request fails, so a retry works", async () => {
    await show();
    h.accept.mockRejectedValueOnce(new Error("offline"));
    await press(banner(), ACCEPT);

    expect(h.show_toast).toHaveBeenCalledWith(
      "settings.family_invitation_retry",
      "error",
    );
    list();
    await press(banner(), ACCEPT);
    expect(h.accept).toHaveBeenCalledTimes(2);
    expect(banner()).toBeNull();
  });

  it.each(["full", "unavailable", "other_family"] as const)(
    "keeps %s out of the banner and offers only Decline in settings",
    async (state) => {
      list({ state });
      await show();

      expect(banner()).toBeNull();
      expect(button(cards(), ACCEPT)).toBeUndefined();
      expect(button(cards(), DECLINE)).toBeDefined();
    },
  );

  it("never shows one account's invitation to another", async () => {
    await show();
    h.list.mockReturnValue(new Promise(() => {}));
    h.user = { id: "lee" };
    await show();

    expect(container.textContent).toBe("");
  });

  it("ignores a late answer for the previous account", async () => {
    let finish!: (value: unknown) => void;

    h.list.mockReturnValueOnce(
      new Promise((resolve) => {
        finish = resolve;
      }),
    );
    await show();
    list();
    h.user = { id: "lee" };
    await show();
    finish({ data: { invitations: [make_invitation()] } });
    await settle();

    expect(container.textContent).toBe("");
  });

  it("steps aside for a more important banner", async () => {
    await show(true);

    expect(banner()).toBeNull();
    expect(cards()).not.toBeNull();
  });
});

describe("family invitation information", () => {
  const TITLE = "settings.family_invitation_info_title";
  const FACTS = [
    "settings.family_invitation_info_features",
    "settings.family_invitation_info_visible",
    "settings.family_invitation_info_private",
    "settings.family_invitation_info_rules",
    "settings.family_invitation_info_paid_plan",
  ];

  function info_buttons() {
    return Array.from(
      cards()?.querySelectorAll<HTMLButtonElement>(
        'button[aria-haspopup="dialog"]',
      ) ?? [],
    );
  }

  it("explains joining from one labeled button on each invitation", async () => {
    list({}, { id: "invitation-2", state: "full" });
    await show();

    const buttons = info_buttons();

    expect(buttons).toHaveLength(2);
    expect(buttons[0].type).toBe("button");
    expect(buttons[0].tabIndex).toBe(0);
    expect(buttons[0].getAttribute("aria-label")).toBeTruthy();
    expect(buttons[0].getAttribute("aria-expanded")).toBe("false");
    expect(document.body.textContent).not.toContain(TITLE);

    act(() => buttons[0].click());
    await settle();

    expect(buttons[0].getAttribute("aria-expanded")).toBe("true");
    expect(document.body.textContent).toContain(TITLE);
    for (const fact of FACTS) {
      expect(document.body.textContent).toContain(fact);
    }

    act(() => {
      document.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      );
    });
    await settle();

    expect(document.body.textContent).not.toContain(TITLE);
    expect(h.accept).not.toHaveBeenCalled();
    expect(h.decline).not.toHaveBeenCalled();
  });

  it("groups invitations in one island without outlines", async () => {
    list({}, { id: "invitation-2" });
    await show();

    const islands = cards()!.querySelectorAll(".aster_island");

    expect(islands).toHaveLength(1);
    expect(islands[0].children).toHaveLength(2);
    for (const row of Array.from(islands[0].children)) {
      expect(row.className).not.toMatch(/(^|\s)(border|ring|outline)/);
    }
  });
});

describe("family invitations with a deletion rule", () => {
  const TRASH = "settings.family_rule_line(settings.fam_org_ret_trash|";

  it("shows the rule first and sends the version that was shown", async () => {
    list({ retention_rule: { version: 4, trash_days: 30, spam_days: 7 } });
    await show();
    await press(banner(), ACCEPT);

    expect(h.accept).not.toHaveBeenCalled();
    expect(dialog()?.textContent).toContain("settings.family_rule_join");
    expect(dialog()?.textContent).toContain(`${TRASH}settings.days(30))`);

    await press(dialog(), "confirm");
    expect(h.accept).toHaveBeenCalledWith("invitation-1", false, 4);
  });

  it("shows the new rule again when it changed in the meantime", async () => {
    list({ retention_rule: { version: 4, trash_days: 30, spam_days: 7 } });
    await show();
    await press(cards(), ACCEPT);
    h.accept.mockResolvedValueOnce({
      error: "changed",
      server_code: "FAMILY_RULE_CHANGED",
      status: 409,
    });
    list({ retention_rule: { version: 5, trash_days: 14, spam_days: 7 } });
    await press(dialog(), "confirm");

    expect(h.accept).toHaveBeenCalledTimes(1);
    expect(h.show_toast).toHaveBeenCalledWith(
      "settings.family_rule_changed",
      "info",
    );
    expect(dialog()?.textContent).toContain(`${TRASH}settings.days(14))`);

    await press(dialog(), "confirm");
    expect(h.accept).toHaveBeenLastCalledWith("invitation-1", false, 5);
  });

  it("asks again when a plan appears behind a rule that was shown", async () => {
    const retention_rule = { version: 4, trash_days: 30, spam_days: 7 };

    list({ retention_rule });
    await show();
    await press(cards(), ACCEPT);
    h.accept.mockResolvedValueOnce({
      error: "confirm",
      server_code: "FAMILY_CONFIRMATION_REQUIRED",
      status: 409,
    });
    list({
      retention_rule,
      needs_confirmation: true,
      replaces_plan: { name: "Star", billing: "card" },
    });
    await press(dialog(), "confirm");

    expect(h.accept).toHaveBeenCalledTimes(1);
    expect(h.accept).toHaveBeenLastCalledWith("invitation-1", false, 4);
    expect(dialog()?.textContent).toContain(
      "settings.family_invitation_ends_card(Star)",
    );

    await press(dialog(), "confirm");
    expect(h.accept).toHaveBeenCalledTimes(2);
    expect(h.accept).toHaveBeenLastCalledWith("invitation-1", true, 4);
  });

  it("keeps the invitation open when the request fails", async () => {
    list({ retention_rule: { version: 4, trash_days: 30, spam_days: 7 } });
    await show();
    await press(cards(), ACCEPT);
    h.accept.mockRejectedValueOnce(new Error("offline"));
    await press(dialog(), "confirm");

    expect(h.show_toast).toHaveBeenCalledWith(
      "settings.family_invitation_retry",
      "error",
    );
    expect(button(cards(), ACCEPT)).toBeDefined();
  });
});
