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

vi.mock("@/hooks/use_peer_profile", () => ({
  use_peer_profile: () => null,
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

vi.mock("@/services/contact_email_index", async (import_original) => ({
  ...(await import_original<typeof import("@/services/contact_email_index")>()),
  ensure_contact_email_index: async () => new Map(),
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => <span />,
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
const { clear_sender_trust_context, set_trust_contacts } =
  await import("@/lib/sender_trust_store");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const sent_email = {
  id: "sent-1",
  item_type: "sent",
  sender_name: "Me",
  sender_email: "me@astermail.org",
  recipient_names: ["hello@astermail.org", "info@example.com"],
  recipient_addresses: ["hello@astermail.org", "info@example.com"],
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
  recipient_names: ["me@astermail.org"],
  recipient_addresses: ["me@astermail.org"],
} as unknown as InboxEmail;

let root: Root;
let container: HTMLDivElement;

function render(email: InboxEmail, current_view: string): void {
  act(() => {
    root.render(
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
}

function name_with_title(title: string): string | null | undefined {
  return container.querySelector(`[title="${title}"]`)?.textContent;
}

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  clear_sender_trust_context();
  container.remove();
});

describe("InboxEmailListItem contact names", () => {
  it("shows the saved name or the full address in every outgoing view", () => {
    set_trust_contacts([
      { name: "Aster Support", emails: ["hello@astermail.org"] },
    ]);

    for (const [view, item_type] of [
      ["sent", "sent"],
      ["drafts", "draft"],
      ["scheduled", "scheduled"],
    ]) {
      render({ ...sent_email, item_type } as InboxEmail, view);
      expect(container.textContent).toContain(
        "mail.to: Aster Support, info@example.com",
      );
    }
  });

  it("follows a contact that is added, renamed and deleted", () => {
    render(sent_email, "sent");
    expect(container.textContent).toContain("mail.to: hello@astermail.org");

    act(() =>
      set_trust_contacts([{ name: "Hello", emails: ["hello@astermail.org"] }]),
    );
    expect(container.textContent).toContain("mail.to: Hello, info");

    act(() =>
      set_trust_contacts([
        { name: "Aster Support", emails: ["hello@astermail.org"] },
      ]),
    );
    expect(container.textContent).toContain("mail.to: Aster Support, info");

    act(() => set_trust_contacts([]));
    expect(container.textContent).toContain("mail.to: hello@astermail.org");
  });

  it("shows the full addresses on hover", () => {
    render(sent_email, "sent");
    expect(name_with_title("hello@astermail.org, info@example.com")).toContain(
      "mail.to:",
    );

    render(received_email, "inbox");
    expect(name_with_title("frank@example.com")).toBe("Frank Sender");
  });

  it("shows the saved name for sent mail in search results", () => {
    set_trust_contacts([
      { name: "Aster Support", emails: ["hello@astermail.org"] },
    ]);

    render(
      {
        ...sent_email,
        is_outgoing: true,
        sender_name: "hello@astermail.org",
        sender_email: "hello@astermail.org",
        recipient_names: undefined,
        recipient_addresses: undefined,
      } as unknown as InboxEmail,
      "search",
    );
    expect(name_with_title("hello@astermail.org")).toBe("Aster Support");
  });

  it("uses the saved name of a sender in the inbox by exact address", () => {
    set_trust_contacts([{ name: "Frankie", emails: ["frank@example.com"] }]);

    render(received_email, "inbox");
    expect(name_with_title("frank@example.com")).toBe("Frankie");

    render(
      { ...received_email, sender_email: "frank@evil.example" } as InboxEmail,
      "inbox",
    );
    expect(name_with_title("frank@evil.example")).toBe("Frank Sender");
  });
});
