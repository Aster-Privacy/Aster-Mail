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
  use_i18n: () => ({
    t: (key: string, params?: Record<string, unknown>) =>
      params ? `${key} ${Object.values(params).join("/")}` : key,
  }),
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
vi.mock("@/services/api/aliases", () => ({
  create_alias: vi.fn(),
  check_alias_availability: vi.fn(),
  get_alias_min_length: () => 3,
  validate_local_part: () => ({ valid: true }),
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

let container: HTMLDivElement | null = null;
let root: Root | null = null;

afterEach(() => {
  if (root) {
    act(() => {
      root!.unmount();
    });
  }
  container?.remove();
  root = null;
  container = null;
});

function render_form(max_aliases: number | null | undefined, count = 0) {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root!.render(
      <CreateAliasModal
        available_domains={["astermail.org"]}
        current_count={count}
        custom_domains={[]}
        domain_addresses={[]}
        is_open={true}
        max_aliases={max_aliases}
        on_close={() => {}}
        on_created={() => {}}
      />,
    );
  });

  return container;
}

const remaining_text = (host: HTMLElement) =>
  host.querySelector('[data-testid="alias-remaining"]')?.textContent ?? null;

describe("create alias address row", () => {
  it("puts the domain picker inside a full-width address field", () => {
    const host = render_form(10);
    const input = host.querySelector("#alias-address") as HTMLElement;
    const picker = host.querySelector(
      'button[aria-label="settings.address_change_domain_label: @astermail.org"]',
    );

    expect(input.className).toContain("w-full");
    expect(picker).not.toBeNull();
    expect(picker!.closest(".relative")?.contains(input)).toBe(true);
  });

  it("asks for the address before the optional details", () => {
    const ids = [...render_form(10).querySelectorAll("input")].map((i) => i.id);

    expect(ids).toEqual(["alias-address", "alias-display-name", "alias-note"]);
  });
});

describe("aliases left on the plan", () => {
  it("shows how many are left", () => {
    expect(remaining_text(render_form(10, 4))).toBe(
      "settings.alias_usage_remaining 6",
    );
  });

  it.each([undefined, null, Number.NaN])(
    "shows nothing when the limit is %s",
    (max_aliases) => {
      const host = render_form(max_aliases);

      expect(remaining_text(host)).toBeNull();
      expect(host.textContent).not.toContain("NaN");
      expect(host.querySelector("#alias-address")).not.toBeNull();
    },
  );

  it("shows unlimited for a plan without a cap", () => {
    expect(remaining_text(render_form(-1, 40))).toBe("settings.unlimited");
  });
});
