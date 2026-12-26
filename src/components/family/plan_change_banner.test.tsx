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
import type { MemberConsentRequest } from "@/services/api/family_org";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const h = vi.hoisted(() => ({
  group: vi.fn(),
  list: vi.fn(),
  open_settings: vi.fn(),
  auth: { user: null as { id: string } | null },
}));

vi.mock("@/services/api/family", () => ({ get_family_group: h.group }));

vi.mock("@/services/api/family_org", () => ({
  list_member_consent_requests: h.list,
}));

vi.mock("@/lib/settings_links", () => ({
  open_settings_target: h.open_settings,
}));

vi.mock("@/contexts/auth_context", () => ({ use_auth: () => h.auth }));

vi.mock("@/hooks/use_accent_contrast_text", () => ({
  use_accent_contrast_text: () => "#ffffff",
}));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string, params?: Record<string, unknown>) =>
    params ? `${key}(${Object.values(params).join("|")})` : key;

  return { use_i18n: () => ({ t }) };
});

vi.mock("@aster/ui", () => ({
  StatusBanner: ({
    is_visible,
    message,
    actions,
  }: {
    is_visible: boolean;
    message: string;
    actions: { label: string; on_click: () => void }[];
  }) =>
    is_visible ? (
      <div role="status">
        {message}
        {actions.map((action) => (
          <button key={action.label} type="button" onClick={action.on_click}>
            {action.label}
          </button>
        ))}
      </div>
    ) : null,
}));

const { PlanChangeBanner, PLAN_CHANGE_DISMISSED_KEY } =
  await import("./plan_change_banner");
const { consent_payload_hash } =
  await import("@/components/settings/billing/family_section/consent_payload_hash");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let container: HTMLDivElement;

function make_request(
  days: number,
  overrides: Partial<MemberConsentRequest> = {},
): MemberConsentRequest {
  const request: MemberConsentRequest = {
    id: `request-${days}`,
    kind: "retention_policy",
    description: "Clean up",
    admin_username: "sam",
    responded: false,
    accepted: null,
    created_at: "2026-12-20T00:00:00Z",
    status: "pending",
    payload: {},
    change: {
      old: { trash_retention_days: 60 },
      new: { trash_retention_days: days },
    },
    ...overrides,
  };

  return { payload_hash: consent_payload_hash(request), ...request };
}

async function advance(milliseconds = 0) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(milliseconds);
  });
}

async function show() {
  act(() => root.render(<PlanChangeBanner />));
  await advance();
}

function text() {
  return container.textContent ?? "";
}

function press(label: string) {
  const target = Array.from(container.querySelectorAll("button")).find(
    (item) => item.textContent === label,
  );

  expect(target, label).toBeDefined();
  act(() => target!.click());
}

function mount() {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
}

function unmount() {
  act(() => root.unmount());
  container.remove();
}

beforeEach(() => {
  vi.useFakeTimers();
  localStorage.removeItem(PLAN_CHANGE_DISMISSED_KEY);
  h.group.mockReset().mockResolvedValue({ data: { viewer_role: "member" } });
  h.list.mockReset().mockResolvedValue({ data: [] });
  h.open_settings.mockReset();
  h.auth.user = { id: "account-1" };
  mount();
});

afterEach(() => {
  unmount();
  vi.useRealTimers();
});

describe("the notice about requested plan changes", () => {
  it("shows one notice for several changes and opens the settings", async () => {
    h.list.mockResolvedValue({
      data: [make_request(30), make_request(14), make_request(7)],
    });
    await show();

    expect(container.querySelectorAll('[role="status"]')).toHaveLength(1);
    expect(text()).toContain("settings.fam_consent_banner(3)");

    press("common.review");
    expect(h.open_settings).toHaveBeenCalledWith({ section: "family" });
  });

  it.each([
    ["was answered", [make_request(30, { responded: true, accepted: true })]],
    [
      "repeats an accepted hash",
      [
        make_request(30, { responded: true, accepted: true }),
        make_request(30, { id: "request-again" }),
      ],
    ],
    ["was withdrawn", [make_request(30, { status: "cancelled" })]],
    [
      "comes from a server without hashes",
      [make_request(30, { payload_hash: undefined, payload: undefined })],
    ],
  ])("stays silent when a change %s", async (_name, data) => {
    h.list.mockResolvedValue({ data });
    await show();

    expect(text()).toBe("");
  });

  it.each([
    [
      "an error response",
      () => h.list.mockResolvedValueOnce({ error: "offline" }),
    ],
    [
      "a rejected request",
      () => h.list.mockRejectedValueOnce(new Error("offline")),
    ],
    [
      "a plan that can't be read",
      () => h.group.mockResolvedValueOnce({ error: "offline" }),
    ],
    [
      "a list that can't be parsed",
      () => h.list.mockResolvedValueOnce({ data: {} }),
    ],
  ])("stays silent after %s and retries later", async (_name, fail) => {
    h.list.mockResolvedValue({ data: [make_request(30)] });
    fail();
    await show();

    expect(text()).toBe("");

    await advance(30_000);
    expect(text()).toContain("settings.fam_consent_banner(1)");
  });

  it.each([
    ["the owner", { data: { viewer_role: "owner" } }],
    ["someone without a family plan", { data: null }],
  ])("asks for no changes for %s", async (_name, group) => {
    h.group.mockResolvedValue(group);
    await show();

    expect(h.list).not.toHaveBeenCalled();
    expect(text()).toBe("");
  });

  it("stays silent and asks for nothing before sign-in", async () => {
    h.auth.user = null;
    h.list.mockResolvedValue({ data: [make_request(30)] });
    await show();

    expect(h.group).not.toHaveBeenCalled();
    expect(text()).toBe("");
  });

  it("stays silent while suppressed on sign-in and settings screens", async () => {
    h.list.mockResolvedValue({ data: [make_request(30)] });
    act(() => root.render(<PlanChangeBanner is_suppressed />));
    await advance();

    expect(h.group).not.toHaveBeenCalled();
    expect(text()).toBe("");
  });

  it("shows nothing on first load until a change is known", async () => {
    h.list.mockReturnValue(new Promise(() => {}));
    await show();

    expect(container.childElementCount).toBe(0);
  });

  it("shows nothing at sign-in when no change was requested", async () => {
    await show();

    expect(container.childElementCount).toBe(0);
  });

  it("asks again when a withdrawn change had been accepted", async () => {
    h.list.mockResolvedValue({
      data: [
        make_request(30, {
          responded: true,
          accepted: true,
          status: "cancelled",
        }),
        make_request(30, { id: "request-again" }),
      ],
    });
    await show();

    expect(text()).toContain("settings.fam_consent_banner(1)");
  });

  it("stays silent about a value it can't show truthfully", async () => {
    h.list.mockResolvedValue({
      data: [
        make_request(30, {
          change: { old: null, new: { trash_retention_days: "30" } },
        }),
      ],
    });
    await show();

    expect(text()).toBe("");
  });

  it("stays dismissed until another change arrives", async () => {
    h.list.mockResolvedValue({ data: [make_request(30)] });
    await show();
    press("common.dismiss");

    expect(text()).toBe("");

    unmount();
    mount();
    await show();
    expect(text()).toBe("");

    unmount();
    mount();
    h.list.mockResolvedValue({ data: [make_request(30), make_request(14)] });
    await show();
    expect(text()).toContain("settings.fam_consent_banner(2)");
  });
});
