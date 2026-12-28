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
import type { MailItem } from "@/services/api/mail";

import { afterEach, describe, expect, it, vi } from "vitest";

import { load_notification_preview } from "./notification_preview";

import {
  clear_sender_trust_context,
  set_trust_contacts,
} from "@/lib/sender_trust_store";

const ensure_index = vi.hoisted(() => vi.fn(async () => new Map()));
const has_index = vi.hoisted(() => vi.fn(() => false));

vi.mock("@/services/contact_email_index", () => ({
  ensure_contact_email_index: ensure_index,
  has_contact_index: has_index,
}));

vi.mock("@/hooks/email_list_helpers", () => ({
  decrypt_envelope: async () => ({
    subject: "Lunch",
    body_text: "Today?",
    from: { name: "R. V.", email: "robin@example.com" },
  }),
}));

vi.mock("@/services/contact_photo_cache", () => ({
  get_contact_photo_src: () => null,
  request_contact_photo: () => undefined,
}));

function received(overrides: Partial<MailItem> = {}) {
  return {
    id: "mail-1",
    item_type: "received" as const,
    encrypted_envelope: "env",
    envelope_nonce: "nonce",
    is_external: true,
    dmarc_result: "pass",
    sender_aligned: true,
    ...overrides,
  };
}

afterEach(() => {
  clear_sender_trust_context();
  ensure_index.mockReset();
  ensure_index.mockImplementation(async () => new Map());
  has_index.mockReturnValue(false);
});

describe("saved contact name in notifications", () => {
  it("names the sender the way the contact is saved", async () => {
    ensure_index.mockImplementation(async () => {
      set_trust_contacts([
        { name: "Robin Vale", emails: ["robin@example.com"] },
      ]);

      return new Map();
    });

    expect((await load_notification_preview(received()))?.sender).toBe(
      "Robin Vale",
    );
  });

  it("keeps the typed name for an address that is not saved", async () => {
    set_trust_contacts([
      { name: "Robin Vale", emails: ["robin@other.example"] },
    ]);

    expect((await load_notification_preview(received()))?.sender).toBe("R. V.");
  });

  it("does not vouch for mail that failed authentication", async () => {
    set_trust_contacts([{ name: "Robin Vale", emails: ["robin@example.com"] }]);

    const preview = await load_notification_preview(
      received({ dmarc_result: "fail", sender_aligned: false }),
    );

    expect(preview?.sender).toBe("R. V.");
  });

  it("does not wait when contacts are already loaded", async () => {
    has_index.mockReturnValue(true);
    ensure_index.mockImplementation(() => new Promise(() => {}));
    set_trust_contacts([{ name: "Robin Vale", emails: ["robin@example.com"] }]);

    const preview = await Promise.race([
      load_notification_preview(received()),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 200)),
    ]);

    expect(preview?.sender).toBe("Robin Vale");
    expect(ensure_index).toHaveBeenCalled();
  });

  it("does not wait forever for contacts", async () => {
    vi.useFakeTimers();
    ensure_index.mockImplementation(() => new Promise(() => {}));

    const pending = load_notification_preview(received());

    await vi.advanceTimersByTimeAsync(5000);
    vi.useRealTimers();
    expect((await pending)?.sender).toBe("R. V.");
  });
});
