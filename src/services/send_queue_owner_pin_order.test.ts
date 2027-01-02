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
import type { Attachment } from "@/components/compose/compose_shared";
import type { RatchetEnvelope } from "@/services/crypto/ratchet_types";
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
import * as openpgp from "openpgp";

const h = vi.hoisted(() => ({
  vault: null as unknown,
  bundle: null as unknown,
  owner: "",
  own_key: null as string | null,
  passphrase: null as string | null,
  account: null as string | null,
  lane_fails: false,
  sealed_for: [] as string[][],
  sealed_texts: [] as { text: string; keys: string[] }[],
  hidden_lookups: 0,
  lookup_code: "NOT_FOUND",
  broken: "",
  broken_reads: Infinity,
  sealing_fails: false,
  send_simple: vi.fn(),
  queue_email: vi.fn(),
  store: new Map<string, unknown>(),
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: async (username: string) =>
    username === "contact"
      ? { data: { public_key: h.owner } }
      : { code: "NOT_FOUND", error: "not found" },
}));

vi.mock("@/services/crypto/ratchet_send_io", async (import_original) => {
  const real =
    await import_original<typeof import("@/services/crypto/ratchet_send_io")>();

  return {
    ...real,
    seal_lane_with_heal: async (
      ...parts: Parameters<typeof real.seal_lane_with_heal>
    ) => {
      if (h.lane_fails) throw new Error("lane failed");

      return real.seal_lane_with_heal(...parts);
    },
  };
});

vi.mock("./api/send", () => ({
  send_simple_email: h.send_simple,
  send_external_email: vi.fn(),
}));

vi.mock("./undo_send_manager", () => ({
  undo_send_manager: { queue_email: h.queue_email },
}));

vi.mock("./sent_copy_uploads", () => ({
  prepare_sent_copy: vi.fn(async () => []),
  save_sent_copy: vi.fn(async () => {}),
}));

vi.mock("./send_queue_envelope", () => ({
  create_sent_envelope: vi.fn(async () => ({
    encrypted_envelope: "env",
    envelope_nonce: "nonce",
    folder_token: "folder",
  })),
}));

vi.mock("./send_queue_encryption", async (import_original) => ({
  ...(await import_original<typeof import("./send_queue_encryption")>()),
  check_send_readiness_internal: () => ({ ready: true }),
  create_sent_envelope: vi.fn(async () => ({
    encrypted_envelope: "env",
    envelope_nonce: "nonce",
    folder_token: "folder",
  })),
}));

vi.mock("./current_identity", () => ({
  resolve_current_user: vi.fn(async () => ({ email: "sender@astermail.org" })),
}));

vi.mock("@/services/account_manager", async (import_original) => ({
  ...(await import_original<typeof import("@/services/account_manager")>()),
  get_current_account: async () => ({
    user: { email: "sender@astermail.org", username: "sender" },
  }),
  get_current_account_id: async () => h.account,
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  get_vault_account_epoch: () => 0,
  get_vault_owner_id: () => h.account,
  get_vault_from_memory: () =>
    h.vault && {
      data_kek: btoa(String.fromCharCode(...new Uint8Array(32).fill(7))),
      ...(h.vault as object),
    },
  get_passphrase_from_memory: () => h.passphrase,
  get_passphrase_bytes: () => new TextEncoder().encode("test passphrase"),
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  has_vault_in_memory: () => h.vault !== null,
  has_passphrase_in_memory: () => true,
}));

vi.mock("@/services/crypto/ensure_ratchet_keys", () => ({
  ensure_ratchet_keys: vi.fn(async () => true),
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) => {
    if (h.broken && key.startsWith(h.broken) && h.broken_reads-- > 0) {
      throw new Error("unreadable");
    }

    return h.store.has(key)
      ? JSON.parse(JSON.stringify(h.store.get(key)))
      : undefined;
  }),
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

vi.mock("@/services/crypto/key_manager", async (import_original) => ({
  ...(await import_original<typeof import("@/services/crypto/key_manager")>()),
  encrypt_message_multi: vi.fn(async (text: string, keys: string[]) => {
    if (h.sealing_fails) throw new Error("sealing failed");

    h.sealed_for.push(keys);
    h.sealed_texts.push({ text, keys });

    return "sealed";
  }),
}));

vi.mock("@/utils/email_crypto", async (import_original) => ({
  ...(await import_original<typeof import("@/utils/email_crypto")>()),
  derive_own_public_key: vi.fn(async () => h.own_key),
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) => {
      if (!/\/(prekey-bundle|identity)\/contact(\?|$)/.test(url)) {
        return { code: "NOT_FOUND", status: 404 };
      }
      if (h.lookup_code !== "NOT_FOUND") {
        return { code: h.lookup_code, error: "failed", status: 503 };
      }
      if (h.bundle && h.hidden_lookups-- <= 0) return { data: h.bundle };

      return { code: "NOT_FOUND", status: 404 };
    }),
    put: vi.fn(async () => ({ data: { state_version: 1 } })),
    post: vi.fn(async () => ({ data: { state_version: 1 } })),
    delete: vi.fn(async () => ({})),
  },
}));

import {
  ensure_post_quantum_consent,
  set_post_quantum_prompt_handler,
} from "./post_quantum_consent";
import {
  set_key_trust_prompt_handler,
  confirm_internal_key_trust,
  confirm_unconfirmed_keys,
} from "./key_trust_consent";
import { check_scheduled_send } from "./scheduled_send_gate";
import { encrypt_for_recipients } from "./send_queue_body_encryption";
import {
  assert_owner_key_trusted,
  fetch_internal_public_keys,
} from "./send_queue_recipients";
import {
  account_keys_in_use,
  file_key_review,
  note_account_keys_reached,
} from "./account_key_standing";
import { queue_email_to_server } from "./send_queue";
import { execute_send } from "./send_queue_execute";
import { encrypt_attachments_with_private_bcc } from "./send_private_bcc";
import {
  attachment_first_contacts,
  find_unconfirmed_recipients,
  find_unsaved_contacts,
} from "./unconfirmed_recipient_keys";

import { en } from "@/lib/i18n/translations/en";
import { seed_known_preferences } from "@/tests/known_preferences";
import {
  read_contact_entry,
  reset_contact_entry_state,
  with_contact_lock,
  write_contact_entry,
} from "@/services/crypto/contact_entries";
import { sign_ratchet_prekey_bundle } from "@/services/crypto/key_manager_pgp_signing";
import { issue_post_quantum_grant } from "@/services/crypto/post_quantum_grant";
import {
  adopt_endorsed_identity_in_lock,
  check_and_pin_identity,
  check_owner_key_pin,
  lookup_owner_key_pin,
  open_pin_contact,
  owner_key_fingerprint,
  read_sender_history,
  trust_recipient_keys,
} from "@/services/crypto/ratchet_identity_pin";
import {
  first_owner_key_proof,
  note_owner_key_evidence,
} from "@/services/crypto/owner_key_evidence";
import { settle_named_owner_in_lock } from "@/services/crypto/owner_pin_order";
import { generate_ratchet_keys } from "@/services/crypto/ratchet_manager";
import { decrypt_ratchet_message } from "@/services/crypto/ratchet_decrypt";
import { clear_ratchet_lookup_misses } from "@/services/crypto/ratchet_prekey_bundle";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";
import {
  describe_recipient_identity_change,
  get_recipient_identity_status,
  trust_recipient_identity,
} from "@/services/crypto/recipient_identity_check";
import {
  authenticate_sender_identity,
  clear_sender_identity_authentication_cache,
  has_received_sender_identity,
} from "@/services/crypto/sender_identity_authentication";
import { fetch_member_public_key } from "@/services/crypto/shared_mailbox";
import { check_sender_key_trust } from "@/services/crypto/sender_verification";
import {
  OWNER_KEY_PIN_PREFIX,
  OWNER_KEY_EVIDENCE_PREFIX,
  SAFETY_NUMBER_VERIFIED_PREFIX,
  SENDER_HISTORY_PREFIX,
  reset_storage_name_state,
  scoped_storage_name,
} from "@/services/crypto/storage_key_names";

const SENDER = "sender@astermail.org";
const CONTACT = "contact@astermail.org";
const PASSPHRASE = "test passphrase";

type Keys = NonNullable<Awaited<ReturnType<typeof generate_ratchet_keys>>>;
type OwnerKey = { privateKey: string; publicKey: string };

let sender_vault: EncryptedVault;
let owner: OwnerKey;
let keys: Keys;
let other_owner: OwnerKey;

async function publish(
  signature: "unsigned" | "signed",
  post_quantum: boolean,
  signer: OwnerKey = owner,
): Promise<void> {
  h.owner = signer.publicKey;

  const pq_identity = post_quantum ? keys.pq_identity_public : null;

  h.bundle = {
    kem_identity_key: keys.identity_public,
    signed_prekey: keys.signed_prekey_public,
    signed_prekey_signature:
      signature === "unsigned"
        ? btoa("plain digest")
        : await sign_ratchet_prekey_bundle(
            signer.privateKey,
            PASSPHRASE,
            keys.identity_public,
            keys.signed_prekey_public,
            pq_identity,
          ),
    one_time_prekey: null,
    pq_prekey: null,
    pq_kem_public_key: pq_identity,
    pq_capable: true,
  };
}

async function store_entry(prefix: string, value: unknown): Promise<void> {
  const slot = (await open_pin_contact(CONTACT))!;

  await with_contact_lock(slot, () => write_contact_entry(prefix, slot, value));
}

async function read_entry(prefix: string): Promise<object> {
  const slot = (await open_pin_contact(CONTACT))!;
  const read = await read_contact_entry<object>(
    prefix,
    slot,
    () => true,
    (left) => left,
  );

  return read.state === "found" ? read.value : {};
}

async function receive_ratchet_mail(): Promise<void> {
  const served = { bundle: h.bundle, owner: h.owner };

  await publish("signed", true);
  clear_ratchet_lookup_misses();
  clear_sender_identity_authentication_cache();
  expect(
    await authenticate_sender_identity(
      CONTACT,
      keys.identity_public,
      Date.now(),
    ),
  ).toBe("verified");
  expect(
    await has_received_sender_identity(CONTACT, keys.identity_public),
  ).toBe(true);
  Object.assign(h, served);
  clear_ratchet_lookup_misses();
}

async function open_pgp_mail(): Promise<void> {
  expect(await check_sender_key_trust(CONTACT, [owner.publicKey])).toBe(
    "trusted",
  );
}

function forget_sessions(): void {
  for (const name of [...h.store.keys()]) {
    if (!["_pin_", "history", "evidence"].some((part) => name.includes(part))) {
      h.store.delete(name);
    }
  }
}

function send_with_grant(): Promise<unknown> {
  return encrypt_for_recipients(
    "body",
    [CONTACT],
    SENDER,
    issue_post_quantum_grant([CONTACT], {}),
  );
}

async function compose_and_send(): Promise<unknown> {
  const consent = await ensure_post_quantum_consent([CONTACT], SENDER);

  expect(consent.proceed).toBe(true);

  return encrypt_for_recipients(
    "body",
    [CONTACT],
    SENDER,
    consent.post_quantum_grant,
  );
}

beforeAll(async () => {
  const own = (await generate_ratchet_keys())!;

  sender_vault = {
    identity_key: "",
    ratchet_identity_key: own.identity_jwk,
    ratchet_identity_public: own.identity_public,
    ratchet_signed_prekey: own.signed_prekey_jwk,
    ratchet_signed_prekey_public: own.signed_prekey_public,
    ratchet_pq_identity_key: own.pq_identity_secret,
    ratchet_pq_identity_public: own.pq_identity_public,
    ratchet_pq_identity_seed: own.pq_identity_seed,
  } as unknown as EncryptedVault;
  keys = (await generate_ratchet_keys())!;
  owner = await openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email: CONTACT }],
    passphrase: PASSPHRASE,
    format: "armored",
  });
  other_owner = await openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email: CONTACT }],
    passphrase: PASSPHRASE,
    format: "armored",
  });
}, 30000);

beforeEach(() => {
  h.vault = sender_vault;
  h.bundle = null;
  h.owner = "";
  h.own_key = null;
  h.lane_fails = false;
  h.sealed_for = [];
  h.sealed_texts = [];
  h.hidden_lookups = 0;
  h.lookup_code = "NOT_FOUND";
  h.broken = "";
  h.broken_reads = Infinity;
  h.sealing_fails = false;
  h.store.clear();
  reset_storage_name_state();
  reset_contact_entry_state();
  clear_ratchet_lookup_misses();
  clear_ratchet_verification_status();
  clear_sender_identity_authentication_cache();
  set_post_quantum_prompt_handler(async () => true);
  set_key_trust_prompt_handler(async () => true);
});

describe("account key fallback for a contact whose identity is saved", () => {
  beforeEach(async () => {
    await check_and_pin_identity(CONTACT, keys.identity_public);
  });

  it("is refused when no owner key is saved", async () => {
    await publish("unsigned", true);

    await expect(send_with_grant()).rejects.toThrow(
      en.errors.recipient_key_untrusted,
    );
    expect(h.sealed_for).toEqual([]);
  });

  it("is refused when the owner key was saved after the identity", async () => {
    await publish("unsigned", true);
    await check_owner_key_pin(CONTACT, owner.publicKey);

    await expect(send_with_grant()).rejects.toThrow(
      en.errors.recipient_key_untrusted,
    );
    expect(h.sealed_for).toEqual([]);
  });

  it("goes through once the user accepts the key from the compose notice", async () => {
    await publish("unsigned", true);
    await check_owner_key_pin(CONTACT, owner.publicKey);
    await expect(compose_and_send()).rejects.toThrow(
      en.errors.recipient_key_untrusted,
    );

    expect(await get_recipient_identity_status(CONTACT)).toBe("untrusted");
    expect(await confirm_internal_key_trust([CONTACT], [], SENDER)).toBe(
      "trusted",
    );

    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(h.sealed_for).toEqual([[owner.publicKey]]);
  });

  it("offers the key prompt after a refused send to a contact without post-quantum keys", async () => {
    await publish("signed", false);
    await check_owner_key_pin(CONTACT, owner.publicKey);
    await expect(send_with_grant()).rejects.toThrow(
      en.errors.recipient_key_untrusted,
    );
    expect(h.sealed_for).toEqual([]);

    const prompt = vi.fn(async () => true);

    set_key_trust_prompt_handler(prompt);
    expect(await get_recipient_identity_status(CONTACT)).toBe("untrusted");
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(prompt).toHaveBeenCalledTimes(1);
    expect(h.sealed_for).toEqual([[owner.publicKey]]);
  });
});

describe("a scheduled send to a contact whose identity is saved", () => {
  const schedule = () =>
    check_scheduled_send(
      [CONTACT],
      SENDER,
      new Date(Date.now() + 3_600_000),
      false,
    );

  it("is held until the user accepts the key, then goes through", async () => {
    await check_and_pin_identity(CONTACT, keys.identity_public);
    await publish("signed", false);
    await check_owner_key_pin(CONTACT, owner.publicKey);
    await expect(send_with_grant()).rejects.toThrow(
      en.errors.recipient_key_untrusted,
    );

    set_key_trust_prompt_handler(async () => false);
    expect(await schedule()).toMatchObject({ proceed: false });
    expect(h.sealed_for).toEqual([]);

    set_key_trust_prompt_handler(async () => true);

    const gate = await schedule();

    expect(gate.proceed).toBe(true);
    await expect(
      encrypt_for_recipients(
        "body",
        [CONTACT],
        SENDER,
        gate.proceed ? gate.post_quantum_grant : undefined,
      ),
    ).resolves.toMatchObject({ is_encrypted: true });
    expect(h.sealed_for).toEqual([[owner.publicKey]]);
  });
});

describe("account key fallback for a first contact", () => {
  it("stays available", async () => {
    await publish("unsigned", true);

    await expect(send_with_grant()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(h.sealed_for).toEqual([[owner.publicKey]]);
  });
});

describe("a contact already reached with the account key", () => {
  const earlier_sends: [string, () => Promise<unknown>][] = [
    ["by this release", () => send_with_grant()],
    [
      "by a release that kept no order",
      async () =>
        store_entry(OWNER_KEY_PIN_PREFIX, {
          fingerprint: await owner_key_fingerprint(owner.publicKey),
          pinned_at: Date.now() - 86_400_000,
        }),
    ],
    [
      "after the key prompt",
      () => confirm_internal_key_trust([CONTACT], [], SENDER),
    ],
    [
      "in reply to mail signed with it",
      async () => {
        await open_pgp_mail();
        await send_with_grant();
        await note_account_keys_reached(await account_keys_in_use([CONTACT]));
      },
    ],
  ];

  it.each(earlier_sends)(
    "sees nothing new when reached %s",
    async (_name, send_earlier) => {
      h.owner = owner.publicKey;
      await send_earlier();
      await receive_ratchet_mail();

      const prompt = vi.fn(async () => true);

      set_key_trust_prompt_handler(prompt);
      h.sealed_for = [];

      const saved = await lookup_owner_key_pin(CONTACT);

      expect(saved).toMatchObject({ conflict: false });
      expect(saved).not.toHaveProperty("late");
      await expect(compose_and_send()).resolves.toMatchObject({
        is_encrypted: true,
      });
      expect(h.sealed_for).toEqual([[owner.publicKey]]);
      expect(prompt).not.toHaveBeenCalled();
      expect(await get_recipient_identity_status(CONTACT)).toBe("unchanged");
    },
  );
});

describe("a contact known only from received mail", () => {
  beforeEach(async () => {
    h.owner = owner.publicKey;
    await receive_ratchet_mail();
  });

  it("waits for the user when only an account key is published", async () => {
    await expect(send_with_grant()).rejects.toThrow(
      en.errors.recipient_key_untrusted,
    );
    expect(h.sealed_for).toEqual([]);
    expect(await get_recipient_identity_status(CONTACT)).toBe("untrusted");
  });

  it("asks once, then sends this message and the next", async () => {
    const prompt = vi.fn(async () => true);

    await expect(send_with_grant()).rejects.toThrow();
    set_key_trust_prompt_handler(prompt);
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(prompt).toHaveBeenCalledTimes(1);
    expect(prompt).toHaveBeenCalledWith([
      expect.objectContaining({ account_only: true, unconfirmed: true }),
    ]);
    expect(h.sealed_for).toEqual([[owner.publicKey], [owner.publicKey]]);
  });

  it("holds a scheduled send until the key is accepted", async () => {
    const schedule = () =>
      check_scheduled_send(
        [CONTACT],
        SENDER,
        new Date(Date.now() + 3_600_000),
        false,
      );

    await expect(send_with_grant()).rejects.toThrow();
    set_key_trust_prompt_handler(async () => false);
    expect(await schedule()).toMatchObject({ proceed: false });
    set_key_trust_prompt_handler(async () => true);
    expect(await schedule()).toMatchObject({ proceed: true });
    await send_with_grant();
    expect(h.sealed_for).toEqual([[owner.publicKey]]);
  });

  it("gets a second lookup when the first finds no bundle", async () => {
    await publish("signed", true);
    h.hidden_lookups = 1;

    await expect(send_with_grant()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(h.sealed_for).toEqual([]);
    expect(await get_recipient_identity_status(CONTACT)).toBe("unchanged");
  });

  it("gets a second lookup before the key prompt", async () => {
    const prompt = vi.fn(async () => true);

    set_key_trust_prompt_handler(prompt);
    await publish("signed", true);
    h.hidden_lookups = 1;

    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(prompt).not.toHaveBeenCalled();
    expect(h.sealed_for).toEqual([]);
  });

  it.each([
    ["a send", () => send_with_grant()],
    [
      "the compose check",
      async () => {
        const consent = await ensure_post_quantum_consent([CONTACT], SENDER);

        if (!consent.proceed) throw new Error("held");
      },
    ],
  ])("recovers when the bundle returns after %s", async (_name, attempt) => {
    set_key_trust_prompt_handler(async () => false);
    await expect(attempt()).rejects.toThrow();

    const prompt = vi.fn(async () => true);

    set_key_trust_prompt_handler(prompt);
    clear_ratchet_lookup_misses();
    await publish("signed", true);
    expect(await get_recipient_identity_status(CONTACT)).toBe("unchanged");
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(prompt).not.toHaveBeenCalled();
    expect(h.sealed_for).toEqual([]);
  });

  it("names a saved account key that can't be read", async () => {
    await check_owner_key_pin(CONTACT, owner.publicKey);
    h.broken = OWNER_KEY_PIN_PREFIX;

    await expect(send_with_grant()).rejects.toThrow(
      en.errors.recipient_key_unreadable,
    );
    await expect(
      fetch_internal_public_keys([CONTACT], new Set([CONTACT])),
    ).rejects.toThrow(en.errors.recipient_key_unreadable);
    expect(h.sealed_for).toEqual([]);
  });

  it("isn't flagged when the lookup fails", async () => {
    h.lookup_code = "SERVER_ERROR";

    await expect(send_with_grant()).rejects.toThrow();
    h.lookup_code = "NOT_FOUND";
    expect(h.sealed_for).toEqual([]);
    expect(await get_recipient_identity_status(CONTACT)).toBe("unchanged");
  });

  it("stops when the saved history can't be read", async () => {
    h.broken = SENDER_HISTORY_PREFIX;

    await expect(send_with_grant()).rejects.toThrow(
      en.errors.recipient_key_unreadable,
    );
    expect(h.sealed_for).toEqual([]);
  });
});

describe("a contact whose account key was saved from received mail", () => {
  const orders: [string, () => Promise<void>][] = [
    [
      "before",
      async () => {
        await open_pgp_mail();
        await receive_ratchet_mail();
      },
    ],
    [
      "after",
      async () => {
        await receive_ratchet_mail();
        await open_pgp_mail();
      },
    ],
  ];

  beforeEach(() => {
    h.owner = owner.publicKey;
  });

  it.each(orders)(
    "waits for the user when it was saved %s encrypted mail",
    async (_name, receive) => {
      const prompt = vi.fn(async () => true);

      await receive();
      await expect(send_with_grant()).rejects.toThrow(
        en.errors.recipient_key_untrusted,
      );
      expect(h.sealed_for).toEqual([]);
      expect(await get_recipient_identity_status(CONTACT)).toBe("untrusted");

      set_key_trust_prompt_handler(prompt);
      await expect(compose_and_send()).resolves.toMatchObject({
        is_encrypted: true,
      });
      await expect(compose_and_send()).resolves.toMatchObject({
        is_encrypted: true,
      });
      expect(prompt).toHaveBeenCalledTimes(1);
      expect(prompt).toHaveBeenCalledWith([
        expect.objectContaining({
          account_only: true,
          unconfirmed: true,
          prior_fingerprint: "",
          new_fingerprint: await owner_key_fingerprint(owner.publicKey),
        }),
      ]);
      expect(h.sealed_for).toEqual([[owner.publicKey], [owner.publicKey]]);
      expect(await get_recipient_identity_status(CONTACT)).toBe("unchanged");
    },
  );

  async function expect_question(): Promise<void> {
    await expect(send_with_grant()).rejects.toThrow(
      en.errors.recipient_key_untrusted,
    );
    expect(h.sealed_for).toEqual([]);
  }

  async function earlier_copy_without_origin(): Promise<void> {
    const slot = (await open_pin_contact(CONTACT))!;

    h.store.set(
      await scoped_storage_name(OWNER_KEY_PIN_PREFIX, slot.uid, CONTACT),
      {
        fingerprint: await owner_key_fingerprint(owner.publicKey),
        pinned_at: Date.now(),
        saved_late: false,
      },
    );
  }

  it("still waits when another copy of the record has no origin", async () => {
    await receive_ratchet_mail();
    await open_pgp_mail();
    await earlier_copy_without_origin();
    await expect_question();
    await open_pgp_mail();
    await expect_question();
  });

  it("sees nothing new when saved before the origin was kept", async () => {
    const prompt = vi.fn(async () => true);

    set_key_trust_prompt_handler(prompt);
    await earlier_copy_without_origin();
    await open_pgp_mail();
    await receive_ratchet_mail();
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(prompt).not.toHaveBeenCalled();
    expect(h.sealed_for).toEqual([[owner.publicKey]]);
  });

  it("still waits after a key check that skipped the saved history", async () => {
    await receive_ratchet_mail();
    await open_pgp_mail();
    await assert_owner_key_trusted(CONTACT, owner.publicKey);
    await expect_question();
  });

  it("refuses a different account key as a changed key", async () => {
    await receive_ratchet_mail();
    await open_pgp_mail();

    const other = await openpgp.generateKey({
      type: "ecc",
      curve: "curve25519Legacy",
      userIDs: [{ email: CONTACT }],
      passphrase: PASSPHRASE,
      format: "armored",
    });

    expect(await check_sender_key_trust(CONTACT, [other.publicKey])).toBe(
      "changed",
    );
    h.owner = other.publicKey;
    await expect_question();

    const change = await describe_recipient_identity_change(CONTACT);

    expect(change.prior_fingerprint).toBe(
      await owner_key_fingerprint(owner.publicKey),
    );
  });

  it("sees nothing new without encrypted mail", async () => {
    const prompt = vi.fn(async () => true);

    set_key_trust_prompt_handler(prompt);
    await open_pgp_mail();
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(prompt).not.toHaveBeenCalled();
    expect(h.sealed_for).toEqual([[owner.publicKey]]);
  });

  it("is settled by a send to its published bundle", async () => {
    await receive_ratchet_mail();
    await open_pgp_mail();
    await publish("signed", true);
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(h.sealed_for).toEqual([]);
    expect(await get_recipient_identity_status(CONTACT)).toBe("unchanged");
  });
});

describe("saved keys published with a signature that fails", () => {
  beforeEach(async () => {
    await publish("signed", true);
    await send_with_grant();
    expect(await get_recipient_identity_status(CONTACT)).toBe("unchanged");
    h.bundle = {
      ...(h.bundle as object),
      signed_prekey: keys.identity_public,
    };
  });

  it("can't be trusted", async () => {
    const prompt = vi.fn(async () => true);

    set_key_trust_prompt_handler(prompt);
    expect(await get_recipient_identity_status(CONTACT)).toBe("unverifiable");
    expect(await confirm_internal_key_trust([CONTACT], [], SENDER)).toBe(
      "declined",
    );
    expect(prompt).not.toHaveBeenCalled();
    expect(await get_recipient_identity_status(CONTACT)).toBe("unverifiable");
    expect(h.sealed_for).toEqual([]);
  });

  it("aren't offered in the key confirmation", async () => {
    const prompt = vi.fn(async () => true);

    set_key_trust_prompt_handler(prompt);
    expect(await confirm_unconfirmed_keys([CONTACT])).toBe("declined");
    expect(prompt).not.toHaveBeenCalled();
  });

  it.each([
    ["a send", () => send_with_grant()],
    [
      "the compose check",
      async () => {
        const consent = await ensure_post_quantum_consent([CONTACT], SENDER);

        if (!consent.proceed) throw new Error("held");
      },
    ],
  ])("work again after %s was held", async (_name, attempt) => {
    forget_sessions();
    await expect(attempt()).rejects.toThrow();
    expect(await get_recipient_identity_status(CONTACT)).toBe("unverifiable");

    await publish("signed", true);

    const prompt = vi.fn(async () => true);

    set_key_trust_prompt_handler(prompt);
    expect(await get_recipient_identity_status(CONTACT)).toBe("unchanged");
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(prompt).not.toHaveBeenCalled();
    expect(h.sealed_for).toEqual([]);
  });

  it("work again once the signature is valid", async () => {
    await publish("signed", true);

    expect(await get_recipient_identity_status(CONTACT)).toBe("unchanged");
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(h.sealed_for).toEqual([]);
  });
});

describe("a saved account key that can't be read", () => {
  it.each([
    [true, true],
    [false, undefined],
  ])("with a compared safety number %s", async (compared, unsigned) => {
    h.owner = owner.publicKey;
    if (compared) {
      await store_entry(SAFETY_NUMBER_VERIFIED_PREFIX, {
        own_fingerprint: "own",
        contact_fingerprint: "contact",
        verified_at: Date.now(),
      });
    }
    await check_owner_key_pin(CONTACT, owner.publicKey);
    h.broken = OWNER_KEY_PIN_PREFIX;

    const change = await describe_recipient_identity_change(CONTACT);

    expect(change.unsigned).toBe(unsigned);
  });
});

describe("an account key first seen after mail from a known contact", () => {
  async function note_claim(claimed: OwnerKey, upper = false): Promise<void> {
    const fingerprint = await owner_key_fingerprint(claimed.publicKey);

    await note_owner_key_evidence(
      CONTACT,
      keys.identity_public,
      upper ? fingerprint.toUpperCase() : fingerprint,
    );
  }

  async function reach_contact(signer: OwnerKey): Promise<void> {
    await publish("signed", true, signer);
    await expect(send_with_grant()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(h.sealed_for).toEqual([]);
  }

  async function lose_signature(signer: OwnerKey): Promise<void> {
    forget_sessions();
    clear_ratchet_lookup_misses();
    await publish("unsigned", true, signer);
  }

  beforeEach(async () => {
    await receive_ratchet_mail();
  });

  it("is saved as unconfirmed by earlier mail", async () => {
    await reach_contact(other_owner);
    expect(await lookup_owner_key_pin(CONTACT)).toMatchObject({ held: true });
  });

  it("waits for one review when published keys stop verifying", async () => {
    const prompt = vi.fn(async () => true);

    await reach_contact(other_owner);
    await lose_signature(other_owner);
    await expect(send_with_grant()).rejects.toThrow(
      en.errors.recipient_key_untrusted,
    );
    expect(h.sealed_for).toEqual([]);
    expect(await get_recipient_identity_status(CONTACT)).toBe("untrusted");

    set_key_trust_prompt_handler(prompt);
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(
      await fetch_internal_public_keys([CONTACT], new Set([CONTACT])),
    ).toEqual([other_owner.publicKey]);
    expect(prompt).toHaveBeenCalledTimes(1);
    expect(await lookup_owner_key_pin(CONTACT)).not.toHaveProperty("held");
  });

  const unusable_bundles: [string, () => Promise<void>][] = [
    [
      "have a damaged post-quantum key",
      async () => {
        const damaged = btoa("short");

        h.bundle = {
          ...(h.bundle as object),
          pq_kem_public_key: damaged,
          signed_prekey_signature: await sign_ratchet_prekey_bundle(
            other_owner.privateKey,
            PASSPHRASE,
            keys.identity_public,
            keys.signed_prekey_public,
            damaged,
          ),
        };
      },
    ],
    [
      "can't seal the recovery copy",
      async () => {
        h.lane_fails = true;
      },
    ],
    [
      "are missing",
      async () => {
        h.bundle = null;
      },
    ],
  ];

  it.each(unusable_bundles)(
    "isn't used when the published keys %s",
    async (name, serve) => {
      await reach_contact(other_owner);
      await publish("signed", true, other_owner);
      await serve();
      set_key_trust_prompt_handler(async () => false);
      for (let attempt = 0; attempt < 3; attempt++) {
        forget_sessions();
        clear_ratchet_lookup_misses();
        await expect(send_with_grant()).rejects.toThrow();
        expect(h.sealed_for).toEqual([]);
      }
      if (!name.startsWith("are")) return;

      await expect(send_with_grant()).rejects.toThrow(
        en.errors.recipient_key_untrusted,
      );

      const prompt = vi.fn(async () => true);

      set_key_trust_prompt_handler(prompt);
      for (let attempt = 0; attempt < 2; attempt++) {
        forget_sessions();
        clear_ratchet_lookup_misses();
        await expect(compose_and_send()).resolves.toMatchObject({
          is_encrypted: true,
        });
      }
      expect(prompt).toHaveBeenCalledTimes(1);
      expect(h.sealed_for).toEqual([
        [other_owner.publicKey],
        [other_owner.publicKey],
      ]);
    },
  );

  it.each(unusable_bundles)(
    "isn't used from the first send on when the published keys %s",
    async (_name, serve) => {
      const prompt = vi.fn(async () => false);

      await publish("signed", true, other_owner);
      await serve();
      set_key_trust_prompt_handler(prompt);
      for (let attempt = 0; attempt < 3; attempt++) {
        forget_sessions();
        clear_ratchet_lookup_misses();
        await expect(send_with_grant()).rejects.toThrow();
        expect(h.sealed_for).toEqual([]);
      }
    },
  );

  it("is reviewed once when the contact no longer publishes keys", async () => {
    const prompt = vi.fn(async () => true);

    await reach_contact(owner);
    h.bundle = null;
    set_key_trust_prompt_handler(prompt);
    for (let attempt = 0; attempt < 3; attempt++) {
      forget_sessions();
      clear_ratchet_lookup_misses();
      await expect(compose_and_send()).resolves.toMatchObject({
        is_encrypted: true,
      });
    }
    expect(prompt).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["a failed lookup", "SERVER_ERROR", en.errors.key_trust_check_failed],
  ])("isn't questioned after %s", async (_name, code, message) => {
    const prompt = vi.fn(async () => true);

    await reach_contact(owner);
    forget_sessions();
    clear_ratchet_lookup_misses();
    h.bundle = null;
    h.lookup_code = code;
    set_key_trust_prompt_handler(prompt);
    await expect(send_with_grant()).rejects.toThrow(message);
    expect(prompt).not.toHaveBeenCalled();
    expect(h.sealed_for).toEqual([]);

    h.lookup_code = "NOT_FOUND";
    clear_ratchet_lookup_misses();
    await publish("signed", true);
    expect(await get_recipient_identity_status(CONTACT)).toBe("unchanged");
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(prompt).not.toHaveBeenCalled();
  });

  it.each([
    ["before", true],
    ["after", false],
  ])(
    "sees nothing new when a message named it %s the first send",
    async (_name, before) => {
      const prompt = vi.fn(async () => true);

      if (before) await note_claim(owner, true);
      await reach_contact(owner);
      if (!before) await note_claim(owner, true);
      expect(await lookup_owner_key_pin(CONTACT)).not.toHaveProperty("held");

      await lose_signature(owner);
      set_key_trust_prompt_handler(prompt);
      await expect(compose_and_send()).resolves.toMatchObject({
        is_encrypted: true,
      });
      expect(prompt).not.toHaveBeenCalled();
      expect(h.sealed_for).toEqual([[owner.publicKey]]);
    },
  );

  it("is reviewed first when a message named another key", async () => {
    await note_claim(owner, true);
    await publish("signed", true, other_owner);
    set_key_trust_prompt_handler(async () => false);
    await expect(send_with_grant()).rejects.toThrow(
      en.errors.recipient_key_untrusted,
    );
    await expect(
      fetch_internal_public_keys([CONTACT], new Set([CONTACT])),
    ).rejects.toThrow(en.errors.recipient_key_untrusted);
    expect(await lookup_owner_key_pin(CONTACT)).toBeNull();
    expect(h.sealed_for).toEqual([]);

    const prompt = vi.fn(async () => true);

    set_key_trust_prompt_handler(prompt);
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(prompt).toHaveBeenCalledTimes(1);
  });

  it("follows the newest message that named a key", async () => {
    const now = Date.now();
    const [earlier, newest] = await Promise.all(
      [other_owner, owner].map((key) => owner_key_fingerprint(key.publicKey)),
    );

    await note_owner_key_evidence(CONTACT, keys.identity_public, newest, now);
    await note_owner_key_evidence(
      CONTACT,
      keys.identity_public,
      earlier,
      now - 1000,
    );
    await reach_contact(owner);
    expect(await lookup_owner_key_pin(CONTACT)).not.toHaveProperty("held");
  });

  it("isn't questioned after both of the contact's keys changed", async () => {
    const later = (await generate_ratchet_keys())!;
    const now = Date.now();
    const [earlier, newest] = await Promise.all(
      [other_owner, owner].map((key) => owner_key_fingerprint(key.publicKey)),
    );

    h.store.clear();
    reset_contact_entry_state();
    await note_owner_key_evidence(
      CONTACT,
      keys.identity_public,
      earlier,
      now - 1000,
    );
    await note_owner_key_evidence(CONTACT, later.identity_public, newest, now);

    const slot = (await open_pin_contact(CONTACT))!;
    const history = {
      state: "found",
      value: [keys.identity_public, later.identity_public],
      conflict: false,
    } as const;
    const proof = (fingerprint: string) =>
      first_owner_key_proof(
        slot,
        { ...history, value: [...history.value] },
        undefined,
        fingerprint,
      );

    expect(await proof(newest)).toBe("matched");
    expect(await proof(earlier)).toBe("conflict");
  });

  it("keeps waiting for review after a shared mailbox used it", async () => {
    h.owner = other_owner.publicKey;
    expect(await fetch_member_public_key("contact", CONTACT)).toBe(
      other_owner.publicKey,
    );
    await expect(send_with_grant()).rejects.toThrow(
      en.errors.recipient_key_untrusted,
    );
    expect(h.sealed_for).toEqual([]);
  });

  it("isn't used for a shared mailbox when a message named another", async () => {
    await note_claim(owner);
    h.owner = other_owner.publicKey;
    await expect(fetch_member_public_key("contact", CONTACT)).rejects.toThrow(
      en.shared_mailboxes.member_key_untrusted,
    );
  });

  it("is saved for a new contact as before", async () => {
    h.store.clear();
    reset_contact_entry_state();
    reset_storage_name_state();
    await reach_contact(owner);
    expect(await lookup_owner_key_pin(CONTACT)).not.toHaveProperty("held");
  });
});

describe("files for a contact", () => {
  const FILE = {
    id: "file",
    name: "plan.pdf",
    size: "4",
    size_bytes: 4,
    mime_type: "application/pdf",
    data: new Uint8Array([1, 2, 3, 4]).buffer,
  } as Attachment;
  const file_key = new Uint8Array(32).fill(9);
  const key_text = btoa(String.fromCharCode(...file_key));
  const full_copy = expect.objectContaining({
    filename: "plan.pdf",
    session_key: key_text,
  });
  const prompt = vi.fn(async () => true);

  beforeEach(() => {
    h.own_key = "own public key";
    prompt.mockClear();
    prompt.mockImplementation(async () => true);
    set_key_trust_prompt_handler(prompt);
  });

  async function serve(version: number, signer: OwnerKey = owner) {
    await publish("signed", true, signer);
    h.bundle = { ...(h.bundle as object), x3dh_max_version: version };
    clear_ratchet_lookup_misses();
  }

  async function send_text(): Promise<void> {
    await expect(send_with_grant()).resolves.toMatchObject({
      is_encrypted: true,
    });
  }

  async function seal(first_contacts: ReadonlySet<string>) {
    h.sealed_texts = [];

    const [sealed] = await encrypt_attachments_with_private_bcc(
      [FILE],
      { to: [CONTACT] },
      true,
      false,
      [file_key],
      SENDER,
      first_contacts,
    );

    return sealed;
  }

  async function seal_file() {
    return seal(await attachment_first_contacts([CONTACT], SENDER));
  }

  function copies_for(key: string): unknown[] {
    return h.sealed_texts
      .filter((sealed) => sealed.keys.includes(key))
      .map((sealed) => JSON.parse(sealed.text));
  }

  async function name_fingerprint(fingerprint: string): Promise<void> {
    await note_owner_key_evidence(CONTACT, keys.identity_public, fingerprint);
  }

  async function name_key(key: OwnerKey): Promise<void> {
    await name_fingerprint(await owner_key_fingerprint(key.publicKey));
  }

  async function expect_review_for_each_named_key(
    asked_before = 0,
  ): Promise<void> {
    for (const [index, named] of ["ab", "cd"].entries()) {
      await name_fingerprint(named.repeat(20));
      await expect(seal_file()).rejects.toThrow(
        en.errors.recipient_key_unconfirmed,
      );
      expect(await find_unconfirmed_recipients([CONTACT], SENDER)).toEqual([
        CONTACT,
      ]);
      expect(await confirm_unconfirmed_keys([CONTACT])).toBe("trusted");
      await seal_file();
      await send_text();
      await seal_file();
      expect(prompt).toHaveBeenCalledTimes(asked_before + index + 1);
    }
  }

  async function save_identity(): Promise<void> {
    await check_and_pin_identity(CONTACT, keys.identity_public, false, true);
  }

  async function send_in_order(order: string) {
    if (order === "a file with its text") {
      const first_contacts = await attachment_first_contacts([CONTACT], SENDER);

      await send_text();

      return seal(first_contacts);
    }
    if (order === "text whose lookup fails, then a file") {
      const served = h.bundle;

      h.bundle = null;
      h.lookup_code = "NETWORK_ERROR";
      await send_with_grant().catch(() => undefined);
      h.bundle = served;
      h.lookup_code = "NOT_FOUND";
      clear_ratchet_lookup_misses();
    } else if (order === "text, then a file") {
      await send_text();
    }

    return seal_file();
  }

  const orders = [
    "a file with its text",
    "a file on its own",
    "text, then a file",
    "text whose lookup fails, then a file",
  ];

  async function expect_one_review(
    send: () => Promise<unknown>,
    kind = "first_files",
  ) {
    await expect(send()).rejects.toThrow(en.errors.recipient_key_unconfirmed);
    expect(copies_for(owner.publicKey)).toEqual([]);
    expect(await find_unconfirmed_recipients([CONTACT], SENDER)).toEqual([
      CONTACT,
    ]);
    expect(await confirm_unconfirmed_keys([CONTACT])).toBe("trusted");
    expect(prompt).toHaveBeenCalledWith([
      expect.objectContaining({ [kind]: true, prior_fingerprint: "" }),
    ]);
    expect(prompt).not.toHaveBeenCalledWith([
      expect.objectContaining({
        [kind === "first_files" ? "earlier_contact" : "first_files"]: true,
      }),
    ]);
    for (let sent = 0; sent < 3; sent++) {
      expect(await find_unconfirmed_recipients([CONTACT], SENDER)).toEqual([]);
      await send_text();
      await seal_file();
      expect(copies_for(owner.publicKey)).toEqual([full_copy]);
    }
    expect(prompt).toHaveBeenCalledTimes(1);
  }

  it.each(orders)(
    "ask nothing after a message proved the key: %s",
    async (order) => {
      await receive_ratchet_mail();
      await name_key(owner);
      await serve(3);
      await send_in_order(order);
      expect(copies_for(owner.publicKey)).toEqual([full_copy]);
      expect(await find_unconfirmed_recipients([CONTACT], SENDER)).toEqual([]);
      expect(prompt).not.toHaveBeenCalled();
    },
  );

  it("are held before the first send to someone who wrote first", async () => {
    await serve(3);
    expect(await find_unconfirmed_recipients([CONTACT], SENDER)).toEqual([]);
    await receive_ratchet_mail();
    expect(await find_unconfirmed_recipients([CONTACT], SENDER)).toEqual([
      CONTACT,
    ]);
    await name_key(owner);
    expect(await find_unconfirmed_recipients([CONTACT], SENDER)).toEqual([]);
  });

  it("ask nothing once a later message proves a key saved with text", async () => {
    await receive_ratchet_mail();
    await serve(3);
    await send_text();
    expect(await find_unconfirmed_recipients([CONTACT], SENDER)).toEqual([
      CONTACT,
    ]);
    await name_key(owner);
    expect(await find_unconfirmed_recipients([CONTACT], SENDER)).toEqual([]);
    await seal_file();
    expect(copies_for(owner.publicKey)).toEqual([full_copy]);
  });

  it("ask nothing when you wrote first", async () => {
    await serve(3);
    await send_text();
    await receive_ratchet_mail();
    await seal_file();
    expect(copies_for(owner.publicKey)).toEqual([full_copy]);
    expect(await find_unconfirmed_recipients([CONTACT], SENDER)).toEqual([]);
    expect(prompt).not.toHaveBeenCalled();
  });

  describe("with a key an earlier release saved", () => {
    async function save_earlier_key(): Promise<void> {
      await store_entry(OWNER_KEY_PIN_PREFIX, {
        fingerprint: await owner_key_fingerprint(owner.publicKey),
        pinned_at: Date.now(),
      });
    }

    describe.each([
      ["encrypted mail", receive_ratchet_mail],
      ["signed mail", open_pgp_mail],
    ])("and only %s received", (_name, receive) => {
      it.each(["a file on its own", "text, then a file"])(
        "ask once: %s",
        async (order) => {
          await save_earlier_key();
          await receive();
          await serve(3);
          await expect_one_review(
            () => send_in_order(order),
            "earlier_contact",
          );
        },
      );
    });

    it("ask nothing after an earlier send", async () => {
      await receive_ratchet_mail();
      await save_identity();
      await save_earlier_key();
      await serve(3);
      await send_text();
      await seal_file();
      expect(copies_for(owner.publicKey)).toEqual([full_copy]);
      expect(prompt).not.toHaveBeenCalled();
    });

    it("ask for each other key a message names after an earlier send", async () => {
      await receive_ratchet_mail();
      await save_identity();
      await save_earlier_key();
      await serve(3);
      await seal_file();
      await expect_review_for_each_named_key();
    });

    async function save_only_account_key(): Promise<void> {
      await receive_ratchet_mail();
      await save_earlier_key();
      h.owner = owner.publicKey;
      h.bundle = null;
    }

    async function publish_without_post_quantum_key(): Promise<void> {
      await receive_ratchet_mail();
      await check_and_pin_identity(CONTACT, keys.identity_public);
      await save_earlier_key();
      await publish("signed", false);
      clear_ratchet_lookup_misses();
    }

    async function approve_only_account_key(): Promise<void> {
      await receive_ratchet_mail();
      await serve(3);
      await send_text();
      h.bundle = null;
      forget_sessions();
      clear_ratchet_lookup_misses();
      await compose_and_send();
      expect(prompt).toHaveBeenCalledTimes(1);
    }

    describe.each([
      ["saved without message keys", save_only_account_key],
      ["approved on its own", approve_only_account_key],
      [
        "published without a post-quantum key",
        publish_without_post_quantum_key,
      ],
    ])("when the account key was %s", (_name, prepare) => {
      async function write_text(): Promise<void> {
        forget_sessions();
        clear_ratchet_lookup_misses();
        await expect(compose_and_send()).resolves.toMatchObject({
          is_encrypted: true,
        });
      }

      async function expect_text_held(): Promise<void> {
        forget_sessions();
        clear_ratchet_lookup_misses();
        h.sealed_for = [];
        await expect(send_with_grant()).rejects.toThrow(
          en.errors.recipient_key_untrusted,
        );
        expect(h.sealed_for).toEqual([]);
      }

      beforeEach(async () => {
        await prepare();
        h.sealed_for = [];
        prompt.mockClear();
      });

      it("text asks nothing while no message names another key", async () => {
        for (let sent = 0; sent < 3; sent++) await write_text();
        expect(h.sealed_for).toEqual(
          Array(3).fill([owner.publicKey, h.own_key]),
        );
        expect(prompt).not.toHaveBeenCalled();
      });

      it("text asks nothing once a message proves the key", async () => {
        await name_key(owner);
        for (let sent = 0; sent < 3; sent++) await write_text();
        expect(h.sealed_for).toEqual(
          Array(3).fill([owner.publicKey, h.own_key]),
        );
        expect(prompt).not.toHaveBeenCalled();
      });

      it("text waits once for each other key a message names", async () => {
        for (const [index, named] of ["ab", "cd"].entries()) {
          await name_fingerprint(named.repeat(20));
          await expect_text_held();
          for (let sent = 0; sent < 3; sent++) await write_text();
          expect(h.sealed_for).toEqual(
            Array(3).fill([owner.publicKey, h.own_key]),
          );
          expect(prompt).toHaveBeenCalledTimes(index + 1);
          expect(prompt).toHaveBeenLastCalledWith([
            expect.objectContaining({
              new_fingerprint: await owner_key_fingerprint(owner.publicKey),
            }),
          ]);
        }
      });

      it("text goes out as before when saved message proofs are damaged", async () => {
        await name_key(owner);
        const damaged = [...h.store.keys()].filter((name) =>
          name.startsWith(OWNER_KEY_EVIDENCE_PREFIX),
        );

        expect(damaged).not.toEqual([]);
        for (const name of damaged) h.store.set(name, null);
        for (let sent = 0; sent < 3; sent++) await write_text();
        expect(h.sealed_for).toEqual(
          Array(3).fill([owner.publicKey, h.own_key]),
        );
        expect(prompt).not.toHaveBeenCalled();
      });

      it("text goes out when reading message proofs fails once", async () => {
        h.broken = OWNER_KEY_EVIDENCE_PREFIX;
        h.broken_reads = 1;
        await write_text();
        expect(h.broken_reads).toBeLessThan(1);
        expect(h.sealed_for).toEqual([[owner.publicKey, h.own_key]]);
        expect(prompt).not.toHaveBeenCalled();
      });

      it("text can be sent again after reading message proofs kept failing", async () => {
        forget_sessions();
        clear_ratchet_lookup_misses();
        h.broken = OWNER_KEY_EVIDENCE_PREFIX;
        await expect(send_with_grant()).rejects.toThrow(
          en.errors.key_trust_check_failed,
        );
        expect(h.sealed_for).toEqual([]);
        h.broken = "";
        await write_text();
        expect(h.sealed_for).toEqual([[owner.publicKey, h.own_key]]);
        expect(prompt).not.toHaveBeenCalled();
      });

      it("text stays back after a declined review", async () => {
        await name_fingerprint("ab".repeat(20));
        await expect_text_held();
        prompt.mockImplementation(async () => false);
        expect(
          (await ensure_post_quantum_consent([CONTACT], SENDER)).proceed,
        ).toBe(false);
        expect(prompt).toHaveBeenCalledTimes(1);
        await expect_text_held();
      });

      it("text and files share one answer", async () => {
        await name_fingerprint("ab".repeat(20));
        expect(await confirm_unconfirmed_keys([CONTACT])).toBe("trusted");
        for (let sent = 0; sent < 3; sent++) await write_text();
        expect(prompt).toHaveBeenCalledTimes(1);

        await name_fingerprint("cd".repeat(20));
        await expect_text_held();
        await write_text();
        await seal_file();
        expect(prompt).toHaveBeenCalledTimes(2);
      });
    });

    it("ask nothing after the safety number was compared", async () => {
      await save_earlier_key();
      await receive_ratchet_mail();
      await store_entry(SAFETY_NUMBER_VERIFIED_PREFIX, {
        contact_fingerprint: await owner_key_fingerprint(owner.publicKey),
      });
      await serve(3);
      await seal_file();
      expect(copies_for(owner.publicKey)).toEqual([full_copy]);
      expect(prompt).not.toHaveBeenCalled();
    });

    it("ask nothing once a message proves it", async () => {
      await save_earlier_key();
      await receive_ratchet_mail();
      await name_key(owner);
      await serve(3);
      await send_text();
      await seal_file();
      expect(copies_for(owner.publicKey)).toEqual([full_copy]);
      expect(prompt).not.toHaveBeenCalled();
    });
  });

  it("ask once when signed mail was opened first", async () => {
    await serve(3);
    await open_pgp_mail();
    await expect_one_review(() => send_in_order("text, then a file"));
  });

  it("ask once when the first lookup failed and a reply brought the key", async () => {
    await serve(3);

    const bundle = h.bundle;

    h.bundle = null;
    h.lookup_code = "NETWORK_ERROR";
    await send_with_grant().catch(() => undefined);
    h.bundle = bundle;
    h.lookup_code = "NOT_FOUND";
    clear_ratchet_lookup_misses();
    await receive_ratchet_mail();
    await open_pgp_mail();
    await expect_one_review(seal_file);
  });

  it("ask nothing for a first contact reached without a session", async () => {
    h.owner = owner.publicKey;
    await seal_file();
    await seal_file();
    expect(copies_for(owner.publicKey)).toEqual([full_copy]);
    expect(prompt).not.toHaveBeenCalled();
  });

  it.each([
    ["who wrote first", receive_ratchet_mail],
    ["whose identity was saved", save_identity],
  ])("leave text sealed to keys of a contact %s", async (_name, arrange) => {
    await arrange();
    await serve(3);
    await send_text();
    forget_sessions();
    h.bundle = null;
    clear_ratchet_lookup_misses();
    prompt.mockImplementation(async () => false);
    await expect(send_with_grant()).rejects.toThrow();
    expect(h.sealed_for).toEqual([]);
    prompt.mockImplementation(async () => true);
    expect(await confirm_unconfirmed_keys([CONTACT])).toBe("trusted");
    await send_text();
    expect(h.sealed_for).toEqual([[owner.publicKey, h.own_key]]);
  });

  describe.each([
    ["who wrote first", true, false, true],
    ["known only from a synced conversation", false, true, false],
    ["with earlier mail and a synced conversation", true, true, true],
    ["who is new", false, false, false],
  ])("%s", (_name, has_mail, has_conversation, is_asked) => {
    async function arrange(version: number): Promise<void> {
      if (has_mail) await receive_ratchet_mail();
      await serve(version);
      if (has_conversation) {
        await send_text();
        for (const name of [...h.store.keys()]) {
          if (
            name.includes("_pin_") ||
            (!has_mail && ["history", "evidence"].some((p) => name.includes(p)))
          ) {
            h.store.delete(name);
          }
        }
      }
      clear_ratchet_lookup_misses();
      clear_ratchet_verification_status();
    }

    describe.each([2, 3])("at version %i", (version) => {
      it.each(orders)("carry a full copy: %s", async (order) => {
        await arrange(version);

        if (is_asked) {
          await expect_one_review(() => send_in_order(order));

          return;
        }

        const sealed = await send_in_order(order);

        expect(sealed).not.toHaveProperty("recipient_metas");
        expect(copies_for(owner.publicKey)).toEqual([full_copy]);

        await send_text();
        await seal_file();
        expect(copies_for(owner.publicKey)).toEqual([full_copy]);
        expect(prompt).not.toHaveBeenCalled();
      });
    });

    it("aren't sealed while saved history can't be read", async () => {
      await arrange(3);
      h.broken = SENDER_HISTORY_PREFIX;
      expect([...(await attachment_first_contacts([CONTACT], SENDER))]).toEqual(
        [],
      );
      await expect(seal_file()).rejects.toThrow(
        en.errors.recipient_key_unreadable,
      );
      expect(h.sealed_texts).toEqual([]);
    });

    it("aren't sealed while saved message proofs can't be read", async () => {
      await arrange(3);
      await name_key(owner);
      h.broken = OWNER_KEY_EVIDENCE_PREFIX;
      await expect(seal_file()).rejects.toThrow(
        en.errors.recipient_key_unreadable,
      );
      expect(h.sealed_texts).toEqual([]);
    });
  });

  describe.each([2, 3])("reached before, at version %i", (version) => {
    beforeEach(async () => {
      await save_identity();
      await serve(version);
    });

    it.each([
      ["nothing else", async () => undefined],
      ["a text", send_text],
      [
        "a failed file",
        async () => void (await seal(new Set()).catch(() => undefined)),
      ],
      [
        "a failed text",
        async () => {
          h.lane_fails = true;
          await send_with_grant().catch(() => undefined);
          h.lane_fails = false;
        },
      ],
    ])("wait for one review after %s", async (_name, before) => {
      await before();
      await expect(seal_file()).rejects.toThrow(
        en.errors.recipient_key_unconfirmed,
      );
      expect(copies_for(owner.publicKey)).toEqual([]);
      expect(await confirm_unconfirmed_keys([CONTACT])).toBe("trusted");

      const sealed = await seal_file();

      expect(sealed).not.toHaveProperty("recipient_metas");
      expect(copies_for(owner.publicKey)).toEqual([full_copy]);
      await send_text();
      await seal_file();
      expect(prompt).toHaveBeenCalledTimes(1);
    });

    it("are refused when another key than the reviewed one is served", async () => {
      expect(await confirm_unconfirmed_keys([CONTACT])).toBe("trusted");
      await serve(version, other_owner);
      await expect(seal_file()).rejects.toThrow(
        en.errors.recipient_key_untrusted,
      );
      expect(h.sealed_texts).toEqual([]);
    });
  });

  it("wait for one review when a signed key change arrived first", async () => {
    await receive_ratchet_mail();

    const slot = (await open_pin_contact(CONTACT))!;

    await with_contact_lock(slot, () =>
      adopt_endorsed_identity_in_lock(slot, keys.identity_public),
    );
    await serve(3);
    await expect(seal_file()).rejects.toThrow(
      en.errors.recipient_key_unconfirmed,
    );
    await expect(seal(new Set())).rejects.toThrow(
      en.errors.recipient_key_unconfirmed,
    );
    expect(prompt).not.toHaveBeenCalled();
    expect(await confirm_unconfirmed_keys([CONTACT])).toBe("trusted");
    await seal_file();
    expect(copies_for(owner.publicKey)).toEqual([full_copy]);
    expect(prompt).toHaveBeenCalledTimes(1);
  });

  it("wait for one review when an earlier contact's key is held too", async () => {
    await receive_ratchet_mail();
    await save_identity();
    await serve(3);
    await send_text();
    expect(await lookup_owner_key_pin(CONTACT)).toMatchObject({
      held: true,
      late: true,
    });
    await expect(seal_file()).rejects.toThrow(
      en.errors.recipient_key_unconfirmed,
    );
    expect(await find_unconfirmed_recipients([CONTACT], SENDER)).toEqual([
      CONTACT,
    ]);
    expect(await confirm_unconfirmed_keys([CONTACT])).toBe("trusted");
    await seal_file();
    await seal_file();
    expect(prompt).toHaveBeenCalledTimes(1);
  });

  it("are refused when a message named another key", async () => {
    await receive_ratchet_mail();
    await name_key(owner);
    await serve(3, other_owner);
    await expect(seal_file()).rejects.toThrow(
      en.errors.recipient_key_untrusted,
    );
    expect(h.sealed_texts).toEqual([]);
  });

  it("wait for one review once a message names another key", async () => {
    await receive_ratchet_mail();
    await serve(3, other_owner);
    await send_text();
    await name_key(owner);
    await expect(seal_file()).rejects.toThrow(
      en.errors.recipient_key_unconfirmed,
    );
    await expect(seal(new Set([CONTACT]))).rejects.toThrow(
      en.errors.recipient_key_unconfirmed,
    );
    expect(h.sealed_texts).toEqual([]);
    expect(await find_unconfirmed_recipients([CONTACT], SENDER)).toEqual([
      CONTACT,
    ]);
    expect(await confirm_unconfirmed_keys([CONTACT])).toBe("trusted");
    await seal_file();
    await seal_file();
    expect(prompt).toHaveBeenCalledTimes(1);
  });

  it("ask for each other key a message names after a text saved the key", async () => {
    await serve(3);
    await send_text();
    await seal_file();
    await expect_review_for_each_named_key();
    await name_key(owner);
    await seal_file();
    expect(prompt).toHaveBeenCalledTimes(2);
  });

  it("ask for each other key a message names after Trust key", async () => {
    await receive_ratchet_mail();
    await serve(3);
    expect(await confirm_unconfirmed_keys([CONTACT])).toBe("trusted");
    await seal_file();
    await expect_review_for_each_named_key(1);
  });

  it("show the saved account key after Trust key when a message names another", async () => {
    await receive_ratchet_mail();
    await serve(3);
    expect(await confirm_unconfirmed_keys([CONTACT])).toBe("trusted");
    expect(
      (await describe_recipient_identity_change(CONTACT)).fingerprints,
    ).toEqual([]);
    await name_fingerprint("ab".repeat(20));
    expect(
      (await describe_recipient_identity_change(CONTACT)).fingerprints,
    ).toEqual([
      {
        kind: "account",
        prior_fingerprint: "",
        new_fingerprint: await owner_key_fingerprint(owner.publicKey),
      },
    ]);
  });

  it("are still reviewed after only the identity key was accepted", async () => {
    await receive_ratchet_mail();
    await serve(3);
    expect(await confirm_unconfirmed_keys([CONTACT])).toBe("trusted");
    await name_fingerprint("ab".repeat(20));
    expect(
      await trust_recipient_keys(
        CONTACT,
        keys.identity_public,
        null,
        null,
        false,
        true,
      ),
    ).toBe("trusted");
    await expect(seal_file()).rejects.toThrow(
      en.errors.recipient_key_unconfirmed,
    );
  });

  it("aren't sealed to a held key while message proofs can't be read", async () => {
    await receive_ratchet_mail();
    await serve(3, other_owner);
    await send_text();
    await name_key(owner);
    h.broken = OWNER_KEY_EVIDENCE_PREFIX;
    await expect(seal_file()).rejects.toThrow(
      en.errors.recipient_key_unreadable,
    );
    await expect(seal(new Set([CONTACT]))).rejects.toThrow(
      en.errors.recipient_key_unreadable,
    );
    expect(h.sealed_texts).toEqual([]);
  });

  it("aren't sealed to a second account key", async () => {
    await receive_ratchet_mail();
    await serve(3);
    expect(await confirm_unconfirmed_keys([CONTACT])).toBe("trusted");
    await seal_file();
    await serve(3, other_owner);
    await check_owner_key_pin(
      CONTACT,
      other_owner.publicKey,
      undefined,
      true,
      "mail",
    );
    await expect(seal_file()).rejects.toThrow(
      en.errors.recipient_key_untrusted,
    );
    expect(copies_for(other_owner.publicKey)).toEqual([]);
  });

  it("aren't sealed to a second account key when no keys are published", async () => {
    h.owner = owner.publicKey;

    const first_contacts = await attachment_first_contacts([CONTACT], SENDER);

    await send_text();
    await seal(first_contacts);
    expect(copies_for(owner.publicKey)).toEqual([full_copy]);

    h.owner = other_owner.publicKey;
    clear_ratchet_lookup_misses();
    await expect(seal(new Set([CONTACT]))).rejects.toThrow();
    expect(copies_for(other_owner.publicKey)).toEqual([]);
  });

  it("need a review before a mailbox is shared with the contact", async () => {
    await receive_ratchet_mail();
    await serve(3, other_owner);
    await send_text();
    expect(await find_unsaved_contacts([CONTACT])).toEqual([CONTACT]);
    expect(await confirm_unconfirmed_keys([CONTACT])).toBe("trusted");
    expect(await find_unsaved_contacts([CONTACT])).toEqual([]);
  });

  it.each([
    ["canceled", false],
    ["approved later", true],
  ])(
    "leave the conversation readable when the review is %s",
    async (_name, approve) => {
      const inbox = new Map<string, unknown>();
      const own = {
        ratchet_identity_key: keys.identity_jwk,
        ratchet_identity_public: keys.identity_public,
        ratchet_signed_prekey: keys.signed_prekey_jwk,
        ratchet_signed_prekey_public: keys.signed_prekey_public,
        ratchet_pq_identity_key: keys.pq_identity_secret,
        ratchet_pq_identity_public: keys.pq_identity_public,
        ratchet_pq_identity_seed: keys.pq_identity_seed,
      };

      function swap(contents: Map<string, unknown>): Map<string, unknown> {
        const saved = new Map(h.store);

        h.store.clear();
        for (const [name, value] of contents) h.store.set(name, value);
        reset_storage_name_state();
        reset_contact_entry_state();

        return saved;
      }

      async function write(text: string): Promise<RatchetEnvelope> {
        const { encrypted_body } = await encrypt_for_recipients(
          text,
          [CONTACT],
          SENDER,
          issue_post_quantum_grant([CONTACT], {}),
        );

        return JSON.parse(encrypted_body);
      }

      async function open(envelope: RatchetEnvelope): Promise<string | null> {
        const sent = swap(inbox);

        h.vault = { identity_key: "", ...own };
        try {
          return await decrypt_ratchet_message(
            CONTACT,
            SENDER,
            envelope,
            h.vault as EncryptedVault,
          );
        } finally {
          const received = swap(sent);

          inbox.clear();
          for (const [name, value] of received) inbox.set(name, value);
          h.vault = sender_vault;
        }
      }

      await save_identity();
      await serve(3);
      expect(await open(await write("first"))).toBe("first");

      const held = await write("held");

      await expect(seal_file()).rejects.toThrow(
        en.errors.recipient_key_unconfirmed,
      );
      prompt.mockImplementation(async () => approve);
      expect(await confirm_unconfirmed_keys([CONTACT])).toBe(
        approve ? "trusted" : "declined",
      );
      expect(prompt).toHaveBeenCalledTimes(1);

      const next = await write("next");

      if (approve) await seal_file();
      else await expect(seal_file()).rejects.toThrow();

      const later = await write("later");
      const positions = [held, next, later].map((envelope) => {
        const { header } = Object.values(envelope.recipients)[0];

        return `${header.dh_public}:${header.message_number}`;
      });

      expect(new Set(positions).size).toBe(3);
      expect(await open(next)).toBe("next");
      expect(await open(later)).toBe("later");
    },
  );

  describe.each([
    ["with earlier mail", true],
    ["without earlier mail", false],
  ])("on a device that only has the session, %s", (_name, has_mail) => {
    it("keep text back when published keys are missing", async () => {
      if (has_mail) await receive_ratchet_mail();
      await serve(3);
      await send_text();
      for (const name of [...h.store.keys()]) {
        if (
          name.includes("_pin_") ||
          (!has_mail && ["history", "evidence"].some((p) => name.includes(p)))
        ) {
          h.store.delete(name);
        }
      }
      h.sealed_for = [];
      clear_ratchet_lookup_misses();
      clear_ratchet_verification_status();
      h.bundle = null;
      await send_text();
      expect(h.sealed_for).toEqual([]);

      const own = (await generate_ratchet_keys())!;

      h.vault = {
        ...(sender_vault as object),
        ratchet_identity_key: own.identity_jwk,
        ratchet_identity_public: own.identity_public,
        ratchet_signed_prekey: own.signed_prekey_jwk,
        ratchet_signed_prekey_public: own.signed_prekey_public,
        ratchet_pq_identity_key: own.pq_identity_secret,
        ratchet_pq_identity_public: own.pq_identity_public,
        ratchet_pq_identity_seed: own.pq_identity_seed,
      };
      await expect(send_with_grant()).rejects.toThrow(
        en.errors.recipient_key_untrusted,
      );
      expect(h.sealed_for).toEqual([]);
      if (has_mail) return;

      for (let round = 0; round < 2; round += 1) {
        await expect(compose_and_send()).resolves.toMatchObject({
          is_encrypted: true,
        });
      }
      expect(prompt).toHaveBeenCalledTimes(1);
    });
  });
});

describe("a later identity signed by an unproven account key", () => {
  let later: Keys;

  beforeAll(async () => {
    later = (await generate_ratchet_keys())!;
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  async function publish_later(signer: OwnerKey): Promise<void> {
    vi.useFakeTimers({ toFake: ["Date"], now: Date.now() + 3_600_000 });

    const first = keys;

    forget_sessions();
    clear_ratchet_lookup_misses();
    keys = later;
    try {
      await publish("signed", true, signer);
    } finally {
      keys = first;
    }
  }

  it("waits for a review before anything is sealed", async () => {
    const prompt = vi.fn(async () => false);

    await receive_ratchet_mail();
    await publish("signed", true, other_owner);
    await send_with_grant();
    await publish_later(other_owner);
    set_key_trust_prompt_handler(prompt);
    await expect(send_with_grant()).rejects.toThrow(
      en.errors.recipient_key_untrusted,
    );
    expect(prompt).toHaveBeenCalledTimes(1);
    await expect(
      fetch_internal_public_keys([CONTACT], new Set()),
    ).rejects.toThrow(en.errors.recipient_key_untrusted);
    await expect(fetch_member_public_key("contact", CONTACT)).rejects.toThrow(
      en.shared_mailboxes.member_key_untrusted,
    );
    expect(h.sealed_for).toEqual([]);

    const accept = vi.fn(async () => true);

    set_key_trust_prompt_handler(accept);
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(accept).toHaveBeenCalledTimes(1);
  });

  async function accept_shown_keys(): Promise<(string | undefined)[]> {
    const change = await describe_recipient_identity_change(CONTACT);

    expect(await trust_recipient_identity(CONTACT, change.keys)).toBe(
      "trusted",
    );

    return change.fingerprints.map(({ kind }) => kind);
  }

  async function name_later_key(): Promise<void> {
    await note_owner_key_evidence(
      CONTACT,
      later.identity_public,
      "ab".repeat(20),
    );
  }

  it("keeps the file review when the account key isn't published", async () => {
    await publish("signed", true, other_owner);
    await send_with_grant();
    await publish_later(other_owner);
    await name_later_key();
    h.owner = "";
    expect(await accept_shown_keys()).toEqual(["identity"]);
    expect(await file_key_review(CONTACT)).toBe("unconfirmed");
  });

  it("shows an accepted account key again when a message names another", async () => {
    await receive_ratchet_mail();
    await publish("signed", true, other_owner);
    await send_with_grant();
    await accept_shown_keys();
    await publish_later(other_owner);
    await name_later_key();
    expect(await accept_shown_keys()).toEqual(["account", "identity"]);
    expect(await file_key_review(CONTACT)).toBe("none");
  });

  it("keeps the file review when a different saved key was compared", async () => {
    await publish("signed", true, other_owner);
    await send_with_grant();
    await note_owner_key_evidence(
      CONTACT,
      keys.identity_public,
      "ab".repeat(20),
    );

    const slot = (await open_pin_contact(CONTACT))!;
    const settle = async (compared: OwnerKey) =>
      with_contact_lock(slot, async () =>
        settle_named_owner_in_lock(
          slot,
          await read_sender_history(slot),
          await owner_key_fingerprint(compared.publicKey),
        ),
      );

    await settle(owner);
    expect(await file_key_review(CONTACT)).toBe("unconfirmed");
    await settle(other_owner);
    expect(await file_key_review(CONTACT)).toBe("none");
  });

  it("follows a contact whose message named the account key", async () => {
    const prompt = vi.fn(async () => false);

    await receive_ratchet_mail();
    await note_owner_key_evidence(
      CONTACT,
      keys.identity_public,
      await owner_key_fingerprint(owner.publicKey),
    );
    await publish("signed", true);
    await send_with_grant();
    await publish_later(owner);
    set_key_trust_prompt_handler(prompt);
    await expect(send_with_grant()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(prompt).not.toHaveBeenCalled();
  });
});

describe("the origin of an account key saved from mail", () => {
  beforeEach(async () => {
    h.owner = owner.publicKey;
    await open_pgp_mail();
  });

  afterEach(() => {
    h.account = null;
  });

  it.each([
    ["sealing fails", true],
    ["the server never takes the message", false],
  ])("is kept when %s", async (_name, sealing_fails) => {
    h.sealing_fails = sealing_fails;
    await send_with_grant().catch(() => undefined);
    h.sealing_fails = false;
    h.sealed_for = [];
    await receive_ratchet_mail();
    await expect(send_with_grant()).rejects.toThrow(
      en.errors.recipient_key_untrusted,
    );
    expect(h.sealed_for).toEqual([]);
  });

  it.each([
    [
      "the saved key was replaced meanwhile",
      async () => {
        const name = [...h.store.keys()].find((key) =>
          key.startsWith(OWNER_KEY_PIN_PREFIX),
        )!;
        const saved = h.store.get(name) as { fingerprint: string };

        h.store.set(name, { ...saved, fingerprint: "ab".repeat(20) });
      },
    ],
    [
      "another account is open",
      async () => {
        const saved = await read_entry(OWNER_KEY_PIN_PREFIX);

        h.account = "user-2";
        await store_entry(OWNER_KEY_PIN_PREFIX, saved);
      },
    ],
  ])("is kept when %s", async (_name, change) => {
    await send_with_grant();

    const used = await account_keys_in_use([CONTACT]);

    expect(used).toHaveLength(1);
    await change();
    await note_account_keys_reached(used);
    expect(await read_entry(OWNER_KEY_PIN_PREFIX)).toHaveProperty("from_mail");
  });

  it("stays settled when an older copy of the record returns", async () => {
    const slot = (await open_pin_contact(CONTACT))!;
    const older = JSON.parse(
      JSON.stringify(
        [...h.store].find(([name]) =>
          name.startsWith(OWNER_KEY_PIN_PREFIX),
        )![1],
      ),
    );

    await send_with_grant();
    await note_account_keys_reached(await account_keys_in_use([CONTACT]));
    h.store.set(
      await scoped_storage_name(OWNER_KEY_PIN_PREFIX, slot.uid, CONTACT),
      older,
    );
    await receive_ratchet_mail();

    const prompt = vi.fn(async () => true);

    set_key_trust_prompt_handler(prompt);
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(prompt).not.toHaveBeenCalled();
  });
});

describe("an account key used by a send the server hasn't accepted", () => {
  const message = () => ({
    to: [CONTACT],
    subject: "Subject",
    body: "Body",
    sender_email: SENDER,
    post_quantum_grant: issue_post_quantum_grant([CONTACT], {}),
  });

  beforeEach(async () => {
    seed_known_preferences();
    h.passphrase = PASSPHRASE;
    h.vault = { ...(h.vault as object), identity_key: owner.privateKey };
    h.owner = owner.publicKey;
    await open_pgp_mail();
    h.sealed_for = [];
  });

  afterEach(() => {
    h.passphrase = null;
  });

  it.each([
    [
      "a normal send",
      () =>
        execute_send({
          ...message(),
          id: "local-1",
          scheduled_time: 0,
          timeout_id: 0,
          callbacks: { on_complete: () => {}, on_cancel: () => {} },
        } as never),
    ],
    ["a queued send", () => queue_email_to_server(message() as never, 5)],
  ])("is still reviewed until %s goes through", async (_name, deliver) => {
    h.send_simple.mockResolvedValue({ error: "failed", status: 503 });
    h.queue_email.mockRejectedValue(new Error("failed"));
    await Promise.resolve(deliver()).catch(() => undefined);
    expect(h.sealed_for).toContainEqual(
      expect.arrayContaining([owner.publicKey]),
    );
    expect(await read_entry(OWNER_KEY_PIN_PREFIX)).toHaveProperty("from_mail");

    h.send_simple.mockResolvedValue({
      data: { success: true, mail_item_id: "m1" },
    });
    h.queue_email.mockResolvedValue({ queue_id: "q1" });
    await deliver();
    expect(await read_entry(OWNER_KEY_PIN_PREFIX)).not.toHaveProperty(
      "from_mail",
    );
  });
});

describe("a saved identity whose bundle is missing", () => {
  it("is reached once the account key is accepted", async () => {
    await check_and_pin_identity(CONTACT, keys.identity_public);
    h.owner = owner.publicKey;
    await expect(send_with_grant()).rejects.toThrow(
      en.errors.recipient_bundle_unreadable,
    );
    expect(await confirm_internal_key_trust([CONTACT], [], SENDER)).toBe(
      "trusted",
    );
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(h.sealed_for).toEqual([[owner.publicKey], [owner.publicKey]]);
  });
});
