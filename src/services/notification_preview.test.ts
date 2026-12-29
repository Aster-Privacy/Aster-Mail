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

import { describe, it, expect, vi, afterEach } from "vitest";

const ORIGINAL = "order-news@shop.example";

vi.mock("@/hooks/email_list_helpers", () => ({
  decrypt_envelope: async () => ({
    subject: "Your parcel",
    body_text: "On its way.",
    from: { name: "", email: "box+order-news=shop.example@relay.test" },
    raw_headers: [
      { name: "X-AnonAddy-Original-Sender", value: ORIGINAL },
      {
        name: "X-AnonAddy-Original-From-Header",
        value: `Example Shop <${ORIGINAL}>`,
      },
    ],
  }),
}));

const contact_photos = vi.hoisted(() => new Map<string, string>());

vi.mock("@/services/contact_photo_cache", () => ({
  get_contact_photo_src: (email: string) =>
    contact_photos.get(email.trim().toLowerCase()) ?? null,
  request_contact_photo: () => undefined,
}));

vi.mock("@/lib/favicon_url", () => ({
  get_favicon_url: (domain: string) => `/api/images/v2/favicon/${domain}`,
}));

import {
  build_notification_content,
  load_notification_preview,
} from "./notification_preview";

const FALLBACK = { title: "New message", body: "You have new mail" };
const PREFERENCES = { show_profile_pictures: true, low_network_mode: false };

function received(overrides: Partial<MailItem> = {}) {
  return {
    id: "fwd-1",
    item_type: "received" as const,
    encrypted_envelope: "env",
    envelope_nonce: "nonce",
    dmarc_result: "pass",
    sender_aligned: true,
    ...overrides,
  };
}

describe("load_notification_preview", () => {
  it("names the same sender as the list for forwarded mail", async () => {
    const preview = await load_notification_preview({
      id: "fwd-1",
      item_type: "received",
      encrypted_envelope: "env",
      envelope_nonce: "nonce",
      dmarc_result: "pass",
      sender_aligned: true,
    });

    expect(preview?.sender).toBe("Example Shop");
    expect(preview?.domain).toBe("shop.example");
  });
});

describe("notification sender logo", () => {
  it("uses the sender logo for mail that passed authentication", async () => {
    const preview = await load_notification_preview(received());
    const content = build_notification_content(preview, FALLBACK, PREFERENCES);

    expect(content.icon).toBe("/api/images/v2/favicon/shop.example");
  });

  it("drops the sender logo for mail that failed authentication", async () => {
    const failures: Partial<MailItem>[] = [
      { dmarc_result: "fail" },
      { sender_aligned: false },
      { is_spam: true },
      { phishing_level: "dangerous" },
    ];

    for (const overrides of failures) {
      const preview = await load_notification_preview(received(overrides));
      const content = build_notification_content(
        preview,
        FALLBACK,
        PREFERENCES,
      );

      expect(content.icon).toBeUndefined();
    }
  });
});

describe("notification contact photo", () => {
  const PHOTO = "data:image/png;base64,AAAA";

  afterEach(() => {
    contact_photos.clear();
  });

  it("uses the saved contact photo before the sender logo", async () => {
    contact_photos.set(ORIGINAL, PHOTO);
    const preview = await load_notification_preview(received());
    const content = build_notification_content(preview, FALLBACK, PREFERENCES);

    expect(content.icon).toBe(PHOTO);
  });

  it("uses the contact photo even when sender logos are turned off", async () => {
    contact_photos.set(ORIGINAL, PHOTO);
    const preview = await load_notification_preview(received());
    const content = build_notification_content(preview, FALLBACK, {
      show_profile_pictures: false,
      low_network_mode: false,
    });

    expect(content.icon).toBe(PHOTO);
  });

  it("skips the contact photo in low network mode", async () => {
    contact_photos.set(ORIGINAL, PHOTO);
    const preview = await load_notification_preview(received());
    const content = build_notification_content(preview, FALLBACK, {
      show_profile_pictures: true,
      low_network_mode: true,
    });

    expect(content.icon).toBeUndefined();
  });
});

describe("notification for mail that failed every check", () => {
  it("shows no contact photo and no logo", async () => {
    contact_photos.set(ORIGINAL, "data:image/png;base64,AAAA");

    const preview = await load_notification_preview(
      received({ dmarc_result: "fail", sender_aligned: false }),
    );
    const content = build_notification_content(preview, FALLBACK, PREFERENCES);

    expect(content.icon).toBeUndefined();
    contact_photos.clear();
  });
});
