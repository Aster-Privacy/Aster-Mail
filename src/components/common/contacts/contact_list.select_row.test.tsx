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

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, createRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

import { ContactList } from "./contact_list";

import * as contacts_api from "@/services/api/contacts";

const update_preference = vi.fn();
let auto_save = false;

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ has_keys: false }),
  use_auth_safe: () => ({ has_keys: false }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { auto_save_recent_recipients: auto_save },
    update_preference,
  }),
}));

vi.mock("@/components/common/contacts/contact_avatar", () => ({
  ContactAvatar: () => null,
}));

vi.mock("@/components/common/encryption_info_dropdown", () => ({
  EncryptionInfoDropdown: () => null,
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const contacts: DecryptedContact[] = ["Ana", "Bruno"].map((name, i) => ({
  id: `c${i}`,
  first_name: name,
  last_name: "Exemplo",
  emails: [`${name.toLowerCase()}@example.test`],
  is_favorite: false,
  birthday: "1990-01-01",
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-01T00:00:00Z",
})) as DecryptedContact[];

const noop = () => {};

describe("contact list selection bar and auto-save setting", () => {
  let container: HTMLDivElement;
  let root: Root;
  let on_toggle_select_all: ReturnType<typeof vi.fn<(ids: string[]) => void>>;
  let on_clear_selection: ReturnType<typeof vi.fn<() => void>>;

  const render_list = async (
    selected: string[] = [],
    listed: DecryptedContact[] = contacts,
  ) => {
    await act(async () => {
      root.render(
        <MemoryRouter>
          <ContactList
            alphabetical_index={new Map()}
            contact_refs={{ current: new Map() }}
            contacts={listed}
            copied_field={null}
            error={null}
            filter_by={"all" as never}
            filter_label=""
            filtered_contacts={listed}
            focused_index={-1}
            group_filter={null}
            has_selection={selected.length > 0}
            is_loading={false}
            list_container_ref={createRef<HTMLDivElement>() as never}
            on_add_click={noop}
            on_add_selected_to_group={noop}
            on_bulk_create={async () => {}}
            on_clear_selection={on_clear_selection}
            on_compose_email={noop}
            on_compose_to_recipients={noop}
            on_compose_to_selected={noop}
            on_contacts_refresh={noop}
            on_copy={noop}
            on_copy_emails={noop}
            on_delete_forever={noop}
            on_delete_selected={noop}
            on_empty_trash={noop}
            on_export_contacts={noop}
            on_import_modal_open={noop}
            on_print_contacts={noop}
            on_restore_contact={noop}
            on_scroll_to_letter={noop}
            on_set_group_filter={noop}
            on_set_group_membership={noop}
            on_toggle_favorite_selected={noop}
            on_toggle_select={noop}
            on_toggle_select_all={on_toggle_select_all}
            search_query=""
            selected_all_favorited={false}
            selected_contact={null}
            selected_contacts={listed.filter((contact) =>
              selected.includes(contact.id),
            )}
            selected_ids={new Set(selected)}
            selection_state={{
              selected_count: selected.length,
              all_selected: selected.length === listed.length,
              some_selected:
                selected.length > 0 && selected.length < listed.length,
            }}
            set_filter_by={noop}
            set_selected_contact={noop}
            set_sort_by={noop}
            set_view_mode={noop}
            sort_by={"name" as never}
            sort_label=""
            t={((key: string) => key) as never}
            trashed_contacts={[]}
            upcoming_birthdays_count={0}
            view_mode={"list" as never}
          />
        </MemoryRouter>,
      );
    });
  };

  const selection_bar = () =>
    container.querySelector("[role='toolbar']") as HTMLElement | null;

  const tab_row = () =>
    container.querySelector("[role='tablist']")!.parentElement!;

  const open_menu = async () => {
    const trigger = container.querySelector(
      "button[aria-label='common.manage_contacts']",
    ) as HTMLElement;

    await act(async () => {
      trigger.focus();
      trigger.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
      );
    });
  };

  const auto_save_item = () =>
    Array.from(
      document.body.querySelectorAll<HTMLElement>("[role='menuitemcheckbox']"),
    ).find((item) =>
      item.textContent?.includes("settings.auto_save_recipients_to_contacts"),
    );

  const click = async (element: Element) => {
    await act(async () => {
      (element as HTMLElement).click();
    });
  };

  beforeEach(() => {
    auto_save = false;
    update_preference.mockReset();
    on_toggle_select_all = vi.fn<(ids: string[]) => void>();
    on_clear_selection = vi.fn<() => void>();
    vi.spyOn(contacts_api, "list_contact_groups").mockResolvedValue({
      data: { groups: [] },
    } as never);
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    vi.restoreAllMocks();
  });

  it("shows the tabs and no selection bar when nothing is selected", async () => {
    await render_list();

    expect(selection_bar()).toBeNull();
    expect(tab_row().className).not.toContain("hidden");
  });

  it("puts the selection bar in place of the tabs", async () => {
    await render_list(["c0"]);

    expect(selection_bar()).toBeTruthy();
    expect(tab_row().className).toContain("hidden");
    expect(
      selection_bar()!.querySelector(".contact_list_header_label")!.textContent,
    ).toBe("common.selected_count");
  });

  it("selects all only from the checkbox, not from the count beside it", async () => {
    await render_list(["c0"]);

    await click(selection_bar()!.querySelector(".contact_list_header_label")!);
    expect(on_toggle_select_all).not.toHaveBeenCalled();

    await click(
      selection_bar()!.querySelector("input[aria-label='common.select_all']")!,
    );
    expect(on_toggle_select_all).toHaveBeenCalledTimes(1);
  });

  it("selects only the contacts the open tab shows", async () => {
    const unnamed = {
      ...contacts[0],
      id: "c2",
      first_name: "",
      last_name: "",
      emails: ["info@example.test"],
    } as DecryptedContact;
    const listed = [...contacts, unnamed];
    const other_tab = () =>
      Array.from(container.querySelectorAll("[role='tab']")).find((item) =>
        item.textContent?.startsWith("common.other_contacts"),
      )!;

    await render_list([], listed);
    await click(other_tab());
    expect(on_clear_selection).toHaveBeenCalledTimes(1);

    await render_list(["c2"], listed);

    const box = selection_bar()!.querySelector<HTMLInputElement>(
      "input[aria-label='common.deselect_all']",
    );

    expect(box).not.toBeNull();
    expect(box!.checked).toBe(true);

    await click(box!);
    expect(on_toggle_select_all).toHaveBeenCalledExactlyOnceWith(["c2"]);
  });

  it("turns off the email button when no selected contact has an address", async () => {
    const no_address = {
      ...contacts[0],
      id: "c2",
      emails: [""],
    } as DecryptedContact;
    const listed = [...contacts, no_address];
    const email_button = () =>
      selection_bar()!.querySelector<HTMLButtonElement>(
        "button[aria-label='common.send_email']",
      )!;

    await render_list(["c2"], listed);
    expect(email_button().disabled).toBe(true);

    await render_list(["c0", "c2"], listed);
    expect(email_button().disabled).toBe(false);
  });

  it("clears the selection from the close button", async () => {
    await render_list(["c0", "c1"]);

    await click(
      selection_bar()!.querySelector(
        "button[aria-label='common.clear_selection']",
      )!,
    );

    expect(on_clear_selection).toHaveBeenCalledTimes(1);
  });

  it("reflects the saved auto-save setting in the menu", async () => {
    auto_save = true;
    await render_list();
    await open_menu();

    expect(auto_save_item()!.getAttribute("aria-checked")).toBe("true");
  });

  it("saves the auto-save setting from the menu", async () => {
    await render_list();
    await open_menu();

    expect(auto_save_item()!.getAttribute("aria-checked")).toBe("false");

    await click(auto_save_item()!);

    expect(update_preference).toHaveBeenCalledWith(
      "auto_save_recent_recipients",
      true,
      true,
    );
  });
});
