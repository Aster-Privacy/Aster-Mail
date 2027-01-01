// SPDX-FileCopyrightText: 2026 Aster Communications Inc.
// SPDX-License-Identifier: AGPL-3.0-or-later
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
import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  aliases: null as null | { created_at: string; is_enabled: boolean }[],
  list: vi.fn(),
}));

vi.mock("@/stores/ghost_alias_store", () => ({
  register_ghost_email: vi.fn(),
}));
vi.mock("@/services/crypto/own_address_release", () => ({}));
vi.mock("@/stores/upgrade_store", () => ({}));
vi.mock("@/components/toast/simple_toast", () => ({}));
vi.mock("@/services/api/ghost_aliases", () => ({
  list_ghost_aliases: state.list,
  decrypt_ghost_aliases: async () => [],
}));
vi.mock("@/hooks/use_sidebar_aliases", () => ({
  get_cached_ghost_aliases: () => state.aliases,
  begin_ghost_snapshot: () => () => true,
}));
vi.mock("@/components/settings/hooks/use_aliases", () => ({
  INSTANT_ALIAS_DELETE_KEY: "instant_delete",
}));
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({
    limits: {
      plan_code: "free",
      limits: { max_ghost_aliases_monthly: { limit: 5, current: 0 } },
    },
  }),
}));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, unknown>) =>
      params ? `${key} ${Object.values(params).join(" / ")}` : key,
  }),
}));
vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: () => null,
}));
vi.mock("@/components/settings/aliases/info_hint", () => ({
  InfoHint: () => null,
}));
vi.mock("@/components/settings/settings_skeleton", () => ({
  SettingsSkeleton: () => null,
}));

import { GhostAliasesSection } from "./ghost_aliases_section";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("ghost usage on first paint", () => {
  it("keeps the same ring while the count loads and across a refresh", async () => {
    const host = document.createElement("div");
    const root = createRoot(host);
    let finish!: () => void;

    state.list.mockImplementation(
      () =>
        new Promise((resolve) => {
          finish = () => resolve({ data: { aliases: [] } });
        }),
    );
    try {
      act(() => root.render(<GhostAliasesSection />));
      const chip = host.querySelector("[data-percent]");

      expect(chip).toBeTruthy();
      expect(chip?.textContent).not.toContain("0 / 5");
      await act(async () => finish());
      expect(host.querySelector("[data-percent]")).toBe(chip);
      expect(chip?.textContent).toContain("0 / 5");
      act(() =>
        window.dispatchEvent(new Event("astermail:ghost-alias-created")),
      );
      expect(host.querySelector("[data-percent]")).toBe(chip);
      expect(chip?.textContent).toContain("0 / 5");
    } finally {
      act(() => root.unmount());
    }
  });
});
