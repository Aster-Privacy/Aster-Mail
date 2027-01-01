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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string) => key;

  return { use_i18n: () => ({ t, language: "en" }) };
});
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ is_feature_locked: () => false }),
}));

const show_toast = vi.hoisted(() => vi.fn());

vi.mock("@/components/toast/simple_toast", () => ({ show_toast }));

const client = vi.hoisted(() => ({
  get: vi.fn(),
  put: vi.fn(),
  post: vi.fn(),
  patch: vi.fn(),
  delete: vi.fn(),
}));

vi.mock("@/services/api/client", async (original) => ({
  ...(await original<object>()),
  api_client: client,
}));

const { AutoForwardSection } =
  await import("@/components/settings/auto_forward_section");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let container: HTMLDivElement;

const SAVED_FILTER = {
  match_mode: "any",
  conditions: [
    { field: "from", op: "contains", value: "boss" },
    { field: "subject", op: "is_not", value: "Lunch" },
  ],
};

function make_rule(overrides: Record<string, unknown> = {}) {
  return {
    id: "rule-1",
    name: "Work",
    is_enabled: true,
    priority: 0,
    forward_to: ["a@example.com"],
    keep_copy: true,
    conditions: [],
    conditions_readable: true,
    filter: SAVED_FILTER,
    forwarded_count: 0,
    last_forwarded_at: null,
    created_at: "2026-07-01T00:00:00Z",
    updated_at: "2026-07-01T00:00:00Z",
    destinations: [],
    ...overrides,
  };
}

function without_scope(rule: Record<string, unknown>) {
  const rest = { ...rule };

  delete rest.filter;
  delete rest.forward_all;

  return rest;
}

async function settle() {
  await act(async () => {
    for (let i = 0; i < 8; i++) await Promise.resolve();
  });
}

async function show(view: React.ReactElement, rules: unknown[]) {
  client.get.mockResolvedValue({ data: { rules, total: rules.length } });
  await act(async () => root.render(view));
  await settle();
}

function find_button(label: string): HTMLButtonElement | undefined {
  return Array.from(document.body.querySelectorAll("button")).find(
    (button) =>
      button.textContent?.trim() === label ||
      button.getAttribute("aria-label") === label,
  );
}

async function click(label: string) {
  await act(async () => find_button(label)!.click());
  await settle();
}

async function pick(trigger: string, option: string) {
  await act(async () => {
    const button = find_button(trigger)!;

    button.dispatchEvent(
      new MouseEvent("pointerdown", { bubbles: true, button: 0 }),
    );
    button.click();
  });
  await settle();
  const item = Array.from(
    document.body.querySelectorAll<HTMLElement>("[role='menuitem']"),
  ).find((entry) => entry.textContent === option)!;

  await act(async () => item.click());
  await settle();
}

function rule_switch(): HTMLInputElement {
  return document.body.querySelector<HTMLInputElement>(
    "input[type='checkbox'][aria-label='mail_rules.toggle_rule_named']",
  )!;
}

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((done) => (resolve = done));

  return { promise, resolve };
}

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.resetAllMocks();
  vi.restoreAllMocks();
});

describe.each([["desktop", <AutoForwardSection key="desktop" />]])(
  "forwarding filters on %s",
  (_, view) => {
    it("saves a filter that does not contain a value", async () => {
      await show(view, [make_rule()]);
      client.put.mockResolvedValue({ data: make_rule() });
      await click("common.edit");
      await pick("mail_rules.op_contains", "mail_rules.op_does_not_contain");
      await click("settings.save_rule");

      const body = client.put.mock.calls[0][1];

      expect(body.filter).toEqual({
        match_mode: "any",
        conditions: [
          { field: "from", op: "does_not_contain", value: "boss" },
          SAVED_FILTER.conditions[1],
        ],
      });
      expect(body).not.toHaveProperty("conditions");
      expect(body).not.toHaveProperty("forward_all");
    });

    it("switches between any and all", async () => {
      await show(view, [make_rule()]);
      client.put.mockResolvedValue({ data: make_rule() });
      await click("common.edit");
      await pick("mail_rules.or_label", "mail_rules.and_label");
      await click("settings.save_rule");

      expect(client.put.mock.calls[0][1].filter).toEqual({
        ...SAVED_FILTER,
        match_mode: "all",
      });
    });

    it("shows a rule for all mail and leaves its scope out of an unchanged save", async () => {
      await show(view, [
        make_rule({ filter: undefined, forward_all: true, conditions: [] }),
      ]);
      client.put.mockResolvedValue({ data: make_rule({ forward_all: true }) });
      expect(container.textContent).toContain("settings.all_emails_filter");
      await click("common.edit");
      await click("settings.save_rule");

      const body = client.put.mock.calls[0][1];

      expect(body).not.toHaveProperty("forward_all");
      expect(body).not.toHaveProperty("filter");
      expect(body).not.toHaveProperty("conditions");
    });

    it("leaves a newer filter as it is", async () => {
      await show(view, [
        make_rule({
          filter: {
            match_mode: "all",
            conditions: [{ field: "from", op: "sounds_like", value: "boss" }],
          },
        }),
      ]);
      client.put.mockResolvedValue({ data: make_rule() });
      expect(container.textContent).toContain(
        "settings.forwarding_conditions_newer",
      );
      await click("common.edit");
      await click("settings.save_rule");

      const body = client.put.mock.calls[0][1];

      expect(body).not.toHaveProperty("filter");
      expect(body).not.toHaveProperty("forward_all");
      expect(body).not.toHaveProperty("conditions");
    });

    it("does not report a filter the server ignored as saved", async () => {
      await show(view, [make_rule()]);
      client.put.mockResolvedValue({ data: without_scope(make_rule()) });
      await click("common.edit");
      await pick("mail_rules.op_contains", "mail_rules.op_does_not_contain");
      await click("settings.save_rule");

      expect(show_toast).toHaveBeenCalledWith(
        "common.something_went_wrong_try_again",
        "error",
      );
      expect(find_button("settings.save_rule")).toBeDefined();
    });

    it("explains a rejected regular expression", async () => {
      await show(view, [make_rule()]);
      client.put.mockResolvedValue({
        error: "Request failed",
        body: { error: "regex condition: regex pattern is too complex" },
      });
      await click("common.edit");
      await click("settings.save_rule");

      expect(show_toast).toHaveBeenCalledWith(
        "mail_rules.regex_too_complex",
        "error",
      );
    });

    it("sends the last position when the switch is tapped twice", async () => {
      await show(view, [make_rule()]);
      const first = deferred<unknown>();

      client.patch
        .mockReturnValueOnce(first.promise)
        .mockResolvedValueOnce({ data: make_rule({ is_enabled: true }) });
      await act(async () => rule_switch().click());
      expect(rule_switch().checked).toBe(false);
      await act(async () => rule_switch().click());
      expect(client.patch).toHaveBeenCalledTimes(1);
      first.resolve({ data: make_rule({ is_enabled: false }) });
      await settle();

      expect(client.patch).toHaveBeenCalledTimes(2);
      expect(client.patch.mock.calls[1][1].is_enabled).toBe(true);
      expect(rule_switch().checked).toBe(true);
      expect(show_toast).not.toHaveBeenCalled();
    });

    it("puts the switch back when the change fails", async () => {
      await show(view, [make_rule()]);
      client.patch.mockResolvedValue({ error: "nope" });
      await act(async () => rule_switch().click());
      await settle();

      expect(rule_switch().checked).toBe(true);
      expect(show_toast).toHaveBeenCalledWith(
        "common.failed_to_update_rule",
        "error",
      );
    });

    it("does not send a change while offline", async () => {
      await show(view, [make_rule()]);
      vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
      await act(async () => rule_switch().click());
      await settle();

      expect(client.patch).not.toHaveBeenCalled();
      expect(rule_switch().checked).toBe(true);
      expect(show_toast).toHaveBeenCalledWith("guard.error_offline", "error");
    });

    it("puts the switch back without an error when a change is held", async () => {
      await show(view, [make_rule({ is_enabled: false })]);
      client.patch.mockResolvedValue({
        held: {
          id: "7c9e6679-7425-40de-944b-e07fc1f90ae7",
          kind: "forwarding_change",
          apply_after: "2026-07-02T00:00:00Z",
          skippable: true,
        },
      });
      await act(async () => rule_switch().click());
      await settle();

      expect(rule_switch().checked).toBe(false);
      expect(show_toast).not.toHaveBeenCalled();
    });
  },
);

const UNCONFIRMED = {
  destinations: [
    {
      address: "a@example.com",
      is_internal: false,
      confirmed: false,
      confirmation_sent_at: "2026-07-01T00:00:00Z",
    },
  ],
  pending_confirmation: true,
};

function rules_reply(...rules: unknown[]) {
  return { data: { rules, total: rules.length } };
}

async function flip() {
  await act(async () => rule_switch().click());
  await settle();
}

async function resend_code() {
  client.post.mockResolvedValue({ data: { success: true } });
  await act(async () =>
    Array.from(document.body.querySelectorAll("button"))
      .find((button) =>
        button.textContent?.includes("settings.forwarding_resend_code"),
      )!
      .click(),
  );
  await settle();
}

function confirm_button(): HTMLButtonElement | undefined {
  return Array.from(
    document.body.querySelectorAll<HTMLButtonElement>(
      "[role='alertdialog'] button",
    ),
  ).find((button) => button.textContent?.trim() === "common.remove");
}

async function wait_for(check: () => void) {
  await vi.waitFor(async () => {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 20));
    });
    check();
  });
}

async function fail_a_switch() {
  client.patch.mockResolvedValueOnce({ error: "nope" });
  await flip();
}

describe.each([
  ["desktop", <AutoForwardSection key="desktop" />, resend_code],
  ["desktop", <AutoForwardSection key="desktop" />, fail_a_switch],
])("forwarding list replies on %s", (_, view, request_list) => {
  async function show_list_then(...replies: unknown[]) {
    await show(view, [make_rule(UNCONFIRMED)]);
    replies.forEach((reply) => client.get.mockReturnValueOnce(reply));
    await request_list();
    expect(client.get).toHaveBeenCalledTimes(2);
  }

  it("keeps the saved position when a list reply is from before a switch", async () => {
    const late = deferred<unknown>();

    await show_list_then(late.promise);
    client.patch.mockResolvedValueOnce({
      data: make_rule({ ...UNCONFIRMED, is_enabled: false }),
    });
    await flip();
    expect(rule_switch().checked).toBe(false);
    late.resolve(rules_reply(make_rule({ ...UNCONFIRMED, name: "Renamed" })));
    await settle();

    expect(rule_switch().checked).toBe(false);
    expect(container.textContent).toContain("Renamed");
  });

  it("keeps the last saved position when a list reply is late after a failed switch", async () => {
    const late = deferred<unknown>();
    const saved = deferred<unknown>();

    await show_list_then(late.promise, Promise.resolve({ error: "nope" }));
    client.patch
      .mockReturnValueOnce(saved.promise)
      .mockResolvedValueOnce({ error: "nope" });
    await flip();
    await flip();
    saved.resolve({ data: make_rule({ ...UNCONFIRMED, is_enabled: false }) });
    await settle();
    expect(rule_switch().checked).toBe(false);
    late.resolve(rules_reply(make_rule(UNCONFIRMED)));
    await settle();

    expect(rule_switch().checked).toBe(false);
    expect(client.get).toHaveBeenCalledTimes(3);
  });

  it("keeps the list from after a failed switch when an older reply arrives", async () => {
    const late = deferred<unknown>();

    await show_list_then(
      late.promise,
      Promise.resolve(
        rules_reply(make_rule({ ...UNCONFIRMED, is_enabled: false })),
      ),
    );
    await fail_a_switch();
    expect(rule_switch().checked).toBe(false);
    late.resolve(rules_reply(make_rule(UNCONFIRMED)));
    await settle();

    expect(rule_switch().checked).toBe(false);
  });

  it("shows the position on the server when the list refreshes after a switch", async () => {
    await show(view, [make_rule(UNCONFIRMED)]);
    client.patch.mockResolvedValueOnce({
      data: make_rule({ ...UNCONFIRMED, is_enabled: false }),
    });
    await flip();
    expect(rule_switch().checked).toBe(false);
    await request_list();

    expect(rule_switch().checked).toBe(true);
  });

  it("keeps a deleted rule out when a list reply is late", async () => {
    const late = deferred<unknown>();

    await show_list_then(late.promise);
    client.delete.mockResolvedValue({ data: { success: true } });
    await click("common.remove");
    await wait_for(() => expect(confirm_button()).toBeTruthy());
    await act(async () => confirm_button()!.click());
    await wait_for(() => expect(client.delete).toHaveBeenCalledTimes(1));
    await settle();
    expect(rule_switch()).toBeNull();
    late.resolve(rules_reply(make_rule(UNCONFIRMED)));
    await settle();

    expect(rule_switch()).toBeNull();
  });
});
