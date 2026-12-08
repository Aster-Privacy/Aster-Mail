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
import type { MailItem } from "@/services/api/mail";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const h = vi.hoisted(() => ({ emit_refresh_requested: vi.fn() }));

vi.mock("@/hooks/mail_events", async (import_original) => ({
  ...(await import_original<typeof import("@/hooks/mail_events")>()),
  emit_refresh_requested: h.emit_refresh_requested,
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

vi.mock("@/hooks/use_sidebar_aliases", () => ({
  get_alias_hash_by_address: () => null,
  subscribe_aliases: () => () => {},
}));

vi.mock("@/hooks/use_alias_delivery", () => ({
  normalize_alias_candidates: () => "",
  use_alias_row_info: () => ({ delivery: null, custom_domain_label: null }),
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
const { mail_to_email } = await import("@/hooks/email_list_helpers/mapping");
const { reset_unavailable_retries } =
  await import("@/components/email/use_unavailable_retry");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const FORMAT = { date_format: "MM/DD/YYYY", time_format: "24h" } as never;

function list_item(overrides: Partial<MailItem>): MailItem {
  return {
    id: "old-1",
    encrypted_envelope: "",
    envelope_nonce: "nonce-1",
    created_at: "2019-03-01T10:00:00Z",
    message_ts: "2019-03-01T10:00:00Z",
    item_type: "received",
    is_read: true,
    ...overrides,
  } as unknown as MailItem;
}

function loaded_email(id: string): InboxEmail {
  return {
    id,
    sender_name: "Sender",
    sender_email: "sender@example.com",
    subject: "Quarterly report",
    preview: "preview",
    timestamp: "10:00",
    is_read: true,
    is_selected: false,
  } as unknown as InboxEmail;
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function render(email: InboxEmail): void {
  act(() => {
    root!.render(
      <InboxEmailListItem
        current_view="inbox"
        density="comfortable"
        email={email}
        on_email_click={() => {}}
        on_toggle_select={() => {}}
        show_email_preview={true}
        show_profile_pictures={true}
      />,
    );
  });
}

function advance(ms: number): void {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

beforeEach(() => {
  vi.useFakeTimers();
  reset_unavailable_retries();
  h.emit_refresh_requested.mockReset();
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
  vi.useRealTimers();
});

describe("list rows whose message could not be fetched in time", () => {
  it("marks the placeholder row as waiting for its message", () => {
    const email = mail_to_email(
      list_item({ payload_unavailable: true }),
      null,
      null,
      FORMAT,
    );

    expect(email.payload_unavailable).toBe(true);
  });

  it("does not mark a row that has no envelope for another reason", () => {
    const email = mail_to_email(list_item({}), null, null, FORMAT);

    expect(email.payload_unavailable).toBeUndefined();
  });

  it("asks for the list again until the row fills in, then stops", () => {
    const placeholder = mail_to_email(
      list_item({ payload_unavailable: true }),
      null,
      null,
      FORMAT,
    );

    render(placeholder);
    expect(h.emit_refresh_requested).not.toHaveBeenCalled();

    advance(3000);
    expect(h.emit_refresh_requested).toHaveBeenCalledTimes(1);

    render(loaded_email(placeholder.id));
    advance(600000);

    expect(h.emit_refresh_requested).toHaveBeenCalledTimes(1);
    expect(container!.textContent).toContain("Quarterly report");
  });

  it("never asks again for a row that loaded on the first pass", () => {
    render(loaded_email("fresh-1"));
    advance(600000);

    expect(h.emit_refresh_requested).not.toHaveBeenCalled();
  });
});
