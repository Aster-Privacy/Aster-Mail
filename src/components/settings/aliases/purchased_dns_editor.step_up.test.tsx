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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { PurchasedDnsEditor } from "./purchased_dns_editor";

import {
  add_purchased_dns,
  delete_purchased_dns,
  list_purchased_dns,
  unlock_purchased_dns,
  update_purchased_dns,
  type DomainOrder,
  type PurchasedDnsResponse,
} from "@/services/api/domains";

vi.mock("@/services/api/domains", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/domains")>()),
  list_purchased_dns: vi.fn(),
  add_purchased_dns: vi.fn(),
  update_purchased_dns: vi.fn(),
  delete_purchased_dns: vi.fn(),
  unlock_purchased_dns: vi.fn(),
}));

vi.mock("@/components/settings/step_up_modal", () => ({
  StepUpModal: ({
    is_open,
    on_confirm,
  }: {
    is_open: boolean;
    on_confirm: (credentials: { password_hash: string }) => Promise<void>;
  }) =>
    is_open ? (
      <button
        data-testid="step-up-confirm"
        type="button"
        onClick={() => void on_confirm({ password_hash: "h" })}
      >
        step-up
      </button>
    ) : null,
}));

vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: ({
    is_open,
    on_confirm,
    title,
  }: {
    is_open: boolean;
    on_confirm: () => void;
    title: string;
  }) =>
    is_open ? (
      <button
        data-testid={`confirm-${title}`}
        type="button"
        onClick={on_confirm}
      >
        confirm
      </button>
    ) : null,
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, unknown>) =>
      params ? `${key}:${JSON.stringify(params)}` : key,
  }),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const ORDER = {
  id: "o1",
  domain: "lumenfield.net",
  status: "complete",
} as DomainOrder;

function make_response(verified: boolean): PurchasedDnsResponse {
  return {
    domain: "lumenfield.net",
    lock_reason: null,
    verified,
    unlock_expires_in: verified ? 900 : null,
    limits: { max_records: 50, min_ttl: 300, max_ttl: 86400 },
    records: [
      {
        id: "r1",
        type: "A",
        host: "www",
        name: "www.lumenfield.net",
        value: "93.184.216.34",
        ttl: 3600,
        protected: false,
      },
      {
        id: "r2",
        type: "MX",
        host: "@",
        name: "lumenfield.net",
        value: "mx.astermail.org",
        priority: 10,
        ttl: 3600,
        protected: true,
        protected_reason: "mail",
      },
    ],
  };
}

const mocked_list = vi.mocked(list_purchased_dns);
const mocked_add = vi.mocked(add_purchased_dns);
const mocked_update = vi.mocked(update_purchased_dns);
const mocked_delete = vi.mocked(delete_purchased_dns);
const mocked_unlock = vi.mocked(unlock_purchased_dns);

let container: HTMLDivElement;
let root: Root;

async function render_editor(verified: boolean) {
  await act(async () => {
    root.render(
      <PurchasedDnsEditor
        embedded
        initial={make_response(verified)}
        is_open
        order={ORDER}
        on_close={() => {}}
      />,
    );
  });
}

function by_test_id(id: string) {
  return container.querySelector<HTMLElement>(`[data-testid="${id}"]`);
}

function button_with(text: string) {
  return Array.from(container.querySelectorAll("button")).find(
    (b) => b.textContent === text,
  );
}

async function type_value(value: string) {
  const input = container.querySelector<HTMLInputElement>("#pdns-value");

  expect(input).toBeTruthy();
  await act(async () => {
    const setter = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )!.set!;

    setter.call(input, value);
    input!.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function click(node: HTMLElement | undefined | null) {
  expect(node).toBeTruthy();
  await act(async () => {
    node!.click();
  });
  await act(async () => {
    await Promise.resolve();
  });
}

describe("purchased DNS editor step-up", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocked_list.mockResolvedValue({ data: make_response(true) } as never);
    mocked_update.mockResolvedValue({ data: { id: "r1" } } as never);
    mocked_delete.mockResolvedValue({ data: {} } as never);
    mocked_unlock.mockResolvedValue({ data: { expires_in: 900 } } as never);
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("shows every record with edit actions before any identity check", async () => {
    await render_editor(false);

    expect(
      container.querySelectorAll('[data-testid="purchased-dns-row"]'),
    ).toHaveLength(2);
    expect(by_test_id("purchased-dns-lock-banner")).toBeNull();
    expect(button_with("common.edit")).toBeTruthy();
    expect(container.textContent).toContain("settings.purchased_dns_managed");
    expect(container.textContent).not.toContain(
      "settings.purchased_dns_unlock",
    );
  });

  it("asks for step-up at save time and then saves the change", async () => {
    await render_editor(false);
    await click(button_with("common.edit"));
    expect(by_test_id("purchased-dns-edit-panel")).toBeTruthy();

    await type_value("93.184.216.35");
    await click(button_with("common.save"));
    expect(mocked_update).not.toHaveBeenCalled();
    expect(by_test_id("step-up-confirm")).toBeTruthy();

    await click(by_test_id("step-up-confirm"));
    expect(mocked_unlock).toHaveBeenCalledWith("o1", { password_hash: "h" });
    expect(mocked_update).toHaveBeenCalledTimes(1);
    expect(mocked_update.mock.calls[0][1]).toBe("r1");
  });

  it("asks for step-up before a delete and then deletes the record", async () => {
    await render_editor(false);
    await click(button_with("common.edit"));
    await click(by_test_id("purchased-dns-delete"));
    await click(by_test_id("confirm-settings.purchased_dns_delete_title"));
    expect(mocked_delete).not.toHaveBeenCalled();

    await click(by_test_id("step-up-confirm"));
    expect(mocked_delete).toHaveBeenCalledWith("o1", "r1");
  });

  it("saves without step-up while the domain is already verified", async () => {
    await render_editor(true);
    await click(button_with("common.edit"));
    await type_value("93.184.216.35");
    await click(button_with("common.save"));

    expect(by_test_id("step-up-confirm")).toBeNull();
    expect(mocked_unlock).not.toHaveBeenCalled();
    expect(mocked_update).toHaveBeenCalledTimes(1);
  });

  it("keeps save disabled until the record changes", async () => {
    await render_editor(true);
    await click(button_with("common.edit"));

    const save = by_test_id("purchased-dns-save") as HTMLButtonElement;

    expect(save.disabled).toBe(true);
    await type_value("93.184.216.35");
    expect(save.disabled).toBe(false);
    await type_value("93.184.216.34");
    expect(save.disabled).toBe(true);
  });

  it("blocks a duplicate record before calling the server", async () => {
    await render_editor(true);
    await click(container.querySelector<HTMLElement>("#pdns-add-record"));
    const host = container.querySelector<HTMLInputElement>("#pdns-host");

    await act(async () => {
      const setter = Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value",
      )!.set!;

      setter.call(host, "WWW");
      host!.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await type_value("93.184.216.34");
    await click(button_with("common.save"));

    expect(mocked_add).not.toHaveBeenCalled();
    expect(container.textContent).toContain(
      "settings.purchased_dns_error_duplicate",
    );
  });
});
