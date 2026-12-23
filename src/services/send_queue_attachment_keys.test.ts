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
  own_bundle: null as unknown,
  own_key: "",
  sealed_for: [] as string[][],
  queued: [] as unknown[],
  store: new Map<string, unknown>(),
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: async (username: string) =>
    username === "contact"
      ? { data: { public_key: h.owner } }
      : username === "sender"
        ? { data: { public_key: h.own_key } }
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

vi.mock("@/services/crypto/key_manager", async (import_original) => ({
  ...(await import_original<typeof import("@/services/crypto/key_manager")>()),
  encrypt_message_multi: vi.fn(async (_body: string, keys: string[]) => {
    h.sealed_for.push(keys);

    return "sealed";
  }),
}));

vi.mock("./send_queue_envelope", async (import_original) => ({
  ...(await import_original<typeof import("./send_queue_envelope")>()),
  create_sent_envelope: vi.fn(async () => ({
    encrypted_envelope: "env",
    envelope_nonce: "nonce",
    folder_token: "folder",
  })),
}));

vi.mock("./current_identity", () => ({
  resolve_current_user: vi.fn(async () => ({ email: "sender@astermail.org" })),
}));

vi.mock("./undo_send_manager", () => ({
  undo_send_manager: {
    queue_email: vi.fn(async (request: unknown) => {
      h.queued.push(request);

      return { queue_id: "q1" };
    }),
  },
}));

vi.mock("@/utils/email_crypto", async (import_original) => ({
  ...(await import_original<typeof import("@/utils/email_crypto")>()),
  derive_own_public_key: vi.fn(async () => "OWN_PUBLIC_KEY"),
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) =>
      /\/(prekey-bundle|identity)\/contact(\?|$)/.test(url)
        ? { data: h.bundle }
        : /\/(prekey-bundle|identity)\/sender(\?|$)/.test(url)
          ? { data: h.own_bundle }
          : { code: "NOT_FOUND" },
    ),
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
  type KeyFingerprintChange,
} from "./key_trust_consent";
import { queue_email_to_server } from "./send_queue";

import { en } from "@/lib/i18n/translations/en";
import { reset_contact_entry_state } from "@/services/crypto/contact_entries";
import { sign_ratchet_prekey_bundle } from "@/services/crypto/key_manager_pgp_signing";
import {
  check_and_pin_identity,
  check_owner_key_pin,
  lookup_owner_key_pin,
} from "@/services/crypto/ratchet_identity_pin";
import type { PostQuantumGrant } from "@/services/crypto/post_quantum_grant";
import { generate_ratchet_keys } from "@/services/crypto/ratchet_manager";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";
import { reset_storage_name_state } from "@/services/crypto/storage_key_names";

const SENDER = "sender@astermail.org";
const CONTACT = "contact@astermail.org";
const PASSPHRASE = "test passphrase";

type Keys = NonNullable<Awaited<ReturnType<typeof generate_ratchet_keys>>>;
type OwnerKey = { privateKey: string; publicKey: string };

let sender_vault: EncryptedVault;
let owner: OwnerKey;
let other_owner: OwnerKey;
let keys: Keys;

async function make_bundle(
  published: Keys,
  signing_key: string | null,
  post_quantum: boolean,
): Promise<unknown> {
  const pq_identity = post_quantum ? published.pq_identity_public : null;

  return {
    kem_identity_key: published.identity_public,
    signed_prekey: published.signed_prekey_public,
    signed_prekey_signature: signing_key
      ? await sign_ratchet_prekey_bundle(
          signing_key,
          PASSPHRASE,
          published.identity_public,
          published.signed_prekey_public,
          pq_identity,
        )
      : btoa("plain digest"),
    one_time_prekey: null,
    pq_prekey: null,
    pq_kem_public_key: pq_identity,
    pq_capable: true,
  };
}

async function publish(
  signature: "unsigned" | "signed",
  post_quantum: boolean,
): Promise<void> {
  h.owner = owner.publicKey;
  h.bundle = await make_bundle(
    keys,
    signature === "signed" ? owner.privateKey : null,
    post_quantum,
  );
}

type Fields = { to: string[]; cc?: string[]; bcc?: string[] };

async function compose_and_send(
  fields: Fields = { to: [CONTACT] },
  with_file = true,
): Promise<{ proceed: boolean; blocked_by?: string; error?: string }> {
  const consent = await ensure_post_quantum_consent(
    [...fields.to, ...(fields.cc ?? []), ...(fields.bcc ?? [])],
    SENDER,
    { has_attachments: with_file },
  );

  if (!consent.proceed) {
    return { proceed: false, blocked_by: consent.blocked_by };
  }

  return { proceed: true, error: await send_now(fields, with_file, consent) };
}

async function send_now(
  fields: Fields,
  with_file: boolean,
  consent: { post_quantum_grant?: PostQuantumGrant } = {},
): Promise<string | undefined> {
  let error: string | undefined;

  await queue_email_to_server(
    {
      ...fields,
      subject: "Hello",
      body: "Body",
      post_quantum_grant: consent.post_quantum_grant,
      attachments: with_file
        ? [
            {
              id: "a1",
              name: "notes.txt",
              size: "4 B",
              size_bytes: 4,
              mime_type: "text/plain",
              data: new Uint8Array([1, 2, 3, 4]).buffer,
            },
          ]
        : undefined,
    },
    5,
    {
      on_error: (message) => {
        error = message;
      },
    },
  );

  return error;
}

function sealed_to_contact(key = owner.publicKey): number {
  return h.sealed_for.filter((used) => used.includes(key)).length;
}

async function shown_fingerprint(key = owner.publicKey): Promise<string> {
  return (await openpgp.readKey({ armoredKey: key })).getFingerprint();
}

async function identity_fingerprint(): Promise<string> {
  const raw = Uint8Array.from(atob(keys.identity_public), (c) =>
    c.charCodeAt(0),
  );
  const digest = await crypto.subtle.digest("SHA-256", raw);

  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

function watch_prompt(answer: boolean | (() => boolean | Promise<boolean>)) {
  const prompt = vi.fn(async (_changes: KeyFingerprintChange[]) =>
    typeof answer === "function" ? answer() : answer,
  );

  set_key_trust_prompt_handler(prompt);

  return prompt;
}

function new_owner_key(email = CONTACT): Promise<OwnerKey> {
  return openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email }],
    passphrase: PASSPHRASE,
    format: "armored",
  });
}

beforeAll(async () => {
  const own = (await generate_ratchet_keys())!;
  const own_owner = await new_owner_key(SENDER);

  h.own_key = own_owner.publicKey;
  h.own_bundle = await make_bundle(own, own_owner.privateKey, true);
  sender_vault = {
    identity_key: own_owner.privateKey,
    ratchet_identity_key: own.identity_jwk,
    ratchet_identity_public: own.identity_public,
    ratchet_signed_prekey: own.signed_prekey_jwk,
    ratchet_signed_prekey_public: own.signed_prekey_public,
    ratchet_pq_identity_key: own.pq_identity_secret,
    ratchet_pq_identity_public: own.pq_identity_public,
    ratchet_pq_identity_seed: own.pq_identity_seed,
  } as unknown as EncryptedVault;
  keys = (await generate_ratchet_keys())!;
  owner = await new_owner_key();
  other_owner = await new_owner_key();
}, 30000);

beforeEach(() => {
  h.vault = sender_vault;
  h.bundle = null;
  h.owner = "";
  h.sealed_for = [];
  h.queued = [];
  h.store.clear();
  reset_storage_name_state();
  reset_contact_entry_state();
  clear_ratchet_verification_status();
  set_post_quantum_prompt_handler(async () => true);
  set_key_trust_prompt_handler(async () => true);
});

describe("attachments for a contact whose owner key was never confirmed", () => {
  beforeEach(async () => {
    await check_and_pin_identity(CONTACT, keys.identity_public);
    await publish("signed", true);
  });

  const save_late = () => check_owner_key_pin(CONTACT, owner.publicKey);

  it.each<[string, boolean, Fields]>([
    ["absent, To", false, { to: [CONTACT] }],
    ["late, To", true, { to: [CONTACT] }],
    ["absent, Bcc", false, { to: [SENDER], bcc: [CONTACT] }],
    ["late, Bcc", true, { to: [SENDER], bcc: [CONTACT] }],
  ])(
    "shows the current key and sends nothing on cancel (%s)",
    async (_name, late, fields) => {
      if (late) await save_late();
      const prompt = watch_prompt(() => {
        expect(h.queued).toEqual([]);
        expect(sealed_to_contact()).toBe(0);

        return false;
      });

      expect(await compose_and_send(fields)).toEqual({
        proceed: false,
        blocked_by: undefined,
      });
      expect(prompt).toHaveBeenCalledTimes(1);

      const [change, ...rest] = prompt.mock.calls[0]![0];

      expect(rest).toEqual([]);
      expect(change).toMatchObject({
        email: CONTACT,
        unconfirmed: true,
        prior_fingerprint: "",
        new_fingerprint: await shown_fingerprint(),
      });
      expect(change!.fingerprints).toEqual([
        {
          kind: "account",
          prior_fingerprint: "",
          new_fingerprint: await shown_fingerprint(),
        },
        {
          kind: "identity",
          prior_fingerprint: "",
          new_fingerprint: await identity_fingerprint(),
        },
      ]);
      expect(h.queued).toEqual([]);
      expect(h.sealed_for).toEqual([]);
    },
  );

  it.each([false, true])(
    "sends after the key is accepted and never asks again (late: %s)",
    async (late) => {
      if (late) await save_late();
      const prompt = watch_prompt(true);

      expect(await compose_and_send()).toEqual({
        proceed: true,
        error: undefined,
      });
      expect(sealed_to_contact()).toBe(1);
      expect(h.queued).toHaveLength(1);
      expect(await lookup_owner_key_pin(CONTACT)).toMatchObject({
        fingerprint: await shown_fingerprint(),
      });

      await compose_and_send({ to: [SENDER], bcc: [CONTACT] });
      expect(h.queued).toHaveLength(2);
      expect(prompt).toHaveBeenCalledTimes(1);
    },
  );

  it.each([false, true])(
    "is refused at the last step when nobody was asked (late: %s)",
    async (late) => {
      if (late) await save_late();

      expect(await send_now({ to: [CONTACT] }, true)).toBe(
        en.errors.recipient_key_unconfirmed,
      );
      expect(sealed_to_contact()).toBe(0);
      expect(h.queued).toEqual([]);
    },
  );

  it("names the reason when no prompt can be shown", async () => {
    set_key_trust_prompt_handler(null);

    expect(await compose_and_send()).toEqual({
      proceed: false,
      blocked_by: "errors.recipient_key_unconfirmed",
    });
    expect(h.queued).toEqual([]);
  });

  it("asks again when another key is served after the answer", async () => {
    await save_late();

    let asked = 0;
    const prompt = watch_prompt(() => {
      asked += 1;
      if (asked === 1) h.owner = other_owner.publicKey;

      return asked === 1;
    });

    expect((await compose_and_send()).proceed).toBe(false);
    expect(prompt).toHaveBeenCalledTimes(2);
    expect(prompt.mock.calls[1]![0][0]!.new_fingerprint).toBe(
      await shown_fingerprint(other_owner.publicKey),
    );
    expect(h.sealed_for).toEqual([]);
    expect(h.queued).toEqual([]);
  });

  it("does not ask when the message has no attachment", async () => {
    await save_late();
    const prompt = watch_prompt(false);

    expect(await compose_and_send({ to: [CONTACT] }, false)).toEqual({
      proceed: true,
      error: undefined,
    });
    expect(prompt).not.toHaveBeenCalled();
    expect(sealed_to_contact()).toBe(0);
    expect(h.queued).toHaveLength(1);
  });
});

describe("attachments without a question", () => {
  it("go to a first contact", async () => {
    await publish("signed", true);
    const prompt = watch_prompt(false);

    expect(await compose_and_send()).toEqual({
      proceed: true,
      error: undefined,
    });
    expect(prompt).not.toHaveBeenCalled();
    expect(sealed_to_contact()).toBe(1);
    expect(h.queued).toHaveLength(1);
  });

  it("go to a first contact whose bundle carries no signature", async () => {
    await publish("unsigned", false);
    const prompt = watch_prompt(false);

    expect(await compose_and_send()).toEqual({
      proceed: true,
      error: undefined,
    });
    expect(prompt).not.toHaveBeenCalled();
    expect(sealed_to_contact()).toBe(2);
    expect(h.queued).toHaveLength(1);
  });

  it("go to a contact whose owner key was saved first", async () => {
    await check_owner_key_pin(CONTACT, owner.publicKey);
    await check_and_pin_identity(CONTACT, keys.identity_public);
    await publish("signed", true);
    const prompt = watch_prompt(false);

    expect(await compose_and_send()).toEqual({
      proceed: true,
      error: undefined,
    });
    expect(prompt).not.toHaveBeenCalled();
    expect(sealed_to_contact()).toBe(1);
    expect(h.queued).toHaveLength(1);
  });

  it("go to your own address", async () => {
    await check_and_pin_identity(SENDER, keys.identity_public);
    const prompt = watch_prompt(false);

    expect(await compose_and_send({ to: [SENDER] })).toEqual({
      proceed: true,
      error: undefined,
    });
    expect(prompt).not.toHaveBeenCalled();
    expect(h.sealed_for.flat()).toContain("OWN_PUBLIC_KEY");
    expect(h.queued).toHaveLength(1);
  });
});
