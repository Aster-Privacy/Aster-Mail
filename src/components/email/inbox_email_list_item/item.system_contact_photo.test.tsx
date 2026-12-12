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
import type { InboxEmail } from "@/types/email";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const state = vi.hoisted(() => ({
  contact_photos: new Map<string, string>(),
  avatar_emails: [] as string[],
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string) => key,
  }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));

vi.mock("@/hooks/use_peer_profile", () => ({
  use_peer_profile: () => null,
}));

vi.mock("@/hooks/use_contact_photo", () => ({
  use_contact_photo: (email: string | null | undefined) =>
    email
      ? (state.contact_photos.get(email.trim().toLowerCase()) ?? null)
      : null,
}));

vi.mock("@/hooks/use_sidebar_aliases", () => ({
  get_alias_hash_by_address: () => null,
  subscribe_aliases: () => () => {},
}));

vi.mock("@/hooks/use_alias_delivery", () => ({
  normalize_alias_candidates: () => "",
  use_alias_row_info: () => ({ delivery: null, custom_domain_label: null }),
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: (props: { email?: string }) => {
    state.avatar_emails.push(props.email ?? "");

    return <span data-testid="profile-avatar" />;
  },
}));

vi.mock("@/components/email/official_badge", () => ({
  OfficialBadge: () => null,
}));

vi.mock("@/components/ui/badge_chip", () => ({
  BadgeChip: () => null,
}));

vi.mock("@/lib/utils", async (import_original) => {
  const actual = await import_original<typeof import("@/lib/utils")>();

  return {
    ...actual,
    is_system_email: (source: { sender_email?: string }) =>
      source?.sender_email === "hello@astermail.org",
  };
});

vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  Tooltip: ({ children }: { children?: unknown }) => <>{children as never}</>,
  Checkbox: () => <span />,
}));

const { InboxEmailListItem } =
  await import("@/components/email/inbox_email_list_item/item");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const system_email = {
  id: "email-1",
  sender_name: "Aster Mail",
  sender_email: "hello@astermail.org",
  subject: "Welcome",
  preview: "preview",
  timestamp: "10:00",
  is_read: false,
  is_selected: false,
  folders: [],
  tags: [],
} as unknown as InboxEmail;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function render(target: InboxEmail): void {
  act(() => {
    root!.render(
      <InboxEmailListItem
        current_view="inbox"
        density="comfortable"
        email={target}
        on_email_click={() => {}}
        on_toggle_select={() => {}}
        show_email_preview={true}
        show_profile_pictures={true}
      />,
    );
  });
}

function shows_system_logo(): boolean {
  return container!.querySelector('img[alt="common.aster_mail"]') !== null;
}

beforeEach(() => {
  state.contact_photos.clear();
  state.avatar_emails.length = 0;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
});

describe("InboxEmailListItem saved contact photo for system senders", () => {
  it("keeps the Aster logo when no contact photo is saved", () => {
    render(system_email);

    expect(shows_system_logo()).toBe(true);
    expect(state.avatar_emails).toHaveLength(0);
  });

  it("hands the row to the avatar when a contact photo is saved", () => {
    state.contact_photos.set(
      "hello@astermail.org",
      "data:image/png;base64,AAAA",
    );
    render(system_email);

    expect(shows_system_logo()).toBe(false);
    expect(state.avatar_emails).toContain("hello@astermail.org");
  });
});
