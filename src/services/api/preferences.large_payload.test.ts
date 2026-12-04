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
import { describe, it, expect, vi, beforeAll, beforeEach } from "vitest";

const h = vi.hoisted(() => ({
  write_key: null as CryptoKey | null,
  put_bodies: [] as {
    encrypted_preferences: string;
    preferences_nonce: string;
  }[],
}));

vi.mock("./client", () => ({
  api_client: {
    get: vi.fn(async () => ({ error: "offline" })),
    put: vi.fn(
      async (
        _url: string,
        body: { encrypted_preferences: string; preferences_nonce: string },
      ) => {
        h.put_bodies.push(body);

        return { data: { success: true } };
      },
    ),
    get_expected_user_id: () => null,
    confirm_session_identity: vi.fn(async () => true),
  },
}));

vi.mock("@/services/crypto/account_data_writer", () => ({
  account_data_write_key: async () => h.write_key,
  retry_after_account_key_load: <T>(attempt: () => Promise<T>) => attempt(),
}));

import {
  DEFAULT_PREFERENCES,
  prepare_preferences_payload,
  save_preferences,
  type UserPreferences,
} from "./preferences";

import { base64_to_array } from "@/services/crypto/base64";

const vault = { identity_key: "identity-key-armored" } as unknown as Parameters<
  typeof save_preferences
>[1];

const PASSTHROUGH_ENTRIES = 6000;

const passthrough_state = Object.fromEntries(
  Array.from({ length: PASSTHROUGH_ENTRIES }, (_, index) => [
    `aaaaaaaa-0000-4000-8000-${String(index).padStart(12, "0")}`,
    1_796_000_000_000 + index,
  ]),
);

const large_preferences = {
  ...DEFAULT_PREFERENCES,
  calendar_revision_floors: { event: passthrough_state, calendar: {} },
} as UserPreferences;

async function open_sealed(
  encrypted: string,
  nonce: string,
): Promise<UserPreferences> {
  const plaintext = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: base64_to_array(nonce) },
    h.write_key as CryptoKey,
    base64_to_array(encrypted),
  );

  return JSON.parse(new TextDecoder().decode(plaintext));
}

beforeAll(async () => {
  h.write_key = await crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
});

beforeEach(() => {
  h.put_bodies = [];
});

describe("saving a large settings payload", () => {
  it("sends the whole payload to the server", async () => {
    const result = await save_preferences(large_preferences, vault);

    expect(result.data?.success).toBe(true);
    expect(h.put_bodies).toHaveLength(1);

    const [sent] = h.put_bodies;

    expect(sent.encrypted_preferences.length).toBeGreaterThan(256 * 1024);
    expect(sent.encrypted_preferences.length).toBeLessThan(900 * 1024);

    const opened = await open_sealed(
      sent.encrypted_preferences,
      sent.preferences_nonce,
    );

    expect(opened).toMatchObject({
      calendar_revision_floors: { event: passthrough_state },
    });
  });

  it("prepares the page-hide payload for the same settings", async () => {
    const payload = await prepare_preferences_payload(large_preferences, vault);

    expect(payload).not.toBeNull();
  });
});
