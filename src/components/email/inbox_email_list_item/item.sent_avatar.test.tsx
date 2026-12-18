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

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string) => key,
  }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));

const peer_pictures = vi.hoisted(() => new Map<string, string>());

vi.mock("@/hooks/use_peer_profile", () => ({
  use_peer_profile: (address: string | null) => {
    const picture = address ? peer_pictures.get(address) : undefined;

    return picture ? { profile_picture: picture } : null;
  },
}));

vi.mock("@/hooks/use_sidebar_aliases", () => ({
  get_alias_hash_by_address: () => null,
  subscribe_aliases: () => () => {},
}));

vi.mock("@/hooks/use_alias_delivery", () => ({
  normalize_alias_candidates: () => "",
  use_alias_row_info: () => ({
    delivery: null,
    custom_domain_label: null,
  }),
}));

type AvatarProps = { email?: string; image_url?: string; name?: string };

const avatar_calls = vi.hoisted(() => [] as AvatarProps[]);

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: (props: AvatarProps) => {
    avatar_calls.push(props);

    return <span />;
  },
}));

vi.mock("@/components/email/official_badge", () => ({
  OfficialBadge: () => null,
}));

vi.mock("@/components/ui/badge_chip", () => ({
  BadgeChip: () => null,
}));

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

const own_picture = "data:image/png;base64,b3du";

const sent_email = {
  id: "sent-1",
  item_type: "sent",
  sender_name: "Me",
  sender_email: "me@astermail.org",
  avatar_url: own_picture,
  recipient_names: ["Dana Recipient", "Eli Second"],
  recipient_addresses: ["dana@example.com", "eli@example.com"],
  subject: "Quarterly plan",
  preview: "preview",
  timestamp: "10:00",
  is_read: true,
  is_selected: false,
  folders: [],
  tags: [],
} as unknown as InboxEmail;

const received_email = {
  ...sent_email,
  id: "received-1",
  item_type: "received",
  sender_name: "Frank Sender",
  sender_email: "frank@example.com",
  avatar_url: "data:image/png;base64,ZnJhbms=",
  recipient_names: ["Me"],
  recipient_addresses: ["me@astermail.org"],
} as unknown as InboxEmail;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function render(email: InboxEmail, current_view: string): AvatarProps {
  avatar_calls.length = 0;
  act(() => {
    root!.render(
      <InboxEmailListItem
        current_view={current_view}
        density="comfortable"
        email={email}
        show_email_preview={true}
        show_profile_pictures={true}
        on_email_click={() => {}}
        on_toggle_select={() => {}}
      />,
    );
  });

  expect(avatar_calls.length).toBeGreaterThan(0);

  return avatar_calls[avatar_calls.length - 1];
}

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  peer_pictures.clear();
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
});

describe("InboxEmailListItem avatar for outgoing mail", () => {
  it("shows the first recipient, not my own picture, in Sent", () => {
    const avatar = render(sent_email, "sent");

    expect(avatar.email).toBe("dana@example.com");
    expect(avatar.image_url).not.toBe(own_picture);
    expect(avatar.image_url).toBeUndefined();
    expect(avatar.name).toBe("Dana Recipient");
  });

  it("uses the recipient's profile picture when one exists", () => {
    peer_pictures.set("dana@example.com", "data:image/png;base64,ZGFuYQ==");

    const avatar = render(sent_email, "sent");

    expect(avatar.email).toBe("dana@example.com");
    expect(avatar.image_url).toBe("data:image/png;base64,ZGFuYQ==");
  });

  it("shows the recipient in Drafts and Scheduled", () => {
    for (const [view, item_type] of [
      ["drafts", "draft"],
      ["scheduled", "scheduled"],
    ]) {
      const avatar = render(
        { ...sent_email, item_type } as InboxEmail,
        view,
      );

      expect(avatar.email).toBe("dana@example.com");
      expect(avatar.image_url).toBeUndefined();
    }
  });

  it("shows the recipient when my message leads a conversation row", () => {
    const avatar = render(sent_email, "inbox");

    expect(avatar.email).toBe("dana@example.com");
    expect(avatar.image_url).toBeUndefined();
    expect(avatar.name).toBe("Dana Recipient");
  });

  it("keeps the sender's avatar for received mail", () => {
    const avatar = render(received_email, "inbox");

    expect(avatar.email).toBe("frank@example.com");
    expect(avatar.image_url).toBe("data:image/png;base64,ZnJhbms=");
    expect(avatar.name).toBe("Frank Sender");
  });
});
