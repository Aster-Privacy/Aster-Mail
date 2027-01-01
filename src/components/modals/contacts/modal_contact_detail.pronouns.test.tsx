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

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { ModalContactDetail } from "./modal_contact_detail";

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/contexts/external_link_context", () => ({
  use_external_link: () => ({ handle_external_link: () => {} }),
}));
vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));
vi.mock("@/components/email/email_profile_trigger", () => ({
  EmailProfileTrigger: () => null,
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

describe("contact modal pronouns", () => {
  let container: HTMLDivElement;
  let root: Root;

  const render_detail = async (value: DecryptedContact) => {
    await act(async () => {
      root.render(
        <ModalContactDetail
          copied_field={null}
          full_name="Sam Rivera"
          on_back={() => {}}
          on_compose_email={() => {}}
          on_copy={() => {}}
          on_delete={() => {}}
          on_edit={() => {}}
          selected_contact={value}
          t={(key) => key}
        />,
      );
    });
  };

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
  });

  it("shows the value as text under the name", async () => {
    await render_detail({ ...contact, pronouns: "<b>they</b>" });
    const line =
      container.querySelector("h3")!.parentElement!.nextElementSibling!;

    expect(line.tagName).toBe("P");
    expect(line.textContent).toBe("<b>they</b>");
    expect(line.children).toHaveLength(0);
  });

  it("names the copy buttons and shows them on touch", async () => {
    await render_detail({ ...contact, phone: "+1 555 0100" });
    const buttons = container.querySelectorAll(
      'button[aria-label="common.copy_value"]',
    );

    expect(buttons).toHaveLength(2);
    buttons.forEach((button) => {
      expect(button.getAttribute("type")).toBe("button");
      expect(button.className).toContain("[@media(hover:none)]:opacity-100");
    });
  });

  it("shows nothing when the value is missing", async () => {
    await render_detail({ ...contact, pronouns: undefined });

    expect(
      container.querySelector("h3")!.parentElement!.nextElementSibling!.tagName,
    ).not.toBe("P");
  });
});
