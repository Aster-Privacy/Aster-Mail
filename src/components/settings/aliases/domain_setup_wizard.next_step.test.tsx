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
import type { ReactNode } from "react";
import type { DnsRecord } from "@/services/api/domains";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { DomainSetupWizard } from "./domain_setup_wizard";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const mocks = vi.hoisted(() => ({
  i18n: { t: (key: string) => key },
  add_domain: vi.fn(),
  get_domain_health: vi.fn(),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => mocks.i18n,
}));

vi.mock("@/components/ui/modal", () => {
  const part = ({ children }: { children?: ReactNode }) => (
    <div>{children}</div>
  );

  return {
    Modal: ({
      is_open,
      children,
    }: {
      is_open: boolean;
      children?: ReactNode;
    }) => (is_open ? <div>{children}</div> : null),
    ModalHeader: part,
    ModalTitle: part,
    ModalDescription: part,
    ModalBody: part,
    ModalFooter: part,
  };
});

vi.mock("@/components/auth/turnstile_widget", () => ({
  TurnstileWidget: () => null,
  TURNSTILE_SITE_KEY: "",
}));

vi.mock("@/data/dns_providers", async (original) => ({
  ...(await original<object>()),
  detect_dns_provider: () => Promise.resolve(null),
}));

vi.mock("@/services/api/domains", () => ({
  add_domain: mocks.add_domain,
  validate_domain_name: (value: string) =>
    value.includes(".")
      ? { valid: true }
      : { valid: false, error_key: "settings.invalid_domain" },
  normalize_domain_input: (value: string) => value.trim().toLowerCase(),
  get_domain_health: mocks.get_domain_health,
  trigger_verification: vi.fn(),
}));

const RECORD: DnsRecord = {
  record_type: "TXT",
  host: "@",
  value: "aster-verification=abc",
  purpose: "verification",
  is_verified: false,
};

function health(outcome: "pass" | "unknown") {
  return {
    data: {
      cached: false,
      checks: ["verification", "mx", "spf", "dkim", "dmarc"].map((key) => ({
        key,
        outcome,
      })),
    },
  };
}

let container: HTMLDivElement;
let root: Root;

async function open_wizard(
  props: Partial<Parameters<typeof DomainSetupWizard>[0]>,
) {
  await act(async () => {
    root.render(
      <DomainSetupWizard
        current_count={0}
        dns_records={[]}
        domain_id="domain-1"
        domain_name="example.com"
        is_open={true}
        max_domains={5}
        mode="dns"
        on_close={() => {}}
        on_domain_added={() => {}}
        on_domains_changed={() => {}}
        {...props}
      />,
    );
  });
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

function domain_box() {
  return container.querySelector<HTMLInputElement>("#domain-name")!;
}

async function type(value: string) {
  await act(async () => {
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )!.set!.call(domain_box(), value);
    domain_box().dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function find_button(label: string) {
  return Array.from(container.querySelectorAll("button")).find(
    (button) => button.textContent === label,
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.get_domain_health.mockResolvedValue(health("unknown"));
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("DomainSetupWizard domain box", () => {
  it("waits until you leave the box before it shows an error", async () => {
    await open_wizard({ mode: "input", domain_id: null });
    await type("e");

    expect(container.querySelector('[role="alert"]')).toBeNull();
    expect(domain_box().getAttribute("aria-invalid")).toBe("false");

    await act(async () => {
      domain_box().dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
    });

    expect(container.querySelector('[role="alert"]')?.textContent).toBe(
      "settings.invalid_domain",
    );
    expect(domain_box().getAttribute("aria-invalid")).toBe("true");

    await type("example.com");

    expect(container.querySelector('[role="alert"]')).toBeNull();
  });

  it("shows the error when Enter is pressed and adds nothing", async () => {
    await open_wizard({ mode: "input", domain_id: null });
    await type("e");
    await act(async () => {
      domain_box().dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
      );
    });

    expect(container.querySelectorAll('[role="alert"]')).toHaveLength(1);
    expect(mocks.add_domain).not.toHaveBeenCalled();
  });
});

describe("DomainSetupWizard records", () => {
  const loading = () =>
    container.querySelector('[data-testid="dns-records-loading"]');

  it("holds the space for the records while they load", async () => {
    await open_wizard({ dns_records: [] });

    expect(loading()?.getAttribute("aria-busy")).toBe("true");

    await open_wizard({ dns_records: [RECORD] });

    expect(loading()).toBeNull();
    expect(container.textContent).toContain("aster-verification=abc");
  });
});

describe("DomainSetupWizard finished setup", () => {
  it("offers the first address and keeps Done", async () => {
    const on_create_address = vi.fn();

    mocks.get_domain_health.mockResolvedValue(health("pass"));
    await open_wizard({ dns_records: [RECORD], on_create_address });

    const create = find_button("settings.domain_purchase_create_first_address");

    expect(create).toBeDefined();
    expect(find_button("common.done")).toBeDefined();

    await act(async () => create!.click());

    expect(on_create_address).toHaveBeenCalledTimes(1);
  });

  it("shows only Done when the domain already has an address", async () => {
    mocks.get_domain_health.mockResolvedValue(health("pass"));
    await open_wizard({ dns_records: [RECORD] });

    expect(find_button("common.done")).toBeDefined();
    expect(
      find_button("settings.domain_purchase_create_first_address"),
    ).toBeUndefined();
  });
});
