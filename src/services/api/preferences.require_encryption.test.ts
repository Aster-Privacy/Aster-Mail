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
import type { EncryptedVault } from "@/services/crypto/key_manager";

import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  blob: { encrypted_preferences: "", preferences_nonce: "" },
  setting: { data: { require_encryption: false } } as Record<string, unknown>,
  setting_reads: 0,
}));

vi.mock("./client", () => ({
  api_client: {
    get: vi.fn(async (url: string) => {
      if (url !== "/settings/v1/encryption") return { data: h.blob };

      h.setting_reads += 1;

      return h.setting;
    }),
    put: vi.fn(async () => ({ data: { success: true } })),
  },
}));

vi.mock("@/services/crypto/legacy_keks", () => {
  const fail = vi.fn(async () => {
    throw new Error("cannot decrypt");
  });

  return {
    decrypt_aes_gcm_with_fallback: fail,
    decrypt_account_context_with_fallback: fail,
    get_account_data_write_key: vi.fn(() => null),
  };
});

import {
  cache_preferences_locally,
  cached_require_encryption,
  clear_preferences_cache,
  DEFAULT_PREFERENCES,
  get_preferences,
} from "./preferences";

const vault = { identity_key: "identity" } as EncryptedVault;

beforeEach(() => {
  localStorage.clear();
  clear_preferences_cache();
  h.blob = { encrypted_preferences: "", preferences_nonce: "" };
  h.setting = { data: { require_encryption: false } };
  h.setting_reads = 0;
});

describe("get_preferences when the server returns no settings", () => {
  it("loads a new account so its first outside mail can go out", async () => {
    const result = await get_preferences(vault);

    expect(result.loaded_from_server).toBe(true);
    expect(result.data.require_encryption).toBe(false);

    cache_preferences_locally(result.data);

    expect(cached_require_encryption()).toBe(false);
  });

  it("keeps the setting on when the server still reports it on", async () => {
    h.setting = { data: { require_encryption: true } };

    const result = await get_preferences(vault);

    expect(result.loaded_from_server).toBe(true);
    expect(result.data.require_encryption).toBe(true);
  });

  it.each([
    ["the request fails", { error: "offline" }],
    ["the answer has no value", { data: {} }],
  ])("does not count as loaded when %s", async (_, response) => {
    h.setting = response;

    const result = await get_preferences(vault);

    expect(result.loaded_from_server).toBe(false);
    expect(cached_require_encryption()).toBeNull();
  });

  it("uses the local copy without asking the server", async () => {
    cache_preferences_locally({
      ...DEFAULT_PREFERENCES,
      require_encryption: true,
    });

    const result = await get_preferences(vault);

    expect(result.data.require_encryption).toBe(true);
    expect(h.setting_reads).toBe(0);
  });
});

describe("get_preferences when the settings cannot be decrypted", () => {
  beforeEach(() => {
    h.blob = { encrypted_preferences: "ZW5j", preferences_nonce: "bm9u" };
  });

  it("remembers the value the server reports", async () => {
    const result = await get_preferences(vault);

    expect(result.loaded_from_server).toBe(false);
    expect(cached_require_encryption()).toBe(false);
  });

  it("leaves the setting unknown when the server does not answer", async () => {
    h.setting = { error: "offline" };

    await get_preferences(vault);

    expect(cached_require_encryption()).toBeNull();
  });
});

describe("cache_preferences_locally before the settings load", () => {
  it("does not record a default as the known value", () => {
    cache_preferences_locally({ ...DEFAULT_PREFERENCES, theme: "dark" }, false);

    expect(cached_require_encryption()).toBeNull();
  });

  it("records a value that was already known or turned on", () => {
    cache_preferences_locally({ ...DEFAULT_PREFERENCES });
    cache_preferences_locally({ ...DEFAULT_PREFERENCES }, false);

    expect(cached_require_encryption()).toBe(false);

    clear_preferences_cache();
    cache_preferences_locally(
      { ...DEFAULT_PREFERENCES, require_encryption: true },
      false,
    );

    expect(cached_require_encryption()).toBe(true);
  });
});
