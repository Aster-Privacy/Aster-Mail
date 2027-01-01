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

const api = vi.hoisted(() => ({
  get_vacation_reply: vi.fn(),
  upsert_vacation_reply: vi.fn(),
  delete_vacation_reply: vi.fn(),
  toggle_vacation_reply: vi.fn(),
}));

vi.mock("@/services/api/vacation_reply", () => api);
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ is_feature_locked: () => false }),
}));
vi.mock("@/components/common/upgrade_gate", () => ({
  UpgradeGate: ({ children }: { children?: unknown }) => (
    <div>{children as never}</div>
  ),
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));
vi.mock("@/components/ui/modal", () => ({
  Modal: ({
    is_open,
    on_close,
    children,
  }: {
    is_open: boolean;
    on_close: () => void;
    children?: unknown;
  }) =>
    is_open ? (
      <div role="dialog">
        <button data-modal-close onClick={on_close} />
        {children as never}
      </div>
    ) : null,
  ModalHeader: ({ children }: { children?: unknown }) => (
    <div>{children as never}</div>
  ),
  ModalTitle: ({ children }: { children?: unknown }) => (
    <h2>{children as never}</h2>
  ),
  ModalBody: ({ children }: { children?: unknown }) => (
    <div>{children as never}</div>
  ),
  ModalFooter: ({ children }: { children?: unknown }) => (
    <div>{children as never}</div>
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

import { VacationReplySection } from "./vacation_reply_section";

import { clear_view_cache } from "@/lib/view_cache";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const DISCARD = '[data-confirm="common.discard_changes_title"]';

let root: Root;
let host: HTMLDivElement;

beforeEach(() => {
  vi.clearAllMocks();
  clear_view_cache();
  api.get_vacation_reply.mockResolvedValue({ data: null });
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

function button(label: string): HTMLButtonElement {
  const match = Array.from(host.querySelectorAll("button")).find(
    (entry) => entry.textContent === label,
  );

  if (!match) throw new Error(`no button for ${label}`);

  return match;
}

async function press(target: HTMLElement) {
  await act(async () => target.click());
}

async function open_editor(label: string) {
  await act(async () => root.render(<VacationReplySection />));
  await press(button(label));
}

function type_body(value: string) {
  const setter = Object.getOwnPropertyDescriptor(
    HTMLTextAreaElement.prototype,
    "value",
  )!.set!;

  act(() => {
    const body = host.querySelector("textarea")!;

    setter.call(body, value);
    body.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

describe("VacationReplySection editor", () => {
  it("asks before it throws away a typed message", async () => {
    await open_editor("settings.vacation_reply_setup");
    type_body("Back on Monday");
    await press(button("common.cancel"));

    expect(host.querySelector(DISCARD)).toBeTruthy();
    expect(host.querySelector("textarea")?.value).toBe("Back on Monday");

    await press(host.querySelector<HTMLElement>(DISCARD)!);

    expect(host.querySelector('[role="dialog"]')).toBeNull();
    expect(host.querySelector(DISCARD)).toBeNull();
  });

  it("asks when the window itself is closed", async () => {
    await open_editor("settings.vacation_reply_setup");
    type_body("Back on Monday");
    await press(host.querySelector<HTMLElement>("[data-modal-close]")!);

    expect(host.querySelector(DISCARD)).toBeTruthy();
    expect(host.querySelector("textarea")?.value).toBe("Back on Monday");
  });

  it("closes at once when nothing changed", async () => {
    api.get_vacation_reply.mockResolvedValue({
      data: {
        id: "reply-1",
        subject: "Away",
        body: "Back soon",
        is_enabled: true,
        start_date: "2026-12-20",
        end_date: "2026-12-28",
        external_only: true,
        reply_count: 0,
        last_replied_at: null,
        created_at: "2026-12-01T00:00:00Z",
        updated_at: "2026-12-01T00:00:00Z",
      },
    });

    await open_editor("settings.vacation_reply_edit");
    await press(button("common.cancel"));

    expect(host.querySelector('[role="dialog"]')).toBeNull();
    expect(host.querySelector(DISCARD)).toBeNull();
  });
});

describe("VacationReplySection status", () => {
  it.each([
    ["2020-01-05", "2020-01-12", "settings.vacation_reply_ended_on"],
    ["2999-01-05", null, "settings.vacation_reply_starts_on"],
    ["2020-01-05", null, "settings.vacation_reply_enabled"],
  ])("from %s to %s shows %s", async (start_date, end_date, label) => {
    api.get_vacation_reply.mockResolvedValue({
      data: {
        id: "reply-1",
        subject: "Away",
        body: "Back soon",
        is_enabled: true,
        start_date,
        end_date,
        external_only: false,
        reply_count: 0,
        last_replied_at: null,
        created_at: "2020-01-01T00:00:00Z",
        updated_at: "2020-01-01T00:00:00Z",
      },
    });

    await act(async () => root.render(<VacationReplySection />));

    const shown = [
      "settings.vacation_reply_ended_on",
      "settings.vacation_reply_starts_on",
      "settings.vacation_reply_enabled",
      "settings.vacation_reply_disabled",
    ].filter((key) => host.textContent?.includes(key));

    expect(shown).toEqual([label]);
  });
});
