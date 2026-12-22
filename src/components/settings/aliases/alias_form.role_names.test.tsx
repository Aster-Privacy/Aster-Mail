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
import { describe, it, expect, vi, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({
    is_feature_locked: () => false,
    plan_code: "star",
  }),
}));
vi.mock("@/components/settings/aliases/feature_lock", () => ({
  is_alias_domain_plan_error: () => false,
  is_alias_limit_error: () => false,
  prompt_alias_limit_upgrade: () => {},
  prompt_upgrade: () => {},
}));
vi.mock("@/components/email/inbox/inbox_confirmation_dialog", () => ({
  ConfirmModal: () => null,
}));
vi.mock("@/services/api/ghost_aliases", () => ({
  generate_ghost_local_part: () => "ghost",
}));
vi.mock("@/services/api/aliases", async () => ({
  create_alias: vi.fn(),
  check_alias_availability: vi.fn(async () => ({ data: { available: true } })),
  get_alias_min_length: () => 3,
  validate_local_part: (
    await vi.importActual<typeof import("@/services/api/aliases/validate")>(
      "@/services/api/aliases/validate",
    )
  ).validate_local_part,
}));
vi.mock("@/services/api/domains", () => ({
  add_domain_address: vi.fn(),
  validate_local_part: () => ({ valid: true }),
}));
vi.mock("@/components/settings/hooks/use_aliases", () => ({
  DEFAULT_DOMAINS: ["astermail.org"],
}));
vi.mock("@/components/auth/turnstile_widget", () => ({
  TurnstileWidget: () => null,
  TURNSTILE_SITE_KEY: "",
}));
vi.mock("@/components/ui/modal", () => {
  const Pass = ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  );

  return {
    Modal: Pass,
    ModalHeader: Pass,
    ModalTitle: Pass,
    ModalDescription: Pass,
    ModalBody: Pass,
    ModalFooter: Pass,
  };
});
vi.mock("@/components/ui/select", () => ({
  Select: ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  ),
  SelectContent: () => null,
  SelectItem: () => null,
  SelectValue: () => null,
  SelectTrigger: ({
    children,
    className,
  }: {
    children?: React.ReactNode;
    className?: string;
  }) => <button className={className}>{children}</button>,
}));

import { CreateAliasModal } from "./alias_form";

import { check_alias_availability } from "@/services/api/aliases";

let container: HTMLDivElement | null = null;
let root: Root | null = null;

afterEach(() => {
  vi.useRealTimers();
  vi.mocked(check_alias_availability).mockClear();
  if (root) {
    act(() => {
      root!.unmount();
    });
  }
  container?.remove();
  root = null;
  container = null;
});

async function type_name(domain: string, name: string) {
  vi.useFakeTimers();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(
      <CreateAliasModal
        available_domains={[domain]}
        current_count={0}
        custom_domains={[]}
        domain_addresses={[]}
        is_open={true}
        max_aliases={10}
        on_close={() => {}}
        on_created={() => {}}
      />,
    );
  });

  const input = container.querySelector("#alias-address") as HTMLInputElement;
  const set_value = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )!.set!;

  await act(async () => {
    set_value.call(input, name);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await act(async () => {
    await vi.advanceTimersByTimeAsync(600);
  });
}

describe("role names in the alias form", () => {
  it("asks the server about a role name on the new domain", async () => {
    await type_name("aster.me", "support");

    expect(check_alias_availability).toHaveBeenCalledWith(
      "support",
      "aster.me",
    );
    expect(container!.textContent).not.toContain("errors.alias_not_available");
  });

  it("refuses a role name on another domain without asking", async () => {
    await type_name("astermail.org", "support");

    expect(check_alias_availability).not.toHaveBeenCalled();
    expect(container!.textContent).toContain("errors.alias_not_available");
  });
});
