import { base64_to_array } from "./base64";
import type { DeviceSnapshotRecord } from "./device_recovery_store";

import * as openpgp from "openpgp";
import { beforeEach, describe, expect, it, vi } from "vitest";

const snapshots = new Map<string, DeviceSnapshotRecord>();
const server_secrets = new Map<string, string>();
const vaults_by_blob = new Map<string, Record<string, unknown>>();
const inactive_sets = new Map<string, string>();
let device_key: CryptoKey | null = null;
let flag_on = true;
let memory_vault: Record<string, unknown> | null = null;
let memory_passphrase: string | null = null;
let owned_by: string | null = null;

const put_device_recovery_secret = vi.fn();
const fetch_device_recovery_secrets = vi.fn();
const delete_device_recovery_secrets = vi.fn();
const consume_inactive_key_set = vi.fn();
const commit_recovered_keys = vi.fn();
const save_device_snapshot = vi.fn();

vi.mock("../api/account_key", () => ({
  get_account_key_capabilities: async () => ({ device_recovery: flag_on }),
}));

vi.mock("../api/recovery", () => ({
  put_device_recovery_secret: (id: string, secret: string) =>
    put_device_recovery_secret(id, secret),
  fetch_device_recovery_secrets: (ids: string[]) =>
    fetch_device_recovery_secrets(ids),
  delete_device_recovery_secrets: (ids: string[]) =>
    delete_device_recovery_secrets(ids),
  list_inactive_key_sets: async () => ({
    data: {
      inactive_key_sets: [...inactive_sets.keys()].map((id) => ({ id })),
    },
  }),
  fetch_inactive_key_set: async (id: string) => ({
    data: {
      encrypted_vault: inactive_sets.get(id),
      vault_nonce: "n",
      vault_version: 2,
    },
  }),
  consume_inactive_key_set: (id: string) => consume_inactive_key_set(id),
}));

vi.mock("./device_recovery_store", () => ({
  load_device_recovery_key: async (create: boolean) => {
    if (!device_key && create) {
      device_key = await crypto.subtle.generateKey(
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt", "decrypt"],
      );
    }

    return device_key;
  },
  list_device_snapshots: async (user_id: string) =>
    [...snapshots.values()]
      .filter((record) => record.user_id === user_id)
      .sort((a, b) => b.created_at - a.created_at),
  list_all_device_snapshots: async () =>
    [...snapshots.values()].sort((a, b) => b.created_at - a.created_at),
  save_device_snapshot: (record: DeviceSnapshotRecord) =>
    save_device_snapshot(record),
  delete_device_snapshots: async (ids: string[]) => {
    for (const id of ids) snapshots.delete(id);
  },
  SNAPSHOT_TTL_MS: 14 * 24 * 60 * 60 * 1000,
  SNAPSHOT_REFRESH_MS: 3 * 24 * 60 * 60 * 1000,
}));

vi.mock("./key_manager", () => ({
  decrypt_vault: async (blob: string, _nonce: string, passphrase: string) => {
    const vault = vaults_by_blob.get(blob);

    if (!vault || vault.__passphrase !== passphrase) {
      throw new Error("bad vault");
    }

    return structuredClone(vault);
  },
}));

vi.mock("./memory_key_store", async (original) => ({
  ...(await original<typeof import("./memory_key_store")>()),
  get_vault_from_memory: () => memory_vault,
  get_passphrase_from_memory: () => memory_passphrase,
  get_raw_passphrase_from_memory: () => memory_passphrase,
  is_vault_owned_by: (user_id: string) => user_id === owned_by,
}));

vi.mock("./restore_inactive_keys", () => ({
  harvest_storage_keys: async () => [new Uint8Array(32).fill(7)],
  commit_recovered_keys: (commit: unknown) => commit_recovered_keys(commit),
  commit_allows_consume: (committed: {
    verified: boolean;
    dropped_keks: number;
    dropped_ratchet_keys: number;
  }) =>
    committed.verified &&
    committed.dropped_keks === 0 &&
    committed.dropped_ratchet_keys === 0,
  latest_vault_for_commit: async () => memory_vault,
}));

let session_needed = false;
const session_deferred = new Map<string, () => Promise<unknown>>();

vi.mock("./session_password_access", () => ({
  session_password_needed: () => session_needed && memory_passphrase === null,
  with_session_password: async (
    run: () => Promise<unknown>,
    options: { interactive: boolean; defer_key?: string },
  ) => {
    if (!session_needed || memory_passphrase !== null) return run();
    if (!options.interactive && options.defer_key) {
      session_deferred.set(options.defer_key, run);
    }

    return null;
  },
}));

async function run_deferred_with_password(passphrase: string) {
  const jobs = [...session_deferred.values()];
  const results: unknown[] = [];

  session_deferred.clear();
  memory_passphrase = passphrase;
  try {
    for (const job of jobs) results.push(await job());
  } finally {
    memory_passphrase = null;
  }

  return results;
}

vi.mock("./vault_write_lock", () => ({
  with_vault_write_lock: (fn: () => Promise<unknown>) => fn(),
}));

import {
  maintain_device_snapshot,
  open_device_snapshot,
  refresh_device_snapshot,
  run_device_recovery,
  seal_device_snapshot,
  vault_ciphertext_hash,
} from "./device_recovery";

const USER = "user-1";

const large_history = (count: number) =>
  Array.from({ length: count }, (_, i) => ({
    ratchet_identity_key: `old-${i}-key`.padEnd(5500, "."),
    ratchet_identity_public: `old-${i}`,
    ratchet_signed_prekey: "spk",
    ratchet_signed_prekey_public: "spk-pub",
  }));

async function make_key(passphrase: string) {
  const { privateKey } = await openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ name: "a", email: "a@example.com" }],
    passphrase,
    format: "armored",
  });
  const fingerprint = (
    await openpgp.readPrivateKey({ armoredKey: privateKey })
  ).getFingerprint();

  return { armored: privateKey, fingerprint };
}

function blob(label: string): string {
  return btoa(`vault-ciphertext-${label}-${Math.random()}`);
}

function install_vault(
  label: string,
  identity_key: string,
  passphrase: string,
): { blob: string; vault: Record<string, unknown> } {
  const encoded = blob(label);
  const vault = {
    __passphrase: passphrase,
    identity_key,
    previous_keys: [identity_key],
    legacy_identity_keys: [],
    ratchet_identity_key: `ratchet-${label}`,
    ratchet_identity_public: `ratchet-public-${label}`,
    ratchet_signed_prekey: "spk",
    ratchet_signed_prekey_public: "spk-pub",
  };

  vaults_by_blob.set(encoded, vault);
  localStorage.setItem(`astermail_encrypted_vault_${USER}`, encoded);
  localStorage.setItem(`astermail_vault_nonce_${USER}`, "nonce");
  memory_vault = structuredClone(vault);
  memory_passphrase = passphrase;
  owned_by = USER;

  return { blob: encoded, vault };
}

describe("device recovery", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    snapshots.clear();
    server_secrets.clear();
    vaults_by_blob.clear();
    inactive_sets.clear();
    localStorage.clear();
    device_key = null;
    flag_on = true;
    memory_vault = null;
    memory_passphrase = null;
    owned_by = null;
    session_needed = false;
    session_deferred.clear();

    put_device_recovery_secret.mockImplementation(
      async (id: string, secret: string) => {
        server_secrets.set(id, secret);

        return { data: { success: true } };
      },
    );
    fetch_device_recovery_secrets.mockImplementation(async (ids: string[]) => ({
      data: {
        secrets: ids
          .filter((id) => server_secrets.has(id))
          .map((id) => ({ snapshot_id: id, secret: server_secrets.get(id) })),
      },
    }));
    delete_device_recovery_secrets.mockImplementation(async (ids: string[]) => {
      for (const id of ids) server_secrets.delete(id);

      return { data: { success: true } };
    });
    consume_inactive_key_set.mockResolvedValue({ data: { success: true } });
    commit_recovered_keys.mockResolvedValue({
      written: true,
      verified: true,
      dropped_keks: 0,
      dropped_ratchet_keys: 0,
    });
    save_device_snapshot.mockImplementation(
      async (record: DeviceSnapshotRecord) => {
        snapshots.set(record.snapshot_id, record);

        return true;
      },
    );
  });

  describe("sealing", () => {
    const payload = {
      v: 1,
      identity_key: "id",
      previous_keys: [],
      legacy_identity_keys: [],
      unlocked_keys: [["id", "unlocked"]] as [string, string][],
      storage_keys: [],
      ratchet_keys: [],
    };
    const meta = { user_id: USER, snapshot_id: "snap-1", source_hash: "h1" };

    async function sealed_record() {
      const key = await crypto.subtle.generateKey(
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt", "decrypt"],
      );
      const secret = crypto.getRandomValues(new Uint8Array(32));
      const { iv, sealed } = await seal_device_snapshot(
        payload,
        secret,
        key,
        meta,
      );
      const record: DeviceSnapshotRecord = {
        ...meta,
        created_at: 1,
        iv,
        sealed,
      };

      return { key, secret, record };
    }

    it("opens with the matching device key and server secret", async () => {
      const { key, secret, record } = await sealed_record();

      expect(await open_device_snapshot(record, secret, key)).toEqual(payload);
    });

    it("rejects a wrong server secret", async () => {
      const { key, record } = await sealed_record();
      const wrong = crypto.getRandomValues(new Uint8Array(32));

      expect(await open_device_snapshot(record, wrong, key)).toBeNull();
    });

    it("rejects a different device key", async () => {
      const { secret, record } = await sealed_record();
      const other = await crypto.subtle.generateKey(
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt", "decrypt"],
      );

      expect(await open_device_snapshot(record, secret, other)).toBeNull();
    });

    it("refuses an outer layer sealed without its binding on every platform", async () => {
      const { key, secret, record } = await sealed_record();
      const aad = new TextEncoder().encode(
        `aster-device-recovery-v1|${meta.user_id}|${meta.snapshot_id}|${meta.source_hash}`,
      );
      const combined = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv: record.iv, additionalData: aad },
        key,
        record.sealed,
      );
      const unbound: DeviceSnapshotRecord = {
        ...record,
        sealed: await crypto.subtle.encrypt(
          { name: "AES-GCM", iv: record.iv },
          key,
          combined,
        ),
      };

      expect(await open_device_snapshot(unbound, secret, key)).toBeNull();

      Reflect.set(window, "__TAURI_INTERNALS__", {});
      vi.stubGlobal("navigator", {
        userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
      });

      try {
        expect(await open_device_snapshot(unbound, secret, key)).toBeNull();
      } finally {
        vi.unstubAllGlobals();
        Reflect.deleteProperty(window, "__TAURI_INTERNALS__");
      }
    });

    it("refuses an inner layer sealed without its binding outside the Mac desktop app", async () => {
      const { key, secret } = await sealed_record();
      const inner_key = await crypto.subtle.deriveKey(
        {
          name: "HKDF",
          hash: "SHA-256",
          salt: new TextEncoder().encode(meta.snapshot_id),
          info: new TextEncoder().encode("aster-device-recovery-v1"),
        },
        await crypto.subtle.importKey("raw", secret, "HKDF", false, [
          "deriveKey",
        ]),
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt"],
      );
      const inner_iv = crypto.getRandomValues(new Uint8Array(12));
      const inner = new Uint8Array(
        await crypto.subtle.encrypt(
          { name: "AES-GCM", iv: inner_iv },
          inner_key,
          new TextEncoder().encode(JSON.stringify(payload)),
        ),
      );
      const combined = new Uint8Array(12 + inner.length);

      combined.set(inner_iv, 0);
      combined.set(inner, 12);

      const iv = crypto.getRandomValues(new Uint8Array(12));
      const aad = new TextEncoder().encode(
        `aster-device-recovery-v1|${meta.user_id}|${meta.snapshot_id}|${meta.source_hash}`,
      );
      const record: DeviceSnapshotRecord = {
        ...meta,
        created_at: 1,
        iv,
        sealed: await crypto.subtle.encrypt(
          { name: "AES-GCM", iv, additionalData: aad },
          key,
          combined,
        ),
      };

      expect(await open_device_snapshot(record, secret, key)).toBeNull();
    });

    it("refuses a secret the server returns for another snapshot", async () => {
      const first = await sealed_record();
      const second = await sealed_record();

      expect(
        await open_device_snapshot(
          { ...second.record, snapshot_id: "snap-2" },
          first.secret,
          second.key,
        ),
      ).toBeNull();
      expect(
        await open_device_snapshot(first.record, second.secret, first.key),
      ).toBeNull();
    });

    it("rejects a record whose bound metadata was swapped", async () => {
      const { key, secret, record } = await sealed_record();

      expect(
        await open_device_snapshot(
          { ...record, source_hash: "h2" },
          secret,
          key,
        ),
      ).toBeNull();
      expect(
        await open_device_snapshot(
          { ...record, user_id: "user-2" },
          secret,
          key,
        ),
      ).toBeNull();
    });
  });

  it("does nothing while the flag is off", async () => {
    flag_on = false;
    const key = await make_key("pw");

    install_vault("a", key.armored, "pw");
    inactive_sets.set("set-1", "Zm9v");

    expect((await run_device_recovery(USER)).consumed).toBe(0);
    expect(put_device_recovery_secret).not.toHaveBeenCalled();
    expect(commit_recovered_keys).not.toHaveBeenCalled();
    expect(consume_inactive_key_set).not.toHaveBeenCalled();
    expect(snapshots.size).toBe(0);
  });

  it("takes one snapshot per vault version and stores the secret first", async () => {
    const key = await make_key("pw");

    install_vault("a", key.armored, "pw");

    expect(await refresh_device_snapshot(USER)).toBe(true);
    expect(await refresh_device_snapshot(USER)).toBe(false);
    expect(snapshots.size).toBe(1);
    expect(server_secrets.size).toBe(1);

    const [record] = [...snapshots.values()];

    expect(server_secrets.has(record.snapshot_id)).toBe(true);
    expect(put_device_recovery_secret.mock.invocationCallOrder[0]).toBeLessThan(
      save_device_snapshot.mock.invocationCallOrder[0],
    );
    expect(JSON.stringify([...snapshots.values()])).not.toContain(
      "PRIVATE KEY",
    );
  });

  it("keeps nothing locally when the server refuses the secret", async () => {
    const key = await make_key("pw");

    install_vault("a", key.armored, "pw");
    put_device_recovery_secret.mockResolvedValue({ error: "rate limited" });

    expect(await refresh_device_snapshot(USER)).toBe(false);
    expect(snapshots.size).toBe(0);
  });

  it("drops the server secret when the local save fails", async () => {
    const key = await make_key("pw");

    install_vault("a", key.armored, "pw");
    save_device_snapshot.mockResolvedValue(false);

    expect(await refresh_device_snapshot(USER)).toBe(false);
    expect(server_secrets.size).toBe(0);
  });

  it("recovers old keys under the new password after a reset", async () => {
    const old_key = await make_key("old-pw");
    const old = install_vault("old", old_key.armored, "old-pw");

    await refresh_device_snapshot(USER);

    const new_key = await make_key("new-pw");

    install_vault("new", new_key.armored, "new-pw");
    inactive_sets.set("set-1", old.blob);

    expect((await run_device_recovery(USER)).consumed).toBe(1);
    expect(consume_inactive_key_set).toHaveBeenCalledWith("set-1");

    const commit = commit_recovered_keys.mock.calls[0][0] as {
      passphrase: string;
      identity_keys: { previous_keys: string[]; absorbed: boolean[] };
      ratchet_groups: { ratchet_identity_public: string }[][];
      storage_keys: Uint8Array[];
    };

    expect(commit.passphrase).toBe("new-pw");
    expect(commit.identity_keys.absorbed).toEqual([true]);
    expect(commit.storage_keys).toHaveLength(1);

    let recovered_old = false;

    for (const armored of commit.identity_keys.previous_keys) {
      const locked = await openpgp.readPrivateKey({ armoredKey: armored });

      expect(locked.isDecrypted()).toBe(false);
      if (locked.getFingerprint() !== old_key.fingerprint) continue;

      await openpgp.decryptKey({ privateKey: locked, passphrase: "new-pw" });
      recovered_old = true;
    }

    expect(recovered_old).toBe(true);

    const remaining = [...snapshots.values()];
    const new_hash = await vault_ciphertext_hash(
      localStorage.getItem(`astermail_encrypted_vault_${USER}`)!,
    );

    expect(remaining).toHaveLength(1);
    expect(remaining[0].source_hash).toBe(new_hash);
    expect(server_secrets.size).toBe(1);
  });

  it("holds recovery until the password is entered when the session secret is scoped", async () => {
    const old_key = await make_key("old-pw");
    const old = install_vault("old", old_key.armored, "old-pw");

    await refresh_device_snapshot(USER);

    const new_key = await make_key("new-pw");

    install_vault("new", new_key.armored, "new-pw");
    inactive_sets.set("set-1", old.blob);
    memory_passphrase = null;
    session_needed = true;

    const on_restored = vi.fn();

    expect((await run_device_recovery(USER, on_restored)).consumed).toBe(0);
    expect((await run_device_recovery(USER, on_restored)).consumed).toBe(0);
    expect(on_restored).not.toHaveBeenCalled();
    expect(consume_inactive_key_set).not.toHaveBeenCalled();
    expect([...session_deferred.keys()]).toEqual([`device_recovery:${USER}`]);

    expect(await run_deferred_with_password("new-pw")).toEqual([
      { restored: 1, consumed: 1 },
    ]);
    expect(on_restored).toHaveBeenCalledTimes(1);
    expect(consume_inactive_key_set).toHaveBeenCalledWith("set-1");
    expect(
      (commit_recovered_keys.mock.calls[0][0] as { passphrase: string })
        .passphrase,
    ).toBe("new-pw");
    expect(memory_passphrase).toBeNull();
  });

  it("keeps the archive when the snapshot does not match it", async () => {
    const old_key = await make_key("old-pw");

    install_vault("old", old_key.armored, "old-pw");
    await refresh_device_snapshot(USER);

    const new_key = await make_key("new-pw");

    install_vault("new", new_key.armored, "new-pw");
    inactive_sets.set("set-1", btoa("a-different-archive"));

    expect((await run_device_recovery(USER)).consumed).toBe(0);
    expect(fetch_device_recovery_secrets).not.toHaveBeenCalled();
    expect(commit_recovered_keys).not.toHaveBeenCalled();
    expect(consume_inactive_key_set).not.toHaveBeenCalled();
    expect(snapshots.size).toBe(2);
  });

  it("keeps the archive and snapshot when saving the vault fails", async () => {
    const old_key = await make_key("old-pw");
    const old = install_vault("old", old_key.armored, "old-pw");

    await refresh_device_snapshot(USER);

    const new_key = await make_key("new-pw");

    install_vault("new", new_key.armored, "new-pw");
    inactive_sets.set("set-1", old.blob);
    commit_recovered_keys.mockResolvedValue({
      written: false,
      dropped_keks: 0,
      dropped_ratchet_keys: 0,
    });

    expect((await run_device_recovery(USER)).consumed).toBe(0);
    expect(consume_inactive_key_set).not.toHaveBeenCalled();

    const old_hash = await vault_ciphertext_hash(old.blob);

    expect(
      [...snapshots.values()].some((record) => record.source_hash === old_hash),
    ).toBe(true);
  });

  it("leaves the vault alone when no snapshot matches an archive", async () => {
    const key = await make_key("pw");

    install_vault("a", key.armored, "pw");
    await refresh_device_snapshot(USER);
    inactive_sets.set("set-1", btoa("unrelated-archive"));

    await run_device_recovery(USER);
    await run_device_recovery(USER);

    expect(commit_recovered_keys).not.toHaveBeenCalled();
    expect(put_device_recovery_secret).toHaveBeenCalledTimes(1);
  });

  it("cannot recover once the server secret is gone", async () => {
    const old_key = await make_key("old-pw");
    const old = install_vault("old", old_key.armored, "old-pw");

    await refresh_device_snapshot(USER);
    server_secrets.clear();

    const new_key = await make_key("new-pw");

    install_vault("new", new_key.armored, "new-pw");
    inactive_sets.set("set-1", old.blob);

    expect((await run_device_recovery(USER)).consumed).toBe(0);
    expect(commit_recovered_keys).not.toHaveBeenCalled();
    expect(consume_inactive_key_set).not.toHaveBeenCalled();
  });

  it("prunes old snapshots but keeps any that match an archive", async () => {
    const key = await make_key("pw");
    const first = install_vault("v1", key.armored, "pw");

    await refresh_device_snapshot(USER);
    for (const label of ["v2", "v3", "v4"]) {
      install_vault(label, key.armored, "pw");
      await refresh_device_snapshot(USER);
    }
    inactive_sets.set("set-1", first.blob);
    commit_recovered_keys.mockResolvedValue({
      written: false,
      dropped_keks: 0,
      dropped_ratchet_keys: 0,
    });

    await run_device_recovery(USER);

    const hashes = [...snapshots.values()].map((record) => record.source_hash);

    expect(hashes).toContain(await vault_ciphertext_hash(first.blob));
    expect(snapshots.size).toBe(3);
    expect(server_secrets.size).toBe(3);
  });
  it("takes no snapshot for an account that does not own the vault", async () => {
    const key = await make_key("pw");

    install_vault("a", key.armored, "pw");
    owned_by = "someone-else";

    expect(await refresh_device_snapshot(USER)).toBe(false);
    expect(snapshots.size).toBe(0);
    expect(server_secrets.size).toBe(0);
  });

  it("drops snapshots that outlived the retention window", async () => {
    const key = await make_key("pw");

    install_vault("v1", key.armored, "pw");
    await refresh_device_snapshot(USER);
    for (const record of snapshots.values()) {
      record.created_at = Date.now() - 15 * 24 * 60 * 60 * 1000;
    }

    await run_device_recovery(USER);

    expect(snapshots.size).toBe(1);
    expect(server_secrets.size).toBe(1);

    const [kept] = [...snapshots.values()];

    expect(kept.created_at).toBeGreaterThan(Date.now() - 60_000);
  });

  it("fetches secrets for more snapshots than one request carries", async () => {
    const key = await make_key("pw");

    for (let i = 0; i < 20; i += 1) {
      install_vault(`v${i}`, key.armored, "pw");
      await refresh_device_snapshot(USER);
    }

    const oldest = [...snapshots.values()].sort(
      (a, b) => a.created_at - b.created_at,
    )[0];

    for (const [blob, vault] of vaults_by_blob) {
      if ((await vault_ciphertext_hash(blob)) !== oldest.source_hash) continue;
      void vault;
      inactive_sets.set("set-1", blob);
    }

    expect((await run_device_recovery(USER)).consumed).toBe(1);
    expect(fetch_device_recovery_secrets.mock.calls.length).toBeGreaterThan(0);
    for (const call of fetch_device_recovery_secrets.mock.calls) {
      expect(call[0].length).toBeLessThanOrEqual(16);
    }
  });

  async function reset_with_snapshot() {
    const old_key = await make_key("old-pw");
    const old = install_vault("old", old_key.armored, "old-pw");

    await refresh_device_snapshot(USER);

    const new_key = await make_key("new-pw");

    install_vault("new", new_key.armored, "new-pw");
    inactive_sets.set("set-1", old.blob);

    return old;
  }

  it("carries storage keys that still have items to move", async () => {
    const old_key = await make_key("old-pw");
    const old = install_vault("old", old_key.armored, "old-pw");
    const unswept = "dW5zd2VwdC1rZXktdW5zd2VwdC1rZXktdW5zd2VwdCE=";

    old.vault.unswept_server_known_keks = [unswept];
    memory_vault!.unswept_server_known_keks = [unswept];
    await refresh_device_snapshot(USER);

    const new_key = await make_key("new-pw");

    install_vault("new", new_key.armored, "new-pw");
    inactive_sets.set("set-1", old.blob);
    await run_device_recovery(USER);

    expect(commit_recovered_keys.mock.calls[0][0]).toMatchObject({
      unswept_keks: [[unswept]],
    });
  });

  it("carries a key history of any length", async () => {
    const old_key = await make_key("old-pw");
    const old = install_vault("old", old_key.armored, "old-pw");

    old.vault.ratchet_previous_keys = large_history(95);
    await refresh_device_snapshot(USER);

    const new_key = await make_key("new-pw");

    install_vault("new", new_key.armored, "new-pw");
    inactive_sets.set("set-1", old.blob);
    await run_device_recovery(USER);

    const { ratchet_groups } = commit_recovered_keys.mock.calls[0][0] as {
      ratchet_groups: unknown[][];
    };

    expect(ratchet_groups[0]).toHaveLength(96);
  });

  it.each([
    [87, 0],
    [40, 1],
  ])(
    "consumes an archive only when an older snapshot of %i sets can be complete",
    async (count, consumed) => {
      const old_key = await make_key("old-pw");
      const old = install_vault("old", old_key.armored, "old-pw");

      await refresh_device_snapshot(USER);

      const [record] = [...snapshots.values()];
      const device = device_key!;
      const secret = base64_to_array(server_secrets.get(record.snapshot_id)!);
      const payload = (await open_device_snapshot(record, secret, device))!;

      delete payload.full_history;
      payload.ratchet_keys = large_history(count);
      snapshots.set(record.snapshot_id, {
        ...record,
        ...(await seal_device_snapshot(payload, secret, device, record)),
      });

      const new_key = await make_key("new-pw");

      install_vault("new", new_key.armored, "new-pw");
      inactive_sets.set("set-1", old.blob);

      expect(await run_device_recovery(USER)).toEqual({
        restored: 1,
        consumed,
      });
    },
  );

  it("reports nothing restored when a repeat adds no keys", async () => {
    await reset_with_snapshot();
    commit_recovered_keys.mockResolvedValue({
      written: true,
      verified: false,
      unchanged: true,
      dropped_keks: 0,
      dropped_ratchet_keys: 2,
    });

    expect(await run_device_recovery(USER)).toEqual({
      restored: 0,
      consumed: 0,
    });
    await run_device_recovery(USER);
    expect(commit_recovered_keys).toHaveBeenCalledTimes(1);
  });

  it("keeps the archive when recovered ratchet keys would be dropped", async () => {
    await reset_with_snapshot();
    commit_recovered_keys.mockResolvedValue({
      written: true,
      verified: true,
      dropped_keks: 0,
      dropped_ratchet_keys: 2,
    });

    expect((await run_device_recovery(USER)).consumed).toBe(0);
    expect(consume_inactive_key_set).not.toHaveBeenCalled();
  });

  it("retries a snapshot that did not take at most once a day", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });

    try {
      await reset_with_snapshot();
      commit_recovered_keys.mockResolvedValue({
        written: false,
        dropped_keks: 0,
        dropped_ratchet_keys: 0,
        roundtrip_failed: true,
      });

      await run_device_recovery(USER);
      await run_device_recovery(USER);
      expect(commit_recovered_keys).toHaveBeenCalledTimes(1);

      vi.setSystemTime(Date.now() + 25 * 60 * 60 * 1000);
      await run_device_recovery(USER);
      expect(commit_recovered_keys).toHaveBeenCalledTimes(2);
    } finally {
      vi.useRealTimers();
    }
  });

  it("stops retrying a snapshot after three failed attempts", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });

    try {
      await reset_with_snapshot();
      commit_recovered_keys.mockResolvedValue({
        written: false,
        dropped_keks: 0,
        dropped_ratchet_keys: 0,
        roundtrip_failed: true,
      });

      for (let day = 0; day < 5; day += 1) {
        await run_device_recovery(USER);
        vi.setSystemTime(Date.now() + 25 * 60 * 60 * 1000);
      }

      expect(commit_recovered_keys).toHaveBeenCalledTimes(3);
      expect(consume_inactive_key_set).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });

  it("stops repeating a recovery when the list is full", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });

    try {
      await reset_with_snapshot();
      commit_recovered_keys.mockResolvedValue({
        written: true,
        verified: true,
        dropped_keks: 1,
        dropped_ratchet_keys: 0,
      });

      await run_device_recovery(USER);
      await run_device_recovery(USER);
      expect(commit_recovered_keys).toHaveBeenCalledTimes(1);

      for (let day = 0; day < 5; day += 1) {
        vi.setSystemTime(Date.now() + 25 * 60 * 60 * 1000);
        await run_device_recovery(USER);
      }

      expect(commit_recovered_keys).toHaveBeenCalledTimes(3);
      expect(consume_inactive_key_set).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });

  it("does not spend an attempt when the vault could not be saved", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });

    try {
      await reset_with_snapshot();
      commit_recovered_keys.mockResolvedValue({
        written: false,
        dropped_keks: 0,
        dropped_ratchet_keys: 0,
      });

      for (let run = 0; run < 5; run += 1) {
        await run_device_recovery(USER);
      }

      expect(commit_recovered_keys).toHaveBeenCalledTimes(5);
      expect(
        localStorage.getItem(`astermail_device_recovery_attempts_${USER}`),
      ).toBeNull();

      commit_recovered_keys.mockResolvedValue({
        written: true,
        verified: true,
        dropped_keks: 0,
        dropped_ratchet_keys: 0,
      });

      expect((await run_device_recovery(USER)).consumed).toBe(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it("keeps the archive when the snapshot has no set aside key list", async () => {
    const old_key = await make_key("old-pw");
    const old = install_vault("old", old_key.armored, "old-pw");

    await refresh_device_snapshot(USER);

    const [record] = [...snapshots.values()];
    const device = device_key!;
    const secret = base64_to_array(server_secrets.get(record.snapshot_id)!);
    const payload = (await open_device_snapshot(record, secret, device))!;

    delete payload.set_aside_keks;
    snapshots.set(record.snapshot_id, {
      ...record,
      ...(await seal_device_snapshot(payload, secret, device, record)),
    });

    const new_key = await make_key("new-pw");

    install_vault("new", new_key.armored, "new-pw");
    inactive_sets.set("set-1", old.blob);

    expect(await run_device_recovery(USER)).toEqual({
      restored: 1,
      consumed: 0,
    });
    expect(commit_recovered_keys).toHaveBeenCalled();
    expect(consume_inactive_key_set).not.toHaveBeenCalled();
  });

  it("does not spend an attempt when the saved vault cannot be read", async () => {
    await reset_with_snapshot();
    commit_recovered_keys.mockResolvedValue({
      written: true,
      verified: false,
      unreadable: true,
      dropped_keks: 0,
      dropped_ratchet_keys: 0,
    });

    expect(await run_device_recovery(USER)).toEqual({
      restored: 1,
      consumed: 0,
    });
    expect(consume_inactive_key_set).not.toHaveBeenCalled();
    expect(
      localStorage.getItem(`astermail_device_recovery_attempts_${USER}`),
    ).toBeNull();
  });

  it("renews the snapshot of an unchanged vault every three days", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });

    try {
      const key = await make_key("pw");

      install_vault("v1", key.armored, "pw");
      await refresh_device_snapshot(USER);

      const [first] = [...snapshots.keys()];

      vi.setSystemTime(Date.now() + 2 * 24 * 60 * 60 * 1000);
      expect(await refresh_device_snapshot(USER)).toBe(false);

      vi.setSystemTime(Date.now() + 2 * 24 * 60 * 60 * 1000);
      expect(await refresh_device_snapshot(USER)).toBe(true);

      expect(snapshots.size).toBe(1);
      expect(snapshots.has(first)).toBe(false);
      expect(server_secrets.has(first)).toBe(false);
      expect(server_secrets.size).toBe(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it("clears the retry record once a snapshot is absorbed", async () => {
    await reset_with_snapshot();

    expect((await run_device_recovery(USER)).consumed).toBe(1);
    expect(
      localStorage.getItem(`astermail_device_recovery_attempts_${USER}`),
    ).toBeNull();
  });

  it("waits before uploading again after the server refuses a secret", async () => {
    const key = await make_key("pw");

    install_vault("a", key.armored, "pw");
    put_device_recovery_secret.mockResolvedValue({
      error: "slow down",
      status: 429,
    });

    expect(await refresh_device_snapshot(USER)).toBe(false);
    expect(await refresh_device_snapshot(USER)).toBe(false);
    expect(put_device_recovery_secret).toHaveBeenCalledTimes(1);
  });

  it("drops expired snapshots of other accounts on this device", async () => {
    const key = await make_key("pw");

    install_vault("a", key.armored, "pw");
    await refresh_device_snapshot(USER);

    const [own] = [...snapshots.values()];

    snapshots.set("other-old", {
      ...own,
      snapshot_id: "other-old",
      user_id: "user-2",
      created_at: Date.now() - 31 * 24 * 60 * 60 * 1000,
    });
    snapshots.set("other-new", {
      ...own,
      snapshot_id: "other-new",
      user_id: "user-2",
    });

    await maintain_device_snapshot(USER);

    expect(snapshots.has("other-old")).toBe(false);
    expect(snapshots.has("other-new")).toBe(true);
    expect(delete_device_recovery_secrets).not.toHaveBeenCalledWith([
      "other-old",
    ]);
  });

  it("prunes on the periodic refresh using the last known archives", async () => {
    const key = await make_key("pw");
    const first = install_vault("v1", key.armored, "pw");

    await refresh_device_snapshot(USER);
    inactive_sets.set("set-1", first.blob);
    commit_recovered_keys.mockResolvedValue({
      written: false,
      dropped_keks: 0,
      dropped_ratchet_keys: 0,
    });
    await run_device_recovery(USER);

    for (const label of ["v2", "v3", "v4"]) {
      install_vault(label, key.armored, "pw");
      await maintain_device_snapshot(USER);
    }

    const hashes = [...snapshots.values()].map((record) => record.source_hash);

    expect(hashes).toContain(await vault_ciphertext_hash(first.blob));
    expect(snapshots.size).toBe(3);
    expect(server_secrets.size).toBe(3);
  });

  it("does not refresh on the periodic tick while the flag is off", async () => {
    flag_on = false;
    const key = await make_key("pw");

    install_vault("a", key.armored, "pw");
    await maintain_device_snapshot(USER);

    expect(put_device_recovery_secret).not.toHaveBeenCalled();
  });
});
