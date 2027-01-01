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
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

import { use_contacts_data } from "./use_contacts_data";

import { set_view_cache_owner } from "@/lib/view_cache";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const list_contacts = vi.fn();
const decrypt_contacts = vi.fn();

vi.mock("@/services/api/contacts", () => ({
  list_contacts: (...args: unknown[]) => list_contacts(...args),
  decrypt_contacts: (...args: unknown[]) => decrypt_contacts(...args),
  update_contact_encrypted: vi.fn(),
  create_contact_encrypted: vi.fn(),
  is_contact_in_trash: vi.fn(() => false),
  delete_contact: vi.fn(),
  add_contact_to_group: vi.fn(),
  add_contacts_to_group: vi.fn(),
  remove_contacts_from_group: vi.fn(),
  list_group_memberships: vi.fn(() =>
    Promise.resolve({ data: { memberships: [] } }),
  ),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ has_keys: true }),
}));

const i18n = { t: (key: string) => key };

vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => i18n }));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

let latest = { count: 0, is_loading: true };
let current: ReturnType<typeof use_contacts_data>;
let root: Root | null = null;

function Probe() {
  const data = use_contacts_data();

  current = data;
  latest = { count: data.contacts.length, is_loading: data.is_loading };

  return null;
}

async function mount() {
  root = createRoot(document.createElement("div"));

  await act(async () => {
    root!.render(
      <MemoryRouter>
        <Probe />
      </MemoryRouter>,
    );
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

function press(key: string) {
  act(() => {
    document.body.dispatchEvent(
      new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
    );
  });
}

afterEach(() => {
  act(() => root?.unmount());
  set_view_cache_owner(null);
});

describe("use_contacts_data reopening", () => {
  it("shows the last loaded contacts while it refreshes", async () => {
    set_view_cache_owner("account");
    list_contacts.mockResolvedValue({
      data: { items: [{ id: "c1" }], has_more: false },
    });
    decrypt_contacts.mockResolvedValue([
      {
        id: "c1",
        first_name: "Ana",
        last_name: "Example",
        emails: ["ana@example.test"],
        created_at: "2026-01-01T00:00:00Z",
      },
    ]);
    await mount();
    expect(latest).toEqual({ count: 1, is_loading: false });

    act(() => root!.unmount());
    list_contacts.mockReturnValue(new Promise(() => {}));
    await mount();

    expect(latest).toEqual({ count: 1, is_loading: false });
  });
});

describe("use_contacts_data keys with an edit in progress", () => {
  it("keeps the open contact on Escape and Enter until the edit is done", async () => {
    set_view_cache_owner("account");
    list_contacts.mockResolvedValue({
      data: { items: [{ id: "c1" }, { id: "c2" }], has_more: false },
    });
    decrypt_contacts.mockResolvedValue(
      ["Ana", "Bruno"].map((first_name, index) => ({
        id: `c${index + 1}`,
        first_name,
        last_name: "Example",
        emails: [`c${index + 1}@example.test`],
        created_at: "2026-01-01T00:00:00Z",
      })),
    );
    await mount();
    act(() => current.set_selected_contact(current.filtered_contacts[0]));
    current.has_unsaved_edits_ref.current = true;

    press("j");
    press("j");
    press("Enter");
    expect(current.selected_contact?.id).toBe("c1");

    press("Escape");
    expect(current.selected_contact?.id).toBe("c1");

    current.has_unsaved_edits_ref.current = false;
    press("Enter");
    expect(current.selected_contact?.id).toBe("c2");

    press("Escape");
    expect(current.selected_contact).toBeNull();
  });
});
