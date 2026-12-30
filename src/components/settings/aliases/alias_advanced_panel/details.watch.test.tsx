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
import { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { expect, it, vi } from "vitest";

const probe = vi.hoisted(() => ({ update_preference: vi.fn() }));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { watched_aliases: ["other@example.com"] },
    update_preference: probe.update_preference,
  }),
}));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/components/settings/aliases/alias_websites_editor", () => ({
  AliasWebsitesEditor: () => null,
}));

const { AliasDetailsPanel } = await import("./details");

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

it("is off until the alias is switched on and keeps the other aliases", () => {
  const container = document.createElement("div");
  const root = createRoot(container);
  const save = async () => ({});

  document.body.appendChild(container);
  act(() =>
    root.render(
      <MemoryRouter>
        <AliasDetailsPanel
          alias_address="Shop@example.com"
          on_save_display_name={save}
          on_save_note={save}
          on_save_websites={save}
          on_saved_display_name={vi.fn()}
          on_saved_note={vi.fn()}
          on_saved_websites={vi.fn()}
        />
      </MemoryRouter>,
    ),
  );

  const toggle = container.querySelector<HTMLInputElement>(
    "input[aria-label='settings.alias_watch_label']",
  )!;

  expect(toggle.checked).toBe(false);
  act(() => toggle.click());
  expect(probe.update_preference).toHaveBeenCalledWith(
    "watched_aliases",
    ["other@example.com", "shop@example.com"],
    true,
  );

  act(() => root.unmount());
  container.remove();
});
