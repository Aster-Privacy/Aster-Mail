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
const { settle_pending_rows } =
  await import("@/hooks/email_list_helpers/row_store");
const { forget_decrypt_attempts, note_decrypt_failed } =
  await import("@/services/crypto/decrypt_readiness");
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

beforeEach(() => {
  vi.useFakeTimers();
  reset_unavailable_retries();
  forget_decrypt_attempts();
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

const DOTS = /[\u2022\u25cf]{2,}/;

function skeletons(): number {
  return container!.querySelectorAll(".aster_skeleton").length;
}

function sealed_row(options: { decrypt_pending: boolean }): InboxEmail {
  return mail_to_email(list_item({}), null, null, FORMAT, options);
}

describe("list rows that are still being decrypted", () => {
  it("shows a loading row, not text that looks like a message", () => {
    render(sealed_row({ decrypt_pending: true }));

    const text = container!.textContent ?? "";

    expect(text).not.toMatch(DOTS);
    expect(text).not.toContain("mail.no_subject");
    expect(text).not.toContain("mail.encrypted_message_unavailable");
    expect(skeletons()).toBeGreaterThan(0);
  });

  it("keeps the subject and loads only the preview when the body is late", () => {
    render({
      ...sealed_row({ decrypt_pending: true }),
      is_encrypted: false,
      sender_name: "Sender",
      sender_email: "sender@example.com",
      subject: "Quarterly report",
    });

    expect(container!.textContent).toContain("Quarterly report");
    expect(container!.textContent).toContain("Sender");
    expect(container!.textContent).not.toMatch(DOTS);
    expect(skeletons()).toBeGreaterThan(0);
  });

  it("never leaves a row loading forever and fills it in on arrival", () => {
    const pending = sealed_row({ decrypt_pending: true });

    render(pending);
    act(() => {
      vi.advanceTimersByTime(30_000);
    });

    expect(skeletons()).toBe(0);
    expect(container!.textContent).toContain(
      "common.message_temporarily_unavailable",
    );

    render({
      ...pending,
      is_decrypt_pending: undefined,
      is_encrypted: false,
      sender_name: "Sender",
      sender_email: "sender@example.com",
      subject: "Quarterly report",
    });

    expect(container!.textContent).toContain("Quarterly report");
    expect(container!.textContent).not.toContain(
      "common.message_temporarily_unavailable",
    );
  });

  it.each([true, false])(
    "says so when only the sender opened, waiting %s",
    (is_waiting) => {
      const pending = {
        ...sealed_row({ decrypt_pending: true }),
        is_encrypted: false,
        sender_name: "Sender",
        sender_email: "sender@example.com",
      };

      if (!is_waiting) note_decrypt_failed("old-1");
      render(settle_pending_rows([pending], () => is_waiting)[0]);
      act(() => {
        vi.advanceTimersByTime(30_000);
      });

      const text = container!.textContent ?? "";

      expect(skeletons()).toBe(0);
      expect(text).toContain("Sender");
      expect(text).toContain(
        is_waiting
          ? "common.message_temporarily_unavailable"
          : "mail.encrypted_message_unavailable",
      );
      expect(text).not.toContain("mail.no_subject");
    },
  );

  it("does not call a message unreadable before its failure is confirmed", () => {
    render(sealed_row({ decrypt_pending: false }));

    const text = container!.textContent ?? "";

    expect(text).toContain("common.message_temporarily_unavailable");
    expect(text).not.toContain("mail.encrypted_message_unavailable");
  });

  it("says so when a message can't be decrypted", () => {
    note_decrypt_failed("old-1");
    render(sealed_row({ decrypt_pending: false }));

    const text = container!.textContent ?? "";

    expect(text).toContain("mail.encrypted_message_unavailable");
    expect(text).toContain("common.unknown_sender");
    expect(text).not.toMatch(DOTS);
    expect(text).not.toContain("mail.no_subject");
  });
});
