//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const state = vi.hoisted(() => ({
  plan_code: null as string | null,
  quota: null as { current: number; limit: number } | null,
  alias_counts: null as { count: number; max: number } | null,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, unknown>) =>
      params ? `${key} ${Object.values(params).join("/")}` : key,
  }),
}));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({
    is_feature_locked: () => false,
    plan_code: state.plan_code,
    limits: { limits: { max_email_aliases: state.quota } },
  }),
}));

vi.mock("@/services/api/aliases", () => ({
  get_alias_preferences: () => Promise.resolve({}),
}));

vi.mock("@/components/settings/aliases/use_twin_address", () => ({
  use_twin_address: () => ({ siblings: [] }),
}));

vi.mock("@/components/settings/aliases/alias_form", () => ({
  CreateAliasModal: () => null,
  compute_alias_at_limit: () => false,
}));

vi.mock("@/components/settings/aliases/alias_editor_page", () => ({
  AliasEditorPage: ({
    alias,
    domain_address,
  }: {
    alias?: { id: string };
    domain_address?: { id: string };
  }) => (
    <div data-testid="editor">
      {alias ? `alias:${alias.id}` : `address:${domain_address?.id}`}
    </div>
  ),
}));

vi.mock("@/components/settings/hooks/use_aliases", () => {
  const set_show_create_alias_modal = vi.fn();

  return {
    use_aliases: () => ({
      aliases: [{ id: "a1" }, { id: "a2" }],
      domain_addresses: [{ id: "d1" }],
      domains: [],
      max_aliases: 3,
      alias_counts: state.alias_counts,
      set_show_create_alias_modal,
      alias_delete_confirm: { is_open: false, id: null },
      domain_addr_delete_confirm: { is_open: false, id: null },
      alias_too_new_info: { is_open: false, eligible_date: null },
    }),
  };
});

vi.mock("@/components/settings/aliases/alias_list", () => ({
  AliasList: () => null,
}));

vi.mock("@/components/settings/aliases/twin_address_card", () => ({
  TwinAddressCard: () => null,
}));

vi.mock("@/components/settings/aliases/domain_setup_wizard", () => ({
  DomainSetupWizard: () => null,
}));

vi.mock("@/components/settings/aliases/alias_import_modal", () => ({
  AliasImportModal: () => null,
}));

vi.mock("@/components/settings/aliases/alias_export_modal", () => ({
  AliasExportModal: () => null,
}));

vi.mock("@/components/settings/aliases/alias_preferences_panel", () => ({
  AliasPreferencesPanel: () => null,
}));

vi.mock("@/components/settings/aliases/alias_sending_blocks_section", () => ({
  AliasSendingBlocksSection: () => null,
}));

vi.mock("@/components/settings/alias_directories_section", () => ({
  AliasDirectoriesSection: () => null,
}));

vi.mock("@/components/settings/ghost_aliases_section", () => ({
  GhostAliasesSection: () => null,
}));

vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: () => null,
}));

import { AliasesSection } from "./aliases_section";

import {
  dispatch_alias_settings_request,
  request_alias_settings,
} from "@/components/settings/aliases/manage_alias_request";

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

beforeEach(() => {
  state.plan_code = null;
  state.quota = null;
  state.alias_counts = null;
});

async function render() {
  await act(async () => {
    root.render(
      <MemoryRouter>
        <AliasesSection />
      </MemoryRouter>,
    );
  });
}

const editor = () =>
  container.querySelector('[data-testid="editor"]')?.textContent ?? null;
const usage = () =>
  container.querySelector('[data-testid="alias-usage-meter"]')?.textContent ??
  null;

describe("AliasesSection usage", () => {
  it("shows unlimited from the first frame and keeps it after loading", async () => {
    state.plan_code = "nova";
    await render();
    expect(usage()).toBe("∞settings.unlimited");

    state.alias_counts = { count: 42, max: -1 };
    await render();
    expect(usage()).toBe("∞settings.unlimited");
  });

  it("shows no number while the plan and counts are unknown", async () => {
    await render();
    expect(usage()).toBeNull();

    state.alias_counts = { count: 42, max: -1 };
    await render();
    expect(usage()).toBe("∞settings.unlimited");
  });

  it("uses the account quota before aliases arrive without counting domains twice", async () => {
    state.plan_code = "star";
    state.quota = { current: 7, limit: 15 };
    await render();
    expect(usage()).toContain("settings.alias_usage_used_of 7/15");
  });

  it("shows the count for limited plans", async () => {
    state.plan_code = "star";
    await render();
    expect(usage()).toBeNull();

    state.alias_counts = { count: 4, max: 15 };
    await render();
    expect(usage()).toContain("settings.alias_usage_used_of 5/15");
  });
});

describe("AliasesSection manage request", () => {
  it("opens the requested alias when the page mounts", async () => {
    request_alias_settings("a2");
    await render();
    expect(editor()).toBe("alias:a2");
  });

  it("switches to the requested address when the page is open", async () => {
    request_alias_settings("a1");
    await render();
    expect(editor()).toBe("alias:a1");

    act(() => {
      request_alias_settings("domain-d1");
      dispatch_alias_settings_request();
    });
    expect(editor()).toBe("address:d1");
  });

  it("opens the alias page for a group", async () => {
    request_alias_settings("group-g1");
    await render();
    expect(editor()).toBeNull();
    expect(container.textContent).toContain("settings.create_alias");
  });
});
