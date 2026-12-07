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

import type { GuardKeyRecord } from "@/services/crypto/guard_key_store";

const store = new Map<string, GuardKeyRecord>();
const wrap = { key: null as CryptoKey | null };

async function fresh_wrap_key(): Promise<CryptoKey> {
  return crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, [
    "encrypt",
    "decrypt",
  ]);
}

vi.mock("@/services/crypto/device_key_store", () => ({
  get_device_wrap_key: async () => wrap.key,
}));

vi.mock("@/native/desktop_device_auth", () => ({
  is_tauri: () => false,
}));

vi.mock("@/services/crypto/guard_key_store", () => ({
  read_guard_record: async (id: string) => store.get(id) ?? null,
  write_guard_record: async (record: GuardKeyRecord) => {
    store.set(record.user_id, record);
  },
  delete_guard_record: async (id: string) => {
    store.delete(id);
  },
  rekey_guard_record: async (from: string, to: string) => {
    const record = store.get(from);

    if (!record) throw new Error("no record");
    store.set(to, { ...record, user_id: to });
    store.delete(from);
  },
  read_guard_hint: async () => null,
  write_guard_hint: async () => undefined,
}));

import {
  create_guard_device,
  get_guard_device,
} from "@/services/guard/guard_device";

describe("guard device across a sign-out", () => {
  beforeEach(async () => {
    store.clear();
    wrap.key = await fresh_wrap_key();
  });

  it("keeps the code secret after the device wrap key is replaced", async () => {
    const device = await create_guard_device("user-1", "Browser");
    const secret = crypto.getRandomValues(new Uint8Array(20));

    await device.store_code_secret(secret);
    wrap.key = await fresh_wrap_key();

    const reopened = await get_guard_device("user-1");

    expect(reopened).not.toBeNull();
    expect(await reopened!.code_secret()).toEqual(secret);
  });

  it("opens sealed context after the device wrap key is replaced", async () => {
    await create_guard_device("user-1", "Browser");
    wrap.key = await fresh_wrap_key();

    const reopened = await get_guard_device("user-1");

    expect(reopened).not.toBeNull();
    await expect(
      reopened!.open_seal(new Uint8Array(2000), new Uint8Array(1)),
    ).rejects.toMatchObject({ name: "GuardSealError" });
  });

  it("migrates a record wrapped under the device key", async () => {
    const device = await create_guard_device("user-1", "Browser");
    const record = store.get("user-1")!;
    const legacy_key = await fresh_wrap_key();
    const plain = crypto.getRandomValues(new Uint8Array(2464));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(
      await crypto.subtle.encrypt({ name: "AES-GCM", iv }, legacy_key, plain),
    );

    store.set("user-1", {
      ...record,
      guard_wrap_key: undefined,
      wrapped_secrets: { iv, ct },
    });
    wrap.key = legacy_key;
    expect(await get_guard_device("user-1")).not.toBeNull();
    wrap.key = await fresh_wrap_key();
    expect(await get_guard_device("user-1")).not.toBeNull();
    expect(device).toBeDefined();
  });

  it("returns no device when the secrets cannot be opened", async () => {
    await create_guard_device("user-1", "Browser");
    const record = store.get("user-1")!;

    store.set("user-1", {
      ...record,
      guard_wrap_key: undefined,
      wrapped_secrets: record.wrapped_secrets,
    });
    wrap.key = await fresh_wrap_key();

    expect(await get_guard_device("user-1")).toBeNull();
  });
});
