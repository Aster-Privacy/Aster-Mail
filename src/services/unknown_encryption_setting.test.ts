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
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/services/routing/routing_provider", () => ({
  routed_fetch: vi.fn(async () => new Response("{}", { status: 503 })),
  get_effective_base_url: (default_base_url: string) => default_base_url,
  get_effective_timeout: (default_timeout: number) => default_timeout,
  get_effective_retry_count: () => 0,
  get_effective_retry_delay: () => 1,
}));
vi.mock("@/services/crypto/memory_key_store", async (original) => ({
  ...(await original<object>()),
  get_vault_from_memory: () => ({ identity_key: "identity-secret" }),
  get_vault_owner_id: () => "user-1",
  get_passphrase_from_memory: () => "passphrase",
  get_passphrase_bytes: () => new Uint8Array(32).fill(7),
  has_passphrase_in_memory: () => true,
}));
vi.mock("@/services/current_identity", async (original) => ({
  ...(await original<object>()),
  resolve_current_user: async () => ({
    id: "user-1",
    username: "owner",
    email: "owner@example.org",
  }),
}));
vi.mock("@/services/api/send", async (original) => ({
  ...(await original<object>()),
  send_external_email: vi.fn(async () => ({
    data: { success: true, mail_item_id: "mail-1" },
  })),
}));

import { execute_external_send } from "./send_queue_encryption";
import { send_external_email } from "./api/send";
import { get_preferences } from "./api/preferences";

const PREFERENCES_CACHE_KEY = "aster_preferences_cache";

async function send_with_loaded_settings(): Promise<unknown> {
  const loaded = await get_preferences({
    identity_key: "identity-secret",
  } as Parameters<typeof get_preferences>[0]);
  const preferences = loaded.data!;

  expect(loaded.loaded_from_server).toBe(false);

  return execute_external_send({
    to: ["outsider@example.com"],
    subject: "Subject",
    body: "Body",
    encryption_options: {
      auto_discover_keys: false,
      encrypt_emails: preferences.encrypt_emails,
      require_encryption: preferences.require_encryption,
    } as Parameters<typeof execute_external_send>[0]["encryption_options"],
  }).then(
    () => "sent",
    (caught: { type?: string }) => caught.type,
  );
}

describe("sending outside Aster when the settings request fails", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.mocked(send_external_email).mockClear();
  });

  it("does not send a readable message when Require encryption is unknown", async () => {
    expect(await send_with_loaded_settings()).toBe("encryption_failed");
    expect(send_external_email).not.toHaveBeenCalled();
  });

  it("still sends when the saved settings say it is off", async () => {
    localStorage.setItem(
      PREFERENCES_CACHE_KEY,
      JSON.stringify({ require_encryption: false }),
    );

    expect(await send_with_loaded_settings()).toBe("sent");
    expect(send_external_email).toHaveBeenCalledTimes(1);
  });
});
