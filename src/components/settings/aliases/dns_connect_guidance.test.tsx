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

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { en } from "@/lib/i18n/translations/en";

function translate(key: string, params?: Record<string, string | number>) {
  const text = key
    .split(".")
    .reduce<unknown>(
      (node, part) =>
        node && typeof node === "object"
          ? (node as Record<string, unknown>)[part]
          : undefined,
      en,
    );

  if (typeof text !== "string") return key;

  return text.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, name: string) =>
    params && name in params ? String(params[name]) : match,
  );
}

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: translate, language: "en" }),
}));

const show_toast = vi.fn();

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: (...args: unknown[]) => show_toast(...args),
}));

const copy_text_or_throw = vi.fn();

vi.mock("@/utils/copy_text", () => ({
  copy_text_or_throw: (...args: unknown[]) => copy_text_or_throw(...args),
}));

vi.mock("@/services/api/domains", () => ({
  rotate_dkim: vi.fn(),
}));

const { DnsRecordRows } = await import("./dns_record_rows");
const { DnsRecordCard } = await import("./dns_record_card");
const { DnsChecklist } = await import("./dns_checklist");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

async function mount(node: ReactNode): Promise<HTMLDivElement> {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(node);
  });

  return container;
}

function record(overrides: Partial<DnsRecord> = {}): DnsRecord {
  return {
    record_type: "TXT",
    host: "@",
    value: "v=spf1 include:spf.astermail.org -all",
    purpose: "spf",
    is_verified: false,
    ...overrides,
  };
}

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  copy_text_or_throw.mockReset();
  show_toast.mockReset();
  copy_text_or_throw.mockResolvedValue(undefined);
});

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
  vi.useRealTimers();
});

function visible_label(button: Element): string {
  return button.textContent ?? "";
}

describe("copy button", () => {
  it("confirms the copy with a toast and keeps the Copy label", async () => {
    const el = await mount(
      <DnsRecordRows domain="example.com" provider={null} record={record()} />,
    );
    const button = el.querySelectorAll('[data-testid="dns-copy-button"]')[0];

    expect(visible_label(button)).toBe("Copy");

    await act(async () => {
      (button as HTMLButtonElement).click();
    });

    expect(copy_text_or_throw).toHaveBeenCalledTimes(1);
    expect(show_toast).toHaveBeenCalledWith("Copied", "success");
    expect(visible_label(button)).toBe("Copy");
  });

  it("keeps showing Copy when copying fails", async () => {
    copy_text_or_throw.mockRejectedValue(new Error("denied"));
    const el = await mount(
      <DnsRecordRows domain="example.com" provider={null} record={record()} />,
    );
    const button = el.querySelectorAll('[data-testid="dns-copy-button"]')[0];

    await act(async () => {
      (button as HTMLButtonElement).click();
    });

    expect(show_toast).toHaveBeenCalledWith(
      "Nothing was copied. Try again.",
      "error",
    );
    expect(show_toast).not.toHaveBeenCalledWith("Copied", "success");
    expect(visible_label(button)).toBe("Copy");
  });
});

describe("record value", () => {
  it("keeps short parts such as -all on one line and the text unchanged", async () => {
    const el = await mount(
      <DnsRecordRows domain="example.com" provider={null} record={record()} />,
    );
    const value = el.querySelector('[data-testid="dns-record-value"]');
    const kept = Array.from(value!.querySelectorAll("span.whitespace-nowrap"));

    expect(value?.textContent).toBe("v=spf1 include:spf.astermail.org -all");
    expect(kept.map((s) => s.textContent)).toContain("-all");
  });
});

describe("host hint", () => {
  it("explains @ with the domain name", async () => {
    const el = await mount(
      <DnsRecordRows domain="example.com" provider={null} record={record()} />,
    );
    const hint = el.querySelector('[data-testid="dns-host-at-hint"]');

    expect(hint?.textContent).toBe(
      "@ stands for example.com itself. If your DNS host doesn’t accept @, leave this field blank.",
    );
  });

  it("shows no @ hint for a named host", async () => {
    const el = await mount(
      <DnsRecordRows
        domain="example.com"
        provider={null}
        record={record({ host: "_dmarc", value: "v=DMARC1; p=quarantine" })}
      />,
    );

    expect(el.querySelector('[data-testid="dns-host-at-hint"]')).toBeNull();
  });
});

describe("SPF caveat", () => {
  const spf = record({
    value: "v=spf1 include:spf.example-relay.net -all",
    caveat_key: "spf_single_record_other_senders",
  });

  it("names the exact include to merge in the setup rows", async () => {
    const el = await mount(
      <DnsRecordRows domain="example.com" provider={null} record={spf} />,
    );
    const caveat = el.querySelector('[data-testid="dns-record-caveat"]');

    expect(caveat?.textContent).toContain("include:spf.example-relay.net");
    expect(caveat?.textContent).not.toContain("{{");
  });

  it("names the exact include on the record card", async () => {
    const el = await mount(<DnsRecordCard domain="example.com" record={spf} />);

    expect(el.textContent).toContain("add include:spf.example-relay.net to it");
    expect(el.textContent).not.toContain("{{");
  });
});

describe("progress bar", () => {
  const steps = [
    { id: "a", title: "A", record_type: "TXT", status: "verified" as const },
    { id: "b", title: "B", record_type: "MX", status: "failed" as const },
    { id: "c", title: "C", record_type: "TXT", status: "pending" as const },
    { id: "d", title: "D", record_type: "TXT", status: "pending" as const },
  ];

  function lit(el: HTMLElement): boolean[] {
    return Array.from(el.querySelectorAll("li button span")).map(
      (s) => s.getAttribute("data-lit") === "true",
    );
  }

  it("says which step you are on", async () => {
    const el = await mount(
      <DnsChecklist active_step={2} steps={steps} on_step_click={() => {}} />,
    );

    expect(
      el.querySelector('[data-testid="dns-step-counter"]')?.textContent,
    ).toBe("Step 3 of 4");
  });

  it("lights only found records and the current step", async () => {
    const el = await mount(
      <DnsChecklist active_step={2} steps={steps} on_step_click={() => {}} />,
    );

    expect(lit(el)).toEqual([true, false, true, false]);
  });
});
