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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import MobileContactsPage from "./mobile_contacts_page";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const probe = vi.hoisted(() => ({
  overrides: {} as Record<string, unknown>,
}));

vi.mock("./use_mobile_contacts_state", () => ({
  use_mobile_contacts_state: () => ({
    t: (key: string, params?: { count?: number; domain?: string }) =>
      [params?.count, key, params?.domain]
        .filter((part) => part !== undefined)
        .join(" "),
    pending_delete_contact: null,
    selected_contact: null,
    selected_ids: new Set<string>(),
    show_create: false,
    show_delete_confirm: true,
    show_discard_confirm: false,
    show_sync_confirm: false,
    ...probe.overrides,
  }),
}));
vi.mock("./mobile_contact_list", () => ({ MobileContactList: () => null }));
vi.mock("./mobile_contact_detail_view", () => ({
  ContactDetailView: () => null,
}));
vi.mock("./mobile_contact_form_view", () => ({ ContactFormView: () => null }));
vi.mock("@/components/email/inbox/inbox_confirmation_dialog", () => ({
  ConfirmModal: (props: { show: boolean; title: string }) =>
    props.show ? <div data-testid="dialog">{props.title}</div> : null,
}));

let container: HTMLDivElement;
let root: Root;

async function render_title() {
  await act(async () => {
    root.render(
      <MobileContactsPage on_compose={() => {}} on_open_drawer={() => {}} />,
    );
  });

  return container.querySelector('[data-testid="dialog"]')?.textContent;
}

beforeEach(() => {
  probe.overrides = {};
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("phone contact delete title", () => {
  it("names the contact in one translated sentence", async () => {
    probe.overrides = {
      pending_delete_contact: {
        id: "c1",
        first_name: "Ana",
        last_name: "Example",
        emails: ["ana@example.test"],
      },
    };

    expect(await render_title()).toBe(
      "settings.delete_domain_title Ana Example",
    );
  });

  it("falls back to a general word when the contact has no name", async () => {
    probe.overrides = {
      pending_delete_contact: {
        id: "c1",
        first_name: "",
        last_name: "",
        emails: [],
      },
    };

    expect(await render_title()).toBe(
      "settings.delete_domain_title mail.contact",
    );
  });

  it("names how many contacts are deleted", async () => {
    probe.overrides = { selected_ids: new Set(["c1", "c2", "c3"]) };

    expect(await render_title()).toBe(
      "settings.delete_domain_title 3 common.contact_count",
    );
  });
});
