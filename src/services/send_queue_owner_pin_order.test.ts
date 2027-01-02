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

import { describe, it, expect, beforeAll, beforeEach, vi } from "vitest";
import * as openpgp from "openpgp";

const h = vi.hoisted(() => ({
  vault: null as unknown,
  bundle: null as unknown,
  owner: "",
  sealed_for: [] as string[][],
  hidden_lookups: 0,
  lookup_code: "NOT_FOUND",
  broken: "",
  store: new Map<string, unknown>(),
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: async (username: string) =>
    username === "contact"
      ? { data: { public_key: h.owner } }
      : { code: "NOT_FOUND", error: "not found" },
}));

vi.mock("@/services/account_manager", async (import_original) => ({
  ...(await import_original<typeof import("@/services/account_manager")>()),
  get_current_account: async () => ({
    user: { email: "sender@astermail.org", username: "sender" },
  }),
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  get_vault_account_epoch: () => 0,
  get_vault_from_memory: () =>
    h.vault && {
      data_kek: btoa(String.fromCharCode(...new Uint8Array(32).fill(7))),
      ...(h.vault as object),
    },
  get_passphrase_from_memory: () => null,
  get_passphrase_bytes: () => null,
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  has_vault_in_memory: () => h.vault !== null,
}));

vi.mock("@/services/crypto/ensure_ratchet_keys", () => ({
  ensure_ratchet_keys: vi.fn(async () => true),
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) => {
    if (h.broken && key.startsWith(h.broken)) throw new Error("unreadable");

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
  encrypt_message_multi: vi.fn(async (_body: string, keys: string[]) => {
    h.sealed_for.push(keys);

    return "sealed";
  }),
}));

vi.mock("@/utils/email_crypto", () => ({
  derive_own_public_key: vi.fn(async () => null),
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

import { en } from "@/lib/i18n/translations/en";
import {
  reset_contact_entry_state,
  with_contact_lock,
  write_contact_entry,
} from "@/services/crypto/contact_entries";
import { sign_ratchet_prekey_bundle } from "@/services/crypto/key_manager_pgp_signing";
import { issue_post_quantum_grant } from "@/services/crypto/post_quantum_grant";
import {
  check_and_pin_identity,
  check_owner_key_pin,
  lookup_owner_key_pin,
  open_pin_contact,
  owner_key_fingerprint,
} from "@/services/crypto/ratchet_identity_pin";
import { generate_ratchet_keys } from "@/services/crypto/ratchet_manager";
import { clear_ratchet_lookup_misses } from "@/services/crypto/ratchet_prekey_bundle";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";
import {
  describe_recipient_identity_change,
  get_recipient_identity_status,
} from "@/services/crypto/recipient_identity_check";
import {
  authenticate_sender_identity,
  clear_sender_identity_authentication_cache,
  has_received_sender_identity,
} from "@/services/crypto/sender_identity_authentication";
import { check_sender_key_trust } from "@/services/crypto/sender_verification";
import {
  OWNER_KEY_PIN_PREFIX,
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

async function publish(
  signature: "unsigned" | "signed",
  post_quantum: boolean,
): Promise<void> {
  h.owner = owner.publicKey;

  const pq_identity = post_quantum ? keys.pq_identity_public : null;

  h.bundle = {
    kem_identity_key: keys.identity_public,
    signed_prekey: keys.signed_prekey_public,
    signed_prekey_signature:
      signature === "unsigned"
        ? btoa("plain digest")
        : await sign_ratchet_prekey_bundle(
            owner.privateKey,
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
    if (!name.includes("_pin_") && !name.includes("history")) {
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
}, 30000);

beforeEach(() => {
  h.vault = sender_vault;
  h.bundle = null;
  h.owner = "";
  h.sealed_for = [];
  h.hidden_lookups = 0;
  h.lookup_code = "NOT_FOUND";
  h.broken = "";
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

  it("has no attachment key until the account key is accepted", async () => {
    await expect(
      fetch_internal_public_keys([CONTACT], new Set([CONTACT])),
    ).rejects.toThrow(en.errors.recipient_key_untrusted);
    expect(await confirm_internal_key_trust([CONTACT], [], SENDER)).toBe(
      "trusted",
    );
    expect(
      await fetch_internal_public_keys([CONTACT], new Set([CONTACT])),
    ).toEqual([owner.publicKey]);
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
      await expect(
        fetch_internal_public_keys([CONTACT], new Set([CONTACT])),
      ).rejects.toThrow(en.errors.recipient_key_untrusted);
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
