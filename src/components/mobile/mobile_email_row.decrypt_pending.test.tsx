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
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: { low_network_mode: false } }),
}));

vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({ format_email_list: () => "10:00" }),
}));

vi.mock("@/hooks/use_alias_delivery", () => ({
  normalize_alias_candidates: () => "",
  use_alias_delivery: () => null,
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));

vi.mock("@/native/haptic_feedback", () => ({
  haptic_impact: () => {},
  haptic_long_press: () => {},
}));

vi.mock("@/components/mobile/swipe_actions", () => ({
  SwipeActions: ({ children }: { children?: unknown }) => children as never,
}));

vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  Tooltip: ({ children }: { children?: unknown }) => children as never,
}));

const { note_decrypt_failed } =
  await import("@/services/crypto/decrypt_readiness");
const { MobileEmailRow } = await import("@/components/mobile/mobile_email_row");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function render(overrides: Partial<InboxEmail>): HTMLElement {
  act(() => {
    root!.render(
      <MobileEmailRow
        current_view="inbox"
        email={
          {
            id: "a",
            item_type: "received",
            sender_name: "Sender",
            sender_email: "sender@example.com",
            subject: "Quarterly report",
            preview: "preview",
            timestamp: "2026-12-12T10:00:00Z",
            is_read: false,
            is_starred: false,
            has_attachment: false,
            folders: [],
            tags: [],
            ...overrides,
          } as unknown as InboxEmail
        }
        on_long_press={() => {}}
        on_press={() => {}}
        selection_mode={false}
      />,
    );
  });

  return container!.querySelector('[data-email-id="a"]') as HTMLElement;
}

beforeEach(() => {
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

const SEALED: Partial<InboxEmail> = {
  sender_name: "",
  sender_email: "",
  subject: "",
  preview: "",
  is_encrypted: true,
};

describe("MobileEmailRow while a message is being decrypted", () => {
  it("shows a loading row, not an empty subject", () => {
    const row = render({ ...SEALED, is_decrypt_pending: true });

    expect(row.textContent).not.toContain("mail.no_subject");
    expect(row.textContent).not.toContain("mail.encrypted_message_unavailable");
    expect(row.querySelectorAll(".aster_skeleton").length).toBeGreaterThan(0);
  });

  it("says so when only the sender opened and the rest stalls", () => {
    vi.useFakeTimers();

    try {
      const row = render({
        ...SEALED,
        sender_name: "Sender",
        sender_email: "sender@example.com",
        is_encrypted: false,
        is_decrypt_pending: true,
      });

      act(() => {
        vi.advanceTimersByTime(30_000);
      });

      expect(row.querySelectorAll(".aster_skeleton")).toHaveLength(0);
      expect(row.textContent).toContain(
        "common.message_temporarily_unavailable",
      );
      expect(row.textContent).not.toContain("mail.no_subject");
    } finally {
      vi.useRealTimers();
    }
  });

  it("does not call a message unreadable before its failure is confirmed", () => {
    const row = render(SEALED);

    expect(row.textContent).toContain("common.message_temporarily_unavailable");
    expect(row.textContent).not.toContain("mail.encrypted_message_unavailable");
  });

  it("says so when a message can't be decrypted", () => {
    note_decrypt_failed("a");
    const row = render(SEALED);

    expect(row.textContent).toContain("mail.encrypted_message_unavailable");
    expect(row.textContent).not.toContain("mail.no_subject");
  });
});
