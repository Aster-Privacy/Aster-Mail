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

import {
  describe,
  it,
  expect,
  beforeAll,
  beforeEach,
  afterEach,
  vi,
} from "vitest";
import { ml_kem768 } from "@noble/post-quantum/ml-kem.js";
import * as openpgp from "openpgp";

const h = vi.hoisted(() => ({
  vault: null as unknown,
  user_id: "6f1c2a4e-9b3d-4c8e-a1f2-3d4e5f6a7b8c",
}));

vi.mock("@/services/crypto/memory_key_store", async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  get_vault_from_memory: () => h.vault,
  get_passphrase_from_memory: () => "correct horse battery staple",
  get_passphrase_bytes: () => new Uint8Array(32).fill(1),
  wait_for_keys_ready: vi.fn(async () => {}),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async () => ({ code: "NOT_FOUND" })),
    put: vi.fn(async () => ({ data: {} })),
    post: vi.fn(async () => ({ data: {} })),
    delete: vi.fn(async () => ({})),
  },
}));

vi.mock("@/services/account_manager", async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  get_current_account: vi.fn(async () => ({ user: { id: h.user_id } })),
}));

vi.mock("@/services/format_retirement", async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  record_format_floor: vi.fn(async () => true),
}));

import {
  can_open_inbound_envelope,
  decrypt_mail_envelope,
} from "@/components/email/shared/decrypt_envelope";
import {
  clear_envelope_cache,
  decrypt_envelope,
} from "@/hooks/email_list_helpers/decrypt";
import {
  decrypt_envelope_for_search,
  reset_legacy_migration_state,
} from "@/hooks/use_search/envelope";
import { api_client } from "@/services/api/client";
import { clear_vault_from_memory } from "@/services/crypto/memory_key_store";
import { reset_vault_refresh_state } from "@/services/crypto/vault_refresh";
import {
  import_ke_public_key,
  compute_agreement_bits,
  derive_aes_key_from_bytes,
} from "@/services/crypto/key_manager";
import { array_to_base64 } from "@/services/crypto/base64";
import { encrypt_envelope_with_bytes } from "@/services/crypto/envelope";
import { reset_kept_item_floors } from "@/components/email/shared/inbound_envelope_floor";
import { record_format_floor } from "@/services/format_retirement";
import {
  reset_format_retirements,
  sync_format_retirements,
  with_format_retired,
} from "@/services/format_retirement/record";
import {
  clear_ratchet_verification_status,
  get_message_sender_identity,
} from "@/services/crypto/ratchet_verification_status";

const encode = (text: string) => new TextEncoder().encode(text);
const ECIES_BOUND_INFO = encode("aster-inbound-v2");
const PQ_BOUND_INFO = encode("aster-inbound-pq-v2");
const PQ_TRANSCRIPT_LABEL = encode("aster-inbound-pq-v3");
const BOUND_AAD_LABEL = encode("aster-inbound-v2");
const ITEM_AAD_LABEL = encode("aster-inbound-v3");
const FLOOR_AT = Date.UTC(2026, 11, 1);

interface TestIdentity {
  private_jwk: JsonWebKey;
  public_raw: Uint8Array;
  pq_seed_b64: string;
  pq_public: Uint8Array;
}

function uuid_bytes(id: string): Uint8Array {
  const hex = id.replace(/-/g, "");

  return Uint8Array.from({ length: 16 }, (_, i) =>
    parseInt(hex.slice(i * 2, i * 2 + 2), 16),
  );
}

function v7_id(at_ms: number, tail: string): string {
  const time = at_ms.toString(16).padStart(12, "0");

  return `${time.slice(0, 8)}-${time.slice(8)}-7abc-8def-${tail}`;
}

function concat(parts: Uint8Array[]): Uint8Array {
  const out = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
  let offset = 0;

  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }

  return out;
}

function b64url_bytes(value: string | undefined): Uint8Array {
  const b64 = (value ?? "").replace(/-/g, "+").replace(/_/g, "/");

  return Uint8Array.from(
    atob(b64.padEnd(Math.ceil(b64.length / 4) * 4, "=")),
    (c) => c.charCodeAt(0),
  );
}

async function generate_identity(): Promise<TestIdentity> {
  const keypair = await crypto.subtle.generateKey(
    { name: "ECDH", namedCurve: "P-256" },
    true,
    ["deriveBits"],
  );
  const pq_seed = crypto.getRandomValues(new Uint8Array(64));

  return {
    private_jwk: await crypto.subtle.exportKey("jwk", keypair.privateKey),
    public_raw: new Uint8Array(
      await crypto.subtle.exportKey("raw", keypair.publicKey),
    ),
    pq_seed_b64: array_to_base64(pq_seed),
    pq_public: ml_kem768.keygen(pq_seed).publicKey,
  };
}

function make_vault(identity: TestIdentity): EncryptedVault {
  return {
    identity_key: "",
    ratchet_identity_key: JSON.stringify(identity.private_jwk),
    ratchet_identity_public: array_to_base64(identity.public_raw),
    ratchet_pq_identity_seed: identity.pq_seed_b64,
  } as unknown as EncryptedVault;
}

async function deflate(bytes: Uint8Array): Promise<Uint8Array> {
  const stream = new Blob([bytes])
    .stream()
    .pipeThrough(new CompressionStream("deflate"));

  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function hkdf_aes(
  ikm: Uint8Array,
  salt: Uint8Array,
  info: Uint8Array,
): Promise<CryptoKey> {
  const base = await crypto.subtle.importKey("raw", ikm, "HKDF", false, [
    "deriveKey",
  ]);

  return crypto.subtle.deriveKey(
    { name: "HKDF", hash: "SHA-256", salt, info },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"],
  );
}

async function seal(
  marker: number,
  subject: string,
  recipient: TestIdentity,
  item_id: string | null,
): Promise<{ encrypted_envelope: string; envelope_nonce: string }> {
  const owner = uuid_bytes(h.user_id);
  const eph = await crypto.subtle.generateKey(
    { name: "ECDH", namedCurve: "P-256" },
    true,
    ["deriveBits"],
  );
  const eph_raw = new Uint8Array(
    await crypto.subtle.exportKey("raw", eph.publicKey),
  );
  const shared = await compute_agreement_bits(
    eph.privateKey,
    await import_ke_public_key(recipient.public_raw),
  );
  const is_pq = marker !== 0x05 && marker !== 0x08;
  const transcript = marker === 0x07 || marker === 0x0a;
  const header: Uint8Array[] = [eph_raw];
  let aes_key: CryptoKey;

  if (!is_pq) {
    aes_key = await derive_aes_key_from_bytes(
      shared,
      new Uint8Array(0),
      ECIES_BOUND_INFO,
    );
  } else {
    const { cipherText, sharedSecret } = ml_kem768.encapsulate(
      recipient.pq_public,
    );

    header.push(cipherText);
    aes_key = transcript
      ? await hkdf_aes(
          concat([
            sharedSecret.slice(0, 32),
            new Uint8Array(shared),
            cipherText,
            eph_raw,
            new Uint8Array([0x04]),
            b64url_bytes(recipient.private_jwk.x),
            b64url_bytes(recipient.private_jwk.y),
            new Uint8Array(
              await crypto.subtle.digest("SHA-256", recipient.pq_public),
            ),
          ]),
          PQ_TRANSCRIPT_LABEL,
          concat([PQ_TRANSCRIPT_LABEL, owner]),
        )
      : await hkdf_aes(
          concat([new Uint8Array(shared), sharedSecret.slice(0, 32)]),
          new Uint8Array(0),
          PQ_BOUND_INFO,
        );
  }

  const aad = concat([
    item_id ? ITEM_AAD_LABEL : BOUND_AAD_LABEL,
    new Uint8Array([marker]),
    owner,
    item_id ? uuid_bytes(item_id) : new Uint8Array(0),
    ...header,
  ]);
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = new Uint8Array(
    await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: nonce, additionalData: aad },
      aes_key,
      await deflate(encode(JSON.stringify({ subject }))),
    ),
  );

  return {
    encrypted_envelope: array_to_base64(
      concat([new Uint8Array([marker]), ...header, ciphertext]),
    ),
    envelope_nonce: array_to_base64(nonce),
  };
}

async function open(
  sealed: { encrypted_envelope: string; envelope_nonce: string },
  item_id?: string,
): Promise<string | undefined> {
  const result = await decrypt_mail_envelope<{ subject?: string }>(
    sealed.encrypted_envelope,
    sealed.envelope_nonce,
    item_id,
  );

  return result?.subject;
}

const item_a = v7_id(FLOOR_AT + 60_000, "00000000000a");
const item_b = v7_id(FLOOR_AT + 120_000, "00000000000b");
const item_late = v7_id(FLOOR_AT + 600_000, "00000000000e");

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(FLOOR_AT + 86_400_000);
});

afterEach(() => {
  vi.useRealTimers();
});

async function arm_item_floor(recipient: TestIdentity): Promise<void> {
  const sealed = await seal(0x08, "armed", recipient, item_a);

  expect(await open(sealed, item_a)).toBe("armed");
}

async function open_later_bound_item(recipient: TestIdentity): Promise<void> {
  const sealed = await seal(0x09, "later", recipient, item_late);

  expect(await open(sealed, item_late)).toBe("later");
}

describe("inbound envelopes bound to their mail item", () => {
  let identity: TestIdentity;

  beforeEach(async () => {
    clear_vault_from_memory();
    reset_vault_refresh_state();
    reset_format_retirements();
    reset_kept_item_floors();
    clear_ratchet_verification_status();
    vi.mocked(record_format_floor).mockClear();
    identity = await generate_identity();
    h.vault = make_vault(identity);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  for (const marker of [0x08, 0x09, 0x0a]) {
    it(`opens marker ${marker} only for the item it was sealed for`, async () => {
      const sealed = await seal(marker, `item ${marker}`, identity, item_a);

      expect(await open(sealed, item_a)).toBe(`item ${marker}`);
      expect(await open(sealed, item_b)).toBeUndefined();
      expect(await open(sealed)).toBeUndefined();
    });
  }

  for (const marker of [0x05, 0x06, 0x07, 0x08, 0x09, 0x0a]) {
    it(`recognizes that its own keys open marker ${marker}`, async () => {
      const sealed = await seal(
        marker,
        "own",
        identity,
        marker >= 0x08 ? item_a : null,
      );
      const check = (vault: EncryptedVault, id: string) =>
        can_open_inbound_envelope(
          sealed.encrypted_envelope,
          sealed.envelope_nonce,
          vault,
          id,
        );

      expect(await check(make_vault(identity), item_a)).toBe(true);
      expect(await check(make_vault(await generate_identity()), item_a)).toBe(
        false,
      );
      if (marker >= 0x08) {
        expect(await check(make_vault(identity), item_b)).toBe(false);
      }
      expect(record_format_floor).not.toHaveBeenCalled();
    });
  }

  it("records the account floor once an item-bound envelope opens", async () => {
    const sealed = await seal(0x08, "first bound", identity, item_a);

    expect(await open(sealed, item_a)).toBe("first bound");
    await vi.waitFor(() =>
      expect(record_format_floor).toHaveBeenCalledWith("inbound_item_floor"),
    );
  });

  it("refuses an item-bound body relabeled as an older bound marker", async () => {
    const sealed = await seal(0x08, "relabeled", identity, item_a);
    const bytes = Uint8Array.from(atob(sealed.encrypted_envelope), (c) =>
      c.charCodeAt(0),
    );

    bytes[0] = 0x05;

    expect(
      await open(
        { ...sealed, encrypted_envelope: array_to_base64(bytes) },
        item_a,
      ),
    ).toBeUndefined();
  });

  it("keeps opening older bound markers without a notice before the floor", async () => {
    for (const marker of [0x05, 0x06, 0x07]) {
      const sealed = await seal(marker, `older ${marker}`, identity, null);

      expect(await open(sealed, item_b)).toBe(`older ${marker}`);
    }
    expect(get_message_sender_identity(item_b)).toBeNull();
  });

  it("flags an older marker on a message created after the floor", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const before_floor = v7_id(FLOOR_AT - 60_000, "00000000000c");

    await arm_item_floor(identity);
    sync_format_retirements({
      format_retirements: with_format_retired(
        {},
        "inbound_item_floor",
        1,
        FLOOR_AT,
      ),
    });

    const sealed = await seal(0x07, "moved body", identity, null);

    expect(await open(sealed, item_b)).toBe("moved body");
    expect(get_message_sender_identity(item_b)).toBe("unverified");
    expect(await open(sealed, before_floor)).toBe("moved body");
    expect(get_message_sender_identity(before_floor)).toBeNull();
    expect(warn).toHaveBeenCalledTimes(1);
  });

  for (const mode of ["always", "after_marker"]) {
    it(`keeps opening fallback mail after a later item-bound message when the switch says ${mode}`, async () => {
      vi.spyOn(console, "warn").mockImplementation(() => {});
      vi.stubEnv("VITE_FORMAT_REFUSAL_INBOUND_ITEM_FLOOR", mode);
      await arm_item_floor(identity);
      set_vault_item_floor();

      const fallback = await seal(0x05, "fallback", identity, null);
      const replayed = await seal(0x06, "replayed", identity, null);

      expect(await open(fallback, item_b)).toBe("fallback");
      await open_later_bound_item(identity);
      expect(await open(fallback, item_b)).toBe("fallback");
      expect(await open(replayed, item_b)).toBe("replayed");
      expect(get_message_sender_identity(item_b)).toBe("unverified");
    });
  }

  it("opens and flags new mail in an older marker after the switch is turned off", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.stubEnv("VITE_FORMAT_REFUSAL_INBOUND_ITEM_FLOOR", "always");
    await arm_item_floor(identity);
    set_vault_item_floor();

    const newer = v7_id(FLOOR_AT + 3_600_000, "00000000000f");
    const sealed = await seal(0x05, "after rollback", identity, null);

    expect(await open(sealed, newer)).toBe("after rollback");
    expect(get_message_sender_identity(newer)).toBe("unverified");
  });
});

describe("item-bound envelopes in the mail list and search", () => {
  let identity: TestIdentity;

  beforeEach(async () => {
    clear_vault_from_memory();
    reset_vault_refresh_state();
    reset_format_retirements();
    reset_kept_item_floors();
    clear_ratchet_verification_status();
    clear_envelope_cache();
    identity = await generate_identity();
    h.vault = make_vault(identity);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  for (const marker of [0x08, 0x09, 0x0a]) {
    it(`opens marker ${marker} in the mail list for its item`, async () => {
      const sealed = await seal(marker, `list ${marker}`, identity, item_a);
      const opened = await decrypt_envelope(
        sealed.encrypted_envelope,
        sealed.envelope_nonce,
        item_a,
      );

      expect((opened as { subject?: string } | null)?.subject).toBe(
        `list ${marker}`,
      );
    });

    it(`opens marker ${marker} for the search index`, async () => {
      const sealed = await seal(marker, `search ${marker}`, identity, item_a);
      const opened = await decrypt_envelope_for_search(
        sealed.encrypted_envelope,
        sealed.envelope_nonce,
        item_a,
        "received",
      );

      expect((opened as { subject?: string } | null)?.subject).toBe(
        `search ${marker}`,
      );
    });
  }

  it("does not open an item-bound body in the list for another item", async () => {
    const sealed = await seal(0x08, "elsewhere", identity, item_a);

    expect(
      await decrypt_envelope(
        sealed.encrypted_envelope,
        sealed.envelope_nonce,
        item_b,
      ),
    ).toBeNull();
  });
});

const PGP_PASSPHRASE = "correct horse battery staple";

function set_vault_item_floor(): void {
  sync_format_retirements({
    format_retirements: with_format_retired(
      {},
      "inbound_item_floor",
      1,
      FLOOR_AT,
    ),
  });
}

function text_base64(text: string): string {
  return array_to_base64(encode(text));
}

async function subject_of(
  envelope: string,
  item_id: string,
): Promise<string | undefined> {
  const opened = await decrypt_mail_envelope<{ subject?: string }>(
    envelope,
    "",
    item_id,
  );

  return opened?.subject;
}

describe("unbound bodies on messages created after the floor", () => {
  const before_floor = v7_id(FLOOR_AT - 60_000, "00000000000d");
  let pgp_private = "";
  let pgp_public = "";
  let identity: TestIdentity;

  async function set_item_floor(): Promise<void> {
    await arm_item_floor(identity);
    set_vault_item_floor();
  }

  beforeAll(async () => {
    const { privateKey, publicKey } = await openpgp.generateKey({
      type: "ecc",
      curve: "curve25519Legacy",
      userIDs: [{ email: "owner@astermail.org" }],
      passphrase: PGP_PASSPHRASE,
      format: "armored",
      date: new Date(FLOOR_AT - 86_400_000),
    });

    pgp_private = privateKey;
    pgp_public = publicKey;
  }, 30000);

  beforeEach(async () => {
    clear_vault_from_memory();
    reset_vault_refresh_state();
    reset_format_retirements();
    reset_kept_item_floors();
    clear_ratchet_verification_status();
    identity = await generate_identity();
    h.vault = {
      ...make_vault(identity),
      identity_key: pgp_private,
    };
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  async function pgp_sealed(subject: string): Promise<string> {
    const armored = (await openpgp.encrypt({
      message: await openpgp.createMessage({
        text: JSON.stringify({ subject }),
      }),
      encryptionKeys: await openpgp.readKey({ armoredKey: pgp_public }),
      format: "armored",
    })) as string;

    return text_base64(armored);
  }

  it("does not flag fallback bodies when this client never opened an item-bound body", async () => {
    vi.stubEnv("VITE_FORMAT_REFUSAL_INBOUND_ITEM_FLOOR", "always");
    set_vault_item_floor();
    const plain = text_base64(JSON.stringify({ subject: "plain" }));

    expect(await subject_of(plain, item_b)).toBe("plain");
    expect(await subject_of(await pgp_sealed("pgp body"), item_a)).toBe(
      "pgp body",
    );
    expect(get_message_sender_identity(item_b)).toBeNull();
    expect(get_message_sender_identity(item_a)).toBeNull();
  });

  it("flags a server-readable body on a message created after the floor", async () => {
    await set_item_floor();
    const plain = text_base64(JSON.stringify({ subject: "plain" }));

    expect(await subject_of(plain, item_b)).toBe("plain");
    expect(get_message_sender_identity(item_b)).toBe("unverified");
    expect(await subject_of(plain, before_floor)).toBe("plain");
    expect(get_message_sender_identity(before_floor)).toBeNull();
  });

  it("flags a PGP body on a message created after the floor", async () => {
    await set_item_floor();
    const sealed = await pgp_sealed("pgp body");

    expect(await subject_of(sealed, item_b)).toBe("pgp body");
    expect(get_message_sender_identity(item_b)).toBe("unverified");
    expect(await subject_of(sealed, before_floor)).toBe("pgp body");
    expect(get_message_sender_identity(before_floor)).toBeNull();
  });

  for (const mode of ["always", "after_marker"]) {
    it(`keeps fallback mail readable in the reader, list and search after a later item-bound message when the switch says ${mode}`, async () => {
      vi.stubEnv("VITE_FORMAT_REFUSAL_INBOUND_ITEM_FLOOR", mode);
      await set_item_floor();
      clear_envelope_cache();
      const plain = text_base64(JSON.stringify({ subject: "plain" }));
      const pgp = await pgp_sealed("pgp");

      expect(await subject_of(plain, item_b)).toBe("plain");
      expect(await subject_of(pgp, item_b)).toBe("pgp");
      await open_later_bound_item(identity);
      clear_envelope_cache();

      expect(await subject_of(plain, item_b)).toBe("plain");
      expect(await subject_of(pgp, item_b)).toBe("pgp");
      expect(
        ((await decrypt_envelope(plain, "", item_b)) as { subject?: string })
          ?.subject,
      ).toBe("plain");
      expect(
        (
          (await decrypt_envelope_for_search(
            plain,
            "",
            item_b,
            "received",
          )) as {
            subject?: string;
          } | null
        )?.subject,
      ).toBe("plain");
      expect(get_message_sender_identity(item_b)).toBe("unverified");
    });
  }

  it("refuses server-readable bodies in the reader, list and search when the plaintext switch says always", async () => {
    vi.stubEnv("VITE_FORMAT_REFUSAL_INBOUND_PLAINTEXT", "always");
    clear_envelope_cache();
    const plain = text_base64(JSON.stringify({ subject: "plain" }));

    expect(await decrypt_mail_envelope(plain, "", item_b)).toBeNull();
    expect(await decrypt_envelope(plain, "", item_b)).toBeNull();
    expect(
      await decrypt_envelope_for_search(plain, "", item_b, "received"),
    ).toBeNull();
    expect(await subject_of(await pgp_sealed("pgp"), item_b)).toBe("pgp");
  });

  it("keeps the floor after the vault copy drops it", async () => {
    await set_item_floor();
    await decrypt_mail_envelope(text_base64("{}"), "", before_floor);
    sync_format_retirements({});
    const plain = text_base64(JSON.stringify({ subject: "plain" }));

    expect(await subject_of(plain, item_b)).toBe("plain");
    expect(get_message_sender_identity(item_b)).toBe("unverified");
  });

  it("does not flag a body sealed with the account passphrase", async () => {
    await set_item_floor();
    const sealed = await encrypt_envelope_with_bytes(
      { subject: "own copy" },
      new Uint8Array(32).fill(1),
    );

    expect(
      (
        await decrypt_mail_envelope<{ subject?: string }>(
          sealed.encrypted,
          array_to_base64(new Uint8Array([1])),
          item_b,
        )
      )?.subject,
    ).toBe("own copy");
    expect(get_message_sender_identity(item_b)).toBeNull();
  });

  it("flags server-readable bodies in the mail list after the floor", async () => {
    await set_item_floor();
    clear_envelope_cache();
    const plain = text_base64(JSON.stringify({ subject: "plain" }));

    expect(
      ((await decrypt_envelope(plain, "", item_b)) as { subject?: string })
        ?.subject,
    ).toBe("plain");
    expect(get_message_sender_identity(item_b)).toBe("unverified");
    await decrypt_envelope(plain, "", before_floor);
    expect(get_message_sender_identity(before_floor)).toBeNull();
  });

  it("flags search bodies after the floor and does not reseal server-readable bodies", async () => {
    await set_item_floor();
    const put = vi.mocked(api_client.put);
    const body = (subject: string) =>
      text_base64(JSON.stringify({ subject, body_text: "hello" }));
    const later = v7_id(FLOOR_AT + 240_000, "000000000011");
    const older = v7_id(FLOOR_AT - 120_000, "000000000012");

    reset_legacy_migration_state();
    put.mockClear();
    expect(
      (
        (await decrypt_envelope_for_search(
          body("later"),
          "",
          later,
          "received",
        )) as { subject?: string } | null
      )?.subject,
    ).toBe("later");
    expect(get_message_sender_identity(later)).toBe("unverified");
    await decrypt_envelope_for_search(body("older"), "", older, "received");
    await decrypt_envelope_for_search(
      await pgp_sealed("pgp"),
      "",
      older,
      "received",
    );
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(put).not.toHaveBeenCalled();
  });
});
