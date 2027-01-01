import { describe, it, expect, vi, beforeEach } from "vitest";

const store = new Map<string, string>();

vi.stubGlobal("localStorage", {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => store.set(k, v),
  removeItem: (k: string) => store.delete(k),
  clear: () => store.clear(),
});

const limits_store = new Map<string, unknown>();

vi.mock("@/services/crypto/pq_reconciler_limits", () => ({
  read_reconciler_limits: async (uid: string | null) =>
    structuredClone(
      limits_store.get(uid ?? "") ?? {
        ran_at: 0,
        self_heal_at: 0,
        self_heal_keys: {},
      },
    ),
  write_reconciler_limits: async (uid: string | null, limits: unknown) => {
    limits_store.set(uid ?? "", structuredClone(limits));

    return true;
  },
}));

const generate_and_upload_prekeys_mock = vi.fn();
const server_ids_mock = vi.fn();

vi.mock("@/services/crypto/prekey_service", () => ({
  generate_and_upload_prekeys: (...args: unknown[]) =>
    generate_and_upload_prekeys_mock(...args),
}));

vi.mock("@/services/crypto/pq_prekey_store", () => ({
  list_pq_secret_ids: async () => [],
  fetch_server_pq_key_ids: () => server_ids_mock(),
  load_pq_secret: async () => null,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  has_vault_in_memory: () => true,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "u1",
}));

vi.mock("@/services/api/client", () => ({
  api_client: { get: vi.fn(), post: vi.fn(), delete: vi.fn() },
}));

import { handle_missing_pq_secret } from "./pq_secret_reconciler";

describe("handle_missing_pq_secret concurrency (494-request storm fix)", () => {
  beforeEach(() => {
    store.clear();
    limits_store.clear();
    server_ids_mock.mockReset();
    server_ids_mock.mockImplementation(async () => new Set([41, 42]));
    generate_and_upload_prekeys_mock.mockReset();
    generate_and_upload_prekeys_mock.mockImplementation(async () => {
      await new Promise((r) => setTimeout(r, 5));

      return true;
    });
  });

  it("runs rotate_pq_pool only once when many decrypt failures fire concurrently", async () => {
    const calls = Array.from({ length: 494 }, () => handle_missing_pq_secret());

    await Promise.all(calls);

    expect(generate_and_upload_prekeys_mock).toHaveBeenCalledTimes(1);
  });

  it("still self-heals normally for a single, isolated failure", async () => {
    await handle_missing_pq_secret();

    expect(generate_and_upload_prekeys_mock).toHaveBeenCalledTimes(1);
    expect(generate_and_upload_prekeys_mock).toHaveBeenCalledWith(true);
  });

  it("respects the 10-minute cooldown for a second isolated failure right after the first", async () => {
    await handle_missing_pq_secret();
    await handle_missing_pq_secret();

    expect(generate_and_upload_prekeys_mock).toHaveBeenCalledTimes(1);
  });

  it("keeps the self-heal limits out of localStorage", async () => {
    await handle_missing_pq_secret(41);

    expect(generate_and_upload_prekeys_mock).toHaveBeenCalledTimes(1);
    expect(
      [...store.keys()].filter((k) => k.startsWith("astermail_pq_self_heal")),
    ).toEqual([]);
  });

  it("ignores a cooldown planted in localStorage", async () => {
    store.set("astermail_pq_self_heal_at_u1", String(Date.now()));

    await handle_missing_pq_secret();

    expect(generate_and_upload_prekeys_mock).toHaveBeenCalledTimes(1);
  });

  it("does nothing for a key id the server does not list for this account", async () => {
    await handle_missing_pq_secret(999);

    expect(generate_and_upload_prekeys_mock).not.toHaveBeenCalled();
    expect(limits_store.size).toBe(0);
  });

  it("still rotates for a listed key right after an unlisted one", async () => {
    await handle_missing_pq_secret(999);
    await handle_missing_pq_secret(41);

    expect(generate_and_upload_prekeys_mock).toHaveBeenCalledTimes(1);
  });

  it("rotates for a listed key that arrives together with an unlisted one", async () => {
    await Promise.all([
      handle_missing_pq_secret(999),
      handle_missing_pq_secret(41),
    ]);

    expect(generate_and_upload_prekeys_mock).toHaveBeenCalledTimes(1);
  });

  it("retries later when the key list cannot be read", async () => {
    server_ids_mock.mockImplementationOnce(async () => null);

    await handle_missing_pq_secret(41);
    expect(generate_and_upload_prekeys_mock).not.toHaveBeenCalled();

    await handle_missing_pq_secret(41);
    expect(generate_and_upload_prekeys_mock).toHaveBeenCalledTimes(1);
  });

  it("reads the key list once when many failures arrive together", async () => {
    await Promise.all(
      Array.from({ length: 50 }, () => handle_missing_pq_secret(42)),
    );

    expect(server_ids_mock).toHaveBeenCalledTimes(1);
    expect(generate_and_upload_prekeys_mock).toHaveBeenCalledTimes(1);
  });
});
