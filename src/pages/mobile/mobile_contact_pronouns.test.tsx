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
import type { ContactFormData, DecryptedContact } from "@/types/contacts";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

import { ContactDetailView } from "./mobile_contact_detail_view";
import { ContactFormView } from "./mobile_contact_form_view";
import { use_mobile_contacts_state } from "./use_mobile_contacts_state";

import * as contacts_api from "@/services/api/contacts";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/utils/contact_group_membership", () => ({
  apply_server_group_membership: async (list: DecryptedContact[]) => list,
}));
vi.mock("@/contexts/external_link_context", () => ({
  use_external_link: () => ({ handle_external_link: () => {} }),
}));
vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));

const contact: DecryptedContact = {
  id: "c1",
  first_name: "Sam",
  last_name: "Rivera",
  emails: ["sam@example.com"],
  pronouns: "they/them",
  is_favorite: false,
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-01T00:00:00Z",
};

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

async function type_into(input: HTMLInputElement, value: string) {
  await act(async () => {
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )?.set?.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

type ContactsState = ReturnType<typeof use_mobile_contacts_state>;

describe("mobile contact pronouns", () => {
  let container: HTMLDivElement;
  let root: Root;
  let state: ContactsState;

  function Probe() {
    state = use_mobile_contacts_state(() => {});

    return null;
  }

  const render = async (element: React.ReactElement) => {
    await act(async () => {
      root.render(<MemoryRouter>{element}</MemoryRouter>);
    });
  };

  const render_form = async (
    form_data: ContactFormData,
    on_update_form: (key: string, value: string) => void,
  ) =>
    render(
      <ContactFormView
        reduce_motion
        contact={null}
        create_tab="basic"
        create_tabs={[{ id: "basic", label: "basic" }]}
        form_data={form_data}
        is_saving={false}
        on_back={() => {}}
        on_save={() => {}}
        on_set_tab={() => {}}
        on_update_entries={() => {}}
        on_update_form={on_update_form}
        on_update_social={() => {}}
        t={(key) => key}
      />,
    );

  const render_detail = async (value: DecryptedContact) =>
    render(
      <ContactDetailView
        reduce_motion
        contact={value}
        on_back={() => {}}
        on_compose={on_compose}
        on_copy={() => {}}
        on_delete={() => {}}
        on_edit={() => {}}
        on_toggle_favorite={() => {}}
      />,
    );

  const on_compose = vi.fn();

  const name_line = () =>
    Array.from(container.querySelectorAll("button")).find(
      (element) => element.textContent === "Sam Rivera",
    )!;

  it("starts an email from the address row", async () => {
    await render_detail({ ...contact, phone: "555 0100" });
    const labels = Array.from(container.querySelectorAll("button"), (el) =>
      el.getAttribute("aria-label"),
    );
    const send = container.querySelector<HTMLElement>(
      'button[aria-label="common.send_email"].h-8',
    );

    expect(labels).toContain("common.call");
    await act(async () => send!.click());
    expect(on_compose).toHaveBeenCalledWith("sam@example.com");
  });

  beforeEach(() => {
    vi.spyOn(contacts_api, "list_all_contacts").mockResolvedValue({
      data: [],
    } as never);
    vi.spyOn(contacts_api, "decrypt_contacts").mockResolvedValue([
      contact,
    ] as never);
    vi.spyOn(contacts_api, "list_contact_groups").mockResolvedValue({
      data: { groups: [] },
    } as never);
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
    vi.restoreAllMocks();
  });

  it("edits the value next to the name fields", async () => {
    const updates: [string, string][] = [];

    await render_form(
      {
        first_name: "Sam",
        last_name: "Rivera",
        emails: [],
        pronouns: "they/them",
      },
      (key, value) => updates.push([key, value]),
    );
    const input = container.querySelector<HTMLInputElement>(
      'input[placeholder="common.pronouns"]',
    )!;

    expect(input.value).toBe("they/them");
    expect(input.maxLength).toBe(200);
    await type_into(input, "she/her");
    expect(updates).toEqual([["pronouns", "she/her"]]);
  });

  it("shows the value as text under the name and hides a missing one", async () => {
    await render_detail({ ...contact, pronouns: "<b>they</b>" });
    expect(name_line().nextElementSibling?.textContent).toBe("<b>they</b>");
    expect(name_line().nextElementSibling?.children).toHaveLength(0);

    await render_detail({ ...contact, pronouns: undefined });
    expect(name_line().nextElementSibling).toBeNull();
  });

  it("keeps the value on a contact created here", async () => {
    vi.spyOn(contacts_api, "create_contact_encrypted").mockResolvedValue({
      data: { id: "new" },
    } as never);
    await render(<Probe />);
    await act(async () => state.handle_open_create());
    await act(async () => {
      state.update_form("first_name", "Kai");
      state.update_form("pronouns", " they/them ");
      state.update_entries({
        email_entries: [{ value: "kai@example.com", type: "home" }],
      });
    });
    await act(async () => state.handle_save());

    expect(state.contacts.find((entry) => entry.id === "new")?.pronouns).toBe(
      "they/them",
    );
  });

  it("clears the value on an edited contact", async () => {
    const update = vi
      .spyOn(contacts_api, "update_contact_encrypted")
      .mockResolvedValue({ data: { success: true } } as never);

    await render(<Probe />);
    await act(async () => state.handle_open_edit(contact));
    await act(async () => state.update_form("pronouns", "  "));
    await act(async () => state.handle_save());

    expect(update.mock.calls[0][1].pronouns).toBeUndefined();
    expect(
      state.contacts.find((entry) => entry.id === "c1")?.pronouns,
    ).toBeUndefined();
  });

  it("keeps a longer saved value when another field is edited", async () => {
    const long_value = "a".repeat(260);
    const update = vi
      .spyOn(contacts_api, "update_contact_encrypted")
      .mockResolvedValue({ data: { success: true } } as never);

    await render(<Probe />);
    await act(async () =>
      state.handle_open_edit({ ...contact, pronouns: long_value }),
    );
    await act(async () => state.update_form("company", "Acme"));
    await act(async () => state.handle_save());

    expect(update.mock.calls[0][1].company).toBe("Acme");
    expect(update.mock.calls[0][1].pronouns).toBe(long_value);
  });
});
