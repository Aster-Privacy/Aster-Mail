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

const state = vi.hoisted(() => ({ key: null as CryptoKey | null }));
const put = vi.hoisted(() => vi.fn(async () => ({ data: {} })));
const remove = vi.hoisted(() => vi.fn(async () => ({ data: {} })));

vi.mock("@/services/crypto/storage_write_key", () => ({
  get_storage_write_crypto_key: async () => state.key,
}));

vi.mock("@/services/crypto/legacy_keks", () => ({
  decrypt_aes_gcm_with_fallback: (
    key: CryptoKey,
    data: Uint8Array,
    iv: Uint8Array,
  ) =>
    crypto.subtle.decrypt(
      { name: "AES-GCM", iv: iv as BufferSource },
      key,
      data as BufferSource,
    ),
}));

vi.mock("./client", () => ({
  api_client: { get: vi.fn(), put, delete: remove },
}));

import {
  RuleScriptTooLarge,
  delete_rule_script,
  open_rule_script,
  save_rule_script,
  seal_rule_script,
} from "./mail_rule_script";

import { array_to_base64 } from "@/services/crypto/base64";

async function make_key() {
  return (await crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  )) as CryptoKey;
}

async function seal_raw(text: string) {
  const iv = crypto.getRandomValues(new Uint8Array(12));

  return {
    encrypted_source: array_to_base64(
      new Uint8Array(
        await crypto.subtle.encrypt(
          { name: "AES-GCM", iv },
          state.key as CryptoKey,
          new TextEncoder().encode(text),
        ),
      ),
    ),
    source_nonce: array_to_base64(iv),
  };
}

describe("rule script storage", () => {
  beforeEach(async () => {
    state.key = await make_key();
    put.mockClear();
    remove.mockClear();
  });

  it("returns the exact text and folders it sealed", async () => {
    const folders = Object.fromEntries([
      ["Wörk", "a"],
      ["__proto__", "b"],
    ]);
    const source = "keep;\n# ünïcode ✓\n";
    const sealed = await seal_rule_script({ source, folders });
    const opened = await open_rule_script(sealed);

    expect(opened?.source).toBe(source);
    expect(Object.entries(opened?.folders ?? {})).toEqual([
      ["Wörk", "a"],
      ["__proto__", "b"],
    ]);
    expect(atob(sealed.encrypted_source)).not.toContain("keep");
    expect(atob(sealed.source_nonce)).toHaveLength(12);
  });

  it("uses a new nonce every time", async () => {
    const text = { source: "keep;", folders: {} };
    const first = await seal_rule_script(text);
    const second = await seal_rule_script(text);

    expect(first.source_nonce).not.toBe(second.source_nonce);
  });

  it("reports text it can't open", async () => {
    const sealed = await seal_rule_script({ source: "keep;", folders: {} });

    state.key = await make_key();
    expect(await open_rule_script(sealed)).toBeNull();
    state.key = null;
    expect(await open_rule_script(sealed)).toBeNull();
    await expect(
      seal_rule_script({ source: "keep;", folders: {} }),
    ).rejects.toThrow();
  });

  it.each([
    "null",
    "not json",
    '{"source":"keep;","folders":[]}',
    '{"format":"other","version":1,"source":"keep;","folders":[]}',
    '{"format":"aster.sieve","version":2,"source":"keep;","folders":[]}',
    '{"format":"aster.sieve","version":1,"source":5,"folders":[]}',
  ])("rejects foreign content %s", async (raw) => {
    expect(await open_rule_script(await seal_raw(raw))).toBeNull();
  });

  it("refuses to send what the server would refuse for size", async () => {
    await expect(
      seal_rule_script({ source: "a".repeat(131072), folders: {} }),
    ).rejects.toBeInstanceOf(RuleScriptTooLarge);
    await expect(
      save_rule_script({
        base_revision: null,
        enabled: true,
        encrypted_source: "a".repeat(500 * 1024),
        source_nonce: "",
        rules: [],
      }),
    ).rejects.toBeInstanceOf(RuleScriptTooLarge);
    expect(put).not.toHaveBeenCalled();
  });

  it("deletes one exact revision", async () => {
    await delete_rule_script("a b");
    expect(remove).toHaveBeenCalledWith(
      "/mail/v1/mail-rules/script?base_revision=a%20b",
    );
  });
});
