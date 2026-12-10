//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const listed = vi.fn();
const unlock = vi.fn();

vi.mock("../api/recovery", () => ({
  list_inactive_key_sets: () => listed(),
  unlock_inactive_key_sets_with_codes: (...args: unknown[]) => unlock(...args),
}));

import {
  archived_code_move_enabled,
  release_archived_key_set_unlock,
  rewrap_archived_key_sets,
  unlock_archived_key_sets,
} from "./archived_key_set_rewrap";
import {
  decrypt_recovery_key_with_code,
  encrypt_recovery_key_with_code,
  generate_all_recovery_shares,
  hash_recovery_code,
} from "./recovery_key";

const old_codes = ["AAAA-BBBB-CCCC-DDDD", "EEEE-FFFF-GGGG-HHHH"];
const new_codes = ["JJJJ-KKKK-LLLL-MMMM", "NNNN-PPPP-QQQQ-RRRR"];

async function archived_set(id: string, key: Uint8Array, code: string) {
  const wrapped = await encrypt_recovery_key_with_code(key, code);

  return {
    code_hash: await hash_recovery_code(code),
    set: {
      inactive_vault_id: id,
      encrypted_vault_backup: "",
      vault_backup_nonce: "",
      recovery_key_salt: "",
      encrypted_recovery_key: wrapped.encrypted_key,
      recovery_key_nonce: wrapped.nonce,
      code_salt: wrapped.salt,
    },
  };
}

function ready(result: Awaited<ReturnType<typeof unlock_archived_key_sets>>) {
  if (result.status !== "ready") throw new Error("expected ready");

  return result;
}

describe("unlock_archived_key_sets", () => {
  beforeEach(() => {
    listed.mockReset();
    unlock.mockReset();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("opens every archived set with one request and wraps it under the new codes", async () => {
    const archived_key = crypto.getRandomValues(new Uint8Array(32));
    const current_key = crypto.getRandomValues(new Uint8Array(32));
    const archived = await archived_set("set-1", archived_key, old_codes[1]);

    listed.mockResolvedValue({
      data: { inactive_key_sets: [{ id: "set-1" }] },
    });
    unlock.mockResolvedValue({
      data: { key_sets: [{ ...archived.set, code_index: 1 }] },
    });

    const opened = ready(await unlock_archived_key_sets(old_codes));

    expect(unlock).toHaveBeenCalledTimes(1);
    expect(unlock.mock.calls[0][0]).toHaveLength(2);
    expect(unlock.mock.calls[0][0][1].code_hash).toBe(archived.code_hash);
    expect(opened.kept).toEqual([]);

    const new_shares = await generate_all_recovery_shares(
      new_codes,
      current_key,
    );
    const move = await rewrap_archived_key_sets(
      opened,
      new_codes,
      new_shares,
      {},
    );

    expect(move.archived_key_sets_kept).toEqual([]);
    expect(move.archived_key_set_rewraps).toHaveLength(1);
    const rewrap = move.archived_key_set_rewraps[0];

    expect(rewrap.inactive_vault_id).toBe("set-1");
    expect(rewrap.recovery_shares.map((s) => s.code_verifier)).toEqual(
      new_shares.map((s) => s.code_verifier),
    );

    for (const [index, share] of rewrap.recovery_shares.entries()) {
      const key = await decrypt_recovery_key_with_code(
        {
          encrypted_key: share.encrypted_recovery_key,
          nonce: share.recovery_key_nonce,
          salt: share.code_salt,
        },
        new_codes[index],
      );

      expect(Array.from(key)).toEqual(Array.from(archived_key));
    }

    const held = opened.keys.get("set-1")!;

    release_archived_key_set_unlock(opened);
    expect(held.every((byte) => byte === 0)).toBe(true);
    expect(opened.keys.size).toBe(0);
  });

  it("reports a rate limit instead of continuing silently", async () => {
    listed.mockResolvedValue({
      data: { inactive_key_sets: [{ id: "set-2" }] },
    });
    unlock.mockResolvedValue({ status: 429 });

    const result = await unlock_archived_key_sets(old_codes);

    expect(result).toEqual({ status: "rate_limited" });
    expect(unlock).toHaveBeenCalledTimes(1);
  });

  it("lists a set no old code opens as kept", async () => {
    listed.mockResolvedValue({
      data: { inactive_key_sets: [{ id: "set-3" }] },
    });
    unlock.mockResolvedValue({ data: { key_sets: [] } });

    const result = ready(await unlock_archived_key_sets(old_codes));

    expect(result.kept).toEqual(["set-3"]);
    expect(result.keys.size).toBe(0);
  });

  it("sends at most 16 codes in one request", async () => {
    const many = Array.from(
      { length: 20 },
      (_, index) => `AAAA-BBBB-CCCC-${String(index).padStart(4, "2")}`,
    );

    listed.mockResolvedValue({
      data: { inactive_key_sets: [{ id: "set-4" }] },
    });
    unlock.mockResolvedValue({ data: { key_sets: [] } });

    await unlock_archived_key_sets(many);

    expect(unlock).toHaveBeenCalledTimes(2);
    expect(unlock.mock.calls[0][0]).toHaveLength(16);
    expect(unlock.mock.calls[1][0]).toHaveLength(4);
  });

  it("makes no unlock request when there are no archived sets", async () => {
    listed.mockResolvedValue({ data: { inactive_key_sets: [] } });

    const result = ready(await unlock_archived_key_sets(old_codes));

    expect(result.kept).toEqual([]);
    expect(unlock).not.toHaveBeenCalled();
  });

  it("treats a failed list call as a retryable failure", async () => {
    listed.mockResolvedValue({ error: "offline", status: 0 });

    const result = await unlock_archived_key_sets(old_codes);

    expect(result).toEqual({ status: "failed" });
    expect(unlock).not.toHaveBeenCalled();
  });

  it("treats a failed unlock call as a retryable failure", async () => {
    listed.mockResolvedValue({
      data: { inactive_key_sets: [{ id: "set-5" }] },
    });
    unlock.mockResolvedValue({ error: "server", status: 500 });

    const result = await unlock_archived_key_sets(old_codes);

    expect(result).toEqual({ status: "failed" });
  });

  it("keeps every set without unlocking when there are more than one move carries", async () => {
    const ids = Array.from({ length: 33 }, (_, index) => `set-${index}`);
    listed.mockResolvedValue({
      data: { inactive_key_sets: ids.map((id) => ({ id })) },
    });

    const result = ready(await unlock_archived_key_sets(old_codes));

    expect(result.kept).toEqual(ids);
    expect(unlock).not.toHaveBeenCalled();
  });

  it("keeps every set when the vault holds no old codes", async () => {
    listed.mockResolvedValue({
      data: { inactive_key_sets: [{ id: "set-6" }] },
    });

    const result = ready(await unlock_archived_key_sets([]));

    expect(result.kept).toEqual(["set-6"]);
    expect(unlock).not.toHaveBeenCalled();
  });

  it("sends used codes only when unused codes leave a set closed", async () => {
    const archived_key = crypto.getRandomValues(new Uint8Array(32));
    const archived = await archived_set("set-7", archived_key, old_codes[1]);
    const used_hashes = new Set([await hash_recovery_code(old_codes[0])]);

    listed.mockResolvedValue({
      data: { inactive_key_sets: [{ id: "set-7" }] },
    });
    unlock.mockResolvedValue({
      data: { key_sets: [{ ...archived.set, code_index: 0 }] },
    });

    const opened = ready(await unlock_archived_key_sets(old_codes, used_hashes));

    expect(unlock).toHaveBeenCalledTimes(1);
    expect(unlock.mock.calls[0][0]).toHaveLength(1);
    expect(unlock.mock.calls[0][0][0].code_hash).toBe(archived.code_hash);
    expect(opened.kept).toEqual([]);
    release_archived_key_set_unlock(opened);
  });

  it("falls back to used codes for a set no unused code opens", async () => {
    const used_hashes = new Set([await hash_recovery_code(old_codes[0])]);

    listed.mockResolvedValue({
      data: { inactive_key_sets: [{ id: "set-8" }] },
    });
    unlock.mockResolvedValue({ data: { key_sets: [] } });

    const result = ready(await unlock_archived_key_sets(old_codes, used_hashes));

    expect(unlock).toHaveBeenCalledTimes(2);
    expect(unlock.mock.calls[0][0][0].code_hash).toBe(
      await hash_recovery_code(old_codes[1]),
    );
    expect(unlock.mock.calls[1][0][0].code_hash).toBe(
      await hash_recovery_code(old_codes[0]),
    );
    expect(result.kept).toEqual(["set-8"]);
  });

  it("reads the switch as on only for 1 or true", () => {
    vi.stubEnv("VITE_MOVE_ARCHIVED_CODE_WRAPS_ON_RENEWAL", "");
    expect(archived_code_move_enabled()).toBe(false);
    vi.stubEnv("VITE_MOVE_ARCHIVED_CODE_WRAPS_ON_RENEWAL", "false");
    expect(archived_code_move_enabled()).toBe(false);
    vi.stubEnv("VITE_MOVE_ARCHIVED_CODE_WRAPS_ON_RENEWAL", "1");
    expect(archived_code_move_enabled()).toBe(true);
    vi.stubEnv("VITE_MOVE_ARCHIVED_CODE_WRAPS_ON_RENEWAL", "true");
    expect(archived_code_move_enabled()).toBe(true);
  });
});
