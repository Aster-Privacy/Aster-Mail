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
import { MemoryRouter } from "react-router-dom";

import {
  PurchasedDnsPanel,
  connected_record_counts,
  expires_soon,
  record_found,
} from "./purchased_domain_panels";

import {
  get_dns_records,
  list_domain_orders,
  list_domains,
  trigger_verification,
  type CustomDomain,
  type DnsRecord,
  type DomainOrder,
} from "@/services/api/domains";

vi.mock("@/services/api/domains", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/domains")>()),
  list_domain_orders: vi.fn(),
  list_domains: vi.fn(),
  get_dns_records: vi.fn(),
  trigger_verification: vi.fn(),
  set_domain_auto_renew: vi.fn(),
}));

vi.mock("@/components/settings/aliases/dns_record_rows", () => ({
  DnsRecordRows: ({ record }: { record: { value: string } }) => (
    <p data-testid="record-value">{record.value}</p>
  ),
}));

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

const DAY = 24 * 60 * 60 * 1000;

function make_order(overrides: Partial<DomainOrder> = {}): DomainOrder {
  return {
    id: "o1",
    domain: "lumenfield.net",
    status: "complete",
    order_type: "registration",
    fulfillment_step: null,
    years: 1,
    price_cents: 1200,
    currency: "USD",
    custom_domain_id: "d-owned",
    expires_at: new Date(Date.now() + 300 * DAY).toISOString(),
    last_error: null,
    created_at: new Date().toISOString(),
    payment_provider: "stripe",
    auto_renew: true,
    auto_renew_available: true,
    ...overrides,
  };
}

function make_domain(overrides: Partial<CustomDomain> = {}): CustomDomain {
  return {
    id: "d1",
    domain_name: "studio-north.com",
    status: "pending",
    txt_verified: true,
    mx_verified: true,
    spf_verified: false,
    dkim_verified: false,
    dmarc_configured: false,
    ...overrides,
  } as CustomDomain;
}

const mocked_orders = vi.mocked(list_domain_orders);
const mocked_domains = vi.mocked(list_domains);
const mocked_records = vi.mocked(get_dns_records);
const mocked_verify = vi.mocked(trigger_verification);

let container: HTMLDivElement;
let root: Root;

async function render_panel() {
  await act(async () => {
    root.render(
      <MemoryRouter>
        <PurchasedDnsPanel on_buy={() => {}} />
      </MemoryRouter>,
    );
  });
}

function by_test_id(id: string) {
  return container.querySelector<HTMLElement>(`[data-testid="${id}"]`);
}

function button_with(text: string) {
  return Array.from(container.querySelectorAll("button")).find((b) =>
    b.textContent?.includes(text),
  );
}

describe("DNS hub", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    mocked_orders.mockResolvedValue({
      data: { orders: [make_order()] },
    } as never);
    mocked_domains.mockResolvedValue({
      data: {
        domains: [
          make_domain(),
          make_domain({ id: "d-owned", domain_name: "lumenfield.net" }),
          make_domain({ id: "d-shared", is_shared: true } as never),
        ],
      },
    } as never);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("counts the records a connected domain has in place", () => {
    expect(connected_record_counts(make_domain())).toEqual({
      found: 2,
      total: 5,
    });
  });

  it("reads each record's status from the same flags as the summary", () => {
    const domain = make_domain();
    const record = (purpose: string, is_verified: boolean) =>
      ({ purpose, is_verified }) as DnsRecord;

    expect(record_found(domain, record("verification", false))).toBe(true);
    expect(record_found(domain, record("mx", false))).toBe(true);
    expect(record_found(domain, record("spf", true))).toBe(false);
    expect(record_found(domain, record("dkim", true))).toBe(false);
    expect(record_found(domain, record("dmarc", true))).toBe(false);
    expect(record_found(domain, record("other", true))).toBe(true);
  });

  it("flags a domain that expires within 30 days without auto-renew", () => {
    const soon = new Date(Date.now() + 10 * DAY).toISOString();

    expect(
      expires_soon(make_order({ expires_at: soon, auto_renew: false })),
    ).toBe(true);
    expect(
      expires_soon(make_order({ expires_at: soon, auto_renew: true })),
    ).toBe(false);
    expect(expires_soon(make_order({ auto_renew: false }))).toBe(false);
    expect(
      expires_soon(make_order({ expires_at: "not a date", auto_renew: false })),
    ).toBe(false);
  });

  it("lists connected domains apart from purchased and shared ones", async () => {
    await render_panel();

    const text = container.textContent ?? "";

    expect(text).toContain("settings.domain_dns_connected_title");
    expect(text).toContain("studio-north.com");
    expect(text.match(/lumenfield\.net/g)).toHaveLength(1);
    expect(text).toContain(
      'settings.domain_dns_status_partial:{"found":2,"total":5}',
    );
    expect(by_test_id("dns-hub-expires-soon")).toBeNull();
  });

  it("shows records and rechecks them for a connected domain", async () => {
    mocked_records.mockResolvedValue({
      data: {
        records: [
          {
            record_type: "TXT",
            host: "@",
            value: "v=spf1 include:astermail.org ~all",
            purpose: "spf",
            is_verified: false,
          },
        ],
        verification_status: "pending",
      },
    } as never);
    mocked_verify.mockResolvedValue({
      data: {
        success: true,
        txt_verified: true,
        mx_verified: true,
        spf_verified: true,
        dkim_verified: true,
        dmarc_configured: true,
        status: "verified",
        message: "",
      },
    } as never);
    await render_panel();

    const toggle = button_with("settings.domain_dns_show_records");

    expect(toggle?.getAttribute("aria-expanded")).toBe("false");
    await act(async () => toggle?.click());

    expect(mocked_records).toHaveBeenCalledWith("d1");
    expect(by_test_id("connected-dns-records-d1")?.textContent).toContain(
      "v=spf1 include:astermail.org ~all",
    );
    expect(container.textContent).toContain(
      "settings.domain_dns_record_missing",
    );

    await act(async () =>
      button_with("settings.domain_dns_check_records")?.click(),
    );

    expect(mocked_verify).toHaveBeenCalledWith("d1");
    expect(container.textContent).toContain("settings.domain_dns_checked");
    expect(container.textContent).toContain("settings.domain_dns_status_ready");
    expect(mocked_records).toHaveBeenCalledTimes(2);
  });

  it("offers a retry when a domain's records fail to load", async () => {
    mocked_records.mockRejectedValueOnce(new Error("offline"));
    await render_panel();
    await act(async () =>
      button_with("settings.domain_dns_show_records")?.click(),
    );

    expect(container.textContent).toContain(
      "settings.domain_dns_records_load_failed",
    );
  });

  it("warns about a purchased domain that is about to lapse", async () => {
    mocked_orders.mockResolvedValue({
      data: {
        orders: [
          make_order({
            auto_renew: false,
            expires_at: new Date(Date.now() + 5 * DAY).toISOString(),
          }),
        ],
      },
    } as never);
    await render_panel();

    expect(by_test_id("dns-hub-expires-soon")).not.toBeNull();
    expect(button_with("settings.domain_purchase_renew")).toBeDefined();
  });

  it("filters a long list and says when nothing matches", async () => {
    mocked_domains.mockResolvedValue({
      data: {
        domains: Array.from({ length: 6 }, (_, i) =>
          make_domain({ id: `c${i}`, domain_name: `site-${i}.com` }),
        ),
      },
    } as never);
    await render_panel();

    const input = by_test_id("dns-hub-filter") as HTMLInputElement;

    expect(input).not.toBeNull();
    const setter = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )?.set;

    await act(async () => {
      setter?.call(input, "zzz");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });

    expect(container.textContent).toContain("settings.domain_dns_filter_empty");
  });

  it("keeps working when the order list request throws", async () => {
    mocked_orders.mockRejectedValue(new Error("offline"));
    await render_panel();

    expect(container.textContent).toContain("studio-north.com");
  });
});
