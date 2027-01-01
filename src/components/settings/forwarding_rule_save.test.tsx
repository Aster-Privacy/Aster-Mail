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

const { show_toast } = await import("@/components/toast/simple_toast");
const { AutoForwardSection } =
  await import("@/components/settings/auto_forward_section");
const { ForwardingRuleBuilder } =
  await import("@/components/settings/forwarding_rule_builder");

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
    conditions_readable: true,
    filter: {
      match_mode: "all",
      conditions: [{ field: "from", op: "contains", value: "boss" }],
    },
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

describe.each([["desktop", <AutoForwardSection key="desktop" />]])(
  "saving a forwarding rule on %s",
  (_, view) => {
    it.each([
      [
        "FORWARDING_DESTINATIONS_CHANGED",
        "settings.forwarding_addresses_changed",
      ],
      ["FORWARDING_FILTER_NEWER", "settings.forwarding_conditions_newer"],
      [
        "FORWARDING_CONDITIONS_UNREADABLE",
        "settings.forwarding_conditions_unreadable",
      ],
    ])("translates %s", async (server_code, message) => {
      client.get.mockResolvedValue({
        data: { rules: [make_rule()], total: 1 },
      });
      client.put.mockResolvedValue({ error: "Server text", server_code });
      await render(view);
      await act(async () => find_button("common.edit")!.click());
      await act(async () => find_button("settings.save_rule")!.click());

      expect(show_toast).toHaveBeenCalledWith(message, "error");
    });

    it("names the destinations a save removes", async () => {
      client.get.mockResolvedValue({
        data: { rules: [make_rule()], total: 1 },
      });
      client.put.mockResolvedValue({ data: make_rule() });
      await render(view);
      await act(async () => find_button("common.edit")!.click());

      const remove = Array.from(
        document.body.querySelectorAll<HTMLButtonElement>("button"),
      ).filter((button) =>
        (button.getAttribute("aria-label") ?? "").startsWith("common.remove"),
      );

      await act(async () => remove.at(-2)!.click());
      await act(async () => find_button("settings.save_rule")!.click());

      expect(client.put).toHaveBeenCalledTimes(1);
      const body = client.put.mock.calls[0][1];

      expect(body.forward_to).toEqual(["b@example.com"]);
      expect(body.removed_destinations).toEqual(["a@example.com"]);
    });

    it("explains conditions that cannot be read", async () => {
      client.get.mockResolvedValue({
        data: {
          rules: [
            make_rule({
              conditions: placeholder,
              conditions_readable: false,
              filter: null,
            }),
          ],
          total: 1,
        },
      });
      await render(view);

      expect(container.textContent).toContain(
        "settings.forwarding_conditions_unreadable",
      );
      expect(container.textContent).not.toContain("settings.all_emails_filter");
      expect(container.textContent).toContain(
        "settings.forwarding_unreadable_badge",
      );
      expect(container.textContent).not.toContain("common.active");
    });

    it("still shows where a rule with unreadable conditions forwards", async () => {
      client.get.mockResolvedValue({
        data: {
          rules: [
            make_rule({
              conditions: placeholder,
              conditions_readable: false,
              filter: null,
            }),
          ],
          total: 1,
        },
      });
      await render(view);

      expect(container.textContent).toContain("a@example.com");
      expect(container.textContent).toContain("b@example.com");
    });
  },
);

describe("the forwarding editor with unreadable conditions", () => {
  it("saves other changes without touching the conditions", async () => {
    const on_save = vi.fn();

    await render(
      <ForwardingRuleBuilder
        initial_forward_to={["a@example.com"]}
        initial_keep_copy={true}
        initial_name="Work"
        initial_scope={{ kind: "unreadable" }}
        is_saving={false}
        on_cancel={() => {}}
        on_save={on_save}
      />,
    );

    expect(document.body.textContent).toContain(
      "settings.forwarding_conditions_unreadable",
    );
    expect(document.body.textContent).not.toContain(
      "settings.all_emails_option",
    );
    await act(async () => find_button("settings.save_rule")!.click());

    expect(on_save).toHaveBeenCalledTimes(1);
    expect(on_save.mock.calls[0][0]).not.toHaveProperty("scope");
  });
});
