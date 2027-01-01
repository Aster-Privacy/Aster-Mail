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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

import { QuickContactsPanel } from "./quick_contacts_panel";

import * as contacts_api from "@/services/api/contacts";
import * as keys_api from "@/services/api/keys";

const dialog = vi.hoisted(() => ({ messages: [] as string[] }));

vi.mock("@/lib/i18n/context", async () => {
  const { en } = await import("@/lib/i18n/translations/en");
  const common = en.common as unknown as Record<string, string>;

  return {
    use_i18n: () => ({
      t: (key: string, params?: { count?: number }) => {
        const count = params?.count;

        if (count === undefined) return key;
        const name = key.replace("common.", "");
        const text =
          common[`${name}_${count === 1 ? "one" : "other"}`] ?? common[name];

        return text?.replace("{{count}}", String(count)) ?? key;
      },
    }),
  };
});

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ has_keys: true }),
  use_auth_safe: () => ({ has_keys: true }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: { low_network_mode: true } }),
}));

vi.mock("@/components/common/contacts/contact_avatar", () => ({
  ContactAvatar: () => null,
}));

vi.mock("@/components/contacts", () => ({ ContactForm: () => null }));

vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: (props: { is_open: boolean; message: string }) => {
    if (props.is_open) dialog.messages.push(props.message);

    return null;
  },
}));

class IdleIntersectionObserver {
  observe() {}

  unobserve() {}

  disconnect() {}

  takeRecords() {
    return [];
  }
}

const people = ["Ana", "Bruno", "Clara"].map((first_name, index) => ({
  id: `c${index}`,
  first_name,
  last_name: "Example",
  emails: [`person${index}@example.test`],
  is_favorite: false,
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-01T00:00:00Z",
}));

let container: HTMLDivElement;
let root: Root;

async function ask_to_delete(count: number) {
  for (let index = 0; index < count; index += 1) {
    await act(async () => {
      container
        .querySelector<HTMLButtonElement>(
          '[aria-label="common.select_contact"]',
        )!
        .click();
    });
  }
  await act(async () => {
    container
      .querySelector<HTMLButtonElement>(
        '[aria-label="common.delete_contacts"]',
      )!
      .click();
  });
}

beforeEach(async () => {
  (
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  dialog.messages = [];
  vi.stubGlobal("IntersectionObserver", IdleIntersectionObserver);
  vi.spyOn(contacts_api, "list_contacts").mockResolvedValue({
    data: { items: [], has_more: false },
  } as never);
  vi.spyOn(contacts_api, "list_contact_groups").mockResolvedValue({
    data: { groups: [] },
  } as never);
  vi.spyOn(contacts_api, "decrypt_contacts").mockResolvedValue(people as never);
  vi.spyOn(keys_api, "discover_contact_keys_batch").mockResolvedValue({
    data: [],
  } as never);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root.render(
      <MemoryRouter>
        <QuickContactsPanel is_open on_close={() => {}} on_compose={() => {}} />
      </MemoryRouter>,
    );
  });
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("the delete question in the contacts side panel", () => {
  it("says how many contacts are deleted for good", async () => {
    await ask_to_delete(3);

    expect(dialog.messages.at(-1)).toBe(
      "Delete 3 contacts? This can't be undone.",
    );
  });

  it("names a single contact as one", async () => {
    await ask_to_delete(1);

    expect(dialog.messages.at(-1)).toBe(
      "Delete 1 contact? This can't be undone.",
    );
  });
});
