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
  use_i18n: () => ({
    t: (key: string, values?: Record<string, string>) =>
      values ? `${key}:${Object.values(values).join("|")}` : key,
    language: "en",
  }),
}));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ is_feature_locked: () => false }),
}));

const toasts: Array<{ message: string; kind: string }> = [];

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: (message: string, kind: string) => {
    toasts.push({ message, kind });
  },
}));

const list_forwarding_rules = vi.fn();
const resend_forwarding_confirmation = vi.fn();
const confirm_forwarding_code = vi.fn();
const create_forwarding_rule = vi.fn();
const update_forwarding_rule = vi.fn();
const delete_forwarding_rule = vi.fn();
const bulk_delete_forwarding_rules = vi.fn();
const toggle_forwarding_rule = vi.fn();

vi.mock("@/services/api/auto_forward", () => ({
  list_forwarding_rules: (...args: unknown[]) => list_forwarding_rules(...args),
  resend_forwarding_confirmation: (...args: unknown[]) =>
    resend_forwarding_confirmation(...args),
  confirm_forwarding_code: (...args: unknown[]) =>
    confirm_forwarding_code(...args),
  create_forwarding_rule: (...args: unknown[]) =>
    create_forwarding_rule(...args),
  update_forwarding_rule: (...args: unknown[]) =>
    update_forwarding_rule(...args),
  delete_forwarding_rule: (...args: unknown[]) =>
    delete_forwarding_rule(...args),
  bulk_delete_forwarding_rules: (...args: unknown[]) =>
    bulk_delete_forwarding_rules(...args),
  toggle_forwarding_rule: (...args: unknown[]) =>
    toggle_forwarding_rule(...args),
}));

const { AutoForwardSection } = await import("./auto_forward_section");
const { AutoForwardTab } =
  await import("@/pages/mobile/settings/auto_forward_tab");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

async function render(element: React.ReactElement): Promise<HTMLDivElement> {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(element);
  });

  return container;
}

function type_code(view: HTMLDivElement, value: string) {
  const input = view.querySelector(
    "input[autocomplete='one-time-code']",
  ) as HTMLInputElement;
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )!.set!;

  act(() => {
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });

  return input;
}

function find_button(view: HTMLDivElement, key: string) {
  return Array.from(view.querySelectorAll("button")).find(
    (b) => b.textContent === key,
  ) as HTMLButtonElement | undefined;
}

function make_rule(overrides: Record<string, unknown> = {}) {
  return {
    id: "rule-1",
    name: "Work",
    is_enabled: true,
    priority: 0,
    forward_to: ["someone@example.com"],
    keep_copy: true,
    conditions: [],
    forwarded_count: 0,
    last_forwarded_at: null,
    created_at: "2026-07-01T00:00:00Z",
    updated_at: "2026-07-01T00:00:00Z",
    destinations: [
      {
        address: "someone@example.com",
        is_internal: false,
        confirmed: false,
        confirmation_sent_at: "2026-07-01T00:00:00Z",
      },
    ],
    pending_confirmation: true,
    ...overrides,
  };
}

beforeEach(() => {
  toasts.length = 0;
  vi.clearAllMocks();
  window.history.replaceState(null, "", "/settings/sender_filters");
});

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
});

describe("AutoForwardSection destination verification", () => {
  it("flags an unconfirmed external destination and offers a resend", async () => {
    list_forwarding_rules.mockResolvedValue({ data: [make_rule()] });
    resend_forwarding_confirmation.mockResolvedValue({
      data: { success: true, address: "someone@example.com" },
    });

    const view = await render(<AutoForwardSection />);

    expect(view.textContent).toContain(
      "settings.forwarding_pending_verification",
    );
    expect(view.textContent).toContain(
      "settings.forwarding_awaiting_verification:someone@example.com",
    );

    const resend = Array.from(view.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("settings.forwarding_resend_code"),
    );

    expect(resend).toBeTruthy();

    await act(async () => {
      resend!.click();
    });

    expect(resend_forwarding_confirmation).toHaveBeenCalledWith(
      "rule-1",
      "someone@example.com",
    );
    expect(
      toasts.some((toast) =>
        toast.message.includes("settings.forwarding_verification_resent"),
      ),
    ).toBe(true);
    expect(list_forwarding_rules).toHaveBeenCalledTimes(2);
  });

  it("shows only the pending badge while no destination is confirmed", async () => {
    list_forwarding_rules.mockResolvedValue({ data: [make_rule()] });

    const view = await render(<AutoForwardSection />);

    expect(view.textContent).toContain(
      "settings.forwarding_pending_verification",
    );
    expect(view.textContent).not.toContain("common.active");
  });

  it("keeps the active badge once one destination is confirmed", async () => {
    list_forwarding_rules.mockResolvedValue({
      data: [
        make_rule({
          forward_to: ["friend@astermail.org", "someone@example.com"],
          destinations: [
            {
              address: "friend@astermail.org",
              is_internal: true,
              confirmed: true,
              confirmation_sent_at: null,
            },
            {
              address: "someone@example.com",
              is_internal: false,
              confirmed: false,
              confirmation_sent_at: "2026-11-05T00:00:00Z",
            },
          ],
        }),
      ],
    });

    const view = await render(<AutoForwardSection />);

    expect(view.textContent).toContain("common.active");
    expect(view.textContent).toContain(
      "settings.forwarding_pending_verification",
    );
  });

  it("shows no verification prompt when every destination is internal", async () => {
    list_forwarding_rules.mockResolvedValue({
      data: [
        make_rule({
          forward_to: ["friend@astermail.org"],
          pending_confirmation: false,
          destinations: [
            {
              address: "friend@astermail.org",
              is_internal: true,
              confirmed: true,
              confirmation_sent_at: null,
            },
          ],
        }),
      ],
    });

    const view = await render(<AutoForwardSection />);

    expect(view.textContent).not.toContain(
      "settings.forwarding_pending_verification",
    );
    expect(view.textContent).not.toContain("settings.forwarding_resend_code");
  });

  it("shows no verification prompt when the backend omits destinations", async () => {
    list_forwarding_rules.mockResolvedValue({
      data: [
        make_rule({ destinations: undefined, pending_confirmation: undefined }),
      ],
    });

    const view = await render(<AutoForwardSection />);

    expect(view.textContent).not.toContain(
      "settings.forwarding_pending_verification",
    );
  });

  it("reports the confirm redirect result and strips the query param", async () => {
    list_forwarding_rules.mockResolvedValue({ data: [] });
    window.history.replaceState(
      null,
      "",
      "/settings/sender_filters?forwarding_confirmed=true",
    );

    await render(<AutoForwardSection />);

    expect(
      toasts.some(
        (toast) => toast.message === "settings.forwarding_confirmed_success",
      ),
    ).toBe(true);
    expect(window.location.search).toBe("");
  });

  it("reports a failed confirmation", async () => {
    list_forwarding_rules.mockResolvedValue({ data: [] });
    window.history.replaceState(
      null,
      "",
      "/settings/sender_filters?forwarding_confirmed=false",
    );

    await render(<AutoForwardSection />);

    expect(
      toasts.some(
        (toast) => toast.message === "settings.forwarding_confirmed_failed",
      ),
    ).toBe(true);
  });

  it("confirms a destination with the emailed code", async () => {
    list_forwarding_rules.mockResolvedValue({ data: [make_rule()] });
    confirm_forwarding_code.mockResolvedValue({
      data: { confirmed: true, address: "someone@example.com" },
    });

    const view = await render(<AutoForwardSection />);
    const confirm = find_button(view, "settings.forwarding_confirm_code");

    expect(confirm?.disabled).toBe(true);

    const input = type_code(view, "1234 56-78x9");

    expect(input.value).toBe("12345678");
    expect(confirm?.disabled).toBe(false);

    await act(async () => {
      confirm!.click();
    });

    expect(confirm_forwarding_code).toHaveBeenCalledWith(
      "rule-1",
      "someone@example.com",
      "12345678",
    );
    expect(
      toasts.some((toast) =>
        toast.message.includes(
          "settings.forwarding_code_confirmed:someone@example.com",
        ),
      ),
    ).toBe(true);
    expect(list_forwarding_rules).toHaveBeenCalledTimes(2);
  });

  it("explains a wrong code without reloading", async () => {
    list_forwarding_rules.mockResolvedValue({ data: [make_rule()] });
    confirm_forwarding_code.mockResolvedValue({
      error: "That code is incorrect.",
      server_code: "FORWARDING_CODE_INVALID",
    });

    const view = await render(<AutoForwardSection />);

    type_code(view, "00000000");
    await act(async () => {
      find_button(view, "settings.forwarding_confirm_code")!.click();
    });

    expect(view.textContent).toContain("settings.forwarding_code_invalid");
    expect(list_forwarding_rules).toHaveBeenCalledTimes(1);
  });

  it("shows when the confirmation email could not be sent", async () => {
    list_forwarding_rules.mockResolvedValue({
      data: [
        make_rule({
          destinations: [
            {
              address: "someone@example.com",
              is_internal: false,
              confirmed: false,
              confirmation_sent_at: "2026-07-01T00:00:00Z",
              send_error: "send_failed",
              send_failed_at: "2026-07-01T00:00:01Z",
            },
          ],
        }),
      ],
    });

    const view = await render(<AutoForwardSection />);

    expect(view.textContent).toContain(
      "settings.forwarding_send_failed:someone@example.com",
    );
    expect(find_button(view, "settings.forwarding_resend_code")).toBeTruthy();
  });

  it("reports a failed resend", async () => {
    list_forwarding_rules.mockResolvedValue({ data: [make_rule()] });
    resend_forwarding_confirmation.mockResolvedValue({
      error: "The email could not be sent.",
      server_code: "EMAIL_SEND_FAILED",
    });

    const view = await render(<AutoForwardSection />);

    await act(async () => {
      find_button(view, "settings.forwarding_resend_code")!.click();
    });

    expect(
      toasts.some(
        (toast) =>
          toast.kind === "error" &&
          toast.message.includes("settings.forwarding_send_failed"),
      ),
    ).toBe(true);
  });
});

describe("AutoForwardSection rule list", () => {
  const confirmed = {
    destinations: [
      {
        address: "someone@example.com",
        is_internal: false,
        confirmed: true,
        confirmation_sent_at: null,
      },
    ],
    pending_confirmation: false,
  };

  function badge_with(view: HTMLElement, text: string) {
    return Array.from(view.querySelectorAll("span")).find(
      (element) => element.textContent === text && !element.children.length,
    );
  }

  it("marks each rule with a hidden forward icon and no remote image", async () => {
    list_forwarding_rules.mockResolvedValue({
      data: [make_rule(confirmed), make_rule({ ...confirmed, id: "rule-2" })],
    });

    const view = await render(<AutoForwardSection />);
    const icons = view.querySelectorAll("[data-testid='forwarding_rule_icon']");

    expect(icons).toHaveLength(2);
    icons.forEach((icon) =>
      expect(icon.getAttribute("aria-hidden")).toBe("true"),
    );
    expect(view.querySelector("[data-forwarding-rule-id] img")).toBeNull();
  });

  it("shows the state and copy badges for active and paused rules", async () => {
    list_forwarding_rules.mockResolvedValue({
      data: [
        make_rule(confirmed),
        make_rule({
          ...confirmed,
          id: "rule-2",
          is_enabled: false,
          keep_copy: false,
        }),
      ],
    });

    const view = await render(<AutoForwardSection />);
    const row = (id: string) =>
      view.querySelector<HTMLElement>(`[data-forwarding-rule-id='${id}']`)!;

    expect(badge_with(row("rule-1"), "common.active")).toBeTruthy();
    expect(badge_with(row("rule-1"), "settings.keeps_copy")).toBeTruthy();
    expect(badge_with(row("rule-2"), "common.paused")).toBeTruthy();
    expect(badge_with(row("rule-2"), "settings.keeps_copy")).toBeUndefined();
  });

  it("selects every rule and offers one removal for all of them", async () => {
    list_forwarding_rules.mockResolvedValue({
      data: [make_rule(confirmed), make_rule({ ...confirmed, id: "rule-2" })],
    });

    const view = await render(<AutoForwardSection />);

    expect(view.textContent).not.toContain("common.remove (");

    await act(async () => {
      view
        .querySelector<HTMLElement>("[aria-label='common.select_all']")!
        .click();
    });

    expect(view.textContent).toContain("common.remove (2)");
  });
});

describe("AutoForwardTab rule list", () => {
  it("uses the forward icon and the Remove wording", async () => {
    list_forwarding_rules.mockResolvedValue({ data: [make_rule()] });

    const view = await render(<AutoForwardTab />);

    expect(
      view.querySelectorAll("[data-testid='forwarding_rule_icon']"),
    ).toHaveLength(1);
    expect(
      view.querySelector("button[aria-label='common.remove']"),
    ).toBeTruthy();
    expect(view.querySelector("button[aria-label='common.delete']")).toBeNull();
  });
});

describe("forwarding rule layout", () => {
  async function render_list(kind: "desktop" | "mobile") {
    list_forwarding_rules.mockResolvedValue({ data: [make_rule()] });

    return render(
      kind === "desktop" ? <AutoForwardSection /> : <AutoForwardTab />,
    );
  }

  it.each(["desktop", "mobile"] as const)(
    "puts the state badge before the copy badge on %s",
    async (kind) => {
      const view = await render_list(kind);
      const text = view.textContent ?? "";
      const state = text.indexOf("settings.forwarding_pending_verification");
      const copy = text.indexOf("settings.keeps_copy");

      expect(state).toBeGreaterThan(-1);
      expect(copy).toBeGreaterThan(state);
    },
  );

  it.each(["desktop", "mobile"] as const)(
    "isolates the conditions and each address on %s",
    async (kind) => {
      const view = await render_list(kind);
      const addresses = Array.from(view.querySelectorAll("bdi[dir='ltr']")).map(
        (element) => element.textContent,
      );

      expect(addresses).toEqual(make_rule().forward_to);
      expect(view.querySelector("p > bdi:not([dir])")).toBeTruthy();
    },
  );

  it("uses the rule card text color for mobile details", async () => {
    list_forwarding_rules.mockResolvedValue({
      data: [make_rule({ forwarded_count: 3 })],
    });

    const view = await render(<AutoForwardTab />);
    const details = Array.from(view.querySelectorAll("p")).filter(
      (element) =>
        element.querySelector("bdi") ||
        /forwarded_count|awaiting_verification/.test(element.textContent ?? ""),
    );

    expect(details).toHaveLength(3);
    for (const element of details) {
      expect(element.className).toContain("text-txt-secondary");
      expect(element.className).not.toContain("--mobile-text-muted");
    }
  });
});
