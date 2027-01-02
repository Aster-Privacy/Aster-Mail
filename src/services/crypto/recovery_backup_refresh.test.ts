import { beforeEach, describe, expect, it, vi } from "vitest";

const save_recovery_backup = vi.fn();
const get_codes_status = vi.fn();
const build_backup_vault = vi.fn();
const encrypt_vault_backup = vi.fn();
const generate_all_recovery_shares = vi.fn();
const clear_recovery_key = vi.fn();
const recovery_key = new Uint8Array(32).fill(9);
const readiness = vi.fn();
const write_vault_merged = vi.fn();

vi.mock("../api/sync_format_readiness", () => ({
  get_sync_format_readiness: () => readiness(),
}));

vi.mock("./vault_cas_write", () => ({
  write_vault_merged: (...args: unknown[]) => write_vault_merged(...args),
}));

vi.mock("../api/recovery", () => ({
  get_codes_status: (...args: unknown[]) => get_codes_status(...args),
  save_recovery_backup: (...args: unknown[]) => save_recovery_backup(...args),
}));

vi.mock("./backup_unlocked_keys", () => ({
  build_backup_vault: (...args: unknown[]) => build_backup_vault(...args),
}));

vi.mock("./recovery_key", () => ({
  generate_recovery_key: () => recovery_key,
  encrypt_vault_backup: (...args: unknown[]) => encrypt_vault_backup(...args),
  generate_all_recovery_shares: (...args: unknown[]) =>
    generate_all_recovery_shares(...args),
  clear_recovery_key: (key: Uint8Array) => clear_recovery_key(key),
}));

vi.mock("@/lib/ignore_error", () => ({ ignore_error: vi.fn() }));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => ({ user: { id: "user-refresh" } }),
}));

import {
  read_recovery_backup_floor,
  raise_recovery_backup_floor,
} from "./recovery_backup_floor";
import { generate_ratchet_keys } from "./ratchet_keys";
import {
  identity_pair_mark,
  read_recovery_backup_pairs,
} from "./recovery_backup_coverage";
import { refresh_recovery_backup } from "./recovery_backup_refresh";
import {
  note_code_hash_optional,
  reset_code_hash_optional,
} from "./recovery_code_capability";

const CODES = ["ASTER-AAAA-BBBB-CCCC-DDDD", "ASTER-EEEE-FFFF-GGGG-HHHH"];

function vault(recovery_codes: unknown[] = CODES) {
  return {
    identity_key: "identity",
    signed_prekey: "spk",
    signed_prekey_private: "spk-priv",
    recovery_codes: recovery_codes as string[],
    vault_format: 2,
    data_kek: "a2Vr",
  };
}

describe("refresh_recovery_backup", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    globalThis.localStorage?.clear();
    build_backup_vault.mockImplementation(async (v: unknown) => ({
      ...(v as object),
      unlocked_keys: [["identity", "identity-open"]],
    }));
    encrypt_vault_backup.mockResolvedValue({
      encrypted_data: "evb",
      nonce: "vbn",
      salt: "rks",
    });
    generate_all_recovery_shares.mockResolvedValue([{ share_index: 0 }]);
    save_recovery_backup.mockResolvedValue({ data: { success: true } });
    get_codes_status.mockResolvedValue({ data: { verifier_salts: [null] } });
    readiness.mockResolvedValue({
      ratchet_sync_bound: true,
      recovery_backup_bound: true,
      known: true,
    });
    write_vault_merged.mockResolvedValue({ status: "written" });
  });

  it("rewraps the backup for every current code without a vault update", async () => {
    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(true);

    expect(build_backup_vault).toHaveBeenCalledWith(vault(), "pass");
    expect(encrypt_vault_backup.mock.calls[0][1]).toBe(recovery_key);
    expect(get_codes_status).toHaveBeenCalledWith({ skip_cache: true });
    expect(generate_all_recovery_shares).toHaveBeenCalledWith(
      CODES,
      recovery_key,
      { include_code_hash: true },
    );
    expect(save_recovery_backup).toHaveBeenCalledWith(
      "evb",
      "vbn",
      "rks",
      [{ share_index: 0 }],
      {},
    );
    expect(clear_recovery_key).toHaveBeenCalledWith(recovery_key);
  });

  it("reuses the salt of the current code set", async () => {
    get_codes_status.mockResolvedValue({
      data: { verifier_salts: ["c2FsdA==", "c2FsdA=="] },
    });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(true);

    expect(generate_all_recovery_shares).toHaveBeenCalledWith(
      CODES,
      recovery_key,
      { verifier_salt: "c2FsdA==", include_code_hash: true },
    );
  });

  it("leaves the code hash out only once the server reports it optional", async () => {
    get_codes_status.mockResolvedValue({
      data: { verifier_salts: ["c2FsdA=="], code_hash_optional: true },
    });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(true);

    get_codes_status.mockResolvedValue({
      data: { verifier_salts: ["c2FsdA=="], code_hash_optional: false },
    });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(true);

    expect(
      generate_all_recovery_shares.mock.calls.map((call) => call[2]),
    ).toEqual([
      { verifier_salt: "c2FsdA==", include_code_hash: false },
      { verifier_salt: "c2FsdA==", include_code_hash: true },
    ]);
  });

  it("starts a fresh salt when the set is partly salted or the status fails", async () => {
    get_codes_status.mockResolvedValue({
      data: { verifier_salts: ["c2FsdA==", null], code_hash_optional: true },
    });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(true);

    get_codes_status.mockRejectedValue(new Error("offline"));

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(true);

    expect(
      generate_all_recovery_shares.mock.calls.map((call) => call[2]),
    ).toEqual([{ include_code_hash: false }, { include_code_hash: true }]);
  });

  it("binds the backup above the generation the server holds", async () => {
    get_codes_status.mockResolvedValue({
      data: { verifier_salts: [null], backup_generation: 41 },
    });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(true);

    expect(encrypt_vault_backup.mock.calls[0][2]).toMatchObject({
      generation: 42,
    });
  });

  it("remembers which key pairs the saved backup holds", async () => {
    const keys = (await generate_ratchet_keys())!;
    const saved = {
      ...vault(),
      ratchet_identity_public: keys.identity_public,
      ratchet_pq_identity_seed: keys.pq_identity_seed,
    };

    get_codes_status.mockResolvedValue({
      data: { verifier_salts: [null], backup_generation: 41 },
    });

    await expect(refresh_recovery_backup(saved, "pass")).resolves.toBe(true);

    expect(read_recovery_backup_pairs("user-refresh")).toEqual({
      generation: 42,
      pairs: [
        await identity_pair_mark(keys.identity_public, keys.pq_identity_public),
      ],
    });
  });

  it("remembers nothing new when the save is refused", async () => {
    save_recovery_backup.mockResolvedValue({ error: "no", status: 500 });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(false);

    expect(read_recovery_backup_pairs("user-refresh")).toBeNull();
  });

  it("retries once with the newer server generation after an outdated reply", async () => {
    get_codes_status
      .mockResolvedValueOnce({
        data: { verifier_salts: [null], backup_generation: 2 },
      })
      .mockResolvedValueOnce({
        data: { verifier_salts: [null], backup_generation: 9 },
      });
    save_recovery_backup
      .mockResolvedValueOnce({
        error: "outdated",
        status: 409,
        server_code: "RECOVERY_BACKUP_OUTDATED",
      })
      .mockResolvedValueOnce({ data: { success: true } });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(true);

    expect(save_recovery_backup).toHaveBeenCalledTimes(2);
    expect(encrypt_vault_backup.mock.calls[1][2]).toMatchObject({
      generation: 10,
    });
  });

  it("rebases on the floor in the refusal body when the status lags behind", async () => {
    get_codes_status.mockResolvedValue({
      data: { verifier_salts: [null], backup_generation: 3 },
    });
    save_recovery_backup
      .mockResolvedValueOnce({
        error: "outdated",
        status: 409,
        server_code: "RECOVERY_BACKUP_OUTDATED",
        body: { code: "RECOVERY_BACKUP_OUTDATED", backup_generation: 2000 },
      })
      .mockResolvedValueOnce({ data: { success: true } });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(true);

    expect(encrypt_vault_backup.mock.calls[1][2]).toMatchObject({
      generation: 2001,
    });
    expect(save_recovery_backup.mock.calls[1][4]).not.toHaveProperty(
      "previous_backup_generation",
    );
  });

  it("retries a step-limit refusal from the floor the server reports", async () => {
    get_codes_status.mockResolvedValue({
      data: { verifier_salts: [null], backup_generation: 3 },
    });
    save_recovery_backup
      .mockResolvedValueOnce({
        error: "too far",
        status: 409,
        server_code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
        body: {
          code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
          backup_generation: 2000,
        },
      })
      .mockResolvedValueOnce({ data: { success: true } });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(true);

    expect(save_recovery_backup).toHaveBeenCalledTimes(2);
    expect(encrypt_vault_backup.mock.calls[1][2]).toMatchObject({
      generation: 2001,
    });
  });

  it("sends no generation claim with the backup", async () => {
    get_codes_status.mockResolvedValue({
      data: { verifier_salts: [null], backup_generation: 41 },
    });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(true);

    expect(save_recovery_backup.mock.calls[0][4]).not.toHaveProperty(
      "previous_backup_generation",
    );
  });

  it("stops instead of lowering its floor when the server floor is out of reach", async () => {
    raise_recovery_backup_floor("user-refresh", 3000);
    get_codes_status.mockResolvedValue({
      data: { verifier_salts: [null], backup_generation: 1 },
    });
    save_recovery_backup.mockResolvedValue({
      error: "too far",
      status: 409,
      server_code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
      body: {
        code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
        backup_generation: 5,
      },
    });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(false);

    expect(save_recovery_backup).toHaveBeenCalledTimes(1);
    expect(read_recovery_backup_floor("user-refresh")).toBe(3000);
  });

  it("stops when a step refusal reports an empty server floor", async () => {
    raise_recovery_backup_floor("user-refresh", 3000);
    get_codes_status.mockResolvedValue({
      data: { verifier_salts: [null], backup_generation: 0 },
    });
    save_recovery_backup.mockResolvedValue({
      error: "too far",
      status: 409,
      server_code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
      body: {
        code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
        backup_generation: 0,
      },
    });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(false);

    expect(save_recovery_backup).toHaveBeenCalledTimes(1);
    expect(read_recovery_backup_floor("user-refresh")).toBe(3000);
  });

  it("still rebases when its floor is within one step of the refused floor", async () => {
    raise_recovery_backup_floor("user-refresh", 2500);
    get_codes_status.mockResolvedValue({
      data: { verifier_salts: [null], backup_generation: 1 },
    });
    save_recovery_backup
      .mockResolvedValueOnce({
        error: "too far",
        status: 409,
        server_code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
        body: {
          code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
          backup_generation: 2000,
        },
      })
      .mockResolvedValueOnce({ data: { success: true } });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(true);

    expect(save_recovery_backup).toHaveBeenCalledTimes(2);
    expect(encrypt_vault_backup.mock.calls[1][2]).toMatchObject({
      generation: 2501,
    });
  });

  it("uses the last reported code hash capability when the status fails", async () => {
    note_code_hash_optional(true);
    get_codes_status.mockRejectedValue(new Error("offline"));

    try {
      await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(
        true,
      );
    } finally {
      reset_code_hash_optional();
    }

    expect(generate_all_recovery_shares.mock.calls[0][2]).toEqual({
      include_code_hash: false,
    });
  });

  it("binds above its own floor when the server reports a lower one", async () => {
    raise_recovery_backup_floor("user-refresh", 2000);
    get_codes_status.mockResolvedValue({
      data: { verifier_salts: [null], backup_generation: 1 },
    });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(true);

    expect(save_recovery_backup).toHaveBeenCalledTimes(1);
    expect(encrypt_vault_backup.mock.calls[0][2]).toMatchObject({
      generation: 2001,
    });
  });

  it("retries above the refused generation even when the status has not moved", async () => {
    get_codes_status.mockResolvedValue({
      data: { verifier_salts: [null], backup_generation: 4 },
    });
    save_recovery_backup
      .mockResolvedValueOnce({
        error: "outdated",
        status: 409,
        server_code: "RECOVERY_BACKUP_OUTDATED",
      })
      .mockResolvedValueOnce({ data: { success: true } });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(true);

    const [first, second] = encrypt_vault_backup.mock.calls.map(
      (call) => call[2].generation,
    );

    expect(first).toBe(5);
    expect(second).toBeGreaterThan(first);
  });

  it("keeps binding above a bound generation even when the account reports not ready", async () => {
    readiness.mockResolvedValue({
      ratchet_sync_bound: true,
      recovery_backup_bound: false,
      known: true,
    });
    raise_recovery_backup_floor("user-refresh", 7);

    await expect(
      refresh_recovery_backup(
        { ...vault(), recovery_backup_generation: 7 } as ReturnType<
          typeof vault
        >,
        "pass",
      ),
    ).resolves.toBe(true);

    expect(encrypt_vault_backup.mock.calls[0][2]).toMatchObject({
      generation: 8,
    });
  });

  it("keeps binding when the readiness check fails and the vault holds a bound generation", async () => {
    readiness.mockResolvedValue({
      ratchet_sync_bound: false,
      recovery_backup_bound: false,
      known: false,
    });

    await expect(
      refresh_recovery_backup(
        { ...vault(), recovery_backup_generation: 7 } as ReturnType<
          typeof vault
        >,
        "pass",
      ),
    ).resolves.toBe(true);

    expect(readiness).not.toHaveBeenCalled();
    expect(encrypt_vault_backup.mock.calls[0][2]).toMatchObject({
      generation: 8,
    });
  });

  it("keeps binding when only the vault marker shows a bound backup", async () => {
    readiness.mockResolvedValue({
      ratchet_sync_bound: false,
      recovery_backup_bound: false,
      known: false,
    });

    await expect(
      refresh_recovery_backup(
        { ...vault(), recovery_backup_v2: true } as ReturnType<typeof vault>,
        "pass",
      ),
    ).resolves.toBe(true);

    expect(encrypt_vault_backup.mock.calls[0][2]).toMatchObject({
      generation: 1,
    });
  });

  it("skips the write while readiness is unknown and nothing shows a bound backup", async () => {
    readiness.mockResolvedValue({
      ratchet_sync_bound: false,
      recovery_backup_bound: false,
      known: false,
    });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(false);

    expect(save_recovery_backup).not.toHaveBeenCalled();
  });

  it("writes an unbound first backup while the server is not ready for bound ones", async () => {
    readiness.mockResolvedValue({
      ratchet_sync_bound: false,
      recovery_backup_bound: false,
      known: true,
    });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(true);

    expect(encrypt_vault_backup.mock.calls[0][2]).toBeNull();
    expect(write_vault_merged).not.toHaveBeenCalled();
  });

  it("stamps the bound format marker in the vault after a bound save", async () => {
    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(true);

    expect(write_vault_merged).toHaveBeenCalledWith(
      expect.objectContaining({
        next: expect.objectContaining({
          recovery_backup_generation: 1,
          recovery_backup_v2: true,
        }),
      }),
    );
  });

  it("stays above the local floor when the server reports a much lower generation", async () => {
    raise_recovery_backup_floor("user-refresh", 5000);
    get_codes_status.mockResolvedValue({
      data: { verifier_salts: [null], backup_generation: 10 },
    });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(true);

    expect(encrypt_vault_backup.mock.calls[0][2]).toMatchObject({
      generation: 5001,
    });
    expect(read_recovery_backup_floor("user-refresh")).toBe(5001);
  });

  it("skips the write when the server reports a generation at the end of the range", async () => {
    raise_recovery_backup_floor("user-refresh", 9);
    get_codes_status.mockResolvedValue({
      data: {
        verifier_salts: [null],
        backup_generation: Number.MAX_SAFE_INTEGER - 1,
      },
    });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(false);

    expect(save_recovery_backup).not.toHaveBeenCalled();
    expect(read_recovery_backup_floor("user-refresh")).toBe(9);
  });

  it("skips the write instead of writing unbound at the end of the generation range", async () => {
    await expect(
      refresh_recovery_backup(
        {
          ...vault(),
          recovery_backup_generation: Number.MAX_SAFE_INTEGER,
        } as ReturnType<typeof vault>,
        "pass",
      ),
    ).resolves.toBe(false);

    expect(save_recovery_backup).not.toHaveBeenCalled();
  });

  it("ignores a server generation outside the safe range", async () => {
    get_codes_status.mockResolvedValue({
      data: { verifier_salts: [null], backup_generation: 2 ** 60 },
    });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(true);

    expect(encrypt_vault_backup.mock.calls[0][2]).toMatchObject({
      generation: 1,
    });
  });

  it("does nothing when the vault holds no recovery codes", async () => {
    await expect(refresh_recovery_backup(vault([]), "pass")).resolves.toBe(
      false,
    );
    await expect(
      refresh_recovery_backup(vault(["", null]), "pass"),
    ).resolves.toBe(false);

    expect(save_recovery_backup).not.toHaveBeenCalled();
  });

  it("reports a rejected save and still clears the key", async () => {
    save_recovery_backup.mockResolvedValue({ error: "nope" });

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(false);
    expect(clear_recovery_key).toHaveBeenCalledWith(recovery_key);
  });

  it("swallows a failure while building the backup", async () => {
    build_backup_vault.mockRejectedValue(new Error("boom"));

    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(false);
    expect(save_recovery_backup).not.toHaveBeenCalled();
    expect(clear_recovery_key).toHaveBeenCalledWith(recovery_key);
  });

  const REFUSAL_KEY = "aster_recovery_backup_refusal:user-refresh";
  const CODE_SET = "2026-10-07T00:00:00Z";
  const REFUSAL = {
    error: "confirm",
    status: 403,
    server_code: "STEP_UP_REQUIRED",
  };

  it("remembers a refused save until a later save succeeds", async () => {
    get_codes_status.mockResolvedValue({ data: { created_at: CODE_SET } });
    save_recovery_backup.mockResolvedValue(REFUSAL);
    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(false);

    expect(JSON.parse(localStorage.getItem(REFUSAL_KEY)!)).toEqual({
      code_set: CODE_SET,
      dismissed: false,
    });

    save_recovery_backup.mockResolvedValue({ data: { success: true } });
    await expect(refresh_recovery_backup(vault(), "pass")).resolves.toBe(true);

    expect(localStorage.getItem(REFUSAL_KEY)).toBeNull();
  });

  it("does not remember network or server errors", async () => {
    get_codes_status.mockResolvedValue({ data: { created_at: CODE_SET } });

    for (const response of [
      { error: "offline" },
      { error: "unavailable", status: 503 },
    ]) {
      save_recovery_backup.mockResolvedValue(response);
      await refresh_recovery_backup(vault(), "pass");
    }

    expect(localStorage.getItem(REFUSAL_KEY)).toBeNull();
  });

  it("does not remember a refusal when the code status is unknown", async () => {
    get_codes_status.mockResolvedValue({ error: "offline" });
    save_recovery_backup.mockResolvedValue(REFUSAL);
    await refresh_recovery_backup(vault(), "pass");

    expect(localStorage.getItem(REFUSAL_KEY)).toBeNull();
  });
});
