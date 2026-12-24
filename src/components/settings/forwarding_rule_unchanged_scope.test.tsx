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
import type { ReactElement, ReactNode } from "react";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string) => key;

  return { use_i18n: () => ({ t, language: "en" }) };
});
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ is_feature_locked: () => false }),
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/components/ui/select", async () => {
  const { createContext, useContext } = await import("react");
  const Choose = createContext<(value: string) => void>(() => {});
  const Pass = ({ children }: { children?: ReactNode }) => <>{children}</>;

  return {
    Select: ({
      children,
      onValueChange,
    }: {
      children?: ReactNode;
      onValueChange?: (value: string) => void;
    }) => (
      <Choose.Provider value={onValueChange ?? (() => {})}>
        {children}
      </Choose.Provider>
    ),
    SelectItem: ({
      children,
      value,
    }: {
      children?: ReactNode;
      value: string;
    }) => {
      const choose = useContext(Choose);

      return (
        <button type="button" onClick={() => choose(value)}>
          {children}
        </button>
      );
    },
    SelectContent: Pass,
    SelectTrigger: Pass,
    SelectValue: () => null,
  };
});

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
const { AutoForwardTab } =
  await import("@/pages/mobile/settings/auto_forward_tab");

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

const BASE_RULE = {
  id: "rule-1",
  name: "Work",
  is_enabled: true,
  priority: 0,
  forward_to: ["a@example.com"],
  keep_copy: true,
  forwarded_count: 0,
  last_forwarded_at: null,
  created_at: "2026-07-01T00:00:00Z",
  updated_at: "2026-07-01T00:00:00Z",
  destinations: [],
};

const FILTERED = {
  ...BASE_RULE,
  conditions: [],
  conditions_readable: true,
  filter: SAVED_FILTER,
};

const ALL_MAIL = {
  ...BASE_RULE,
  conditions: [],
  conditions_readable: true,
  forward_all: true,
};

const UNREADABLE = {
  ...BASE_RULE,
  conditions: [{ field: "subject", operator: "equals", value: "" }],
  conditions_readable: false,
  filter: null,
  forward_all: false,
};

const OLD_BLANK = {
  ...BASE_RULE,
  conditions: [{ field: "subject", operator: "equals", value: "" }],
};

const OLD_UNKNOWN_OPERATOR = {
  ...BASE_RULE,
  conditions: [{ field: "subject", operator: "sounds_like", value: "boss" }],
};

const OLD_UNKNOWN_FIELD = {
  ...BASE_RULE,
  conditions: [{ field: "mood", operator: "equals", value: "happy" }],
};

async function settle() {
  await act(async () => {
    for (let i = 0; i < 8; i++) await Promise.resolve();
  });
}

async function show(view: ReactElement, rule: unknown) {
  client.get.mockResolvedValue({ data: { rules: [rule], total: 1 } });
  client.put.mockResolvedValue({ data: rule });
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

async function rename(value: string) {
  const input = document.body.querySelector<HTMLInputElement>(
    "input[placeholder='settings.rule_name_placeholder']",
  )!;
  const set_value = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )!.set!;

  await act(async () => {
    set_value.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function expect_no_scope(body: Record<string, unknown>) {
  expect(body).not.toHaveProperty("filter");
  expect(body).not.toHaveProperty("forward_all");
  expect(body).not.toHaveProperty("conditions");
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
});

describe.each([
  ["desktop", <AutoForwardSection key="desktop" />],
  ["mobile", <AutoForwardTab key="mobile" />],
])("forwarding rule conditions on %s", (_, view) => {
  it.each([
    ["a filter", FILTERED],
    ["all mail", ALL_MAIL],
    ["conditions that cannot be read", UNREADABLE],
    ["a blank older condition", OLD_BLANK],
    ["an unknown older operator", OLD_UNKNOWN_OPERATOR],
    ["an unknown older field", OLD_UNKNOWN_FIELD],
  ])("renames a rule with %s without sending its scope", async (_label, rule) => {
    await show(view, rule);
    await click("common.edit");
    await rename("Renamed");
    await click("settings.save_rule");

    expect(client.put).toHaveBeenCalledTimes(1);
    const body = client.put.mock.calls[0][1];

    expect(body.name).toBe("Renamed");
    expect_no_scope(body);
  });

  it.each([
    ["conditions that cannot be read", UNREADABLE],
    ["a blank older condition", OLD_BLANK],
    ["an unknown older operator", OLD_UNKNOWN_OPERATOR],
    ["an unknown older field", OLD_UNKNOWN_FIELD],
  ])("does not show %s as all mail", async (_label, rule) => {
    await show(view, rule);

    expect(container.textContent).not.toContain("settings.all_emails_filter");
  });

  it("sends all mail only after it is chosen", async () => {
    await show(view, FILTERED);
    client.put.mockResolvedValue({ data: ALL_MAIL });
    await click("common.edit");
    await click("settings.all_emails_option");
    await click("settings.save_rule");

    const body = client.put.mock.calls[0][1];

    expect(body.forward_all).toBe(true);
    expect(body).not.toHaveProperty("filter");
  });

  it("offers no way to clear conditions that cannot be read", async () => {
    await show(view, UNREADABLE);
    await click("common.edit");

    expect(find_button("settings.all_emails_option")).toBeUndefined();
    expect(find_button("settings.save_rule")!.disabled).toBe(false);
  });
});
