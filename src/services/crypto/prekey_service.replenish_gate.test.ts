import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

const store = new Map<string, string>();

vi.stubGlobal("localStorage", {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => store.set(k, v),
  removeItem: (k: string) => store.delete(k),
  clear: () => store.clear(),
});

const post_mock = vi.fn();
const get_mock = vi.fn();
const delete_mock = vi.fn();
const vault_state = { in_memory: true };
const account_state = { id: "u1" };

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: (...args: unknown[]) => get_mock(...args),
    post: (...args: unknown[]) => post_mock(...args),
    delete: (...args: unknown[]) => delete_mock(...args),
  },
}));

vi.mock("../api/client", () => ({
  api_client: {
    get: (...args: unknown[]) => get_mock(...args),
    post: (...args: unknown[]) => post_mock(...args),
    delete: (...args: unknown[]) => delete_mock(...args),
  },
}));

vi.mock("./memory_key_store", () => {
  const vault = { data_kek: btoa(String.fromCharCode(...new Uint8Array(32))) };

  return {
    has_vault_in_memory: () => vault_state.in_memory,
    get_derived_encryption_key: () => new Uint8Array(32),
    get_vault_from_memory: () => vault,
  };
});

vi.mock("./encrypted_storage", () => ({
  encrypted_get: async () => null,
  encrypted_set: async () => {},
  encrypted_delete: async () => {},
}));

async function make_aes_key(): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new Uint8Array(32),
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

vi.mock("./ratchet_sync", () => ({
  derive_ratchet_encryption_key: async () => make_aes_key(),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => account_state.id,
}));

const STATUS_URL = "/crypto/v1/keys/prekeys/status";
const UPLOAD_URL = "/crypto/v1/keys/prekeys";
const SECRETS_URL = "/crypto/v1/ratchet/pq-secret/bulk";

function prekey_uploads(): unknown[][] {
  return post_mock.mock.calls.filter(([url]) => String(url) === UPLOAD_URL);
}

function fail_prekey_uploads() {
  post_mock.mockImplementation(async (url: string) =>
    String(url) === UPLOAD_URL
      ? { error: "offline" }
      : { data: { status: "ok" } },
  );
}

function set_status(response: unknown) {
  get_mock.mockImplementation(async (url: string) =>
    String(url) === STATUS_URL ? response : { error: "unexpected" },
  );
}

async function fresh_prekey_service() {
  vi.resetModules();

  return import("./prekey_service");
}

beforeEach(() => {
  store.clear();
  vault_state.in_memory = true;
  account_state.id = "u1";
  post_mock.mockReset();
  get_mock.mockReset();
  delete_mock.mockReset();
  post_mock.mockResolvedValue({ data: { status: "ok" } });
  delete_mock.mockResolvedValue({ data: { success: true } });
});

afterEach(() => {
  vi.useRealTimers();
});

describe("prekey replenishment only uploads when the pool is actually low", () => {
  it("uploads nothing when the server reports a healthy pool", async () => {
    const service_mod = await fresh_prekey_service();

    set_status({
      data: { pq_prekeys_available: 260, needs_pq_replenishment: false },
    });

    const result = await service_mod.generate_and_upload_prekeys();

    expect(result).toBe(false);
    expect(prekey_uploads()).toHaveLength(0);
  });

  it("uploads when the server reports the pool is below threshold", async () => {
    const service_mod = await fresh_prekey_service();

    set_status({
      data: { pq_prekeys_available: 2, needs_pq_replenishment: true },
    });

    const result = await service_mod.generate_and_upload_prekeys();

    expect(result).toBe(true);
    expect(prekey_uploads()).toHaveLength(1);
  });

  it("checks again after a low report arrives inside the debounce", async () => {
    vi.useFakeTimers();

    const service_mod = await fresh_prekey_service();

    set_status({
      data: { pq_prekeys_available: 9, needs_pq_replenishment: false },
    });
    await service_mod.check_and_replenish_prekeys();

    set_status({
      data: { pq_prekeys_available: 8, needs_pq_replenishment: false },
    });
    await service_mod.check_and_replenish_prekeys(8);
    await service_mod.check_and_replenish_prekeys(8);
    expect(prekey_uploads()).toHaveLength(0);

    await vi.advanceTimersByTimeAsync(65000);
    vi.useRealTimers();
    await vi.waitFor(() => expect(prekey_uploads()).toHaveLength(1));
  });

  it("checks again after a reported refill fails to upload", async () => {
    vi.useFakeTimers();

    const service_mod = await fresh_prekey_service();

    set_status({
      data: { pq_prekeys_available: 7, needs_pq_replenishment: false },
    });
    post_mock.mockResolvedValue({ error: "offline" });
    await service_mod.check_and_replenish_prekeys(7);

    const failed = prekey_uploads().length;

    post_mock.mockResolvedValue({ data: { status: "ok" } });
    await vi.advanceTimersByTimeAsync(65000);
    vi.useRealTimers();
    await vi.waitFor(() =>
      expect(prekey_uploads().length).toBeGreaterThan(failed),
    );
  });

  it("drops a pending refill once another account is signed in", async () => {
    vi.useFakeTimers();

    const service_mod = await fresh_prekey_service();

    set_status({
      data: { pq_prekeys_available: 7, needs_pq_replenishment: false },
    });
    post_mock.mockResolvedValue({ error: "offline" });
    await service_mod.check_and_replenish_prekeys(7);

    const failed = prekey_uploads().length;

    account_state.id = "u2";
    post_mock.mockResolvedValue({ data: { status: "ok" } });
    await vi.advanceTimersByTimeAsync(7200000);
    vi.useRealTimers();
    await new Promise((resolve) => setTimeout(resolve, 100));

    expect(prekey_uploads().length).toBe(failed);
  });

  it("uploads nothing when the account changes during the status check", async () => {
    const service_mod = await fresh_prekey_service();

    get_mock.mockImplementation(async (url: string) => {
      if (String(url) !== STATUS_URL) return { error: "unexpected" };

      account_state.id = "u2";

      return { data: { pq_prekeys_available: 2, needs_pq_replenishment: true } };
    });

    expect(await service_mod.generate_and_upload_prekeys()).toBe(false);
    expect(post_mock).not.toHaveBeenCalled();
  });

  it("publishes no keys when the account changes after the secrets upload", async () => {
    const service_mod = await fresh_prekey_service();

    set_status({
      data: { pq_prekeys_available: 2, needs_pq_replenishment: true },
    });
    post_mock.mockImplementation(async (url: string) => {
      if (String(url) === SECRETS_URL) account_state.id = "u2";

      return { data: { status: "ok" } };
    });

    expect(await service_mod.generate_and_upload_prekeys()).toBe(false);
    expect(prekey_uploads()).toHaveLength(0);
    expect(delete_mock).not.toHaveBeenCalled();
    expect(
      JSON.parse(store.get("aster_pq_pending_rollback:u1") ?? "[]"),
    ).not.toHaveLength(0);
    expect(store.has("aster_pq_pending_rollback:u2")).toBe(false);
  });

  it("keeps checking until a reported low pool is refilled", async () => {
    vi.useFakeTimers();

    const service_mod = await fresh_prekey_service();

    set_status({
      data: { pq_prekeys_available: 7, needs_pq_replenishment: false },
    });
    fail_prekey_uploads();
    await service_mod.check_and_replenish_prekeys(7);
    await vi.advanceTimersByTimeAsync(65000);
    await vi.waitFor(() => expect(prekey_uploads()).toHaveLength(2));

    post_mock.mockResolvedValue({ data: { status: "ok" } });
    await vi.advanceTimersByTimeAsync(130000);
    await vi.waitFor(() => expect(prekey_uploads()).toHaveLength(3));

    await vi.advanceTimersByTimeAsync(7200000);
    expect(prekey_uploads()).toHaveLength(3);
  });

  it("publishes no keys and checks again when their secrets fail to upload", async () => {
    vi.useFakeTimers();

    const service_mod = await fresh_prekey_service();

    set_status({
      data: { pq_prekeys_available: 7, needs_pq_replenishment: false },
    });
    post_mock.mockImplementation(async (url: string) =>
      String(url) === SECRETS_URL
        ? { error: "offline" }
        : { data: { status: "ok" } },
    );
    await service_mod.check_and_replenish_prekeys(7);
    expect(prekey_uploads()).toHaveLength(0);
    expect(
      post_mock.mock.calls.filter(([url]) => String(url) === SECRETS_URL),
    ).toHaveLength(1);
    expect(delete_mock).not.toHaveBeenCalled();

    post_mock.mockResolvedValue({ data: { status: "ok" } });
    await vi.advanceTimersByTimeAsync(65000);
    await vi.waitFor(() => expect(prekey_uploads()).toHaveLength(1));
  });

  it("keeps a failed report open while the vault is locked", async () => {
    vi.useFakeTimers();

    const service_mod = await fresh_prekey_service();

    set_status({
      data: { pq_prekeys_available: 7, needs_pq_replenishment: false },
    });
    fail_prekey_uploads();
    await service_mod.check_and_replenish_prekeys(7);
    expect(prekey_uploads()).toHaveLength(1);

    post_mock.mockResolvedValue({ data: { status: "ok" } });
    vault_state.in_memory = false;
    await vi.advanceTimersByTimeAsync(65000);
    expect(prekey_uploads()).toHaveLength(1);

    vault_state.in_memory = true;
    await vi.advanceTimersByTimeAsync(130000);
    await vi.waitFor(() => expect(prekey_uploads()).toHaveLength(2));
  });

  it("keeps a failed report open when a reconnect sees a healthy status count", async () => {
    vi.useFakeTimers();

    const service_mod = await fresh_prekey_service();

    set_status({
      data: { pq_prekeys_available: 7, needs_pq_replenishment: false },
    });
    fail_prekey_uploads();
    await service_mod.check_and_replenish_prekeys(7);
    expect(prekey_uploads()).toHaveLength(1);

    post_mock.mockResolvedValue({ data: { status: "ok" } });
    set_status({
      data: { pq_prekeys_available: 28, needs_pq_replenishment: false },
    });
    await vi.advanceTimersByTimeAsync(6000);
    await service_mod.check_and_replenish_prekeys();
    expect(prekey_uploads()).toHaveLength(1);

    await vi.advanceTimersByTimeAsync(59000);
    await vi.waitFor(() => expect(prekey_uploads()).toHaveLength(2));
  });

  it("starts a new report at the short delay after a long backoff", async () => {
    vi.useFakeTimers();

    const service_mod = await fresh_prekey_service();

    set_status({
      data: { pq_prekeys_available: 7, needs_pq_replenishment: false },
    });
    fail_prekey_uploads();
    await service_mod.check_and_replenish_prekeys(7);
    await vi.advanceTimersByTimeAsync(65000);
    await vi.waitFor(() => expect(prekey_uploads()).toHaveLength(2));
    await vi.advanceTimersByTimeAsync(130000);
    await vi.waitFor(() => expect(prekey_uploads()).toHaveLength(3));
    await vi.advanceTimersByTimeAsync(10000);

    post_mock.mockResolvedValue({ data: { status: "ok" } });
    await service_mod.check_and_replenish_prekeys(7);
    expect(prekey_uploads()).toHaveLength(4);

    await service_mod.check_and_replenish_prekeys(7);
    expect(prekey_uploads()).toHaveLength(4);
    await vi.advanceTimersByTimeAsync(65000);
    await vi.waitFor(() => expect(prekey_uploads()).toHaveLength(5));
  });

  it("refills a reported low pool even when the status count looks healthy", async () => {
    vi.useFakeTimers();

    const service_mod = await fresh_prekey_service();

    set_status({
      data: { pq_prekeys_available: 28, needs_pq_replenishment: false },
    });
    await service_mod.check_and_replenish_prekeys();
    await service_mod.check_and_replenish_prekeys(8);
    expect(prekey_uploads()).toHaveLength(0);

    await vi.advanceTimersByTimeAsync(65000);
    await vi.waitFor(() => expect(prekey_uploads()).toHaveLength(1));

    await vi.advanceTimersByTimeAsync(7200000);
    expect(prekey_uploads()).toHaveLength(1);
  });

  it("uploads for a brand new account with an empty pool", async () => {
    const service_mod = await fresh_prekey_service();

    set_status({
      data: { pq_prekeys_available: 0, needs_pq_replenishment: true },
    });

    const result = await service_mod.generate_and_upload_prekeys();

    expect(result).toBe(true);
    expect(prekey_uploads()).toHaveLength(1);
  });

  it("still uploads when the status check fails so the pool can never starve", async () => {
    const service_mod = await fresh_prekey_service();

    set_status({ error: "server error" });

    const result = await service_mod.generate_and_upload_prekeys();

    expect(result).toBe(true);
    expect(prekey_uploads()).toHaveLength(1);
  });

  it("still uploads when the status request throws", async () => {
    const service_mod = await fresh_prekey_service();

    get_mock.mockImplementation(async () => {
      throw new Error("network down");
    });

    const result = await service_mod.generate_and_upload_prekeys();

    expect(result).toBe(true);
    expect(prekey_uploads()).toHaveLength(1);
  });

  it("keeps the forced self-heal path unconditional", async () => {
    const service_mod = await fresh_prekey_service();

    set_status({
      data: { pq_prekeys_available: 500, needs_pq_replenishment: false },
    });

    const result = await service_mod.generate_and_upload_prekeys(true);

    expect(result).toBe(true);
    expect(prekey_uploads()).toHaveLength(1);
    expect(
      get_mock.mock.calls.filter(([url]) => String(url) === STATUS_URL),
    ).toHaveLength(0);
  });
});

describe("prekey replenishment after the server reports a low pool", () => {
  it("refills when the server reports a low pool above the status threshold", async () => {
    const service_mod = await fresh_prekey_service();

    set_status({
      data: { pq_prekeys_available: 8, needs_pq_replenishment: false },
    });

    await service_mod.check_and_replenish_prekeys(8);

    expect(prekey_uploads()).toHaveLength(1);
  });

  it("refills when the server reports an empty pool", async () => {
    const service_mod = await fresh_prekey_service();

    set_status({
      data: { pq_prekeys_available: 0, needs_pq_replenishment: false },
    });

    await service_mod.check_and_replenish_prekeys(0);

    expect(prekey_uploads()).toHaveLength(1);
  });

  it("refills at sign in when the low pool report was missed", async () => {
    for (const [available, uploads] of [
      [5, 1],
      [8, 1],
      [9, 0],
    ]) {
      const service_mod = await fresh_prekey_service();

      post_mock.mockClear();
      set_status({
        data: {
          pq_prekeys_available: available,
          needs_pq_replenishment: false,
        },
      });

      await service_mod.check_and_replenish_prekeys();

      expect(prekey_uploads()).toHaveLength(uploads);
    }
  });

  it("asks for the status when only the one time pool is reported low", async () => {
    const service_mod = await fresh_prekey_service();

    set_status({
      data: { pq_prekeys_available: 260, needs_pq_replenishment: false },
    });

    await service_mod.check_and_replenish_prekeys(-1);
    await service_mod.check_and_replenish_prekeys(undefined);

    expect(prekey_uploads()).toHaveLength(0);
  });

  it("ignores a reported count that is not a small whole number", async () => {
    for (const remaining of [500, 2.5, "3", null, Number.NaN]) {
      const service_mod = await fresh_prekey_service();

      post_mock.mockClear();
      set_status({
        data: { pq_prekeys_available: 260, needs_pq_replenishment: false },
      });

      await service_mod.check_and_replenish_prekeys(remaining);

      expect(prekey_uploads()).toHaveLength(0);
    }
  });
});
