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
import type { Rule } from "@/services/api/mail_rules";
import type { ReactNode } from "react";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const store = vi.hoisted(() => ({
  state: { rules: [] as unknown[], loading: false, loaded: true, runs: {} },
  limit: -1,
}));

const mocks = vi.hoisted(() => ({
  reorder: vi.fn(async (_ids: string[]) => true),
  create_rule: vi.fn(async (_input: unknown) => ({ id: "new" }) as unknown),
  set_rule_enabled: vi.fn(async (_id: string, _enabled: boolean) => "saved"),
  delete_rule: vi.fn(async (_id: string) => true),
  show_toast: vi.fn(),
  show_action_toast: vi.fn(),
}));

vi.mock("@/stores/mail_rules_store", () => ({
  use_mail_rules_store: () => store.state,
  load_rules: vi.fn(async () => undefined),
  load_runs: vi.fn(async () => undefined),
  stop_all_run_polls: vi.fn(),
  reorder: mocks.reorder,
  take_rule_seed: () => null,
  create_rule: mocks.create_rule,
  set_rule_enabled: mocks.set_rule_enabled,
  delete_rule: mocks.delete_rule,
}));

vi.mock("@/lib/i18n/context", async () => {
  const { en_translate } = await import("@/tests/en_translate");

  return { use_i18n: () => ({ t: en_translate }) };
});

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: mocks.show_toast,
}));

vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: mocks.show_action_toast,
}));

vi.mock("@aster/ui", async (import_original) => {
  const actual = await import_original<typeof import("@aster/ui")>();

  return {
    ...actual,
    Switch: ({
      checked,
      onCheckedChange,
      "aria-label": aria_label,
    }: {
      checked: boolean;
      onCheckedChange: (checked: boolean) => void;
      "aria-label"?: string;
    }) => (
      <button
        aria-checked={checked}
        aria-label={aria_label}
        role="switch"
        type="button"
        onClick={() => onCheckedChange(!checked)}
      />
    ),
  };
});

vi.mock("@/components/ui/dropdown_menu", () => {
  const Pass = ({ children }: { children?: ReactNode }) => <>{children}</>;
  const Item = ({
    children,
    onClick,
    disabled,
  }: {
    children?: ReactNode;
    onClick?: () => void;
    disabled?: boolean;
  }) => (
    <div
      aria-disabled={disabled}
      role="menuitem"
      tabIndex={-1}
      onClick={() => {
        if (!disabled) onClick?.();
      }}
    >
      {children}
    </div>
  );

  return {
    DropdownMenu: Pass,
    DropdownMenuTrigger: Pass,
    DropdownMenuContent: Pass,
    DropdownMenuItem: Item,
    DropdownMenuSeparator: () => null,
  };
});

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({
    limits: { limits: { max_custom_filters: { limit: store.limit, current: 3 } } },
    is_loading: false,
  }),
}));

vi.mock("@/hooks/use_rule_script", () => ({
  use_rule_script: () => ({ state: { status: "unavailable" } }),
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

vi.mock("@/components/ui/modal", () => ({
  Modal: () => null,
  ModalHeader: () => null,
  ModalTitle: () => null,
  ModalDescription: () => null,
  ModalFooter: () => null,
}));

vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: () => null,
}));

import { MailRulesSection } from "@/components/settings/mail_rules_section";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

function make_rule(
  name: string,
  conditions: Rule["conditions"] = [
    { type: "from", operator: "contains", value: `${name}@example.com` },
  ],
  match_mode: Rule["match_mode"] = "all",
): Rule {
  return {
    id: name,
    name,
    color: "#3b82f6",
    enabled: true,
    match_mode,
    conditions,
    actions: [{ type: "mark_as", state: "read" }],
    sort_order: 0,
    applied_count: 0,
    expression: null,
    created_at: "",
    updated_at: "",
  };
}

function render_rules(rules: Rule[]) {
  store.state = { rules, loading: false, loaded: true, runs: {} };
  act(() => {
    root.render(<MailRulesSection />);
  });
}

function card(name: string): HTMLElement | null {
  return container.querySelector<HTMLElement>(`[data-rule-id='${name}']`);
}

function card_names(): string[] {
  return Array.from(container.querySelectorAll("[data-rule-id]")).map(
    (el) => el.getAttribute("data-rule-id") ?? "",
  );
}

function menu_item(name: string, label: string): HTMLElement {
  const item = Array.from(
    card(name)!.querySelectorAll<HTMLElement>('[role="menuitem"]'),
  ).find((el) => el.textContent === label);

  if (!item) throw new Error(`missing menu item ${label}`);

  return item;
}

function type_into(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )!.set!;

  act(() => {
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function flush() {
  await act(async () => {});
}

describe("MailRulesSection", () => {
  it("shows the account count while the rules list loads", () => {
    store.limit = 5;
    store.state = { rules: [], loading: true, loaded: false, runs: {} };
    act(() => root.render(<MailRulesSection />));
    expect(container.querySelector("[data-percent]")?.textContent).toContain("3 / 5");
  });

  beforeEach(() => {
    Object.values(mocks).forEach((m) => m.mockClear());
    store.limit = -1;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
    vi.useRealTimers();
  });

  it("describes each rule in plain language", () => {
    render_rules([
      make_rule("Nested", [
        { type: "from", operator: "contains", value: "a" },
        {
          type: "or",
          conditions: [
            { type: "subject", operator: "contains", value: "x" },
            { type: "subject", operator: "contains", value: "y" },
          ],
        },
      ]),
    ]);

    const when = card("Nested")!.querySelector("[data-summary='when']");
    const then = card("Nested")!.querySelector("[data-summary='then']");

    expect(when?.textContent).toBe(
      'When From contains "a" and (Subject contains "x" or Subject contains "y")',
    );
    expect(then?.textContent).toBe("Then Mark as read");
  });

  it("describes a negated condition instead of leaving it empty", () => {
    render_rules([
      make_rule("Not boss", [
        {
          type: "not",
          condition: { type: "from", operator: "contains", value: "boss" },
        },
      ]),
    ]);

    expect(
      card("Not boss")!.querySelector("[data-summary='when']")?.textContent,
    ).toBe('When not From contains "boss"');
  });

  it("marks each rule with its action icon instead of a colored dot", () => {
    render_rules([make_rule("Receipts")]);

    const icon = card("Receipts")!.querySelector("[data-testid='rule_icon']");

    expect(icon?.tagName.toLowerCase()).toBe("svg");
    expect(icon?.getAttribute("aria-hidden")).toBe("true");
    expect(
      card("Receipts")!.querySelector("[style*='background-color']"),
    ).toBeNull();
  });

  it("tints the action icon with a chosen color and dims a paused rule", () => {
    const icon_of = (name: string) =>
      card(name)!.querySelector<SVGElement>("[data-testid='rule_icon']")!;

    render_rules([
      make_rule("Plain"),
      { ...make_rule("Chosen"), color: "#ef4444" },
      { ...make_rule("Resting"), color: "#ef4444", enabled: false },
    ]);

    expect(icon_of("Plain").getAttribute("class")).toContain(
      "text-txt-secondary",
    );
    expect(icon_of("Plain").getAttribute("style")).toBeNull();
    expect(icon_of("Chosen").style.getPropertyValue("--rule_tint_light")).toBe(
      "#ef4444",
    );
    expect(icon_of("Chosen").getAttribute("class")).not.toContain("opacity-60");
    expect(icon_of("Resting").getAttribute("class")).toContain("opacity-60");
  });

  it("hides search until there are enough rules", () => {
    render_rules([make_rule("a"), make_rule("b"), make_rule("c")]);

    expect(container.querySelector("input[type='search']")).toBeNull();
  });

  it("filters rules by name and summary", () => {
    render_rules([
      make_rule("Receipts"),
      make_rule("Newsletters"),
      make_rule("Family", [
        { type: "subject", operator: "contains", value: "reunion" },
      ]),
      make_rule("Work"),
    ]);

    const search = container.querySelector<HTMLInputElement>(
      "input[type='search']",
    )!;

    type_into(search, "reunion");
    expect(card_names()).toEqual(["Family"]);

    type_into(search, "zzz");
    expect(card_names()).toEqual([]);
    expect(
      container.querySelector("[data-testid='rules_no_results']")?.textContent,
    ).toBe("No rules match your search.");
  });

  it("turns a rule off from the switch", async () => {
    render_rules([make_rule("Receipts")]);

    const toggle = container.querySelector<HTMLElement>(
      "[aria-label='Turn rule Receipts on or off']",
    )!;

    act(() => toggle.click());
    await flush();

    expect(mocks.set_rule_enabled).toHaveBeenCalledWith("Receipts", false);
    expect(mocks.show_toast).not.toHaveBeenCalled();
  });

  it("tells you when the switch could not save", async () => {
    mocks.set_rule_enabled.mockResolvedValueOnce("failed");
    render_rules([make_rule("Receipts")]);

    act(() =>
      container
        .querySelector<HTMLElement>(
          "[aria-label='Turn rule Receipts on or off']",
        )!
        .click(),
    );
    await flush();

    expect(mocks.show_toast).toHaveBeenCalledWith(
      "Couldn't update the rule. Try again.",
      "error",
    );
  });

  it("hides a deleted rule and restores it on undo", async () => {
    vi.useFakeTimers();
    render_rules([make_rule("Receipts"), make_rule("Work")]);

    act(() => menu_item("Receipts", "Delete").click());

    expect(card_names()).toEqual(["Work"]);
    expect(mocks.show_action_toast).toHaveBeenCalledTimes(1);

    const { on_undo, message } = mocks.show_action_toast.mock.calls[0][0] as {
      on_undo: () => Promise<void>;
      message: string;
    };

    expect(message).toBe("Rule Receipts deleted");

    await act(async () => {
      await on_undo();
    });
    act(() => {
      vi.advanceTimersByTime(10000);
    });

    expect(card_names()).toEqual(["Receipts", "Work"]);
    expect(mocks.delete_rule).not.toHaveBeenCalled();
  });

  it("deletes the rule once the undo window ends", async () => {
    vi.useFakeTimers();
    render_rules([make_rule("Receipts"), make_rule("Work")]);

    act(() => menu_item("Receipts", "Delete").click());
    await act(async () => {
      vi.advanceTimersByTime(10000);
    });

    expect(mocks.delete_rule).toHaveBeenCalledWith("Receipts");
  });

  it("moves a rule down from the menu", async () => {
    render_rules([make_rule("a"), make_rule("b"), make_rule("c")]);

    act(() => menu_item("a", "Move down").click());
    await flush();

    expect(mocks.reorder).toHaveBeenCalledWith(["b", "a", "c"]);
  });

  it("does not move the first rule up", async () => {
    render_rules([make_rule("a"), make_rule("b")]);

    expect(menu_item("a", "Move up").getAttribute("aria-disabled")).toBe(
      "true",
    );
    act(() => menu_item("a", "Move up").click());
    await flush();

    expect(mocks.reorder).not.toHaveBeenCalled();
  });

  it("duplicates a rule as a turned-off copy", async () => {
    render_rules([make_rule("Receipts")]);

    act(() => menu_item("Receipts", "Duplicate").click());
    await flush();

    expect(mocks.create_rule).toHaveBeenCalledWith(
      expect.objectContaining({ name: "Receipts (copy)", enabled: false }),
    );
    expect(mocks.show_toast).toHaveBeenCalledWith("Rule duplicated", "success");
  });

  it("shows the plan limit once you reach it", () => {
    store.limit = 2;
    render_rules([make_rule("a")]);

    expect(
      container.querySelector("[data-testid='rules_limit_notice']"),
    ).toBeNull();

    render_rules([make_rule("a"), make_rule("b")]);

    expect(
      container.querySelector("[data-testid='rules_limit_notice']")
        ?.textContent,
    ).toContain("Your plan includes up to 2 rules.");
  });
});
