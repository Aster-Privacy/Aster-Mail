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

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ContactsContent } from "./contacts_content";

import * as contacts_api from "@/services/api/contacts";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

interface DialogProps {
  is_open: boolean;
  title: string;
  message: string;
  confirm_text: string;
  on_confirm: () => void;
  on_cancel: () => void;
}

const probe = vi.hoisted(() => ({
  select: (_contact: unknown) => {},
  add: () => {},
  delete_forever: (_contact: unknown) => {},
  empty_trash: () => {},
  added: 0,
  selected: null as unknown,
  dialogs: [] as unknown[],
  overrides: {} as Record<string, unknown>,
  has_unsaved_edits_ref: { current: false },
}));

vi.mock("@/components/common/hooks/use_contacts_state", () => ({
  use_contacts_state: () => {
    const [selected_contact, set_selected_contact] = useState<unknown>(null);

    probe.selected = selected_contact;

    return {
      t: (key: string, params?: { count?: number; domain?: string }) =>
        [params?.count, key, params?.domain]
          .filter((part) => part !== undefined)
          .join(" "),
      set_search_query: () => {},
      has_unsaved_edits_ref: probe.has_unsaved_edits_ref,
      handle_add_click: () => {
        probe.added += 1;
        set_selected_contact(null);
      },
      handle_cancel_create: () => {},
      set_contact_to_delete: () => {},
      set_is_bulk_deleting: () => {},
      is_creating_new: false,
      contact_to_delete: null,
      is_bulk_deleting: false,
      selected_ids: new Set<string>(),
      show_history: false,
      set_show_history: () => {},
      selected_contact,
      set_selected_contact,
      ...probe.overrides,
    };
  },
}));

vi.mock("@/components/common/contacts/contact_list", () => ({
  ContactList: (props: {
    set_selected_contact: (c: unknown) => void;
    on_add_click: () => void;
    on_delete_forever: (c: unknown) => void;
    on_empty_trash: () => void;
  }) => {
    probe.select = props.set_selected_contact;
    probe.add = props.on_add_click;
    probe.delete_forever = props.on_delete_forever;
    probe.empty_trash = props.on_empty_trash;

    return null;
  },
}));

vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: (props: DialogProps) => {
    if (props.is_open) probe.dialogs.push(props);

    return props.is_open ? <div data-testid="dialog">{props.title}</div> : null;
  },
}));

vi.mock("@/components/compose/compose_modal", () => ({
  ComposeModal: () => null,
}));
vi.mock("@/components/contacts", () => ({ ContactForm: () => null }));
vi.mock("@/components/contacts/contact_import_modal", () => ({
  ContactImportModal: () => null,
}));
vi.mock("@/components/common/contacts/use_contact_list_resize", () => ({
  use_contact_list_resize: () => ({ width: 320 }),
}));
vi.mock("@/components/common/contacts/contact_avatar", () => ({
  ContactAvatar: () => null,
}));
vi.mock("@/components/common/encryption_info_dropdown", () => ({
  EncryptionInfoDropdown: () => null,
}));
vi.mock("@/hooks/use_search", () => ({ prewarm_search_index: () => {} }));
vi.mock("@/hooks/use_page_search", () => ({ use_page_search: () => "" }));
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: null, has_keys: false }),
  use_auth_safe: () => ({ user: null, has_keys: false }),
}));
vi.mock("@/contexts/preferences_context", async (original) => ({
  ...(await original<object>()),
  use_preferences: () => ({ preferences: {} }),
}));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

function make_contact(id: string, first_name: string): DecryptedContact {
  return {
    id,
    first_name,
    last_name: "Example",
    emails: [`${id}@example.test`],
    is_favorite: false,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  };
}

const ana = make_contact("c1", "Ana");
const bruno = make_contact("c2", "Bruno");

let container: HTMLDivElement;
let root: Root;

async function render() {
  await act(async () => {
    root.render(
      <MemoryRouter>
        <ContactsContent />
      </MemoryRouter>,
    );
  });
}

async function choose(contact: DecryptedContact | null) {
  await act(async () => probe.select(contact));
}

async function add_contact() {
  await act(async () => probe.add());
}

async function click_button(label: string) {
  const target = Array.from(container.querySelectorAll("button")).find(
    (button) => button.textContent === label,
  )!;

  await act(async () => target.click());
}

async function press_back() {
  const back = container.querySelector<HTMLElement>(
    '[data-testid="contact_detail_back"]',
  )!;

  await act(async () => back.click());
}

async function start_edit() {
  await click_button("common.edit");
}

function first_name_input() {
  return container.querySelector<HTMLInputElement>(
    'input[placeholder="common.first_name_placeholder"]',
  );
}

async function press_escape(target: HTMLElement = first_name_input()!) {
  const event = new KeyboardEvent("keydown", {
    key: "Escape",
    bubbles: true,
    cancelable: true,
  });

  await act(async () => {
    target.dispatchEvent(event);
  });

  return event;
}

function tab_close_is_held() {
  const event = new Event("beforeunload", { cancelable: true });

  window.dispatchEvent(event);

  return event.defaultPrevented;
}

async function type_first_name(value: string) {
  const input = first_name_input()!;

  await act(async () => {
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )!.set!.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function last_dialog() {
  return probe.dialogs[probe.dialogs.length - 1] as DialogProps;
}

function dialog_is_open() {
  return container.querySelector('[data-testid="dialog"]') !== null;
}

beforeEach(() => {
  probe.dialogs = [];
  probe.added = 0;
  probe.overrides = {};
  probe.has_unsaved_edits_ref.current = false;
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

describe("contacts with an edit in progress", () => {
  it("asks before another contact replaces changed details", async () => {
    await render();
    await choose(ana);
    await start_edit();
    await type_first_name("Anna");
    await choose(bruno);

    expect(probe.selected).toBe(ana);
    expect(dialog_is_open()).toBe(true);
    expect(last_dialog().message).toBe("common.unsaved_changes_body");

    await act(async () => last_dialog().on_confirm());

    expect(probe.selected).toBe(bruno);
    expect(dialog_is_open()).toBe(false);
  });

  it("asks before a new contact replaces changed details", async () => {
    await render();
    await choose(ana);
    await start_edit();
    await type_first_name("Anna");
    await add_contact();

    expect(probe.added).toBe(0);
    expect(probe.selected).toBe(ana);
    expect(dialog_is_open()).toBe(true);
    expect(last_dialog().message).toBe("common.unsaved_changes_body");

    await act(async () => last_dialog().on_cancel());

    expect(probe.added).toBe(0);
    expect(probe.selected).toBe(ana);
    expect(dialog_is_open()).toBe(false);

    await add_contact();
    await act(async () => last_dialog().on_confirm());

    expect(probe.added).toBe(1);
    expect(probe.selected).toBeNull();
    expect(dialog_is_open()).toBe(false);
  });

  it("starts a new contact at once when nothing was changed", async () => {
    await render();
    await choose(ana);
    await start_edit();
    await add_contact();

    expect(probe.added).toBe(1);
    expect(dialog_is_open()).toBe(false);
  });

  it("keeps the changed details open when the same row is clicked again", async () => {
    await render();
    await choose(ana);
    await start_edit();
    await type_first_name("Anna");
    await choose(null);

    expect(probe.selected).toBe(ana);
    expect(dialog_is_open()).toBe(false);
  });

  it("switches at once when nothing was changed", async () => {
    await render();
    await choose(ana);
    await start_edit();
    await choose(bruno);

    expect(probe.selected).toBe(bruno);
    expect(dialog_is_open()).toBe(false);
  });

  it("asks before Escape throws away changed details", async () => {
    await render();
    await choose(ana);
    await start_edit();
    await type_first_name("Anna");
    await press_escape();

    expect(first_name_input()?.value).toBe("Anna");
    expect(dialog_is_open()).toBe(true);
    expect(last_dialog().message).toBe("common.unsaved_changes_body");

    await act(async () => last_dialog().on_cancel());

    expect(first_name_input()?.value).toBe("Anna");
    expect(dialog_is_open()).toBe(false);

    await press_escape();
    await act(async () => last_dialog().on_confirm());

    expect(first_name_input()).toBeNull();
    expect(dialog_is_open()).toBe(false);
    expect(probe.selected).toBe(ana);
  });

  it("asks on Escape when focus has left the changed details", async () => {
    await render();
    await choose(ana);
    await start_edit();
    await type_first_name("Anna");

    const event = await press_escape(document.body);

    expect(event.defaultPrevented).toBe(true);
    expect(first_name_input()?.value).toBe("Anna");
    expect(dialog_is_open()).toBe(true);
    expect(last_dialog().message).toBe("common.unsaved_changes_body");
    expect(probe.has_unsaved_edits_ref.current).toBe(true);
  });

  it("leaves Escape outside the editor alone when nothing was changed", async () => {
    await render();
    await choose(ana);
    await start_edit();

    const event = await press_escape(document.body);

    expect(event.defaultPrevented).toBe(false);
    expect(dialog_is_open()).toBe(false);
  });

  it("asks before Cancel throws away changed details", async () => {
    await render();
    await choose(ana);
    await start_edit();
    await type_first_name("Anna");
    await click_button("common.cancel");

    expect(first_name_input()?.value).toBe("Anna");
    expect(dialog_is_open()).toBe(true);
  });

  it("closes the editor at once on Escape when nothing was changed", async () => {
    await render();
    await choose(ana);
    await start_edit();
    await press_escape();

    expect(first_name_input()).toBeNull();
    expect(dialog_is_open()).toBe(false);
  });

  it("holds the tab open only while details are changed", async () => {
    await render();
    await choose(ana);
    await start_edit();

    expect(tab_close_is_held()).toBe(false);

    await type_first_name("Anna");

    expect(tab_close_is_held()).toBe(true);
  });
});

describe("contacts trash", () => {
  it("asks before it deletes a contact for good", async () => {
    const handle_delete_forever = vi.fn();

    probe.overrides = { handle_delete_forever };
    await render();
    await act(async () => probe.delete_forever(ana));

    expect(handle_delete_forever).not.toHaveBeenCalled();
    expect(last_dialog().title).toBe(
      "settings.delete_domain_title Ana Example",
    );

    await act(async () => last_dialog().on_cancel());

    expect(dialog_is_open()).toBe(false);
    expect(handle_delete_forever).not.toHaveBeenCalled();

    await act(async () => probe.delete_forever(ana));
    await act(async () => last_dialog().on_confirm());

    expect(handle_delete_forever).toHaveBeenCalledExactlyOnceWith(ana);
    expect(dialog_is_open()).toBe(false);
  });

  it("asks before it empties the trash", async () => {
    const handle_empty_trash = vi.fn();

    probe.overrides = { handle_empty_trash };
    await render();
    await act(async () => probe.empty_trash());

    expect(handle_empty_trash).not.toHaveBeenCalled();
    expect(last_dialog().message).toBe("mail.empty_trash_confirmation");

    await act(async () => last_dialog().on_cancel());

    expect(dialog_is_open()).toBe(false);
    expect(handle_empty_trash).not.toHaveBeenCalled();

    await act(async () => probe.empty_trash());
    await act(async () => last_dialog().on_confirm());

    expect(handle_empty_trash).toHaveBeenCalledTimes(1);
    expect(dialog_is_open()).toBe(false);
  });
});

describe("contact delete dialogs", () => {
  it("names the contact and says how long Trash keeps it", async () => {
    probe.overrides = { contact_to_delete: ana };
    await render();

    expect(last_dialog().title).toBe(
      "settings.delete_domain_title Ana Example",
    );
    expect(last_dialog().message).toBe("common.contacts_in_trash_notice");
  });

  it("names how many contacts move to Trash", async () => {
    probe.overrides = {
      is_bulk_deleting: true,
      selected_ids: new Set(["c1", "c2"]),
    };
    await render();

    expect(last_dialog().title).toBe(
      "settings.delete_domain_title 2 common.contact_count",
    );
    expect(last_dialog().message).toBe("common.contacts_in_trash_notice");
    expect(last_dialog().confirm_text).toBe("common.delete");
  });

  it("goes back to the list from an open contact", async () => {
    await render();
    await choose(ana);
    expect(probe.selected).toBe(ana);

    await press_back();

    expect(probe.selected).toBeNull();
  });

  it("goes back at once from an empty new contact", async () => {
    const cancel_create = vi.fn();

    probe.overrides = {
      is_creating_new: true,
      handle_cancel_create: cancel_create,
    };
    await render();
    await press_back();

    expect(cancel_create).toHaveBeenCalledTimes(1);
    expect(dialog_is_open()).toBe(false);
  });

  it("asks before going back throws away a new contact's details", async () => {
    const cancel_create = vi.fn();

    probe.overrides = {
      is_creating_new: true,
      handle_cancel_create: cancel_create,
    };
    await render();
    await type_first_name("Zoe");
    await press_back();

    expect(cancel_create).not.toHaveBeenCalled();
    expect(last_dialog().title).toBe("common.discard_changes_title");

    await act(async () => last_dialog().on_confirm());

    expect(cancel_create).toHaveBeenCalledTimes(1);
  });

  it("gives the whole screen to an open contact on a phone", () => {
    const styles = readFileSync(
      resolve(process.cwd(), "src/styles/globals.css"),
      "utf8",
    ).replace(/\r\n/g, "\n");

    expect(styles).toMatch(
      /@media \(max-width: 767px\) \{\s*\.contact_list_pane:not\(\[data-full\]\) \{\s*display: none;/,
    );
  });
});
