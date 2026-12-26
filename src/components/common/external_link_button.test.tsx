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

const h = vi.hoisted(() => ({
  lockdown: false,
  open_external: vi.fn(),
}));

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
vi.mock("@/contexts/preferences_context", async (load_original) => ({
  ...(await load_original<
    typeof import("@/contexts/preferences_context")
  >()),
  use_preferences: () => ({
    preferences: { external_link_warning_dismissed: true },
    update_preference: vi.fn(),
  }),
}));
vi.mock("@/services/lockdown_store", async (load_original) => ({
  ...(await load_original<typeof import("@/services/lockdown_store")>()),
  is_any_lockdown_active: () => h.lockdown,
}));
vi.mock("@/utils/open_link", () => ({ open_external: h.open_external }));
vi.mock("@/components/modals/external_link_warning_modal", () => ({
  ExternalLinkWarningModal: ({
    is_open,
    on_confirm,
  }: {
    is_open: boolean;
    on_confirm: () => void;
  }) =>
    is_open ? (
      <button data-testid="link_warning" type="button" onClick={on_confirm} />
    ) : null,
}));

const { ExternalLinkProvider } =
  await import("@/contexts/external_link_context");
const { ExternalLinkButton } = await import("./external_link_button");
const { PgpPasswordProtectedMessage } =
  await import("@/components/email/pgp_password_prompt");
const { encode_password_protected_body } = await import("@/utils/email_crypto");
const { ContactDetailPanel } =
  await import("@/components/common/contacts/contact_detail_panel/panel");
const contacts_api = await import("@/services/api/contacts");
const { release_lockdown_hold, start_lockdown_hold } =
  await import("@/services/lockdown_pending");

const LINK_URL = "https://files.example.test/view?id=1";
const noop = () => {};

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  (
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  h.lockdown = false;
  h.open_external.mockClear();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => {
    release_lockdown_hold();
    root.unmount();
  });
  container.remove();
  vi.restoreAllMocks();
});

async function render(node: React.ReactNode, with_provider = true) {
  await act(async () => {
    root.render(
      <MemoryRouter>
        {with_provider ? (
          <ExternalLinkProvider>{node}</ExternalLinkProvider>
        ) : (
          node
        )}
      </MemoryRouter>,
    );
  });
}

function locked_message() {
  return (
    <PgpPasswordProtectedMessage
      body={encode_password_protected_body(
        "block",
        `<p>Open the message</p><a href="${LINK_URL}">View</a>`,
      )}
      on_decrypted={noop}
    />
  );
}

function link(): HTMLButtonElement {
  return container.querySelector<HTMLButtonElement>('[role="link"]')!;
}

function warning() {
  return container.querySelector<HTMLButtonElement>(
    '[data-testid="link_warning"]',
  );
}

async function press(type: "click" | "auxclick", button = 0) {
  await act(async () => {
    link().dispatchEvent(
      new MouseEvent(type, { bubbles: true, cancelable: true, button }),
    );
  });
}

describe("link beside a locked message", () => {
  it.each([
    ["click", 0],
    ["auxclick", 1],
  ] as const)("goes through the link check on %s", async (type, button) => {
    await render(locked_message());

    expect(link().textContent).toBe(LINK_URL);
    expect(container.querySelector("a[href]")).toBeNull();
    await press(type, button);

    expect(h.open_external).toHaveBeenCalledTimes(1);
    expect(h.open_external).toHaveBeenCalledWith(LINK_URL);
  });

  it("is a native focusable button, so the keyboard uses the same check", async () => {
    await render(locked_message());
    link().focus();

    expect(document.activeElement).toBe(link());
    expect(link().tagName).toBe("BUTTON");
    expect(link().type).toBe("button");
    expect(link().tabIndex).toBe(0);
  });

  it("does nothing on a right click", async () => {
    await render(locked_message());
    await press("auxclick", 2);

    expect(h.open_external).not.toHaveBeenCalled();
    expect(warning()).toBeNull();
  });

  it.each([
    ["click", 0],
    ["auxclick", 1],
  ] as const)("stays closed under lockdown on %s", async (type, button) => {
    h.lockdown = true;
    await render(locked_message());
    await press(type, button);

    expect(warning()).not.toBeNull();
    await act(async () => warning()!.click());
    expect(h.open_external).not.toHaveBeenCalled();
  });

  it("stays closed when no link check is mounted", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);

    await render(locked_message(), false);
    await press("click");

    expect(open).not.toHaveBeenCalled();
    expect(h.open_external).not.toHaveBeenCalled();
  });
});

describe("links while the account setting is unknown", () => {
  it("asks first, then opens once the setting is known to be off", async () => {
    await render(<ExternalLinkButton url={LINK_URL}>link</ExternalLinkButton>);
    act(() => start_lockdown_hold("account-a"));
    await press("click");

    expect(warning()).not.toBeNull();
    await act(async () => warning()!.click());
    expect(h.open_external).not.toHaveBeenCalled();

    await act(async () => release_lockdown_hold());
    expect(h.open_external).toHaveBeenCalledTimes(1);
  });

  it("stays closed when the setting turns out to be on", async () => {
    await render(<ExternalLinkButton url={LINK_URL}>link</ExternalLinkButton>);
    act(() => start_lockdown_hold("account-a"));
    await press("click");
    await act(async () => warning()!.click());

    h.lockdown = true;
    await act(async () => release_lockdown_hold());

    expect(h.open_external).not.toHaveBeenCalled();
    expect(warning()).not.toBeNull();
  });
});

describe("contact website", () => {
  it("goes through the link check and keeps mail links as they are", async () => {
    vi.spyOn(contacts_api, "list_contact_groups").mockResolvedValue({
      data: { groups: [] },
    } as never);
    await render(
      <ContactDetailPanel
        is_creating_new={false}
        on_compose_email={noop}
        on_copy={noop}
        on_delete_request={noop}
        on_edit={noop}
        on_search_mail={noop}
        on_toggle_favorite={noop}
        selected_contact={
          {
            id: "c1",
            first_name: "Ana",
            last_name: "Exemplo",
            emails: ["ana@example.test"],
            websites: [{ value: LINK_URL, type: "home" }],
            is_favorite: false,
            created_at: "2026-01-01T00:00:00Z",
            updated_at: "2026-01-01T00:00:00Z",
          } as unknown as DecryptedContact
        }
        set_show_history={noop}
        show_history={false}
        t={((key: string) => key) as never}
      />,
    );

    expect(container.querySelector('a[href^="http"]')).toBeNull();
    await press("click");
    expect(h.open_external).toHaveBeenCalledWith(LINK_URL);
  });
});
