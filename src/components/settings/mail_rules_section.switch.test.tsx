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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { get, patch, show_toast } = vi.hoisted(() => ({
  get: vi.fn(),
  patch: vi.fn(),
  show_toast: vi.fn(),
}));

vi.mock("@/services/api/client", () => ({ api_client: { get, patch } }));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast }));
vi.mock("@/hooks/mail_events", async (import_original) => ({
  ...(await import_original<typeof import("@/hooks/mail_events")>()),
  emit_refresh_requested: vi.fn(),
}));

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string, values?: { name?: string }) =>
    values?.name ? `${key}:${values.name}` : key;

  return { use_i18n: () => ({ t }) };
});

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({
    limits: { limits: { max_custom_filters: { limit: 2, used: 2 } } },
    is_loading: false,
  }),
}));

vi.mock("@/hooks/use_folders", () => ({
  use_folders: () => ({
    state: { folders: [], is_loading: false },
    fetch_folders: vi.fn(),
  }),
}));

vi.mock("@/hooks/use_tags", () => ({
  use_tags: () => ({
    state: { tags: [], is_loading: false },
    fetch_tags: vi.fn(),
  }),
}));

vi.mock("@/components/modals/rule_editor_modal", () => ({
  RuleEditorModal: () => null,
}));

vi.mock("@/components/mail_rules/template_gallery_modal", () => ({
  TemplateGalleryModal: () => null,
}));

vi.mock("@/components/settings/folder_retention_section", () => ({
  use_folder_retention: () => ({
    loading: false,
    policies: [],
    editor_open: false,
    show_upgrade: false,
    open_new: vi.fn(),
    set_editor_open: vi.fn(),
    set_show_upgrade: vi.fn(),
    get_folder_name: () => "",
  }),
  RetentionPolicyCard: () => null,
  RetentionEditorModal: () => null,
  RetentionUpgradeModal: () => null,
}));

import { MailRulesSection } from "./mail_rules_section";

import {
  load_rules,
  reset_mail_rules_store,
  update_rule,
} from "@/stores/mail_rules_store";

interface ServerRule {
  id: string;
  name: string;
  enabled: boolean;
  sort_order: number;
  [key: string]: unknown;
}

let server: ServerRule[] = [];
let container: HTMLDivElement;
let root: Root;

function server_rule(id: string, sort_order: number): ServerRule {
  return {
    id,
    name: id,
    color: "#3b82f6",
    enabled: true,
    match_mode: "all",
    conditions: [],
    actions: [],
    sort_order,
    applied_count: 0,
    expression: null,
    created_at: "2026-12-01T00:00:00Z",
    updated_at: "2026-12-01T00:00:00Z",
  };
}

function rule_switch(name: string): HTMLInputElement {
  return container.querySelector<HTMLInputElement>(
    `input[type="checkbox"][aria-label="mail_rules.toggle_rule_named:${name}"]`,
  )!;
}

function is_on(name: string): boolean {
  return rule_switch(name).checked;
}

async function tap(name: string) {
  await act(async () => {
    rule_switch(name).click();
  });
}

async function settle() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

function deferred() {
  let resolve!: (value: unknown) => void;
  const promise = new Promise((done) => {
    resolve = done;
  });

  return { promise, resolve };
}

function rules_reply(rules: ServerRule[]) {
  return { data: { rules } };
}

function answer_lists(...replies: (() => unknown)[]) {
  const answer = vi.fn(() =>
    replies.length > 1 ? replies.shift()!() : replies[0](),
  );

  get.mockImplementation(async (url: string) =>
    url.includes("run") ? { data: { runs: [] } } : answer(),
  );

  return answer;
}

async function start_list() {
  await act(async () => {
    void load_rules();
  });
}

function set_online(online: boolean) {
  Object.defineProperty(navigator, "onLine", {
    configurable: true,
    value: online,
  });
}

describe("mail rule switch", () => {
  beforeEach(async () => {
    vi.clearAllMocks();
    set_online(true);
    reset_mail_rules_store();
    server = [server_rule("a", 0), server_rule("b", 1)];
    get.mockImplementation(async (url: string) =>
      url.includes("run")
        ? { data: { runs: [] } }
        : { data: { rules: server.map((rule) => ({ ...rule })) } },
    );
    patch.mockImplementation(
      async (url: string, body: { enabled: boolean }) => {
        const rule = server.find((entry) => url.includes(`/${entry.id}?`))!;

        rule.enabled = body.enabled;

        return { data: { ...rule } };
      },
    );
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => {
      root.render(<MailRulesSection />);
    });
    await act(async () => {
      await load_rules();
    });
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    set_online(true);
  });

  it("turns a rule off at the plan limit and sends only the switch", async () => {
    await tap("a");
    await settle();

    expect(is_on("a")).toBe(false);
    expect(is_on("b")).toBe(true);
    expect(patch).toHaveBeenCalledTimes(1);
    expect(patch.mock.calls[0][1]).toEqual({ enabled: false });
    expect(show_toast).not.toHaveBeenCalled();
  });

  it("keeps the last tap when a rule is tapped twice", async () => {
    const first = deferred();

    patch.mockImplementationOnce(() => first.promise);
    await tap("a");
    await tap("a");

    expect(patch).toHaveBeenCalledTimes(1);
    expect(is_on("a")).toBe(true);

    server[0].enabled = false;
    await act(async () => {
      first.resolve({ data: { ...server[0] } });
    });
    await settle();

    expect(patch).toHaveBeenCalledTimes(2);
    expect(patch.mock.calls[1][1]).toEqual({ enabled: true });
    expect(is_on("a")).toBe(true);
    expect(server[0].enabled).toBe(true);
  });

  it("puts back only the rule that failed", async () => {
    const first = deferred();

    patch.mockImplementationOnce(() => first.promise);
    await tap("a");
    await tap("b");
    await settle();
    get.mockImplementation(async () => ({ error: "failed" }));
    await act(async () => {
      first.resolve({ error: "failed", status: 500 });
    });
    await settle();

    expect(is_on("a")).toBe(true);
    expect(is_on("b")).toBe(false);
    expect(show_toast).toHaveBeenCalledWith(
      "mail_rules.toggle_failed",
      "error",
    );
  });

  it("does not report a held change as a failure", async () => {
    patch.mockResolvedValueOnce({
      data: undefined,
      held: { id: "h", kind: "mail_rule_change", apply_after: "2026-12-22" },
      status: 202,
    });
    await tap("a");
    await settle();

    expect(is_on("a")).toBe(true);
    expect(show_toast).not.toHaveBeenCalled();
  });

  it("explains that the device is offline and sends nothing", async () => {
    set_online(false);
    await tap("a");
    await settle();

    expect(is_on("a")).toBe(true);
    expect(patch).not.toHaveBeenCalled();
    expect(show_toast).toHaveBeenCalledWith("guard.error_offline", "error");
  });

  it("explains when a rule comes from a script", async () => {
    patch.mockResolvedValueOnce({
      error: "conflict",
      status: 409,
      server_code: "RULE_FROM_SCRIPT",
    });
    await tap("a");
    await settle();

    expect(is_on("a")).toBe(true);
    expect(show_toast).toHaveBeenCalledWith(
      "mail_rules.toggle_from_script",
      "error",
    );
  });

  it("removes a rule that no longer exists", async () => {
    server = [server[1]];
    patch.mockResolvedValueOnce({ error: "not found", status: 404 });
    await tap("a");
    await settle();

    expect(rule_switch("a")).toBeNull();
    expect(is_on("b")).toBe(true);
  });

  it("keeps the saved position when a list reply is from before a switch", async () => {
    const late = deferred();

    answer_lists(() => late.promise);
    await start_list();
    await tap("a");
    await settle();
    expect(is_on("a")).toBe(false);
    await act(async () => {
      late.resolve(
        rules_reply([
          server_rule("a", 0),
          { ...server_rule("b", 1), name: "renamed" },
        ]),
      );
    });
    await settle();

    expect(is_on("a")).toBe(false);
    expect(is_on("renamed")).toBe(true);
  });

  it("keeps the last saved position when a list reply is late after a failed switch", async () => {
    const late = deferred();
    const saved = deferred();
    const lists = answer_lists(
      () => late.promise,
      () => ({ error: "failed" }),
    );

    patch
      .mockImplementationOnce(() => saved.promise)
      .mockResolvedValueOnce({ error: "failed", status: 500 });
    await start_list();
    await tap("a");
    await tap("a");
    await act(async () => {
      saved.resolve({ data: { ...server_rule("a", 0), enabled: false } });
    });
    await settle();
    expect(patch).toHaveBeenCalledTimes(2);
    expect(lists).toHaveBeenCalledTimes(2);
    expect(is_on("a")).toBe(false);
    await act(async () => {
      late.resolve(rules_reply([server_rule("a", 0), server_rule("b", 1)]));
    });
    await settle();

    expect(is_on("a")).toBe(false);
  });

  it("keeps the list from after a failed switch when an older reply arrives", async () => {
    const late = deferred();
    const lists = answer_lists(
      () => late.promise,
      () =>
        rules_reply([
          { ...server_rule("a", 0), enabled: false },
          server_rule("b", 1),
        ]),
    );

    patch.mockResolvedValueOnce({ error: "failed", status: 500 });
    await start_list();
    await tap("a");
    await settle();
    expect(lists).toHaveBeenCalledTimes(2);
    expect(is_on("a")).toBe(false);
    await act(async () => {
      late.resolve(rules_reply([server_rule("a", 0), server_rule("b", 1)]));
    });
    await settle();

    expect(is_on("a")).toBe(false);
  });

  it("shows the position on the server when the list refreshes after a switch", async () => {
    await tap("a");
    await settle();
    expect(is_on("a")).toBe(false);
    server[0].enabled = true;
    await start_list();
    await settle();

    expect(is_on("a")).toBe(true);
  });

  it("keeps a newer switch position when an edit reply is late", async () => {
    const late = deferred();

    patch.mockImplementationOnce(() => late.promise);
    await act(async () => {
      void update_rule("a", { name: "invoices" });
    });
    server[0].name = "invoices";
    await tap("invoices");
    await settle();
    expect(is_on("invoices")).toBe(false);
    await act(async () => {
      late.resolve({ data: { ...server_rule("a", 0), name: "invoices" } });
    });
    await settle();

    expect(is_on("invoices")).toBe(false);
  });

  it("keeps a newer switch position when an edit fails late", async () => {
    const late = deferred();

    patch.mockImplementationOnce(() => late.promise);
    await act(async () => {
      void update_rule("a", { name: "invoices" });
    });
    server[0].name = "invoices";
    await tap("invoices");
    await settle();
    await act(async () => {
      late.resolve({ error: "failed", status: 500 });
    });
    await settle();

    expect(is_on("a")).toBe(false);
  });
});
