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
  update_purchased_dns,
  type DomainOrder,
  type PurchasedDnsLockReason,
  type PurchasedDnsRecord,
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
  StepUpModal: () => null,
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
  use_i18n: () => ({ t: (key: string) => key }),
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

let records: PurchasedDnsRecord[];
let lock_reason: PurchasedDnsLockReason | null;
let container: HTMLDivElement;
let root: Root;

const mocked_list = vi.mocked(list_purchased_dns);

function make_record(
  id: string,
  host: string,
  value: string,
): PurchasedDnsRecord {
  return {
    id,
    type: "A",
    host,
    name: `${host}.lumenfield.net`,
    value,
    ttl: 3600,
    protected: false,
  } as PurchasedDnsRecord;
}

async function render_editor() {
  await act(async () => {
    root.render(
      <PurchasedDnsEditor
        embedded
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

function row_texts() {
  return Array.from(
    container.querySelectorAll('[data-testid="purchased-dns-row"]'),
  ).map((row) => row.textContent ?? "");
}

function button_with(text: string) {
  return Array.from(container.querySelectorAll("button")).find(
    (b) => b.textContent === text,
  );
}

async function type_into(selector: string, value: string) {
  const input = container.querySelector<HTMLInputElement>(selector)!;

  await act(async () => {
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )!.set!.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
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

describe("purchased DNS editor records", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    records = [make_record("r1", "www", "93.184.216.34")];
    lock_reason = null;
    mocked_list.mockImplementation(
      async () =>
        ({
          data: {
            domain: "lumenfield.net",
            lock_reason,
            verified: true,
            unlock_expires_in: 900,
            limits: { max_records: 50, min_ttl: 300, max_ttl: 86400 },
            records: [...records],
          },
        }) as never,
    );
    vi.mocked(add_purchased_dns).mockImplementation(async (_order, input) => {
      records = [...records, make_record("r2", input.host, input.value!)];

      return { data: { id: "r2" } } as never;
    });
    vi.mocked(update_purchased_dns).mockImplementation(
      async (_order, id, input) => {
        records = records.map((record) =>
          record.id === id
            ? make_record(id, input.host, input.value!)
            : record,
        );

        return { data: { id } } as never;
      },
    );
    vi.mocked(delete_purchased_dns).mockImplementation(async (_order, id) => {
      records = records.filter((record) => record.id !== id);

      return { data: {} } as never;
    });
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("loads records, then adds, edits and deletes one", async () => {
    await render_editor();
    expect(row_texts()).toHaveLength(1);

    await click(container.querySelector<HTMLElement>("#pdns-add-record"));
    await type_into("#pdns-host", "shop");
    await type_into("#pdns-value", "93.184.216.40");
    await click(by_test_id("purchased-dns-save"));
    expect(row_texts()).toHaveLength(2);
    expect(container.textContent).toContain("93.184.216.40");

    await click(button_with("common.edit"));
    await type_into("#pdns-value", "93.184.216.50");
    await click(by_test_id("purchased-dns-save"));
    expect(records.some((r) => r.value === "93.184.216.50")).toBe(true);
    expect(container.textContent).toContain("93.184.216.50");

    await click(button_with("common.edit"));
    await click(by_test_id("purchased-dns-delete"));
    await click(by_test_id("confirm-settings.purchased_dns_delete_title"));
    expect(row_texts()).toHaveLength(1);
  });

  it("says when a domain has no zone and offers no retry", async () => {
    mocked_list.mockResolvedValue({
      error: "x",
      status: 409,
      server_code: "DNS_NO_ZONE",
    } as never);
    await render_editor();

    expect(by_test_id("purchased-dns-no-zone")!.textContent).toContain(
      "settings.purchased_dns_no_zone",
    );
    expect(button_with("common.retry")).toBeUndefined();
  });

  it("offers a retry after a temporary failure and then loads", async () => {
    mocked_list.mockResolvedValueOnce({ error: "x", status: 503 } as never);
    await render_editor();
    expect(by_test_id("purchased-dns-no-zone")).toBeNull();

    await click(button_with("common.retry"));
    expect(row_texts()).toHaveLength(1);
  });

  it("keeps records readable while editing is off", async () => {
    lock_reason = "editing_off";
    await render_editor();

    expect(row_texts()).toHaveLength(1);
    expect(by_test_id("purchased-dns-lock-banner")!.textContent).toBe(
      "settings.purchased_dns_lock_editing_off",
    );
    expect(button_with("common.edit")).toBeUndefined();
    expect(container.querySelector("#pdns-add-record")).toBeNull();
  });
});
