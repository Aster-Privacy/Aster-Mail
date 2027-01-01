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
import type { ContactRevision, DecryptedContact } from "@/types/contacts";

import { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const list_contacts = vi.fn();
const decrypt_contacts = vi.fn();
const update_contact_encrypted = vi.fn();
const show_toast = vi.fn();
const emit_contacts_changed = vi.fn();

vi.mock("@/services/api/contacts", () => ({
  list_contacts: (...args: unknown[]) => list_contacts(...args),
  decrypt_contacts: (...args: unknown[]) => decrypt_contacts(...args),
  update_contact_encrypted: (...args: unknown[]) =>
    update_contact_encrypted(...args),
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

const t = (key: string) => key;

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t }),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: (...args: unknown[]) => show_toast(...args),
}));

vi.mock("@/hooks/mail_events", () => ({
  emit_contacts_changed: (...args: unknown[]) => emit_contacts_changed(...args),
}));

vi.mock("@/hooks/use_contact_groups", () => ({
  emit_contact_groups_changed: vi.fn(),
}));

import { use_contacts_state } from "./use_contacts_state";

import { set_view_cache_owner } from "@/lib/view_cache";

function render_contacts_hook() {
  const result = {
    current: undefined as unknown as ReturnType<typeof use_contacts_state>,
  };
  const root = createRoot(document.createElement("div"));

  function Probe() {
    result.current = use_contacts_state();

    return null;
  }

  act(() => {
    root.render(
      <MemoryRouter>
        <Probe />
      </MemoryRouter>,
    );
  });

  return {
    result,
    unmount: () => {
      act(() => {
        root.unmount();
      });
    },
  };
}

async function flush() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

function make_revision_data(): ContactRevision["data"] {
  return JSON.parse(
    JSON.stringify({
      first_name: "Ada",
      last_name: "Lovelace",
      emails: ["ada@astermail.org"],
      is_favorite: false,
    }),
  ) as ContactRevision["data"];
}

function make_contact(): DecryptedContact {
  const revision: ContactRevision = {
    changed_at: "2026-01-02T00:00:00.000Z",
    data: make_revision_data(),
  };

  return {
    id: "contact-1",
    first_name: "Ada",
    last_name: "Lovelace",
    emails: ["ada@astermail.org"],
    pronouns: "she/her",
    company: "Analytical Engine Ltd",
    notes: "Prefers encrypted mail",
    phone: "555-0100",
    nickname: "Countess",
    birthday: "1815-12-10",
    department: "Math",
    role: "Author",
    comment: "First programmer",
    is_favorite: false,
    last_contacted: "2026-01-03T00:00:00.000Z",
    email_count: 12,
    created_at: "2026-01-01T00:00:00.000Z",
    updated_at: "2026-01-02T00:00:00.000Z",
    revisions: [revision],
  };
}

describe("use_contacts_state handle_undo_contact_change", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
    list_contacts.mockResolvedValue({
      data: {
        items: [{ id: "contact-1" }],
        has_more: false,
        next_cursor: null,
      },
    });
    update_contact_encrypted.mockResolvedValue({ data: { success: true } });
  });

  it("keeps the selection in the current account view only", async () => {
    const key = "aster_contacts_selected_id";

    set_view_cache_owner("first");
    sessionStorage.setItem(key, "old-selection");
    decrypt_contacts.mockResolvedValue([make_contact()]);
    let hook = render_contacts_hook();

    try {
      await flush();
      expect(sessionStorage.getItem(key)).toBeNull();
      act(() => hook.result.current.set_selected_contact(make_contact()));
      expect(sessionStorage.getItem(key)).toBeNull();
      hook.unmount();

      hook = render_contacts_hook();
      await flush();
      expect(hook.result.current.selected_contact?.id).toBe("contact-1");
      hook.unmount();

      set_view_cache_owner("second");
      hook = render_contacts_hook();
      await flush();
      expect(hook.result.current.selected_contact).toBeNull();
    } finally {
      hook.unmount();
      set_view_cache_owner(null);
      sessionStorage.removeItem(key);
    }
  });

  it("clears added optional fields on undo and keeps metadata", async () => {
    const contact = make_contact();

    decrypt_contacts.mockResolvedValue([contact]);

    const { result, unmount } = render_contacts_hook();

    await flush();
    expect(result.current.contacts).toHaveLength(1);

    act(() => {
      result.current.set_selected_contact(result.current.contacts[0]);
    });

    await act(async () => {
      await result.current.handle_undo_contact_change(
        result.current.contacts[0],
        contact.revisions![0],
      );
    });

    const updated = result.current.contacts[0];
    const selected = result.current.selected_contact!;

    for (const target of [updated, selected]) {
      expect(target.first_name).toBe("Ada");
      expect(target.last_name).toBe("Lovelace");
      expect(target.emails).toEqual(["ada@astermail.org"]);
      expect(target.pronouns).toBeUndefined();
      expect(target.company).toBeUndefined();
      expect(target.notes).toBeUndefined();
      expect(target.phone).toBeUndefined();
      expect(target.nickname).toBeUndefined();
      expect(target.birthday).toBeUndefined();
      expect(target.department).toBeUndefined();
      expect(target.role).toBeUndefined();
      expect(target.comment).toBeUndefined();
      expect(target.id).toBe("contact-1");
      expect(target.created_at).toBe("2026-01-01T00:00:00.000Z");
      expect(target.last_contacted).toBe("2026-01-03T00:00:00.000Z");
      expect(target.email_count).toBe(12);
    }

    unmount();
  });

  it("does not re-save undone fields when toggling favorite next", async () => {
    const contact = make_contact();

    decrypt_contacts.mockResolvedValue([contact]);

    const { result, unmount } = render_contacts_hook();

    await flush();
    expect(result.current.contacts).toHaveLength(1);

    act(() => {
      result.current.set_selected_contact(result.current.contacts[0]);
    });

    await act(async () => {
      await result.current.handle_undo_contact_change(
        result.current.contacts[0],
        contact.revisions![0],
      );
    });

    update_contact_encrypted.mockClear();

    await act(async () => {
      await result.current.handle_toggle_favorite_single(
        result.current.contacts[0],
      );
    });

    expect(update_contact_encrypted).toHaveBeenCalledTimes(1);
    const saved_payload = update_contact_encrypted.mock.calls[0][1];

    expect(saved_payload.is_favorite).toBe(true);
    expect(saved_payload.pronouns).toBeUndefined();
    expect(saved_payload.company).toBeUndefined();
    expect(saved_payload.notes).toBeUndefined();
    expect(saved_payload.phone).toBeUndefined();

    unmount();
  });
});

describe("use_contacts_state handle_compose_to_selected", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
  });

  async function compose_to(count: number) {
    const contacts = Array.from({ length: count }, (_, index) => ({
      ...make_contact(),
      id: `contact-${index}`,
      emails: [`person${index}@astermail.org`],
    }));

    list_contacts.mockResolvedValue({
      data: {
        items: contacts.map(({ id }) => ({ id })),
        has_more: false,
        next_cursor: null,
      },
    });
    decrypt_contacts.mockResolvedValue(contacts);

    const hook = render_contacts_hook();

    await flush();
    act(() =>
      hook.result.current.handle_toggle_select_all(contacts.map((c) => c.id)),
    );
    act(() => hook.result.current.handle_compose_to_selected());

    return hook;
  }

  it("says that only the first 10 addresses were added", async () => {
    const { result, unmount } = await compose_to(12);

    expect(result.current.compose_recipients.split(", ")).toHaveLength(10);
    expect(result.current.is_compose_open).toBe(true);
    expect(show_toast).toHaveBeenCalledTimes(1);
    expect(show_toast).toHaveBeenCalledWith(
      "common.mass_email_limited",
      "info",
    );

    unmount();
  });

  it("selects and clears only the contacts it is given", async () => {
    const { result, unmount } = await compose_to(4);
    const all_ids = ["contact-0", "contact-1", "contact-2", "contact-3"];

    act(() => result.current.handle_toggle_select_all(all_ids));
    expect(result.current.selected_ids.size).toBe(0);

    act(() => result.current.handle_toggle_select_all(["contact-3"]));
    expect([...result.current.selected_ids]).toEqual(["contact-3"]);

    act(() => result.current.handle_toggle_select_all(["contact-3"]));
    expect(result.current.selected_ids.size).toBe(0);

    unmount();
  });

  it("stays quiet when every address fits", async () => {
    const { result, unmount } = await compose_to(10);

    expect(result.current.compose_recipients.split(", ")).toHaveLength(10);
    expect(show_toast).not.toHaveBeenCalled();

    unmount();
  });
});

describe("use_contacts_state fetch_contacts", () => {
  it("refreshes the open contact and closes it once it is in trash", async () => {
    const contact = make_contact();

    list_contacts.mockResolvedValue({
      data: { items: [{ id: contact.id }], has_more: false, next_cursor: null },
    });
    decrypt_contacts.mockResolvedValue([contact]);

    const { result, unmount } = render_contacts_hook();

    await flush();
    act(() => result.current.set_selected_contact(contact));

    const emails = [...contact.emails, "lovelace@astermail.org"];

    decrypt_contacts.mockResolvedValue([{ ...contact, emails }]);
    await act(() => result.current.fetch_contacts());
    expect(result.current.selected_contact?.emails).toEqual(emails);

    decrypt_contacts.mockResolvedValue([
      { ...contact, deleted_at: new Date().toISOString() },
    ]);
    await act(() => result.current.fetch_contacts());
    expect(result.current.selected_contact).toBeNull();
    expect(result.current.trashed_contacts).toHaveLength(1);

    unmount();
  });
});
