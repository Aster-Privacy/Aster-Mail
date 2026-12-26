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
  MemberConsentRequest,
  MemberRetentionPolicy,
} from "@/services/api/family_org";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const h = vi.hoisted(() => ({
  get_policy: vi.fn(),
  answer_rule: vi.fn(),
  list: vi.fn(),
  respond: vi.fn(),
  show_toast: vi.fn(),
}));

vi.mock("@/services/api/family_org", async (load_original) => ({
  ...(await load_original<typeof import("@/services/api/family_org")>()),
  get_member_retention_policy: h.get_policy,
  answer_member_retention_rule: h.answer_rule,
  list_member_consent_requests: h.list,
  respond_consent_request: h.respond,
}));

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string, params?: Record<string, unknown>) =>
    params ? `${key}(${Object.values(params).join("|")})` : key;

  return { use_i18n: () => ({ t }) };
});

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: h.show_toast,
}));

const { MemberConsentPanel } = await import("./member_consent_panel");
const { format_date } = await import("@/services/api/billing");
const { consent_payload_hash } = await import("./consent_payload_hash");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const ACCEPT = "settings.fam_consent_member_accept";
const DECLINE = "settings.fam_consent_member_decline";
const QUESTION = "settings.fam_rule_question_title";
const TRASH = "settings.family_rule_line(settings.fam_org_ret_trash|";

const DAY_MS = 24 * 60 * 60 * 1000;
const STARTS_AT = new Date(Date.now() + 7 * DAY_MS).toISOString();
const STARTED_AT = new Date(Date.now() - DAY_MS).toISOString();

let root: Root;
let container: HTMLDivElement;

function make_policy(
  overrides: Partial<MemberRetentionPolicy> = {},
): MemberRetentionPolicy {
  return {
    trash_retention_days: null,
    spam_retention_days: null,
    sent_retention_days: null,
    all_mail_retention_days: null,
    enforce_on_members: true,
    ...overrides,
  };
}

function waiting(
  version = 4,
  trash_days = 30,
  overrides: Partial<MemberRetentionPolicy> = {},
) {
  return make_policy({
    plan_rule: { version, trash_days, spam_days: 7 },
    state: null,
    needs_answer: true,
    ...overrides,
  });
}

function make_request(
  overrides: Partial<MemberConsentRequest> = {},
): MemberConsentRequest {
  return {
    id: "request-1",
    kind: "retention_policy",
    description: "Clean up",
    admin_username: "sam",
    responded: false,
    accepted: null,
    created_at: "2026-12-20T00:00:00Z",
    ...overrides,
  };
}

function current_request(overrides: Partial<MemberConsentRequest> = {}) {
  const request = make_request({
    status: "pending",
    payload: {},
    change: {
      old: { trash_retention_days: 60 },
      new: { trash_retention_days: 30 },
    },
    ...overrides,
  });

  return { payload_hash: consent_payload_hash(request), ...request };
}

async function flush() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

async function show() {
  act(() => root.render(<MemberConsentPanel />));
  await flush();
}

function text() {
  return container.textContent ?? "";
}

function find_button(label: string) {
  return Array.from(container.querySelectorAll("button")).find((item) =>
    item.textContent?.includes(label),
  );
}

async function press(label: string) {
  const target = find_button(label);

  expect(target, label).toBeDefined();
  act(() => target!.click());
  await flush();
}

beforeEach(() => {
  vi.clearAllMocks();
  h.get_policy.mockReset().mockResolvedValue({ data: make_policy() });
  h.list.mockReset().mockResolvedValue({ data: [] });
  h.respond.mockReset().mockResolvedValue({ data: null });
  h.answer_rule.mockReset();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("the deletion rule question", () => {
  it("asks nothing when the server doesn't send the rule fields", async () => {
    await show();

    expect(text()).toBe("");
  });

  it.each(["accepted", "declined", "legacy"] as const)(
    "asks nothing when the rule is settled as %s",
    async (state) => {
      h.get_policy.mockResolvedValue({
        data: waiting(4, 30, { state, needs_answer: false }),
      });
      await show();

      expect(text()).toBe("");
    },
  );

  it("shows the limits, sends the version, and closes", async () => {
    h.get_policy.mockResolvedValue({ data: waiting() });
    h.answer_rule.mockResolvedValue({
      data: waiting(4, 30, { state: "accepted", needs_answer: false }),
    });
    await show();

    expect(text()).toContain(QUESTION);
    expect(text()).toContain(`${TRASH}settings.days(30))`);
    expect(text()).not.toContain("settings.fam_rule_question_earlier");

    await press(ACCEPT);
    expect(h.answer_rule).toHaveBeenCalledWith(4, true);
    expect(h.show_toast).toHaveBeenCalledWith(
      "settings.fam_rule_accepted_toast",
      "success",
    );
    expect(text()).toBe("");
  });

  it("sends a decline", async () => {
    h.get_policy.mockResolvedValue({ data: waiting() });
    h.answer_rule.mockResolvedValue({
      data: waiting(4, 30, { state: "declined", needs_answer: false }),
    });
    await show();
    await press(DECLINE);

    expect(h.answer_rule).toHaveBeenCalledWith(4, false);
    expect(h.show_toast).toHaveBeenCalledWith(
      "settings.fam_rule_declined_toast",
      "success",
    );
    expect(text()).toBe("");
  });

  it.each([
    [
      "accepted",
      "settings.fam_rule_decline_keeps",
      "settings.fam_rule_declined_earlier_toast",
    ],
    [
      "legacy",
      "settings.fam_rule_decline_legacy",
      "settings.fam_rule_declined_toast",
    ],
    [
      null,
      "settings.fam_rule_question_decline",
      "settings.fam_rule_declined_toast",
    ],
  ] as const)(
    "says what a decline does when the state is %s",
    async (state, line, toast) => {
      h.get_policy.mockResolvedValue({ data: waiting(5, 14, { state }) });
      h.answer_rule.mockResolvedValue({
        data: waiting(5, 14, { state, needs_answer: false }),
      });
      await show();

      expect(text()).toContain(line);

      await press(DECLINE);
      expect(h.show_toast).toHaveBeenCalledWith(toast, "success");
    },
  );

  it("shows when an accepted rule starts and cancels it", async () => {
    h.get_policy.mockResolvedValue({ data: waiting() });
    h.answer_rule
      .mockResolvedValueOnce({
        data: waiting(4, 30, {
          state: "accepted",
          needs_answer: false,
          limit_starts_at: STARTS_AT,
        }),
      })
      .mockResolvedValue({
        data: waiting(4, 30, {
          state: "declined",
          needs_answer: false,
          limit_starts_at: null,
        }),
      });
    await show();
    await press(ACCEPT);

    const date = format_date(STARTS_AT);

    expect(text()).toContain(`settings.fam_rule_wait_title(${date})`);
    expect(text()).toContain(`settings.fam_rule_wait_body(${date})`);
    expect(text()).toContain(`${TRASH}settings.days(30))`);
    expect(find_button(ACCEPT)).toBeUndefined();

    await press("settings.fam_rule_wait_cancel");
    expect(h.answer_rule).toHaveBeenLastCalledWith(4, false);
    expect(h.show_toast).toHaveBeenLastCalledWith(
      "settings.fam_rule_canceled_toast",
      "success",
    );
    expect(text()).toBe("");
  });

  it("asks nothing once an accepted rule has started", async () => {
    h.get_policy.mockResolvedValue({
      data: waiting(4, 30, {
        state: "accepted",
        needs_answer: false,
        limit_starts_at: STARTED_AT,
      }),
    });
    await show();

    expect(text()).toBe("");
  });

  it("says what a decline does while an accepted rule waits", async () => {
    h.get_policy.mockResolvedValue({
      data: waiting(5, 14, { state: "accepted", limit_starts_at: STARTS_AT }),
    });
    h.answer_rule.mockResolvedValue({
      data: waiting(5, 14, { state: "declined", needs_answer: false }),
    });
    await show();

    expect(text()).toContain(QUESTION);
    expect(text()).toContain("settings.fam_rule_decline_waiting");
    expect(text()).not.toContain("settings.fam_rule_question_earlier");
    expect(text()).not.toContain("settings.fam_rule_decline_keeps");

    await press(DECLINE);
    expect(h.show_toast).toHaveBeenCalledWith(
      "settings.fam_rule_canceled_toast",
      "success",
    );
  });

  it("says that an earlier answer stays until the new one", async () => {
    h.get_policy.mockResolvedValue({
      data: waiting(5, 14, { state: "accepted" }),
    });
    await show();

    expect(text()).toContain("settings.fam_rule_question_earlier");
  });

  it("shows a changed rule again instead of accepting it", async () => {
    h.get_policy
      .mockResolvedValueOnce({ data: waiting(4, 30) })
      .mockResolvedValue({ data: waiting(5, 14) });
    h.answer_rule.mockResolvedValue({
      error: "changed",
      server_code: "FAMILY_RULE_CHANGED",
      status: 409,
    });
    await show();
    await press(ACCEPT);

    expect(h.answer_rule).toHaveBeenCalledTimes(1);
    expect(h.show_toast).toHaveBeenCalledWith(
      "settings.family_rule_changed",
      "info",
    );
    expect(text()).toContain(`${TRASH}settings.days(14))`);

    await press(ACCEPT);
    expect(h.answer_rule).toHaveBeenLastCalledWith(5, true);
  });

  it.each([
    ["an error response", () => Promise.resolve({ error: "offline" })],
    ["a rejected request", () => Promise.reject(new Error("offline"))],
  ])("stays open after %s", async (_name, reply) => {
    h.get_policy.mockResolvedValue({ data: waiting() });
    h.answer_rule.mockImplementation(reply);
    await show();
    await press(ACCEPT);

    expect(h.show_toast).toHaveBeenCalledWith(
      "settings.fam_consent_answer_failed",
      "error",
    );
    expect(text()).toContain(QUESTION);
    expect(find_button(ACCEPT)!.disabled).toBe(false);
  });
});

describe("requested changes", () => {
  it.each([
    ["with an empty change", { change: null }],
    ["with only the raw request", { change: null, payload: { trash_retention_days: 1 } }],
    [
      "of an unknown kind",
      {
        kind: "something_new" as MemberConsentRequest["kind"],
        change: { old: null, new: { anything: true } },
      },
    ],
  ])("offers only a decline for a request %s", async (_name, extra) => {
    h.list.mockResolvedValue({ data: [make_request(extra)] });
    await show();

    expect(text()).toContain("settings.fam_consent_unreadable");
    expect(text()).toContain("settings.fam_consent_note(Clean up)");
    expect(find_button(ACCEPT)).toBeUndefined();
    await press(DECLINE);
    expect(h.respond).toHaveBeenCalledWith("request-1", false, undefined);
    expect(text()).toBe("");
  });

  it("lets a member accept when the server describes no change", async () => {
    h.list.mockResolvedValue({ data: [make_request()] });
    await show();

    expect(text()).not.toContain("settings.fam_consent_unreadable");
    await press(ACCEPT);
    expect(h.respond).toHaveBeenCalledWith("request-1", true, undefined);
  });

  it("shows the change and sends its hash", async () => {
    h.list.mockResolvedValue({ data: [current_request()] });
    await show();

    expect(text()).toContain(
      "settings.fam_consent_change(settings.fam_org_ret_trash|settings.days(60)|settings.days(30))",
    );
    expect(text()).toContain("settings.fam_consent_note(Clean up)");
    expect(text()).toContain("settings.fam_consent_retention_warning");

    await press(DECLINE);
    expect(h.respond).toHaveBeenCalledWith(
      "request-1",
      false,
      current_request().payload_hash,
    );
    expect(text()).toBe("");
  });

  it.each([
    [
      "shows something other than its hash covers",
      {
        ...current_request(),
        change: {
          old: { trash_retention_days: 60 },
          new: { trash_retention_days: 90 },
        },
      },
    ],
    ["has no hash", current_request({ payload_hash: null })],
    [
      "has a setting this app can't show",
      current_request({
        change: {
          old: { trash_retention_days: 60 },
          new: { trash_retention_days: 30, something_new: true },
        },
      }),
    ],
  ])("offers only a decline when a request %s", async (_name, request) => {
    h.list.mockResolvedValue({ data: [request] });
    await show();

    expect(text()).toContain("settings.fam_consent_unreadable");
    expect(find_button(ACCEPT)).toBeUndefined();
    expect(find_button(DECLINE)).toBeDefined();
  });

  it("hides a request that already has an answer", async () => {
    h.list.mockResolvedValue({
      data: [current_request({ responded: true, accepted: true })],
    });
    await show();

    expect(text()).toBe("");
  });

  it("shows a withdrawn request without answers and dismisses it", async () => {
    h.list.mockResolvedValue({
      data: [current_request({ status: "cancelled" })],
    });
    await show();

    expect(text()).toContain("settings.fam_consent_withdrawn");
    expect(text()).not.toContain("settings.fam_consent_retention_warning");
    expect(find_button(ACCEPT)).toBeUndefined();
    expect(find_button(DECLINE)).toBeUndefined();
    expect(container.querySelectorAll("button")).toHaveLength(1);

    await press("common.dismiss");
    expect(text()).toBe("");
    expect(h.respond).not.toHaveBeenCalled();
  });

  it("closes a request that is withdrawn while it is open", async () => {
    h.list.mockResolvedValue({ data: [current_request()] });
    h.respond.mockResolvedValue({
      error: "withdrawn",
      server_code: "FAMILY_CONSENT_CANCELLED",
      status: 409,
    });
    await show();
    await press(ACCEPT);

    expect(h.show_toast).toHaveBeenCalledWith(
      "settings.fam_consent_withdrawn",
      "info",
    );
    expect(find_button(ACCEPT)).toBeUndefined();
  });

  it("shows a changed request again and doesn't answer it", async () => {
    const changed = current_request({
      change: {
        old: { trash_retention_days: 60 },
        new: { trash_retention_days: 14 },
      },
    });

    h.list
      .mockResolvedValueOnce({ data: [current_request()] })
      .mockResolvedValue({ data: [changed] });
    h.respond.mockResolvedValueOnce({
      error: "changed",
      server_code: "FAMILY_CONSENT_CHANGED",
      status: 409,
    });
    await show();
    await press(ACCEPT);

    expect(h.respond).toHaveBeenCalledTimes(1);
    expect(h.show_toast).toHaveBeenCalledWith(
      "settings.fam_consent_changed",
      "info",
    );
    expect(text()).toContain("settings.days(14)");

    await press(ACCEPT);
    expect(h.respond).toHaveBeenLastCalledWith(
      "request-1",
      true,
      changed.payload_hash,
    );
  });

  it("removes a request that is already settled or expired", async () => {
    h.list
      .mockResolvedValueOnce({ data: [current_request()] })
      .mockResolvedValue({ data: [] });
    h.respond.mockResolvedValue({ error: "gone", status: 404 });
    await show();
    await press(ACCEPT);

    expect(h.show_toast).toHaveBeenCalledWith(
      "settings.fam_consent_gone",
      "info",
    );
    expect(text()).toBe("");
  });

  it("keeps the request open when the network fails", async () => {
    h.list.mockResolvedValue({ data: [current_request()] });
    h.respond.mockRejectedValue(new Error("offline"));
    await show();
    await press(ACCEPT);

    expect(h.show_toast).toHaveBeenCalledWith(
      "settings.fam_consent_answer_failed",
      "error",
    );
    expect(find_button(ACCEPT)!.disabled).toBe(false);
  });
});
