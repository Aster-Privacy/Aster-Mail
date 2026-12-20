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
import type { KeyPair } from "@/services/crypto/key_manager_core";

import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

vi.mock("./crypto_enforcement_policy", async (original) => ({
  ...(await original<typeof import("./crypto_enforcement_policy")>()),
  is_signed_ratchet_keys_required: () => import.meta.env.VITE_REQUIRE_SIGNED_RATCHET_KEYS === "1",
  is_remembered_handshake_floor_enforced: () =>
    ["1", "true"].includes(import.meta.env.VITE_ENFORCE_REMEMBERED_HANDSHAKE_FLOOR),
}));

vi.mock(
  "@/services/crypto/own_address_lookup",
  () => import("@/tests/own_address_lookup_stub"),
);

const h = vi.hoisted(() => ({
  vault: null as unknown,
  bundle: null as unknown,
  identity: null as unknown,
  owner_public_key: "",
  owner: "user-1",
  report_fails: false,
  store: new Map<string, unknown>(),
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: async () => ({
    data: { public_key: h.owner_public_key },
  }),
}));

vi.mock("@/services/crypto/ratchet_identity_pin", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/ratchet_identity_pin")
  >()),
  check_owner_key_pin: async () => "ok" as const,
}));

vi.mock("@/services/crypto/published_signing_key", async (original) => ({
  ...(await original<
    typeof import("@/services/crypto/published_signing_key")
  >()),
  select_published_signing_key: async (vault: EncryptedVault) =>
    vault.identity_key,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_account_epoch: () => 0,
  get_vault_owner_id: () => h.owner,
  get_vault_from_memory: () =>
    h.vault && {
      data_kek: btoa(String.fromCharCode(...new Uint8Array(32).fill(7))),
      bootstrap_seen: {
        v: 2,
        s: btoa(String.fromCharCode(...new Uint8Array(32).fill(3))),
        e: "",
      },
      ...(h.vault as object),
    },
  get_passphrase_from_memory: () => null,
  get_passphrase_bytes: () => null,
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  has_vault_in_memory: () => h.vault !== null,
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) =>
    h.store.has(key) ? JSON.parse(JSON.stringify(h.store.get(key))) : undefined,
  ),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.store.delete(key);
  }),
}));

vi.mock("@/services/crypto/ratchet_plaintext_cache", () => ({
  get_authenticated_ratchet_plaintext: vi.fn(async () => null),
  get_cached_ratchet_plaintext: vi.fn(async () => null),
  get_cached_ratchet_sender_key: vi.fn(async () => null),
  set_cached_ratchet_plaintext: vi.fn(async () => {}),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) =>
      url.includes("prekey-bundle") && h.bundle
        ? { data: h.bundle }
        : url.includes("/ratchet/identity/recipient") && h.identity
          ? { data: h.identity }
          : { code: "NOT_FOUND" },
    ),
    put: vi.fn(async () => ({ data: { state_version: 1 } })),
    post: vi.fn(async (url: string) =>
      h.report_fails && url.endsWith("/envelope-capability")
        ? { error: "Service unavailable", code: "SERVER_ERROR" }
        : { data: { state_version: 1 } },
    ),
    delete: vi.fn(async () => ({})),
  },
}));

import { sha256 } from "@noble/hashes/sha2.js";

import { array_to_base64, base64_to_array } from "@/services/crypto/base64";
import { report_envelope_capability_if_due } from "@/services/crypto/envelope_capability";
import { track_own_report } from "@/services/crypto/handshake_keys/own_version_report";
import {
  accept_handshake_change,
  forget_handshake_downgrade,
  restore_handshake_downgrade,
} from "@/services/crypto/handshake_keys/downgrade_marker";
import { clear_signed_handshake_drops } from "@/services/crypto/handshake_version_memory";
import {
  derive_bundle_signing_key,
  sign_one_time_prekey,
  sign_prekey_bundle_upload,
} from "@/services/crypto/handshake_keys/bundle_signing";
import { generate_identity_keypair } from "@/services/crypto/key_manager_pgp";
import {
  check_and_pin_identity,
  read_peer_downgrade_floor,
} from "@/services/crypto/ratchet_identity_pin";
import {
  build_ratchet_envelope,
  decrypt_ratchet_message,
  encrypt_for_ratchet_recipient,
  generate_ratchet_keys,
  parse_ratchet_envelope,
  recipient_post_quantum_status,
} from "@/services/crypto/ratchet_manager";
import {
  clear_ratchet_verification_status,
  dismiss_peer_identity_event,
  get_peer_identity_event,
  subscribe_peer_identity_events,
  is_downgraded_plaintext,
  is_unconfirmed_sender_plaintext,
} from "@/services/crypto/ratchet_verification_status";

const OWN = "sender@astermail.org";
const CONTACT = "recipient@astermail.org";
const PASSWORD = "remembered-version-passphrase";
const DAY = 24 * 60 * 60 * 1000;

type Bundle = Record<string, unknown>;

let own_pgp: KeyPair;
let contact_pgp: KeyPair;
let own: EncryptedVault;
let contact: EncryptedVault;
let contact_fields: { signature: string; account_fields: Bundle };

async function make_vault(identity_key: string): Promise<EncryptedVault> {
  const keys = (await generate_ratchet_keys())!;

  return {
    identity_key,
    ratchet_identity_key: keys.identity_jwk,
    ratchet_identity_public: keys.identity_public,
    ratchet_signed_prekey: keys.signed_prekey_jwk,
    ratchet_signed_prekey_public: keys.signed_prekey_public,
    ratchet_pq_identity_key: keys.pq_identity_secret,
    ratchet_pq_identity_public: keys.pq_identity_public,
    ratchet_pq_identity_seed: keys.pq_identity_seed,
  } as unknown as EncryptedVault;
}

function sign_upload(vault: EncryptedVault) {
  return sign_prekey_bundle_upload(
    vault,
    PASSWORD,
    vault.ratchet_identity_public!,
    vault.ratchet_signed_prekey_public!,
  );
}

function served(
  vault: EncryptedVault,
  signed: { signature: string; account_fields: Bundle },
  version: number,
  changes: Bundle = {},
): Bundle {
  return {
    kem_identity_key: vault.ratchet_identity_public,
    signed_prekey: vault.ratchet_signed_prekey_public,
    signed_prekey_signature: signed.signature,
    one_time_prekey: null,
    ec_one_time_prekey: null,
    pq_prekey: null,
    pq_kem_public_key: vault.ratchet_pq_identity_public,
    ...signed.account_fields,
    x3dh_max_version: version,
    ...changes,
  };
}

async function one_time_key(): Promise<Bundle> {
  const public_key = (await generate_ratchet_keys())!.signed_prekey_public;

  return {
    key_id: 41,
    public_key,
    signature: sign_one_time_prekey(
      derive_bundle_signing_key(contact.ratchet_identity_key)!,
      "ec",
      41,
      public_key,
    ),
  };
}

async function send() {
  h.vault = own;
  h.owner_public_key = contact_pgp.public_key;

  return encrypt_for_ratchet_recipient(OWN, CONTACT, "recipient", "hello", own);
}

async function pin_contact(seen: number) {
  await check_and_pin_identity(
    CONTACT,
    contact.ratchet_identity_public!,
    true,
    true,
    false,
    seen,
    true,
    null,
    false,
  );
}

function note_own_report(version?: number) {
  const marker = array_to_base64(
    sha256(base64_to_array(own.ratchet_identity_public!)),
  );

  localStorage.setItem(
    "astermail_envelope_capability_reported_" + h.owner,
    [Date.now(), marker, "", "1", "1", "1", "1", "1", version]
      .filter((part) => part !== undefined)
      .join("|"),
  );
}

function count_notices(): { count: number; stop: () => void } {
  const counter = { count: 0, stop: () => {} };

  counter.stop = subscribe_peer_identity_events(() => {
    if (get_peer_identity_event(CONTACT)) counter.count += 1;
  });

  return counter;
}

async function lasting_notice(): Promise<boolean> {
  clear_ratchet_verification_status();

  return restore_handshake_downgrade(CONTACT);
}

function drop_sessions() {
  for (const key of [...h.store.keys()]) {
    if (
      !key.startsWith("ratchet_identity_pin_") &&
      !key.startsWith("ratchet_handshake_downgrade_")
    )
      h.store.delete(key);
  }
}

function weak_sessions(): boolean[] {
  return [...h.store]
    .filter(([key]) => key.startsWith("ratchet_state_"))
    .map(([, value]) =>
      JSON.stringify(value).includes('"weak_bootstrap":true'),
    );
}

const without_fields = { signing_public_key: null, account_signature: null };
const corrupted = () => ({
  account_signature: contact_fields.signature,
});

beforeAll(async () => {
  [own_pgp, contact_pgp] = await Promise.all([
    generate_identity_keypair("Own", OWN, PASSWORD),
    generate_identity_keypair("Contact", CONTACT, PASSWORD),
  ]);
}, 120_000);

beforeEach(async () => {
  h.store.clear();
  localStorage.clear();
  clear_ratchet_verification_status();
  clear_signed_handshake_drops();
  h.owner = "user-1";
  h.report_fails = false;
  h.identity = null;
  own = await make_vault(own_pgp.secret_key);
  contact = await make_vault(contact_pgp.secret_key);
  contact_fields = await sign_upload(contact);
  h.vault = own;
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
});

describe("contact with a remembered account bound version and no confirmed own report", () => {
  const cases = [4, 3].flatMap((version) =>
    (["missing", "corrupted"] as const).map((state) => [version, state]),
  ) as [number, "missing" | "corrupted"][];

  const changed = (state: "missing" | "corrupted") =>
    state === "missing" ? without_fields : corrupted();

  it.each(cases)(
    "records the event and keeps the ratchet off version %i with the signature %s",
    async (version, state) => {
      await pin_contact(5);
      h.bundle = served(contact, contact_fields, version, changed(state));

      expect(await send()).toBeNull();
      expect(get_peer_identity_event(CONTACT)?.event).toBe("downgraded");
      expect(await lasting_notice()).toBe(true);
    },
  );

  it.each(cases)(
    "refuses version %i with the signature %s while the switch is on",
    async (version, state) => {
      vi.stubEnv("VITE_ENFORCE_REMEMBERED_HANDSHAKE_FLOOR", "true");
      await pin_contact(5);
      h.bundle = served(contact, contact_fields, version, changed(state));

      await expect(send()).rejects.toMatchObject({
        name: "HandshakeFloorRefusedError",
      });
      expect(get_peer_identity_event(CONTACT)?.event).toBe("downgraded");
    },
  );

  it.each([4, 3])(
    "sends at version %i with a lasting signed change notice whatever the own report says",
    async (version) => {
      for (const own_report of [undefined, 4]) {
        h.store.clear();
        clear_ratchet_verification_status();
        await pin_contact(5);
        note_own_report(own_report);
        h.bundle = served(contact, contact_fields, version);

        expect((await send())?.x3dh_v).toBe(3);
        expect(get_peer_identity_event(CONTACT)).toMatchObject({
          event: "downgraded",
          change: "lowered",
        });
        expect(await lasting_notice()).toBe(true);
        expect(get_peer_identity_event(CONTACT)?.change).toBe("lowered");
      }
    },
  );

  it("stays quiet on a build that does not advertise the account bound version", async () => {
    vi.stubEnv("VITE_ADVERTISE_HANDSHAKE_V5", "false");
    await pin_contact(5);
    h.bundle = served(contact, contact_fields, 4);

    expect((await send())?.x3dh_v).toBe(3);
    expect(get_peer_identity_event(CONTACT)).toBeNull();
    expect(await lasting_notice()).toBe(false);
  });

  it.each([4, 3])(
    "sends at version %i when the signature verifies while the switch is on",
    async (version) => {
      vi.stubEnv("VITE_ENFORCE_REMEMBERED_HANDSHAKE_FLOOR", "true");
      await pin_contact(5);
      h.bundle = served(contact, contact_fields, version);

      expect((await send())?.x3dh_v).toBe(3);
      expect(await lasting_notice()).toBe(true);
    },
  );
});

describe("contact served at version 4 while every own upload and report fails", () => {
  async function fail_on_day(start: number, day: number) {
    vi.setSystemTime(start + day * DAY);
    await sign_upload(own);
    expect(await report_envelope_capability_if_due(h.owner, true)).toBeNull();
    drop_sessions();
  }

  it("keeps sending and warns once with a lasting notice across every day", async () => {
    h.owner = "user-failing";
    h.report_fails = true;
    await pin_contact(5);
    h.bundle = served(contact, contact_fields, 4);

    const start = Date.now();
    const notices = count_notices();

    vi.useFakeTimers({ toFake: ["Date"] });

    for (const day of [0, 3, 8, 30]) {
      await fail_on_day(start, day);
      expect((await send())?.x3dh_v).toBe(3);
      expect(get_peer_identity_event(CONTACT)?.change).toBe("lowered");
    }

    notices.stop();
    expect(notices.count).toBe(1);
    expect(await lasting_notice()).toBe(true);
  });

  it("keeps sending while the switch is on", async () => {
    vi.stubEnv("VITE_ENFORCE_REMEMBERED_HANDSHAKE_FLOOR", "true");
    h.owner = "user-failing-enforced";
    h.report_fails = true;
    await pin_contact(5);
    h.bundle = served(contact, contact_fields, 4);

    const start = Date.now();

    vi.useFakeTimers({ toFake: ["Date"] });
    await fail_on_day(start, 0);

    expect((await send())?.x3dh_v).toBe(3);
    expect(await lasting_notice()).toBe(true);
  });

  it("flags the contact once while the own report is below account bound or cleared", async () => {
    h.owner = "user-keys-unreadable";
    await pin_contact(5);
    note_own_report();
    h.bundle = served(contact, contact_fields, 4);

    const notices = count_notices();

    for (const day of [0, 10, 40]) {
      vi.useFakeTimers({ toFake: ["Date"] });
      vi.setSystemTime(Date.now() + day * DAY);
      drop_sessions();
      if (day === 40) localStorage.clear();
      expect((await send())?.x3dh_v).toBe(3);
      expect(get_peer_identity_event(CONTACT)?.change).toBe("lowered");
      vi.useRealTimers();
    }

    notices.stop();
    expect(notices.count).toBe(1);
    expect(await lasting_notice()).toBe(true);
  });

  it("does not warn again in the same session after the notice is dismissed", async () => {
    await pin_contact(5);
    h.bundle = served(contact, contact_fields, 4);

    expect((await send())?.x3dh_v).toBe(3);
    dismiss_peer_identity_event(CONTACT);
    drop_sessions();

    expect((await send())?.x3dh_v).toBe(3);
    expect(get_peer_identity_event(CONTACT)).toBeNull();
  });

  it("keeps a version 3 session after a signed drop instead of starting over", async () => {
    await pin_contact(5);
    h.bundle = served(contact, contact_fields, 3);

    expect((await send())?.x3dh_v).toBe(3);

    h.bundle = null;

    for (let attempt = 0; attempt < 3; attempt += 1) {
      expect((await send().catch(() => null))?.x3dh_v).toBe(3);
    }
  });

  it("shows nothing to an account whose reports go through", async () => {
    h.owner = "user-healthy";
    await pin_contact(5);

    const start = Date.now();

    vi.useFakeTimers({ toFake: ["Date"] });
    await sign_upload(own);

    h.bundle = served(contact, contact_fields, 5, {
      ec_one_time_prekey: await one_time_key(),
    });

    vi.stubEnv("VITE_ENFORCE_REMEMBERED_HANDSHAKE_FLOOR", "true");

    for (const day of [1, 8, 30]) {
      vi.setSystemTime(start + day * DAY);
      note_own_report(5);
      drop_sessions();
      expect((await send())?.x3dh_v).toBe(5);
      expect(get_peer_identity_event(CONTACT)).toBeNull();
    }
  });

  it("sends at version 5 once the report goes through while the switch is on", async () => {
    vi.stubEnv("VITE_ENFORCE_REMEMBERED_HANDSHAKE_FLOOR", "true");
    h.owner = "user-late-report";
    await pin_contact(5);
    h.bundle = served(contact, contact_fields, 4);

    expect((await send())?.x3dh_v).toBe(3);
    drop_sessions();

    h.bundle = served(contact, contact_fields, 5, {
      ec_one_time_prekey: await one_time_key(),
    });
    note_own_report(5);

    expect((await send())?.x3dh_v).toBe(5);
  });

  it("waits for the report of a new session before it reads the bundle", async () => {
    h.owner = "user-new-session";
    localStorage.setItem(`astermail_account_bound_start_${h.owner}`, "0");
    await pin_contact(5);
    h.bundle = served(contact, contact_fields, 4);

    const account_bound = served(contact, contact_fields, 5, {
      ec_one_time_prekey: await one_time_key(),
    });

    track_own_report(
      new Promise<void>((resolve) =>
        setTimeout(() => {
          note_own_report(5);
          h.bundle = account_bound;
          resolve();
        }, 100),
      ),
    );

    expect((await send())?.x3dh_v).toBe(5);
    expect(get_peer_identity_event(CONTACT)).toBeNull();
  });
});

describe("contact with a remembered account bound version and a confirmed own report", () => {
  it("still sends and stores a lasting notice that a signed change raised", async () => {
    await pin_contact(5);
    note_own_report(5);
    h.bundle = served(contact, contact_fields, 4);

    expect((await send())?.x3dh_v).toBe(3);
    expect(get_peer_identity_event(CONTACT)?.event).toBe("downgraded");
    expect(await lasting_notice()).toBe(true);
    expect(get_peer_identity_event(CONTACT)?.change).toBe("lowered");
  });

  it("keeps sending while the switch is on", async () => {
    vi.stubEnv("VITE_ENFORCE_REMEMBERED_HANDSHAKE_FLOOR", "true");
    await pin_contact(5);
    note_own_report(5);
    h.bundle = served(contact, contact_fields, 4);

    expect((await send())?.x3dh_v).toBe(3);
  });

  it("refuses when the account signature is missing", async () => {
    vi.stubEnv("VITE_ENFORCE_REMEMBERED_HANDSHAKE_FLOOR", "true");
    await pin_contact(5);
    note_own_report(5);
    h.bundle = served(contact, contact_fields, 4, without_fields);

    await expect(send()).rejects.toMatchObject({
      name: "HandshakeFloorRefusedError",
    });
    expect(await lasting_notice()).toBe(true);
  });
});

describe("contact whose signed bundle offers version 4", () => {
  it("reuses a version 4 session when the server returns nothing", async () => {
    await pin_contact(5);
    note_own_report(5);
    h.bundle = served(contact, contact_fields, 4, {
      ec_one_time_prekey: await one_time_key(),
    });

    expect((await send())?.x3dh_v).toBe(4);

    h.bundle = null;

    expect((await send())?.x3dh_v).toBe(4);
  });

  it("warns again after a reload instead of reusing the version 4 session", async () => {
    await pin_contact(5);
    note_own_report(5);
    h.bundle = served(contact, contact_fields, 4, {
      ec_one_time_prekey: await one_time_key(),
    });

    expect((await send())?.x3dh_v).toBe(4);
    expect(get_peer_identity_event(CONTACT)?.change).toBe("lowered");

    await forget_handshake_downgrade(CONTACT);
    clear_ratchet_verification_status();
    clear_signed_handshake_drops();
    h.bundle = served(contact, contact_fields, 4, {
      ec_one_time_prekey: await one_time_key(),
    });

    expect((await send())?.x3dh_v).toBe(4);
    expect(get_peer_identity_event(CONTACT)?.change).toBe("lowered");
    expect(await lasting_notice()).toBe(true);
  });

  it("starts over at version 5 once the identity entry advertises it again", async () => {
    await pin_contact(5);
    note_own_report(5);
    h.bundle = served(contact, contact_fields, 4, {
      ec_one_time_prekey: await one_time_key(),
    });

    expect((await send())?.x3dh_v).toBe(4);

    h.bundle = served(contact, contact_fields, 5, {
      ec_one_time_prekey: await one_time_key(),
    });
    h.identity = h.bundle;

    expect((await send())?.x3dh_v).toBe(5);
  });

  it("reports post-quantum protection as supported", async () => {
    await pin_contact(5);
    note_own_report(5);
    h.bundle = served(contact, contact_fields, 4);
    h.owner_public_key = contact_pgp.public_key;

    expect(await recipient_post_quantum_status(OWN, CONTACT, "recipient")).toBe(
      "supported",
    );
  });

  it("reports a bundle with the account signature missing as downgraded", async () => {
    await pin_contact(5);
    h.bundle = served(contact, contact_fields, 4, without_fields);
    h.owner_public_key = contact_pgp.public_key;

    expect(await recipient_post_quantum_status(OWN, CONTACT, "recipient")).toBe(
      "downgraded",
    );
  });
});

describe("accepting a handshake change", () => {
  it("lowers the remembered version and clears the lasting notice", async () => {
    await pin_contact(5);
    h.bundle = served(contact, contact_fields, 4);

    expect((await send())?.x3dh_v).toBe(3);
    expect(await lasting_notice()).toBe(true);

    await accept_handshake_change(CONTACT);

    expect(await read_peer_downgrade_floor(CONTACT)).toMatchObject({
      x3dh_version: 4,
    });
    expect(await lasting_notice()).toBe(false);
    expect((await send())?.x3dh_v).toBe(3);
  });

  it("is refused for a change that arrived without the account signature", async () => {
    vi.stubEnv("VITE_ENFORCE_REMEMBERED_HANDSHAKE_FLOOR", "true");
    await pin_contact(5);
    h.bundle = served(contact, contact_fields, 4, without_fields);

    await expect(send()).rejects.toMatchObject({
      name: "HandshakeFloorRefusedError",
    });
    expect(await lasting_notice()).toBe(true);
    expect(get_peer_identity_event(CONTACT)?.change).toBe("unsigned");

    await expect(accept_handshake_change(CONTACT)).rejects.toMatchObject({
      name: "HandshakeChangeUnsignedError",
    });
    expect(await read_peer_downgrade_floor(CONTACT)).toMatchObject({
      x3dh_version: 5,
    });
  });

  it("keeps the unsigned change when a signed change follows", async () => {
    await pin_contact(5);
    h.bundle = served(contact, contact_fields, 4, without_fields);
    expect(await send()).toBeNull();

    clear_ratchet_verification_status();
    h.bundle = served(contact, contact_fields, 4);
    expect((await send())?.x3dh_v).toBe(3);

    expect(await lasting_notice()).toBe(true);
    expect(get_peer_identity_event(CONTACT)?.change).not.toBe("lowered");
    await expect(accept_handshake_change(CONTACT)).rejects.toMatchObject({
      name: "HandshakeChangeUnsignedError",
    });
  });

  it("is not reached by a served bundle", async () => {
    await pin_contact(5);
    h.bundle = served(contact, contact_fields, 4);

    expect(await send()).not.toBeNull();
    expect(await read_peer_downgrade_floor(CONTACT)).toMatchObject({
      x3dh_version: 5,
    });
  });
});

describe("version remembered from a served bundle", () => {
  it("is account bound after a genuine bundle served at version 5", async () => {
    h.bundle = served(contact, contact_fields, 5, {
      ec_one_time_prekey: await one_time_key(),
    });

    expect((await send())?.x3dh_v).toBe(5);
    expect(await read_peer_downgrade_floor(CONTACT)).toMatchObject({
      x3dh_version: 5,
    });
  });

  it.each([
    [5, 4],
    [4, 4],
    [3, 3],
  ])(
    "is capped below account bound for served number %i when the account signature is missing",
    async (version, remembered) => {
      h.bundle = served(contact, contact_fields, version, without_fields);

      expect(await send()).not.toBeNull();
      expect(await read_peer_downgrade_floor(CONTACT)).toMatchObject({
        x3dh_version: remembered,
      });
    },
  );

  it.each([
    [4, "downgraded"],
    [3, undefined],
  ])(
    "holds version 3 when version 2 follows version %i",
    async (version, event) => {
      h.bundle = served(contact, contact_fields, version, without_fields);
      expect((await send())?.x3dh_v).toBe(3);

      drop_sessions();
      h.bundle = served(contact, contact_fields, 2, without_fields);
      expect((await send())?.x3dh_v).toBe(3);
      expect(get_peer_identity_event(CONTACT)?.event).toBe(event);
    },
  );
});

describe("session started below a floor learned later", () => {
  it("starts a new session at the remembered version", async () => {
    h.bundle = served(contact, contact_fields, 3, without_fields);
    expect((await send())?.x3dh_v).toBe(3);

    await pin_contact(5);
    h.bundle = served(contact, contact_fields, 5, {
      ec_one_time_prekey: await one_time_key(),
    });

    expect((await send())?.x3dh_v).toBe(5);
  });

  it("does not reuse the older session when the server returns nothing", async () => {
    h.bundle = served(contact, contact_fields, 3, without_fields);
    expect((await send())?.x3dh_v).toBe(3);

    await pin_contact(5);
    h.bundle = null;

    expect(await send().catch(() => null)).toBeNull();
  });
});

describe("message opened after a higher version was served", () => {
  it("keeps full strength for a genuine version 3 start", async () => {
    h.bundle = served(contact, contact_fields, 4, without_fields);
    expect(await send()).not.toBeNull();
    drop_sessions();

    const own_state = new Map(h.store);

    h.store.clear();
    h.vault = contact;
    h.owner_public_key = own_pgp.public_key;
    h.bundle = served(own, await sign_upload(own), 3, without_fields);

    const data = await encrypt_for_ratchet_recipient(
      CONTACT,
      OWN,
      "sender",
      "genuine",
      contact,
    );

    expect(data?.x3dh_v).toBe(3);

    const envelope = build_ratchet_envelope(contact.ratchet_identity_public!, {
      [OWN]: data!,
    });

    h.store.clear();
    own_state.forEach((value, key) => h.store.set(key, value));
    h.vault = own;
    h.owner_public_key = contact_pgp.public_key;
    h.bundle = served(contact, contact_fields, 3, without_fields);

    expect(
      await decrypt_ratchet_message(
        OWN,
        CONTACT,
        parse_ratchet_envelope(envelope)!,
        own,
        "message-1",
      ),
    ).toBe("genuine");
    expect(weak_sessions()).toEqual([false]);
  });
});

describe("account bound start opened without a one-time prekey", () => {
  async function contact_start_without_one_time_prekey() {
    h.store.clear();
    h.vault = contact;
    h.owner_public_key = own_pgp.public_key;
    h.bundle = served(own, await sign_upload(own), 5);

    const data = await encrypt_for_ratchet_recipient(
      CONTACT,
      OWN,
      "sender",
      "no one-time key",
      contact,
    );

    expect(data?.x3dh_v).toBe(5);
    expect(data?.opk_id).toBeUndefined();

    const envelope = build_ratchet_envelope(contact.ratchet_identity_public!, {
      [OWN]: data!,
    });

    h.store.clear();
    localStorage.clear();
    clear_ratchet_verification_status();
    await forget_handshake_downgrade(CONTACT);
    h.vault = own;
    h.owner_public_key = contact_pgp.public_key;
    h.bundle = served(contact, contact_fields, 5);

    return parse_ratchet_envelope(envelope)!;
  }

  it("opens as unconfirmed without a downgrade", async () => {
    const envelope = await contact_start_without_one_time_prekey();
    const plaintext = await decrypt_ratchet_message(
      OWN,
      CONTACT,
      envelope,
      own,
      "no-otk-1",
    );

    expect(plaintext).toBe("no one-time key");
    expect(weak_sessions()).toEqual([true]);
    expect(is_unconfirmed_sender_plaintext(plaintext!, "no-otk-1")).toBe(true);
    expect(is_downgraded_plaintext(plaintext!, "no-otk-1")).toBe(false);
    expect(get_peer_identity_event(CONTACT)).toBeNull();
    expect(await read_peer_downgrade_floor(CONTACT)).not.toMatchObject({
      x3dh_version: 5,
    });

    clear_ratchet_verification_status();
    await restore_handshake_downgrade(CONTACT);

    expect(get_peer_identity_event(CONTACT)).toBeNull();
  });
});
