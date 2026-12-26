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
import { MemoryRouter } from "react-router-dom";

import { make_invitation } from "@/tests/family_invitation_fixture";

const h = vi.hoisted(() => ({
  auth: {} as Record<string, unknown>,
  preview_invite: vi.fn(),
  get_family_invitation: vi.fn(),
  join_family: vi.fn(),
  announce: vi.fn(),
  navigate: vi.fn(),
  hard_redirect: vi.fn(),
  set_post_switch_path: vi.fn(),
  show_toast: vi.fn(),
  uses_index: true,
}));

vi.mock("@/contexts/auth/use_auth_hook", () => ({
  use_auth: () => h.auth,
}));

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string, params?: Record<string, unknown>) =>
    params ? `${key}(${Object.values(params).join("|")})` : key;

  return { use_i18n: () => ({ t }) };
});

vi.mock("@/services/api/family", () => ({
  preview_invite: h.preview_invite,
  get_family_invitation: h.get_family_invitation,
  join_family: h.join_family,
}));

vi.mock("@/hooks/use_family_invitations", () => ({
  announce_invitation_handled: h.announce,
  is_family_invitation_code: (code?: string) =>
    code?.startsWith("FAMILY_") ?? false,
}));

vi.mock("react-router-dom", async (load_original) => ({
  ...(await load_original<typeof import("react-router-dom")>()),
  useNavigate: () => h.navigate,
}));

vi.mock("@/lib/hard_redirect", () => ({ hard_redirect: h.hard_redirect }));

vi.mock("@/lib/account_index_url", async (load_original) => ({
  ...(await load_original<typeof import("@/lib/account_index_url")>()),
  account_index_routing_enabled: () => h.uses_index,
}));

vi.mock("@/lib/post_switch_path", () => ({
  set_post_switch_path: h.set_post_switch_path,
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: h.show_toast,
}));

vi.mock("@/components/auth/auth_styles", () => ({
  Logo: () => <span data-testid="logo" />,
}));

vi.mock("@/components/ui/spinner", () => ({
  Spinner: () => <span data-testid="spinner" />,
  ButtonSpinner: () => <span />,
}));

const { default: JoinFamilyPage } = await import("./join_family");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const TOKEN = "c".repeat(64);
const JOIN_PATH = `/join/family?token=${TOKEN}`;
const JOINED = "settings.family_invitation_joined";
const ACCEPT = "settings.family_invitation_join";

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function stored_account(id: string) {
  return { id, user: { id, email: `${id}@example.test` }, added_at: 0 };
}

function signed_in(overrides: Record<string, unknown> = {}) {
  return {
    is_authenticated: true,
    is_loading: false,
    user: { id: "kim", email: "kim@example.test" },
    accounts: [stored_account("kim")],
    current_account_id: "kim",
    max_account_limit: 5,
    set_is_adding_account: vi.fn(),
    switch_to_account: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  };
}

function signed_out(overrides: Record<string, unknown> = {}) {
  return signed_in({
    is_authenticated: false,
    user: null,
    accounts: [],
    current_account_id: null,
    ...overrides,
  });
}

async function flush() {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(0);
  });
}

function draw(path = JOIN_PATH) {
  act(() => {
    root!.render(
      <MemoryRouter initialEntries={[path]}>
        <JoinFamilyPage />
      </MemoryRouter>,
    );
  });
}

async function open_page(path = JOIN_PATH) {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  draw(path);
  await flush();
}

function text() {
  return container!.textContent ?? "";
}

function spinning() {
  return container!.querySelector('[data-testid="spinner"]') !== null;
}

function find_action(label: string) {
  return Array.from(container!.querySelectorAll<HTMLElement>("button, a")).find(
    (item) => item.textContent?.startsWith(label),
  );
}

async function press(label: string) {
  const action = find_action(label);

  expect(action, label).toBeDefined();
  act(() => action!.click());
  await flush();
}

function answer(overrides: Partial<FamilyInvitation> = {}) {
  h.get_family_invitation.mockResolvedValue({
    data: make_invitation(overrides),
  });
}

function refuse(server_code: string) {
  h.join_family.mockResolvedValue({
    error: "refused",
    code: "CONFLICT",
    server_code,
    status: 409,
  });
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.clearAllMocks();
  h.uses_index = true;
  h.auth = signed_in();
  answer();
  h.join_family.mockResolvedValue({
    data: { group_id: "g", allocated_storage_bytes: 1024 },
  });
  h.preview_invite.mockResolvedValue({
    data: { valid: true, inviter_name: "Sam", plan_name: "Nova" },
  });
});

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
  vi.useRealTimers();
});

describe("family invitation page, signed in as the invited account", () => {
  it("never joins until the person accepts, then shows the plan", async () => {
    await open_page();

    expect(h.join_family).not.toHaveBeenCalled();
    expect(h.announce).not.toHaveBeenCalled();
    expect(text()).not.toContain(JOINED);

    await press(ACCEPT);
    expect(h.join_family).toHaveBeenCalledTimes(1);
    expect(h.join_family).toHaveBeenCalledWith(TOKEN, false, false, undefined);
    expect(text()).toContain(JOINED);
    expect(h.announce).toHaveBeenCalledWith("kim", true);

    await press("common.go_to_inbox");
    expect(h.navigate).toHaveBeenCalledWith("/", { replace: true });
  });

  it("joins once when the page draws again", async () => {
    await open_page();
    await press(ACCEPT);
    draw();
    await flush();

    expect(h.join_family).toHaveBeenCalledTimes(1);
  });

  it("shows the same success screen when the link opens again", async () => {
    answer({ state: "already_member" });
    await open_page();

    expect(h.join_family).not.toHaveBeenCalled();
    expect(text()).toContain(JOINED);
  });

  it("shows success when another tab joined first", async () => {
    refuse("FAMILY_ALREADY_MEMBER");
    await open_page();
    await press(ACCEPT);

    expect(text()).toContain(JOINED);
  });

  it("asks first when a paid plan ends, and joins on one click", async () => {
    answer({
      needs_confirmation: true,
      replaces_plan: { name: "Star", billing: "card" },
    });
    await open_page();

    expect(h.join_family).not.toHaveBeenCalled();
    expect(text()).toContain("settings.family_invitation_ends_card(Star)");
    expect(text()).toContain("settings.family_join_benefits_heading");
    expect(
      container!.querySelectorAll('button[aria-haspopup="dialog"]'),
    ).toHaveLength(1);

    const action = find_action(ACCEPT)!;

    act(() => {
      action.click();
    });
    act(() => {
      action.click();
    });
    await flush();

    expect(h.join_family).toHaveBeenCalledTimes(1);
    expect(h.join_family).toHaveBeenCalledWith(TOKEN, true, false, undefined);
    expect(text()).toContain(JOINED);
  });

  it.each([
    [
      "an invitation sent to another address",
      { shares_main_address: true },
      "settings.family_invitation_shares_address(",
    ],
    [
      "a link anyone can open",
      { open_link: true },
      "settings.family_invitation_open_link(",
    ],
  ] as const)(
    "asks before joining through %s and names no ending plan",
    async (_case, extra, message) => {
      answer({ needs_confirmation: true, ...extra });
      await open_page();

      expect(h.join_family).not.toHaveBeenCalled();
      expect(text()).toContain(message);
      expect(text()).not.toContain("settings.family_invitation_ends_");

      await press(ACCEPT);
      expect(h.join_family).toHaveBeenCalledTimes(1);
      expect(h.join_family).toHaveBeenCalledWith(
        TOKEN,
        undefined,
        false,
        undefined,
      );
      expect(text()).toContain(JOINED);
    },
  );

  it.each([
    ["an address", { shares_main_address: true }],
    ["an open link", { open_link: true }],
  ] as const)(
    "asks again when a plan appears after %s was confirmed",
    async (_case, extra) => {
      const shown = make_invitation({ needs_confirmation: true, ...extra });

      h.get_family_invitation
        .mockResolvedValueOnce({ data: shown })
        .mockResolvedValue({
          data: { ...shown, replaces_plan: { name: "Star", billing: "card" } },
        });
      refuse("FAMILY_CONFIRMATION_REQUIRED");
      await open_page();
      await press(ACCEPT);

      expect(h.join_family).toHaveBeenCalledTimes(1);
      expect(h.join_family.mock.calls[0][1]).toBeUndefined();
      expect(text()).not.toContain(JOINED);
      expect(text()).toContain("settings.family_invitation_ends_card(Star)");

      h.join_family.mockResolvedValue({
        data: { group_id: "g", allocated_storage_bytes: 1024 },
      });
      await press(ACCEPT);
      expect(h.join_family).toHaveBeenCalledTimes(2);
      expect(h.join_family.mock.calls[1][1]).toBe(true);
      expect(text()).toContain(JOINED);
    },
  );

  it("sends the ending plans key that the page showed", async () => {
    answer({
      needs_confirmation: true,
      replaces_plan: { name: "Star", billing: "card" },
      ending_plans_key: "key-1",
    });
    await open_page();
    await press(ACCEPT);

    expect(h.join_family.mock.calls).toEqual([
      [TOKEN, true, false, undefined, "key-1"],
    ]);
    expect(text()).toContain(JOINED);
  });

  it("asks again with the new key when another plan would end", async () => {
    h.get_family_invitation
      .mockResolvedValueOnce({
        data: make_invitation({ ending_plans_key: "key-1" }),
      })
      .mockResolvedValue({
        data: make_invitation({
          needs_confirmation: true,
          replaces_plan: { name: "Star", billing: "card" },
          ending_plans_key: "key-2",
        }),
      });
    refuse("FAMILY_CONFIRMATION_REQUIRED");
    await open_page();
    await press(ACCEPT);

    expect(h.join_family.mock.calls).toEqual([
      [TOKEN, true, false, undefined, "key-1"],
    ]);
    expect(text()).not.toContain(JOINED);
    expect(text()).toContain("settings.family_invitation_ends_card(Star)");

    h.join_family.mockResolvedValue({
      data: { group_id: "g", allocated_storage_bytes: 1024 },
    });
    await press(ACCEPT);
    expect(h.join_family).toHaveBeenCalledTimes(2);
    expect(h.join_family.mock.calls[1]).toEqual([
      TOKEN,
      true,
      false,
      undefined,
      "key-2",
    ]);
    expect(text()).toContain(JOINED);
  });

  it("sends a confirmed join only after the click when no plan ends", async () => {
    answer({ needs_confirmation: true, ending_plans_key: "key-none" });
    await open_page();

    expect(h.join_family).not.toHaveBeenCalled();
    expect(text()).not.toContain("settings.family_invitation_ends_");

    await press(ACCEPT);
    expect(h.join_family.mock.calls).toEqual([
      [TOKEN, true, false, undefined, "key-none"],
    ]);
    expect(text()).toContain(JOINED);
  });

  it("asks again when a plan would end after the page showed none", async () => {
    h.get_family_invitation
      .mockResolvedValueOnce({
        data: make_invitation({
          needs_confirmation: true,
          ending_plans_key: "key-none",
        }),
      })
      .mockResolvedValue({
        data: make_invitation({
          needs_confirmation: true,
          replaces_plan: { name: "Star", billing: "card" },
          ending_plans_key: "key-star",
        }),
      });
    refuse("FAMILY_CONFIRMATION_REQUIRED");
    await open_page();
    await press(ACCEPT);

    expect(h.join_family.mock.calls).toEqual([
      [TOKEN, true, false, undefined, "key-none"],
    ]);
    expect(text()).not.toContain(JOINED);
    expect(text()).toContain("settings.family_invitation_ends_card(Star)");

    h.join_family.mockResolvedValue({
      data: { group_id: "g", allocated_storage_bytes: 1024 },
    });
    await press(ACCEPT);
    expect(h.join_family.mock.calls[1]).toEqual([
      TOKEN,
      true,
      false,
      undefined,
      "key-star",
    ]);
    expect(text()).toContain(JOINED);
  });

  it("offers no join when a refusal comes without a visible change", async () => {
    answer({ needs_confirmation: true, ending_plans_key: "key-none" });
    refuse("FAMILY_CONFIRMATION_REQUIRED");
    await open_page();
    await press(ACCEPT);

    expect(h.join_family).toHaveBeenCalledTimes(1);
    expect(text()).toContain("settings.family_invitation_retry");
    expect(find_action(ACCEPT)).toBeUndefined();

    await press("common.retry");
    expect(h.join_family).toHaveBeenCalledTimes(1);
    expect(find_action(ACCEPT)).toBeDefined();
  });

  it("offers no join when it cannot say how a plan ends", async () => {
    answer({
      needs_confirmation: true,
      replaces_plan: { name: "Star", billing: "other" as never },
      ending_plans_key: "key-star",
    });
    await open_page();

    expect(text()).toContain("settings.family_invitation_retry");
    expect(find_action(ACCEPT)).toBeUndefined();
    expect(h.join_family).not.toHaveBeenCalled();
  });

  it.each([
    ["no key", {}],
    ["an empty key", { ending_plans_key: null }],
  ] as const)(
    "joins as before when the server gives %s",
    async (_case, key) => {
      answer({
        needs_confirmation: true,
        replaces_plan: { name: "Star", billing: "card" },
        ...key,
      });
      await open_page();
      await press(ACCEPT);

      expect(h.join_family.mock.calls).toEqual([
        [TOKEN, true, false, undefined],
      ]);
      expect(text()).toContain(JOINED);
    },
  );

  it("asks when the server finds a plan that appeared in the meantime", async () => {
    h.get_family_invitation
      .mockResolvedValueOnce({ data: make_invitation() })
      .mockResolvedValue({
        data: make_invitation({
          needs_confirmation: true,
          replaces_plan: { name: "Star", billing: "prepaid" },
        }),
      });
    refuse("FAMILY_CONFIRMATION_REQUIRED");
    await open_page();
    await press(ACCEPT);

    expect(h.join_family).toHaveBeenCalledWith(TOKEN, false, false, undefined);
    expect(text()).not.toContain(JOINED);
    expect(text()).toContain("settings.family_invitation_ends_prepaid(Star)");
    expect(find_action(ACCEPT)).toBeDefined();
    expect(h.join_family).toHaveBeenCalledTimes(1);

    h.join_family.mockResolvedValue({
      data: { group_id: "g", allocated_storage_bytes: 1024 },
    });
    await press(ACCEPT);
    expect(h.join_family).toHaveBeenCalledTimes(2);
    expect(h.join_family).toHaveBeenLastCalledWith(
      TOKEN,
      true,
      false,
      undefined,
    );
    expect(text()).toContain(JOINED);
  });

  it.each([
    ["full", {}, "settings.family_invitation_full(Sam)"],
    ["unavailable", {}, "settings.family_invitation_unavailable(Sam)"],
    [
      "other_family",
      { current_owner_name: "Ada" },
      "settings.family_invitation_other_family(Ada)",
    ],
    ["other_family", {}, "settings.family_invitation_own_family"],
  ] as const)("explains %s and never joins", async (state, extra, message) => {
    answer({ state, ...extra });
    await open_page();

    expect(h.join_family).not.toHaveBeenCalled();
    expect(text()).toContain(message);

    answer();
    await press("common.retry");
    expect(h.join_family).not.toHaveBeenCalled();
    await press(ACCEPT);
    expect(text()).toContain(JOINED);
  });

  it("explains a family that filled up during the join", async () => {
    h.get_family_invitation
      .mockResolvedValueOnce({ data: make_invitation() })
      .mockResolvedValue({ data: make_invitation({ state: "full" }) });
    refuse("FAMILY_FULL");
    await open_page();
    await press(ACCEPT);

    expect(text()).toContain("settings.family_invitation_full(Sam)");
    expect(text()).not.toContain(JOINED);
  });

  it("explains an invitation that is expired, revoked, or used", async () => {
    h.get_family_invitation.mockResolvedValue({
      error: "gone",
      server_code: "FAMILY_INVITE_GONE",
      status: 410,
    });
    await open_page();

    expect(h.join_family).not.toHaveBeenCalled();
    expect(text()).toContain("settings.family_invitation_gone");
  });

  it("explains a link without a token and sends nothing", async () => {
    await open_page("/join/family");

    expect(h.get_family_invitation).not.toHaveBeenCalled();
    expect(text()).toContain("settings.family_invitation_gone");
  });

  it("offers a retry after a failed join, then finishes", async () => {
    h.join_family.mockResolvedValueOnce({ error: "down", status: 503 });
    await open_page();
    await press(ACCEPT);

    expect(text()).toContain("settings.family_invitation_retry");

    await press("common.retry");
    await press(ACCEPT);
    expect(text()).toContain(JOINED);
  });

  it("offers a retry when the network request throws", async () => {
    h.get_family_invitation.mockRejectedValueOnce(new Error("offline"));
    await open_page();

    expect(text()).toContain("settings.family_invitation_retry");

    await press("common.retry");
    await press(ACCEPT);
    expect(text()).toContain(JOINED);
  });

  it("offers a retry when the server never answers", async () => {
    h.get_family_invitation.mockReturnValue(new Promise(() => {}));
    await open_page();
    expect(spinning()).toBe(true);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(15000);
    });

    expect(spinning()).toBe(false);
    expect(find_action("common.retry")).toBeDefined();
  });
});

describe("family invitation page, signed in as someone else", () => {
  beforeEach(() => {
    answer({
      state: "other_account",
      id: null,
      owner_name: null,
      plan_name: null,
    });
    h.auth = signed_in({
      accounts: [stored_account("kim"), stored_account("lee")],
    });
  });

  it("names the signed-in account and never joins", async () => {
    await open_page();

    expect(h.join_family).not.toHaveBeenCalled();
    expect(text()).toContain(
      "settings.family_invitation_other_account(kim@example.test)",
    );
  });

  it("opens the invitation in the other account of this device", async () => {
    await open_page();
    await press("settings.family_invitation_switch(lee@example.test)");

    expect(h.hard_redirect).toHaveBeenCalledWith(`/u/1${JOIN_PATH}`);
  });

  it("returns to the invitation after a switch in the desktop app", async () => {
    h.uses_index = false;
    await open_page();
    await press("settings.family_invitation_switch(lee@example.test)");

    expect(h.set_post_switch_path).toHaveBeenCalledWith(JOIN_PATH);
    expect(h.auth.switch_to_account).toHaveBeenCalledWith("lee");
  });

  it("keeps the invitation while another account signs in", async () => {
    await open_page();
    await press("settings.family_invitation_use_another");

    expect(h.auth.set_is_adding_account).toHaveBeenCalledWith(true);
    expect(h.navigate).toHaveBeenCalledWith(
      `/sign-in?next=${encodeURIComponent(JOIN_PATH)}`,
    );
  });

  it("says so when the device has no room for another account", async () => {
    h.auth = signed_in({ max_account_limit: 1 });
    await open_page();
    await press("settings.family_invitation_use_another");

    expect(h.navigate).not.toHaveBeenCalled();
    expect(h.show_toast).toHaveBeenCalled();
  });
});

describe("family invitation page, signed out", () => {
  beforeEach(() => {
    h.auth = signed_out();
    h.get_family_invitation.mockResolvedValue({
      error: "signed out",
      code: "UNAUTHORIZED",
      status: 401,
    });
  });

  it("shows who invited and keeps the link through both routes", async () => {
    const ready = vi.fn();

    window.addEventListener("astermail:app-ready", ready);
    await open_page();
    window.removeEventListener("astermail:app-ready", ready);

    const next = encodeURIComponent(JOIN_PATH);

    expect(h.join_family).not.toHaveBeenCalled();
    expect(ready).toHaveBeenCalled();
    expect(text()).toContain("settings.family_invitation_message(Sam|Nova)");
    expect(container!.querySelectorAll("section li svg")).toHaveLength(4);
    expect(
      container!.querySelectorAll('button[aria-haspopup="dialog"]'),
    ).toHaveLength(1);
    expect(
      find_action("settings.family_join_login")!.getAttribute("href"),
    ).toContain(`next=${next}`);
    expect(
      find_action("settings.family_join_create_account")!.getAttribute("href"),
    ).toBe(`/register?next=${next}`);
  });

  it("asks once the person is signed in, then joins", async () => {
    await open_page();
    expect(h.join_family).not.toHaveBeenCalled();

    h.auth = signed_in();
    answer();
    draw();
    await flush();
    expect(h.join_family).not.toHaveBeenCalled();

    await press(ACCEPT);
    expect(h.join_family).toHaveBeenCalledTimes(1);
    expect(text()).toContain(JOINED);
  });

  it("joins with a live session even when the mailbox is locked", async () => {
    h.auth = signed_out({ accounts: [stored_account("kim")] });
    answer();
    await open_page();

    expect(h.get_family_invitation).toHaveBeenCalledWith(TOKEN, true);
    await press(ACCEPT);
    expect(h.join_family).toHaveBeenCalledWith(TOKEN, false, true, undefined);
    expect(text()).toContain(JOINED);
  });

  it("explains an invitation that no longer works", async () => {
    h.preview_invite.mockResolvedValue({ data: { valid: false } });
    await open_page();

    expect(text()).toContain("settings.family_invitation_gone");
  });

  it("offers a retry when the preview fails", async () => {
    h.preview_invite.mockResolvedValue({ error: "down", status: 503 });
    await open_page();

    expect(text()).toContain("settings.family_invitation_retry");
    expect(text()).not.toContain("settings.family_invitation_gone");
  });

  it("stops waiting on a sign-in check that never finishes", async () => {
    h.auth = signed_out({ is_loading: true });
    await open_page();
    expect(spinning()).toBe(true);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(15000);
    });

    expect(spinning()).toBe(false);
    expect(text()).toContain("common.loading_stuck");
    expect(find_action("common.retry")).toBeDefined();
  });
});

describe("family invitation page with a deletion rule", () => {
  const TRASH = "settings.family_rule_line(settings.fam_org_ret_trash|";

  it("shows the rule and waits for a click before joining", async () => {
    answer({ retention_rule: { version: 4, trash_days: 30, spam_days: 7 } });
    await open_page();

    expect(h.join_family).not.toHaveBeenCalled();
    expect(text()).toContain("settings.family_rule_join");
    expect(text()).toContain(`${TRASH}settings.days(30))`);

    await press(ACCEPT);
    expect(h.join_family).toHaveBeenCalledTimes(1);
    expect(h.join_family).toHaveBeenCalledWith(TOKEN, false, false, 4);
    expect(text()).toContain(JOINED);
  });

  it("shows the new rule and doesn't accept it by itself", async () => {
    answer({ retention_rule: { version: 4, trash_days: 30, spam_days: 7 } });
    await open_page();
    answer({ retention_rule: { version: 5, trash_days: 14, spam_days: 7 } });
    refuse("FAMILY_RULE_CHANGED");
    await press(ACCEPT);

    expect(h.join_family).toHaveBeenCalledTimes(1);
    expect(text()).toContain("settings.family_rule_changed");
    expect(text()).toContain(`${TRASH}settings.days(14))`);
    expect(text()).not.toContain(JOINED);

    h.join_family.mockResolvedValue({
      data: { group_id: "g", allocated_storage_bytes: 1024 },
    });
    await press(ACCEPT);
    expect(h.join_family).toHaveBeenLastCalledWith(TOKEN, false, false, 5);
  });

  it("asks when a rule appears while the page joins", async () => {
    h.get_family_invitation
      .mockResolvedValueOnce({ data: make_invitation() })
      .mockResolvedValue({
        data: make_invitation({
          retention_rule: { version: 1, trash_days: 30, spam_days: null },
        }),
      });
    refuse("FAMILY_RULE_CHANGED");
    await open_page();
    await press(ACCEPT);

    expect(h.join_family).toHaveBeenCalledTimes(1);
    expect(h.join_family).toHaveBeenCalledWith(TOKEN, false, false, undefined);
    expect(text()).toContain("settings.family_rule_join");
    expect(find_action(ACCEPT)).toBeDefined();
  });

  it("doesn't report a join when the network fails", async () => {
    answer({ retention_rule: { version: 4, trash_days: 30, spam_days: 7 } });
    await open_page();
    h.join_family.mockResolvedValue({
      error: "offline",
      code: "NETWORK_ERROR",
    });
    await press(ACCEPT);

    expect(h.join_family).toHaveBeenCalledTimes(1);
    expect(text()).not.toContain(JOINED);
    expect(h.announce).not.toHaveBeenCalled();
  });
});
