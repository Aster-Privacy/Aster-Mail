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

describe("contact form pronouns", () => {
  let container: HTMLDivElement;
  let root: Root;
  let submitted: ContactFormData[] = [];

  const render_form = async (value?: DecryptedContact) => {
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
  };

  const field = () =>
    document.body.querySelector<HTMLInputElement>("#contact-pronouns")!;

  const submit = async () => {
    const button = Array.from(document.body.querySelectorAll("button")).find(
      (element) =>
        ["settings.save_changes", "common.add_contact"].some((key) =>
          element.textContent?.includes(key),
        ),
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

  it("shows a saved value with a label and a length limit", async () => {
    await render_form(contact);

    expect(field().value).toBe("they/them");
    expect(field().maxLength).toBe(200);
    expect(
      document.body.querySelector('label[for="contact-pronouns"]')?.textContent,
    ).toBe("common.pronouns");
  });

  it("submits an edited value without line breaks", async () => {
    await render_form(contact);
    await type_into(field(), "  she/her\u2028 ");
    await submit();

    expect(submitted).toHaveLength(1);
    expect(submitted[0].pronouns).toBe("she/her");
  });

  it("submits no value after the field is cleared", async () => {
    await render_form(contact);
    await type_into(field(), "");
    await submit();

    expect(submitted).toHaveLength(1);
    expect(submitted[0].pronouns).toBeUndefined();
  });

  it("stays optional for a contact without a value", async () => {
    await render_form({ ...contact, pronouns: undefined });
    expect(field().value).toBe("");
    await submit();

    expect(submitted).toHaveLength(1);
    expect(submitted[0].pronouns).toBeUndefined();
  });

  it("shortens a longer saved value only when the field is edited", async () => {
    const long_value = "a".repeat(260);

    await render_form({ ...contact, pronouns: long_value });
    await submit();
    await type_into(field(), `${long_value}b`);
    await submit();

    expect(submitted.map((data) => data.pronouns)).toEqual([
      long_value,
      "a".repeat(200),
    ]);
  });
});
