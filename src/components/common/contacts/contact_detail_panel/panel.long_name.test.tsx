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
import { MemoryRouter } from "react-router-dom";

import { ContactPgpKeyRow } from "./fields";
import { ContactDetailPanel } from "./panel";

import * as contacts_api from "@/services/api/contacts";
import * as keys_api from "@/services/api/keys";
import { show_toast } from "@/components/toast/simple_toast";

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ has_keys: false }),
  use_auth_safe: () => ({ has_keys: false }),
}));

vi.mock("@/components/common/contacts/contact_avatar", () => ({
  ContactAvatar: () => null,
}));

vi.mock("@/components/common/encryption_info_dropdown", () => ({
  EncryptionInfoDropdown: () => null,
}));

const CHARACTER_PX = 10;
const noop = () => {};
const observers = new Map<ResizeObserverCallback, Set<Element>>();
let available_px = 100;
let container: HTMLDivElement;
let root: Root;

class FakeResizeObserver {
  constructor(private readonly callback: ResizeObserverCallback) {
    observers.set(callback, new Set());
  }

  observe(element: Element) {
    observers.get(this.callback)?.add(element);
  }

  unobserve(element: Element) {
    observers.get(this.callback)?.delete(element);
  }

  disconnect() {
    observers.delete(this.callback);
  }
}

const person = (id: string, first_name: string) =>
  ({
    id,
    first_name,
    last_name: "",
    emails: ["person@example.test"],
    is_favorite: false,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  }) as DecryptedContact;

const on_copy = vi.fn();

const show = async (contact: DecryptedContact) => {
  await act(async () => {
    root.render(
      <MemoryRouter>
        <ContactDetailPanel
          is_creating_new={false}
          on_compose_email={noop}
          on_copy={on_copy}
          on_delete_request={noop}
          on_edit={noop}
          on_inline_save={noop}
          on_search_mail={noop}
          on_toggle_favorite={noop}
          selected_contact={contact}
          set_show_history={noop}
          show_history={false}
          t={((key: string) => key) as never}
        />
      </MemoryRouter>,
    );
  });
};

const resize_to = async (width: number) => {
  available_px = width;
  await act(async () => {
    for (const callback of [...observers.keys()]) {
      callback([], {} as ResizeObserver);
    }
  });
};

const heading = () => container.querySelector("h2")!;
const toggle = () => heading().querySelector("button");

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("ResizeObserver", FakeResizeObserver);
  observers.clear();
  available_px = 100;
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockImplementation(
    () => available_px,
  );
  vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockImplementation(
    function (this: HTMLElement) {
      const natural_px = (this.textContent ?? "").length * CHARACTER_PX;
      const wraps =
        this.style.whiteSpace !== "nowrap" &&
        !this.classList.contains("truncate");

      return wraps ? available_px : Math.max(natural_px, available_px);
    },
  );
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
  vi.unstubAllGlobals();
});

describe("contact name in the detail panel", () => {
  it("expands and collapses a name that is cut off", async () => {
    await show(person("c1", "Bella Lamarina Example"));

    expect(toggle()?.type).toBe("button");
    expect(toggle()?.getAttribute("aria-expanded")).toBe("false");
    expect(toggle()?.textContent).toBe("Bella Lamarina Example");
    expect(heading().querySelector(".truncate")).not.toBeNull();

    await act(async () => toggle()!.click());
    expect(toggle()?.getAttribute("aria-expanded")).toBe("true");
    expect(heading().querySelector(".truncate")).toBeNull();

    await act(async () => toggle()!.click());
    expect(toggle()?.getAttribute("aria-expanded")).toBe("false");
    expect(heading().querySelector(".truncate")).not.toBeNull();
  });

  it("keeps focus on the name while it toggles", async () => {
    await show(person("c1", "Bella Lamarina Example"));
    const button = toggle()!;

    button.focus();
    await act(async () => button.click());

    expect(document.activeElement).toBe(toggle());
  });

  it("copies the name on click without a toggle when it fits", async () => {
    await show(person("c1", "Bella"));

    expect(toggle()?.hasAttribute("aria-expanded")).toBe(false);
    expect(heading().textContent).toBe("Bella");

    on_copy.mockClear();
    await act(async () => toggle()!.click());
    expect(on_copy).toHaveBeenCalledOnce();
    expect(on_copy.mock.calls[0][0]).toBe("Bella");
  });

  it("leaves the copied message to the copy handler", async () => {
    vi.mocked(show_toast).mockClear();
    await show(person("c1", "Bella"));
    await act(async () => toggle()!.click());

    vi.spyOn(keys_api, "discover_contact_key").mockResolvedValue({
      data: { found: true, public_key: "PUBLIC KEY" },
    } as never);
    on_copy.mockClear();
    await act(async () => {
      root.render(
        <ContactPgpKeyRow
          email="person@example.test"
          on_copy={on_copy}
          t={((key: string) => key) as never}
        />,
      );
    });
    const copy_key = Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent?.includes("settings.copy_public_key"),
    );

    await act(async () => copy_key!.click());

    expect(on_copy).toHaveBeenCalledOnce();
    expect(on_copy.mock.calls[0][0]).toBe("PUBLIC KEY");
    expect(show_toast).not.toHaveBeenCalled();
  });

  it("breaks a long name that has no spaces", async () => {
    await show(person("c1", "a".repeat(120)));
    await act(async () => toggle()!.click());

    expect(heading().innerHTML).toContain("[overflow-wrap:anywhere]");
  });

  it("follows the panel width", async () => {
    await show(person("c1", "Bella Lamarina Example"));
    await act(async () => toggle()!.click());

    await resize_to(400);
    expect(toggle()?.hasAttribute("aria-expanded")).toBe(false);

    await resize_to(100);
    expect(toggle()?.getAttribute("aria-expanded")).toBe("false");
  });

  it("starts collapsed for the next contact", async () => {
    await show(person("c1", "Bella Lamarina Example"));
    await act(async () => toggle()!.click());
    await show(person("c2", "Clara Montenegro Example"));

    expect(toggle()?.getAttribute("aria-expanded")).toBe("false");
  });
});
