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
import type { ReactElement } from "react";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const list_contacts = vi.fn();
const get_contact_photo = vi.fn();

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { email: "me@astermail.org" } }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: { low_network_mode: false } }),
}));

vi.mock("@/hooks/use_peer_profile", () => ({
  use_peer_profile: () => null,
}));

vi.mock("@/hooks/use_favicon_src", () => ({
  use_favicon_src: () => "",
  use_favicon_look: () => null,
  store_favicon_if_api_url: () => undefined,
}));

vi.mock("@/services/api/contacts", () => ({
  list_contacts: (...args: unknown[]) => list_contacts(...args),
  decrypt_contacts: async (items: unknown[]) => items,
  get_contacts_encryption_key: async () => ({}),
}));

vi.mock("@/services/api/contact_photos", () => ({
  get_contact_photo: (...args: unknown[]) => get_contact_photo(...args),
  revoke_photo_blob_url: () => undefined,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_keys_ready: () => () => undefined,
  on_vault_cleared: () => () => undefined,
}));

const { ProfileAvatar } = await import("./profile_avatar");
const { clear_contact_photo_cache } =
  await import("@/services/contact_photo_cache");
const { emit_contacts_changed } = await import("@/hooks/mail_events");

const CONTACT_PHOTO = "data:image/png;base64,Q09OVEFDVA==";
const PROFILE_PICTURE = "https://example.com/profile.png";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

interface StoredContact {
  id: string;
  emails: string[];
  avatar_url?: string;
  updated_at: string;
}

let contacts: StoredContact[] = [];
let mounted: { root: Root; container: HTMLDivElement } | null = null;

function serve(): void {
  list_contacts.mockImplementation(async () => ({
    data: {
      items: contacts.map((contact) => ({ ...contact })),
      has_more: false,
      next_cursor: null,
    },
  }));
}

function render(element: ReactElement): HTMLDivElement {
  const container = document.createElement("div");

  document.body.appendChild(container);
  const root = createRoot(container);

  act(() => {
    root.render(element);
  });
  mounted = { root, container };

  return container;
}

function image_source(container: HTMLElement): string | null {
  return container.querySelector("img")?.getAttribute("src") ?? null;
}

async function shows(container: HTMLElement, src: string | null) {
  await vi.waitFor(
    async () => {
      await act(async () => {});
      expect(image_source(container)).toBe(src);
    },
    { timeout: 5000 },
  );
}

beforeEach(() => {
  clear_contact_photo_cache();
  list_contacts.mockReset();
  get_contact_photo.mockReset();
  contacts = [
    {
      id: "hello",
      emails: ["Hello@AsterMail.org", "hello@work.example"],
      avatar_url: CONTACT_PHOTO,
      updated_at: "2026-12-01T00:00:00Z",
    },
  ];
  serve();
});

afterEach(() => {
  vi.useRealTimers();
  if (!mounted) return;
  const { root, container } = mounted;

  act(() => {
    root.unmount();
  });
  container.remove();
  mounted = null;
});

describe("contact photo priority with the live contact index", () => {
  it("shows the contact photo instead of an official sender's profile picture", async () => {
    const container = render(
      <ProfileAvatar
        sender_authenticated
        email="hello@astermail.org"
        image_url={PROFILE_PICTURE}
        name="Aster"
      />,
    );

    await shows(container, CONTACT_PHOTO);
  });

  it("matches the address regardless of case and surrounding spaces", async () => {
    const container = render(
      <ProfileAvatar
        email="  HELLO@astermail.ORG "
        image_url={PROFILE_PICTURE}
        name="Aster"
      />,
    );

    await shows(container, CONTACT_PHOTO);
  });

  it("matches every address saved on the contact", async () => {
    const container = render(
      <ProfileAvatar
        email="hello@work.example"
        image_url={PROFILE_PICTURE}
        name="Work"
      />,
    );

    await shows(container, CONTACT_PHOTO);
  });

  it("does not apply the contact photo to a plus address of the contact", async () => {
    const container = render(
      <ProfileAvatar
        email="hello+news@astermail.org"
        image_url={PROFILE_PICTURE}
        name="Aster"
      />,
    );

    await vi.waitFor(() => expect(list_contacts).toHaveBeenCalled());
    await shows(container, PROFILE_PICTURE);
  });

  it("shows the contact photo for an outside sender with a profile picture", async () => {
    contacts.push({
      id: "outside",
      emails: ["friend@example.com"],
      avatar_url: CONTACT_PHOTO,
      updated_at: "2026-12-01T00:00:00Z",
    });

    const container = render(
      <ProfileAvatar
        use_domain_logo
        email="friend@example.com"
        image_url={PROFILE_PICTURE}
        name="Friend"
      />,
    );

    await shows(container, CONTACT_PHOTO);
  });

  it("falls back and refreshes without a reload when the photo changes or is removed", async () => {
    const container = render(
      <ProfileAvatar
        sender_authenticated
        email="hello@astermail.org"
        image_url={PROFILE_PICTURE}
        name="Aster"
      />,
    );

    await shows(container, CONTACT_PHOTO);

    const replaced = "data:image/png;base64,TkVX";

    contacts[0] = {
      ...contacts[0],
      avatar_url: replaced,
      updated_at: "2026-12-02T00:00:00Z",
    };
    act(() => {
      emit_contacts_changed();
    });
    await shows(container, replaced);

    contacts[0] = {
      ...contacts[0],
      avatar_url: undefined,
      updated_at: "2026-12-03T00:00:00Z",
    };
    get_contact_photo.mockResolvedValue({ data: null });
    act(() => {
      emit_contacts_changed();
    });
    await shows(container, PROFILE_PICTURE);
  });
});
