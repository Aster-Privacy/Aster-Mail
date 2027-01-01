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

import { ContactForm } from "./contact_form";

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: { low_network_mode: true } }),
}));

vi.mock("@/components/common/contacts/contact_avatar", () => ({
  ContactAvatar: () => null,
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const phone_only: DecryptedContact = {
  id: "c1",
  first_name: "",
  last_name: "",
  emails: [],
  phone: "555 0100",
  is_favorite: false,
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-01T00:00:00Z",
};

describe("contact form without an email", () => {
  let container: HTMLDivElement;
  let root: Root;
  let submitted: ContactFormData[] = [];

  const save = async (value: DecryptedContact, edit?: () => Promise<void>) => {
    await act(async () => {
      root.render(
        <ContactForm
          is_open
          contact={value}
          is_loading={false}
          on_close={() => {}}
          on_submit={async (data) => {
            submitted.push(data);
          }}
        />,
      );
    });
    await edit?.();
    const button = Array.from(document.body.querySelectorAll("button")).find(
      (element) => element.textContent?.includes("settings.save_changes"),
    )!;

    await act(async () => {
      button.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
  };

  beforeEach(() => {
    submitted = [];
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

  it("saves a contact that has only a phone number", async () => {
    await save(phone_only);

    expect(submitted).toHaveLength(1);
    expect(submitted[0].phone).toBe("555 0100");
    expect(submitted[0].emails).toEqual([]);
  });

  it("does not save after the only phone number is cleared", async () => {
    await save(
      {
        ...phone_only,
        phone_entries: [{ value: "555 0100", type: "mobile" }],
      },
      async () => {
        const tab = Array.from(document.body.querySelectorAll("button")).find(
          (element) => element.textContent?.includes("common.details"),
        )!;

        await act(async () => {
          tab.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });
        const input =
          document.body.querySelector<HTMLInputElement>('input[type="tel"]')!;

        await act(async () => {
          Object.getOwnPropertyDescriptor(
            HTMLInputElement.prototype,
            "value",
          )?.set?.call(input, "");
          input.dispatchEvent(new Event("input", { bubbles: true }));
        });
      },
    );

    expect(submitted).toHaveLength(0);
  });

  it("saves a contact that never had a name, email, or phone number", async () => {
    await save({ ...phone_only, phone: "", company: "Aster" });

    expect(submitted).toHaveLength(1);
  });
});
