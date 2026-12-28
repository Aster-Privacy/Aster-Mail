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

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ is_feature_locked: () => false }),
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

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

const placeholder = [{ field: "subject", operator: "equals", value: "" }];

function make_rule(overrides: Record<string, unknown> = {}) {
  return {
    id: "rule-1",
    name: "Work",
    is_enabled: true,
    priority: 0,
    forward_to: ["a@example.com", "b@example.com"],
    keep_copy: true,
    conditions: [{ field: "from", operator: "contains", value: "boss" }],
    forwarded_count: 0,
    last_forwarded_at: null,
    created_at: "2026-07-01T00:00:00Z",
    updated_at: "2026-07-01T00:00:00Z",
    destinations: [],
    ...overrides,
  };
}

function find_button(label: string): HTMLButtonElement | undefined {
  return Array.from(document.body.querySelectorAll("button")).find(
    (button) =>
      button.textContent === label ||
      button.getAttribute("aria-label") === label,
  );
}

async function render(element: React.ReactElement) {
  await act(async () => root.render(element));
  await act(async () => {
    for (let i = 0; i < 6; i++) await Promise.resolve();
  });
}

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.clearAllMocks();
});

const filter = {
  match_mode: "any",
  conditions: [{ field: "subject", op: "contains", value: "invoice" }],
};

const replies = [
  ["an empty conditions list", { conditions: [] }],
  ["a blank placeholder condition", { conditions: placeholder }],
] as const;

const views = [
  ["desktop", <AutoForwardSection key="desktop" />],
  ["mobile", <AutoForwardTab key="mobile" />],
] as const;

describe.each(views)("a rule with a filter on %s", (_view_name, view) => {
  it.each(replies)(
    "is not shown or saved as all mail with %s",
    async (_reply_name, reply) => {
      const rule = make_rule({ ...reply, forward_all: false, filter });

      client.get.mockResolvedValue({ data: { rules: [rule], total: 1 } });
      client.put.mockResolvedValue({ data: rule });
      await render(view);

      expect(container.textContent).not.toContain("settings.all_emails_filter");

      await act(async () => find_button("common.edit")!.click());
      await act(async () => find_button("settings.save_rule")!.click());

      for (const [, body] of client.put.mock.calls) {
        expect(body).not.toHaveProperty("conditions");
        expect(body.forward_all).not.toBe(true);
      }
    },
  );
});
