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
// GNU Affero General Public License for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { DomainSetupWizard } from "./domain_setup_wizard";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const stable_i18n = { t: (key: string) => key };

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => stable_i18n,
}));

vi.mock("@/components/ui/modal", () => ({
  Modal: ({
    is_open,
    children,
  }: {
    is_open: boolean;
    children: React.ReactNode;
  }) => (is_open ? <div>{children}</div> : null),
  ModalHeader: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  ModalTitle: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  ModalDescription: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  ModalBody: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  ModalFooter: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

vi.mock("@aster/ui", () => {
  const pass_through = ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  );

  return {
    PillButton: ({
      children,
      onClick,
      disabled,
    }: {
      children: React.ReactNode;
      onClick?: () => void;
      disabled?: boolean;
    }) => (
      <button disabled={disabled} onClick={onClick}>
        {children}
      </button>
    ),
    Input: () => <input />,
    Island: pass_through,
    SettingNote: pass_through,
    FieldLabel: pass_through,
    FieldHint: pass_through,
  };
});

vi.mock("framer-motion", () => ({
  AnimatePresence: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
  motion: {
    div: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  },
}));

vi.mock("./dns_checklist", () => ({
  DnsChecklist: ({
    steps,
    active_step,
    on_step_click,
  }: {
    steps: { id: string; status: string }[];
    active_step: number;
    on_step_click: (index: number) => void;
  }) => (
    <ol data-active={steps[active_step]?.id}>
      {steps.map((step, index) => (
        <li key={step.id}>
          <button
            data-status={step.status}
            data-step={step.id}
            onClick={() => on_step_click(index)}
          />
        </li>
      ))}
    </ol>
  ),
}));

vi.mock("./dns_step_content", () => ({
  DnsStepContent: () => null,
}));

vi.mock("@/components/auth/turnstile_widget", () => ({
  TurnstileWidget: () => null,
  TURNSTILE_SITE_KEY: "",
}));

vi.mock("@/data/dns_providers", () => ({
  detect_dns_provider: () => Promise.resolve(null),
}));

const get_domain_health = vi.fn();
const trigger_verification = vi.fn();

vi.mock("@/services/api/domains", () => ({
  add_domain: vi.fn(),
  validate_domain_name: () => ({ valid: true }),
  normalize_domain_input: (value: string) => value.trim().toLowerCase(),
  get_domain_health: (id: string) => get_domain_health(id),
  trigger_verification: (id: string) => trigger_verification(id),
}));

function verification_result(txt: boolean, mx: boolean) {
  return {
    data: {
      success: true,
      txt_verified: txt,
      mx_verified: mx,
      spf_verified: false,
      dkim_verified: false,
      dmarc_configured: false,
      status: "pending",
      message: "pending",
    },
  };
}

const NOT_CHECKED = {
  data: {
    domain_id: "domain-1",
    domain_name: "example.com",
    status: "pending",
    health_status: "unhealthy",
    severity: "critical",
    receiving_mail: false,
    sending_trusted: false,
    checks: [],
    reasons: [],
    checked_at: "2026-10-01T09:00:00Z",
    cached: true,
  },
};

let container: HTMLDivElement;
let root: Root;

async function flush() {
  for (let i = 0; i < 6; i += 1) {
    await act(async () => {
      await Promise.resolve();
    });
  }
}

async function wait(ms: number) {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, ms));
  });
  await flush();
}

async function open_wizard() {
  await act(async () => {
    root.render(
      <DomainSetupWizard
        current_count={1}
        dns_records={[]}
        domain_id="domain-1"
        domain_name="example.com"
        is_open={true}
        max_domains={5}
        mode="dns"
        on_close={() => {}}
        on_domain_added={() => {}}
        on_domains_changed={() => {}}
      />,
    );
  });
  await flush();
}

async function click_check_now() {
  const button = Array.from(container.querySelectorAll("button")).find(
    (candidate) =>
      candidate.textContent?.includes("settings.domain_connect_check_now"),
  );

  expect(button).toBeDefined();
  await act(async () => {
    button!.click();
  });
  await flush();
}

async function click_step(step: string) {
  await act(async () => {
    container
      .querySelector<HTMLButtonElement>(`[data-step="${step}"]`)!
      .click();
  });
  await flush();
}

function active_step(): string | null {
  return (
    container.querySelector("[data-active]")?.getAttribute("data-active") ??
    null
  );
}

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  get_domain_health.mockReset();
  trigger_verification.mockReset();
  get_domain_health.mockResolvedValue(NOT_CHECKED);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("DomainSetupWizard auto advance", () => {
  it("moves to the next step once the current record is found", async () => {
    trigger_verification.mockResolvedValue(verification_result(true, false));

    await open_wizard();
    expect(active_step()).toBe("verification");

    await click_check_now();
    expect(active_step()).toBe("verification");

    await wait(1600);
    expect(active_step()).toBe("mx");
  });

  it("skips records that are already found", async () => {
    trigger_verification.mockResolvedValue(verification_result(true, true));

    await open_wizard();
    await click_check_now();
    await wait(1600);

    expect(active_step()).toBe("spf");
  });

  it("stays on a found step the person goes back to", async () => {
    trigger_verification.mockResolvedValue(verification_result(true, false));

    await open_wizard();
    await click_check_now();
    await wait(1600);
    await click_step("verification");
    await wait(1600);

    expect(active_step()).toBe("verification");
  });

  it("stays put when the record is still missing", async () => {
    trigger_verification.mockResolvedValue(verification_result(false, false));

    await open_wizard();
    await click_check_now();
    await wait(1600);

    expect(active_step()).toBe("verification");
  });
});
