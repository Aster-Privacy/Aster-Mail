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
import type { DecryptedContact } from "@/types/contacts";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const api = vi.hoisted(() => ({
  update_contact_encrypted: vi.fn(),
  bulk_delete_contacts: vi.fn(),
}));
const emit_contacts_changed = vi.hoisted(() => vi.fn());

vi.mock("@/services/api/contacts", () => api);

vi.mock("@/hooks/mail_events", async (original) => ({
  ...(await original<typeof import("@/hooks/mail_events")>()),
  emit_contacts_changed,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/components/common/contacts/contact_avatar", () => ({
  ContactAvatar: () => null,
}));

import { ContactMergeModal } from "@/components/contacts/contact_merge_modal";

const make = (id: string): DecryptedContact => ({
  id,
  first_name: "Ada",
  last_name: "Lovelace",
  emails: [`${id}@example.com`],
  phone: `555-010-000${id}`,
  is_favorite: false,
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-01T00:00:00Z",
});

const contacts = [make("1"), make("2"), make("3")];
const on_close = vi.fn();
const on_merged = vi.fn();
let container: HTMLDivElement;
let root: Root;

async function click(label: string) {
  const button = [...document.querySelectorAll("button")].find(
    (item) => item.textContent?.trim() === label,
  );

  await act(async () => button!.click());
}

beforeEach(() => {
  vi.clearAllMocks();
  api.update_contact_encrypted.mockResolvedValue({ data: { success: true } });
  api.bulk_delete_contacts.mockResolvedValue({ data: { deleted: 2 } });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() =>
    root.render(
      <ContactMergeModal
        contacts={contacts}
        on_close={on_close}
        on_merged={on_merged}
      />,
    ),
  );
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("ContactMergeModal", () => {
  it("saves the merged contact and moves the others to trash", async () => {
    await click("common.merge");

    const calls = api.update_contact_encrypted.mock.calls;

    expect(calls.map(([id]) => id)).toEqual(["1", "2", "3"]);
    expect(calls[0][1].emails).toEqual([
      "1@example.com",
      "2@example.com",
      "3@example.com",
    ]);
    expect(calls[0][1].deleted_at).toBeUndefined();
    expect(calls[1][1]).toMatchObject({
      emails: ["2@example.com"],
      phone: "555-010-0002",
      deleted_at: expect.any(String),
    });
    expect(calls[2][1].deleted_at).toBe(calls[1][1].deleted_at);
    expect(api.bulk_delete_contacts).not.toHaveBeenCalled();
    expect(emit_contacts_changed).toHaveBeenCalledTimes(1);
    expect(on_merged).toHaveBeenCalledTimes(1);
  });

  it("trashes nothing when the merged contact fails to save", async () => {
    api.update_contact_encrypted.mockResolvedValue({ error: "offline" });
    await click("common.merge");

    expect(api.update_contact_encrypted).toHaveBeenCalledTimes(1);
    expect(document.querySelector("[role=alert]")?.textContent).toBe("offline");

    await click("common.cancel");
    expect(on_close).toHaveBeenCalledTimes(1);
    expect(on_merged).not.toHaveBeenCalled();
  });

  it("reports a failed trash move and refreshes on close", async () => {
    api.update_contact_encrypted.mockImplementation(async (id: string) =>
      id === "3" ? { error: "offline" } : { data: { success: true } },
    );
    await click("common.merge");

    expect(document.querySelector("[role=alert]")?.textContent).toBe(
      "common.failed_to_move_to_trash",
    );
    expect(on_merged).not.toHaveBeenCalled();

    await click("common.cancel");
    expect(on_merged).toHaveBeenCalledTimes(1);
    expect(on_close).not.toHaveBeenCalled();
  });
});
