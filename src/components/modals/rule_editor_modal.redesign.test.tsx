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
import type { RuleEditorSeed } from "@/components/mail_rules/rule_templates";
import type { Rule } from "@/services/api/mail_rules";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const mocks = vi.hoisted(() => ({
  create_rule: vi.fn(async (_req?: unknown) => ({ id: "new-rule" }) as unknown),
  update_rule: vi.fn(async (_id?: unknown, _req?: unknown) => ({
    id: "edited-rule",
  })),
  run_on_existing: vi.fn(async (_id?: unknown) => true as unknown),
  start_local_apply: vi.fn(),
  show_toast: vi.fn(),
}));

vi.mock("@/stores/mail_rules_store", () => ({
  create_rule: (req?: unknown) => mocks.create_rule(req),
  update_rule: (id?: unknown, req?: unknown) => mocks.update_rule(id, req),
  delete_rule: vi.fn(async () => true),
  run_on_existing: (id?: unknown) => mocks.run_on_existing(id),
  refresh_run: vi.fn(async () => null),
  cancel_run: vi.fn(async () => null),
  get_last_save_error: () => null,
  get_last_save_held: () => false,
  get_last_save_server_message: () => null,
  use_mail_rules_store: () => ({
    rules: [],
    loading: false,
    runs: {},
  }),
}));

vi.mock("@/services/mail_rules_local_apply", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/mail_rules_local_apply")
  >()),
  start_local_apply: mocks.start_local_apply,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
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

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: mocks.show_toast,
}));

vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  Button: ({
    children,
    onClick,
    disabled,
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
  }) => (
    <button disabled={disabled} onClick={onClick}>
      {children}
    </button>
  ),
  Checkbox: ({
    checked,
    label,
    onCheckedChange,
    "data-testid": test_id,
  }: {
    checked: boolean;
    label: string;
    onCheckedChange: (checked: boolean) => void;
    "data-testid"?: string;
  }) => (
    <label>
      <input
        checked={checked}
        data-testid={test_id}
        type="checkbox"
        onChange={(e) => onCheckedChange(e.target.checked)}
      />
      {label}
    </label>
  ),
}));

vi.mock("@/components/ui/modal", () => ({
  Modal: ({
    is_open,
    children,
  }: {
    is_open: boolean;
    children: React.ReactNode;
  }) => (is_open ? <div>{children}</div> : null),
  ModalHeader: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  ModalTitle: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  ModalDescription: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  ModalBody: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  ModalFooter: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

vi.mock("@/components/ui/input", () => ({
  Input: (props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <input data-testid="rule-name" {...props} />
  ),
}));

vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: ({
    is_open,
    title,
    on_confirm,
  }: {
    is_open: boolean;
    title: string;
    on_confirm: () => void;
  }) =>
    is_open ? (
      <button data-confirm={title} onClick={on_confirm}>
        {title}
      </button>
    ) : null,
}));

vi.mock("@/components/mail_rules/condition_chip", async (import_original) => ({
  ...(await import_original<
    typeof import("@/components/mail_rules/condition_chip")
  >()),
  ConditionChip: () => null,
}));
vi.mock("@/components/mail_rules/add_condition_chip", () => ({
  AddConditionChip: () => null,
}));
vi.mock("@/components/mail_rules/and_or_pill", () => ({
  AndOrPill: () => null,
}));
vi.mock("@/components/mail_rules/action_chip", () => ({
  ActionChip: () => null,
}));
vi.mock("@/components/mail_rules/add_action_chip", () => ({
  AddActionChip: () => null,
}));

import { RuleEditorModal } from "@/components/modals/rule_editor_modal";

let container: HTMLDivElement;
let root: Root;

const READY_SEED: RuleEditorSeed = {
  name: "Receipts",
  color: "#6366f1",
  match_mode: "all",
  conditions: [{ type: "from", operator: "contains", value: "shop.example" }],
  actions: [{ type: "star", value: true }],
};

const EMPTY_SEED: RuleEditorSeed = {
  name: "",
  color: "#6366f1",
  match_mode: "all",
  conditions: [],
  actions: [],
};

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  Object.values(mocks).forEach((m) => m.mockClear());
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

function open_with_seed(seed: RuleEditorSeed | null) {
  act(() => {
    root.render(<RuleEditorModal is_open seed={seed} on_close={() => {}} />);
  });
}

function by_test_id(id: string): HTMLElement | null {
  return container.querySelector(`[data-testid='${id}']`);
}

function tabs(): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>('[role="tab"]'));
}

function save_button(): HTMLButtonElement {
  const button = Array.from(container.querySelectorAll("button")).find(
    (b) => b.textContent === "mail_rules.save_rule",
  );

  if (!button) throw new Error("save button not found");

  return button as HTMLButtonElement;
}

describe("rule editor inline validation", () => {
  it("shows each problem next to its own field", () => {
    open_with_seed(EMPTY_SEED);

    expect(by_test_id("rule_name_hint")?.textContent).toBe(
      "mail_rules.hint_name_required",
    );
    expect(by_test_id("rule_conditions_hint")?.textContent).toBe(
      "mail_rules.hint_conditions_required",
    );
    expect(by_test_id("rule_actions_hint")?.textContent).toBe(
      "mail_rules.hint_actions_required",
    );
    expect(save_button().disabled).toBe(true);
  });

  it("links the name hint to the name field", () => {
    open_with_seed(EMPTY_SEED);

    const input = by_test_id("rule-name") as HTMLInputElement;
    const hint = by_test_id("rule_name_hint")!;

    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")).toBe(hint.id);
  });

  it("shows no hints for a complete rule", () => {
    open_with_seed(READY_SEED);

    expect(by_test_id("rule_name_hint")).toBeNull();
    expect(by_test_id("rule_conditions_hint")).toBeNull();
    expect(by_test_id("rule_actions_hint")).toBeNull();
    expect(save_button().disabled).toBe(false);
  });

  it("waits for an edit before flagging a blank new rule", () => {
    open_with_seed(null);

    expect(by_test_id("rule_name_hint")).toBeNull();
    expect(save_button().disabled).toBe(true);
  });
});

describe("rule editor tabs", () => {
  it("exposes Visual and Expression as tabs", () => {
    open_with_seed(READY_SEED);

    expect(container.querySelector('[role="tablist"]')).not.toBeNull();
    expect(tabs().map((tab) => tab.getAttribute("aria-selected"))).toEqual([
      "true",
      "false",
    ]);
    expect(container.querySelector('[role="tabpanel"]')).not.toBeNull();
  });

  it("switches tabs with the arrow keys and keeps the conditions", () => {
    open_with_seed(READY_SEED);

    act(() => {
      tabs()[0].focus();
      tabs()[0].dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
      );
    });

    expect(tabs()[1].getAttribute("aria-selected")).toBe("true");
    expect(tabs()[1].tabIndex).toBe(0);
    expect(tabs()[0].tabIndex).toBe(-1);

    const textarea = container.querySelector("textarea");

    expect(textarea?.value).toContain("shop.example");

    act(() => {
      tabs()[1].focus();
      tabs()[1].dispatchEvent(
        new KeyboardEvent("keydown", { key: "Home", bubbles: true }),
      );
    });

    expect(tabs()[0].getAttribute("aria-selected")).toBe("true");
    expect(container.querySelector("textarea")).toBeNull();
  });
});

describe("rule editor apply to existing mail", () => {
  it("runs a new rule on existing mail when you ask", async () => {
    open_with_seed(READY_SEED);

    act(() => {
      (by_test_id("rule_apply_existing_on_save") as HTMLInputElement).click();
    });
    await act(async () => {
      save_button().click();
    });

    expect(mocks.create_rule).toHaveBeenCalledTimes(1);
    expect(mocks.run_on_existing).toHaveBeenCalledWith("new-rule");
    expect(mocks.start_local_apply).toHaveBeenCalledTimes(1);
  });

  it("leaves existing mail alone by default", async () => {
    open_with_seed(READY_SEED);

    await act(async () => {
      save_button().click();
    });

    expect(mocks.create_rule).toHaveBeenCalledTimes(1);
    expect(mocks.run_on_existing).not.toHaveBeenCalled();
  });

  it("tells you when applying to existing mail fails", async () => {
    mocks.run_on_existing.mockResolvedValueOnce(false);
    open_with_seed(READY_SEED);

    act(() => {
      (by_test_id("rule_apply_existing_on_save") as HTMLInputElement).click();
    });
    await act(async () => {
      save_button().click();
    });

    expect(mocks.show_toast).toHaveBeenCalledWith(
      "mail_rules.apply_to_existing_failed",
      "error",
    );
    expect(mocks.start_local_apply).not.toHaveBeenCalled();
  });

  it("creates the rule once while existing mail is still starting", async () => {
    mocks.run_on_existing.mockReturnValueOnce(new Promise<unknown>(() => {}));
    open_with_seed(READY_SEED);

    act(() => {
      (by_test_id("rule_apply_existing_on_save") as HTMLInputElement).click();
    });
    await act(async () => {
      save_button().click();
    });

    expect(save_button().disabled).toBe(true);

    await act(async () => {
      save_button().click();
    });

    expect(mocks.create_rule).toHaveBeenCalledTimes(1);
  });
});

describe("rule editor messages", () => {
  const SAVED_RULE = {
    id: "r1",
    name: "Receipts",
    color: "#6366f1",
    enabled: true,
    match_mode: "all",
    conditions: READY_SEED.conditions,
    actions: READY_SEED.actions,
    sort_order: 0,
    applied_count: 0,
    expression: null,
    created_at: "",
    updated_at: "",
  } as Rule;

  function open_with_rule() {
    act(() => {
      root.render(
        <RuleEditorModal is_open rule={SAVED_RULE} on_close={() => {}} />,
      );
    });
  }

  it("says a new rule was created", async () => {
    open_with_seed(READY_SEED);
    await act(async () => {
      save_button().click();
    });

    expect(mocks.show_toast.mock.calls).toEqual([
      ["mail_rules.rule_created", "success"],
    ]);
  });

  it("says an edited rule was updated", async () => {
    open_with_rule();
    await act(async () => {
      save_button().click();
    });

    expect(mocks.show_toast.mock.calls).toEqual([
      ["settings.alias_rule_updated", "success"],
    ]);
  });

  it("says a rule was deleted", async () => {
    open_with_rule();
    act(() => {
      Array.from(container.querySelectorAll("button"))
        .find((b) => b.textContent === "mail_rules.delete")!
        .click();
    });
    await act(async () => {
      container
        .querySelector<HTMLButtonElement>(
          '[data-confirm="mail_rules.delete_rule_title"]',
        )!
        .click();
    });

    expect(mocks.show_toast.mock.calls).toEqual([
      ["mail_rules.rule_deleted", "success"],
    ]);
  });
});
