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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { RecipientField } from "@/components/compose/compose_recipients";
import { discover_external_keys_batch } from "@/services/api/keys";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const h = vi.hoisted(() => ({
  keys: new Map<string, string>(),
  saved: new Map<string, string>(),
  auto_discover: false,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
  use_translation: () => ({ t: (key: string) => key }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: {
      show_encryption_indicators: true,
      encrypt_emails: false,
      auto_discover_keys: h.auto_discover,
    },
  }),
}));

vi.mock("@/services/api/keys", () => ({
  is_internal_email: () => false,
  discover_external_keys_batch: vi.fn(async (emails: string[]) => ({
    data: emails.map((email) => ({
      email,
      found: h.keys.has(email.toLowerCase()),
      public_key: h.keys.get(email.toLowerCase()) ?? null,
      fingerprint: "fp",
      source: "wkd",
      will_encrypt: true,
      expires_at: null,
      fingerprint_change: null,
    })),
  })),
}));

vi.mock("@/services/crypto/ratchet_identity_pin", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/ratchet_identity_pin")
  >()),
  lookup_saved_key: async (email: string) => {
    const fingerprint = h.saved.get(email.toLowerCase());

    return fingerprint ? { fingerprint, conflict: false, owner: true } : null;
  },
  check_owner_key_pin: async () => "ok",
  lookup_owner_key_pin: async () => ({
    fingerprint: "fp",
    conflict: false,
    late: false,
  }),
}));

vi.mock("@/services/api/preferences", () => ({
  get_cached_preferences: () => null,
}));

vi.mock("@/services/send_queue_signed_mime", () => ({
  build_signed_mime_payload: async () => undefined,
}));

vi.mock("@/services/recipient_classification", () => ({
  normalize_recipient_address: (email: string) => email.trim().toLowerCase(),
  is_internal_recipient: () => false,
  use_recipient_classification: () => 0,
  classify_recipients: vi.fn(
    async (emails: string[]) =>
      new Map(emails.map((email) => [email.toLowerCase(), "external"])),
  ),
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => <span />,
}));

vi.mock("@/components/common/email_autocomplete", () => ({
  EmailAutocomplete: () => <input />,
}));

vi.mock("@/components/compose/recipient_identity_notice", () => ({
  RecipientIdentityNotice: () => null,
}));

let container: HTMLDivElement;
let root: Root;

async function render_recipient(): Promise<void> {
  await act(async () => {
    root.render(
      <RecipientField
        input_value=""
        label="To"
        on_add_recipient={() => undefined}
        on_input_change={() => undefined}
        on_remove_last={() => undefined}
        on_remove_recipient={() => undefined}
        recipients={["friend@example.com"]}
      />,
    );
  });

  for (let i = 0; i < 20; i++) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  }
}

beforeEach(() => {
  h.auto_discover = false;
  vi.mocked(discover_external_keys_batch).mockClear();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("outside recipient key lookup", () => {
  it("sends no lookup while key discovery is off", async () => {
    await render_recipient();

    expect(discover_external_keys_batch).not.toHaveBeenCalled();
  });

  it("looks the recipient up while key discovery is on", async () => {
    h.auto_discover = true;
    await render_recipient();

    expect(discover_external_keys_batch).toHaveBeenCalledWith([
      "friend@example.com",
    ]);
  });
});
