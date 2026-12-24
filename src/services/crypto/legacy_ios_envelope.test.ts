import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

const account = {
  user: { id: "user-1", email: "sample_user@astermail.org", username: "sample_user" },
};

let current_passphrase: string | null = "correct horse battery staple";
let current_vault: { server_known_swept_ids?: string[] } | null = null;

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => account,
}));

const salt_bytes = new Uint8Array(16).fill(7);

const salt_lookup = vi.hoisted(() => ({
  mode: "ok" as "ok" | "error" | "throw",
  calls: 0,
  current: null as Uint8Array | null,
  retired: [] as Uint8Array[],
  retired_mode: "ok" as "ok" | "throw",
}));

function encode_salt(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes));
}

vi.mock("@/services/api/auth", () => ({
  get_user_salt: async () => {
    salt_lookup.calls++;
    if (salt_lookup.mode === "throw") throw new Error("network");
    if (salt_lookup.mode === "error") return { error: "unavailable" };

    return { data: { salt: encode_salt(salt_lookup.current ?? salt_bytes) } };
  },
  get_retired_login_salts: async () => {
    if (salt_lookup.retired_mode === "throw") throw new Error("network");

    return salt_lookup.retired.map(encode_salt);
  },
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  get_passphrase_from_memory: () => current_passphrase,
  get_vault_from_memory: () => current_vault,
}));

import {
  decrypt_legacy_ios_envelope,
  decrypt_legacy_ios_mail_envelope,
  clear_legacy_ios_envelope_key,
  LEGACY_KEY_RETRY_DELAY_MS,
} from "./legacy_ios_envelope";
import { server_known_kek_id } from "./server_known_keys";
import {
  reset_mail_legacy_retirement,
  sync_mail_legacy_retirement,
} from "./mail_legacy_retirement";

async function derive_ios_key_material(
  password: string,
  salt: Uint8Array,
): Promise<Uint8Array> {
  const material = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: 310000, hash: "SHA-256" },
    material,
    256,
  );

  return new Uint8Array(bits);
}

async function seal_like_ios(
  plaintext: string,
  key_material: Uint8Array,
  nonce: Uint8Array,
): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    "raw",
    key_material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"],
  );
  const sealed = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce },
    key,
    new TextEncoder().encode(plaintext),
  );

  return new Uint8Array(sealed);
}

describe("decrypt_legacy_ios_envelope", () => {
  beforeEach(() => {
    current_passphrase = "correct horse battery staple";
    current_vault = null;
    salt_lookup.mode = "ok";
    salt_lookup.calls = 0;
    salt_lookup.current = null;
    salt_lookup.retired = [];
    salt_lookup.retired_mode = "ok";
    clear_legacy_ios_envelope_key();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  for (const mode of ["error", "throw"] as const) {
    it(`opens the envelope again once a failed salt lookup (${mode}) recovers`, async () => {
      const key_material = await derive_ios_key_material(
        "correct horse battery staple",
        salt_bytes,
      );
      const nonce = new Uint8Array(12).fill(5);
      const ciphertext = await seal_like_ios(
        JSON.stringify({ subject: "Still here" }),
        key_material,
        nonce,
      );
      const started_at = 1_000_000;
      const clock = vi.spyOn(Date, "now").mockReturnValue(started_at);

      salt_lookup.mode = mode;
      expect(await decrypt_legacy_ios_envelope(ciphertext, nonce)).toBeNull();
      expect(salt_lookup.calls).toBe(1);

      salt_lookup.mode = "ok";
      expect(await decrypt_legacy_ios_envelope(ciphertext, nonce)).toBeNull();
      expect(salt_lookup.calls).toBe(1);

      clock.mockReturnValue(started_at + LEGACY_KEY_RETRY_DELAY_MS);

      const plaintext = await decrypt_legacy_ios_envelope(ciphertext, nonce);

      expect(salt_lookup.calls).toBe(2);
      expect(JSON.parse(new TextDecoder().decode(plaintext!))).toEqual({
        subject: "Still here",
        legacy_unverified: true,
      });
    }, 30000);
  }

  it("opens an envelope sealed the way older iOS builds sealed sent mail", async () => {
    const envelope = JSON.stringify({
      subject: "Hello from my phone",
      body_text: "This used to be invisible everywhere else.",
    });
    const key_material = await derive_ios_key_material(
      "correct horse battery staple",
      salt_bytes,
    );
    const nonce = new Uint8Array(12).fill(3);
    const ciphertext = await seal_like_ios(envelope, key_material, nonce);

    const plaintext = await decrypt_legacy_ios_envelope(ciphertext, nonce);

    expect(plaintext).not.toBeNull();
    expect(JSON.parse(new TextDecoder().decode(plaintext!))).toEqual({
      subject: "Hello from my phone",
      body_text: "This used to be invisible everywhere else.",
      legacy_unverified: true,
    });
  }, 30000);

  it("keeps opening old-client envelopes under a swept login key", async () => {
    const key_material = await derive_ios_key_material(
      "correct horse battery staple",
      salt_bytes,
    );
    const nonce = new Uint8Array(12).fill(3);
    const ciphertext = await seal_like_ios(
      JSON.stringify({ subject: "planted" }),
      key_material,
      nonce,
    );

    current_vault = {
      server_known_swept_ids: [server_known_kek_id(key_material)],
    };

    expect(await decrypt_legacy_ios_envelope(ciphertext, nonce)).not.toBeNull();

    current_vault = { server_known_swept_ids: [] };

    expect(await decrypt_legacy_ios_envelope(ciphertext, nonce)).not.toBeNull();
  }, 30000);

  it("opens an older envelope after the login salt was rotated", async () => {
    const key_material = await derive_ios_key_material(
      "correct horse battery staple",
      salt_bytes,
    );
    const nonce = new Uint8Array(12).fill(6);
    const ciphertext = await seal_like_ios(
      JSON.stringify({ subject: "Before rotation" }),
      key_material,
      nonce,
    );

    salt_lookup.current = new Uint8Array(32).fill(9);
    salt_lookup.retired = [salt_bytes];

    const plaintext = await decrypt_legacy_ios_envelope(ciphertext, nonce);

    expect(JSON.parse(new TextDecoder().decode(plaintext!))).toEqual({
      subject: "Before rotation",
      legacy_unverified: true,
    });
  }, 60000);

  it("still opens envelopes under the current salt when retired salts are unavailable", async () => {
    const key_material = await derive_ios_key_material(
      "correct horse battery staple",
      salt_bytes,
    );
    const nonce = new Uint8Array(12).fill(8);
    const ciphertext = await seal_like_ios(
      JSON.stringify({ subject: "Current" }),
      key_material,
      nonce,
    );

    salt_lookup.retired_mode = "throw";

    const plaintext = await decrypt_legacy_ios_envelope(ciphertext, nonce);

    expect(JSON.parse(new TextDecoder().decode(plaintext!))).toEqual({
      subject: "Current",
      legacy_unverified: true,
    });
  }, 30000);

  it("returns null for a nonce that is not a 12-byte AES-GCM nonce", async () => {
    const nonce = new Uint8Array([1]);
    const ciphertext = new Uint8Array(64).fill(9);

    expect(await decrypt_legacy_ios_envelope(ciphertext, nonce)).toBeNull();
  });

  it("returns null when the passphrase is not in memory", async () => {
    current_passphrase = null;

    const nonce = new Uint8Array(12).fill(3);
    const ciphertext = new Uint8Array(64).fill(9);

    expect(await decrypt_legacy_ios_envelope(ciphertext, nonce)).toBeNull();
  }, 30000);

  it("returns null for ciphertext sealed under a different password", async () => {
    const key_material = await derive_ios_key_material(
      "wrong password",
      salt_bytes,
    );
    const nonce = new Uint8Array(12).fill(4);
    const ciphertext = await seal_like_ios("{}", key_material, nonce);

    expect(await decrypt_legacy_ios_envelope(ciphertext, nonce)).toBeNull();
  }, 30000);
});

describe("decrypt_legacy_ios_mail_envelope gate", () => {
  const sealed_text = JSON.stringify({ subject: "Gate check" });
  const nonce = new Uint8Array(12).fill(9);

  async function seal_under_login_key(): Promise<Uint8Array> {
    const key_material = await derive_ios_key_material(
      "correct horse battery staple",
      salt_bytes,
    );

    return seal_like_ios(sealed_text, key_material, nonce);
  }

  beforeEach(() => {
    current_passphrase = "correct horse battery staple";
    salt_lookup.mode = "ok";
    salt_lookup.calls = 0;
    salt_lookup.current = null;
    salt_lookup.retired = [];
    salt_lookup.retired_mode = "ok";
    clear_legacy_ios_envelope_key();
    reset_mail_legacy_retirement();
    localStorage.clear();
  });

  afterEach(() => {
    reset_mail_legacy_retirement();
    localStorage.clear();
  });

  it("opens a login-key envelope while old keys are allowed", async () => {
    const ciphertext = await seal_under_login_key();

    const plaintext = await decrypt_legacy_ios_mail_envelope(
      ciphertext,
      nonce,
      { allow_legacy_keys: true },
    );

    expect(JSON.parse(new TextDecoder().decode(plaintext!))).toEqual({
      ...JSON.parse(sealed_text),
      legacy_unverified: true,
    });
  }, 30000);

  it("refuses a login-key envelope when old keys are not allowed", async () => {
    const ciphertext = await seal_under_login_key();

    const plaintext = await decrypt_legacy_ios_mail_envelope(
      ciphertext,
      nonce,
      { allow_legacy_keys: false },
    );

    expect(plaintext).toBeNull();
    expect(salt_lookup.calls).toBe(0);
  }, 30000);

  it("refuses a login-key envelope by default once the account is retired", async () => {
    const ciphertext = await seal_under_login_key();

    sync_mail_legacy_retirement(
      { mail_legacy_retired: { v: 1, at: "2026-11-17T00:00:00.000Z" } },
      "user-1",
    );

    expect(
      await decrypt_legacy_ios_mail_envelope(ciphertext, nonce),
    ).toBeNull();
    expect(salt_lookup.calls).toBe(0);
  }, 30000);

  it("opens a login-key envelope by default before retirement", async () => {
    const ciphertext = await seal_under_login_key();

    const plaintext = await decrypt_legacy_ios_mail_envelope(ciphertext, nonce);

    expect(JSON.parse(new TextDecoder().decode(plaintext!))).toEqual({
      ...JSON.parse(sealed_text),
      legacy_unverified: true,
    });
  }, 30000);
});
