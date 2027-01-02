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

import * as openpgp from "openpgp";
import { describe, it, expect, vi } from "vitest";

interface DirectoryEntry {
  bundle: Record<string, unknown>;
  history: string[];
}

const h = vi.hoisted(() => ({
  vault: null as unknown,
  directory: new Map<string, unknown>(),
  history_complete: true,
  store: new Map<string, unknown>(),
  cache: new Map<
    string,
    { plaintext: string; sender_key: string | null; unconfirmed: boolean }
  >(),
  binding: "verified" as "verified" | "tampered" | "legacy",
  owner_key: null as string | null,
}));

vi.mock("@/services/crypto/key_manager_pgp", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/key_manager_pgp")
  >()),
  verify_ratchet_prekey_bundle_detailed: async () => ({
    verdict: h.binding,
    format: h.binding === "legacy" ? ("hash" as const) : ("v2" as const),
    strict: h.binding === "verified",
  }),
}));

vi.mock("@/services/crypto/vault_cas_write", async (import_original) => {
  const original =
    await import_original<typeof import("@/services/crypto/vault_cas_write")>();
  const other_fields = (vault: unknown) =>
    JSON.stringify({ ...(vault as object), bootstrap_seen: null });

  return {
    ...original,
    write_vault_merged: vi.fn(
      async (request: Parameters<typeof original.write_vault_merged>[0]) => {
        if (
          !h.vault ||
          other_fields(request.next) !== other_fields(request.base)
        ) {
          return original.write_vault_merged(request);
        }

        (h.vault as Record<string, unknown>).bootstrap_seen =
          request.next.bootstrap_seen;

        return { status: "written" as const, vault: request.next };
      },
    ),
  };
});

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "user-1",
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_account_epoch: () => 0,
  get_vault_from_memory: () =>
    h.vault
      ? {
          data_kek: Buffer.from(new Uint8Array(32).fill(7)).toString("base64"),
          bootstrap_seen: {
            v: 2,
            s: btoa(String.fromCharCode(...new Uint8Array(32).fill(3))),
            e: "",
          },
          ...(h.vault as object),
        }
      : null,
  get_passphrase_from_memory: () => null,
  get_passphrase_bytes: () => new TextEncoder().encode("p"),
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  has_vault_in_memory: () => h.vault !== null,
  store_vault_in_memory: vi.fn(async (vault: unknown) => {
    h.vault = vault;
  }),
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) => {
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
  get_cached_ratchet_plaintext: vi.fn(async (key: string) => {
    const entry = h.cache.get(key);

    if (entry?.unconfirmed) {
      mark_unconfirmed_sender_plaintext(entry.plaintext, key);
    }

    return entry?.plaintext ?? null;
  }),
  get_cached_ratchet_delivery: vi.fn(async () => null),
  get_cached_ratchet_position: vi.fn(async () => null),
  get_cached_ratchet_sender_key: vi.fn(
    async (key: string) => h.cache.get(key)?.sender_key ?? null,
  ),
  set_cached_ratchet_plaintext: vi.fn(
    async (
      key: string,
      plaintext: string,
      _unauthenticated?: boolean,
      _binding?: unknown,
      unconfirmed?: boolean,
      sender_key?: string,
    ) => {
      h.cache.set(key, {
        plaintext,
        sender_key: sender_key ?? null,
        unconfirmed: unconfirmed === true,
      });
    },
  ),
  read_cached_opening: vi.fn(async () => null),
  mark_cached_downgraded: vi.fn(async () => {}),
}));

vi.mock("@/services/crypto/message_escrow", () => ({
  upload_to_escrow: vi.fn(async () => {}),
  fetch_from_escrow: vi.fn(async () => null),
  fetch_verified_from_escrow: vi.fn(async () => null),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) => {
      if (url.includes("/keys/public/")) {
        return h.owner_key
          ? { data: { public_key: h.owner_key } }
          : { code: "NOT_FOUND" };
      }

      const match = url.match(
        /\/ratchet\/(identity|prekey-bundle)\/([^/?]+)(\/history)?/,
      );

      if (!match) return { code: "NOT_FOUND" };

      const who = decodeURIComponent(match[2]);
      const entry = h.directory.get(who) as DirectoryEntry | undefined;

      if (!entry) return { code: "NOT_FOUND" };

      if (match[3]) {
        return {
          data: {
            user_id: who,
            entries: entry.history.map((key) => ({
              kem_identity_key: key,
              first_published_at: "2026-09-04T00:00:00Z",
              last_published_at: "2026-09-04T00:00:00Z",
            })),
            history_complete: h.history_complete,
          },
        };
      }

      return { data: entry.bundle };
    }),
    put: vi.fn(async () => ({ data: { state_version: 1 } })),
    post: vi.fn(async () => ({ data: { state_version: 1 } })),
    delete: vi.fn(async () => ({})),
  },
}));

vi.mock("@/services/account_manager", async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  get_current_account: vi.fn(async () => ({ user: { id: "user-1" } })),
  get_current_account_id: vi.fn(async () => "user-1"),
}));

import {
  generate_ratchet_keys,
  encrypt_for_ratchet_recipient,
  build_ratchet_envelope,
  parse_ratchet_envelope,
  decrypt_ratchet_message,
} from "@/services/crypto/ratchet_manager";
import {
  decrypt_attachment_data,
  plan_sealed_attachments,
  resolve_attachment_meta,
} from "@/services/crypto/attachment_crypto";
import { flush_bootstrap_replay } from "@/services/crypto/bootstrap_replay_sync";
import { clear_attachment_keys } from "@/services/crypto/inbound_attachment_keys";
import { trust_recipient_keys } from "@/services/crypto/ratchet_identity_pin";
import {
  is_trusted_ratchet_plaintext,
  mark_unconfirmed_sender_plaintext,
} from "@/services/crypto/ratchet_verification_status";
import {
  are_fields_sealed,
  settle_sealed_fields,
} from "@/services/crypto/sealed_message_fields";
import { encrypt_attachments_with_private_bcc } from "@/services/send_private_bcc";
import { attachment_first_contacts } from "@/services/unconfirmed_recipient_keys";
import {
  build_subject_bundle,
  extract_subject_bundle,
} from "@/utils/email_crypto";

import type { Attachment } from "@/components/compose/compose_shared";

const SENDER = "davidw@astermail.org";
const RECIPIENT = "hello@astermail.org";
const BYTES = [1, 2, 3, 4];
const FILE = {
  id: "file",
  name: "plan.pdf",
  size: "4",
  size_bytes: 4,
  mime_type: "application/pdf",
  data: new Uint8Array(BYTES).buffer,
} as Attachment;

type Keys = NonNullable<Awaited<ReturnType<typeof generate_ratchet_keys>>>;

function make_vault(keys: Keys): EncryptedVault {
  return {
    identity_key: "",
    ratchet_identity_key: keys.identity_jwk,
    ratchet_identity_public: keys.identity_public,
    ratchet_signed_prekey: keys.signed_prekey_jwk,
    ratchet_signed_prekey_public: keys.signed_prekey_public,
    ratchet_pq_identity_key: keys.pq_identity_secret,
    ratchet_pq_identity_public: keys.pq_identity_public,
    ratchet_pq_identity_seed: keys.pq_identity_seed,
  } as unknown as EncryptedVault;
}

function publish(
  username: string,
  vault: EncryptedVault,
  extra: Record<string, unknown> = {},
) {
  const existing = h.directory.get(username) as DirectoryEntry | undefined;

  h.directory.set(username, {
    bundle: {
      ...extra,
      user_id: username,
      kem_identity_key: vault.ratchet_identity_public,
      signed_prekey: vault.ratchet_signed_prekey_public,
      signed_prekey_signature: "",
      one_time_prekey: null,
      pq_prekey: null,
      pq_kem_public_key: vault.ratchet_pq_identity_public,
      ...extra,
    },
    history: [
      ...(existing?.history ?? []),
      vault.ratchet_identity_public as string,
    ],
  });
}

function snapshot() {
  return new Map(
    [...h.store.entries()].map(([key, value]) => [
      key,
      JSON.parse(JSON.stringify(value)),
    ]),
  );
}

function restore(state: Map<string, unknown>) {
  h.store.clear();

  for (const [key, value] of state) {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }
}

async function send(body: string, sender_vault: EncryptedVault) {
  h.vault = sender_vault;

  const data = await encrypt_for_ratchet_recipient(
    SENDER,
    RECIPIENT,
    "hello",
    body,
    sender_vault,
  );

  expect(data).not.toBeNull();

  return build_ratchet_envelope(sender_vault.ratchet_identity_public!, {
    [RECIPIENT]: data!,
  });
}

async function receive(
  envelope_json: string,
  receiver_vault: EncryptedVault,
  message_id: string,
) {
  h.vault = receiver_vault;

  const result = await decrypt_ratchet_message(
    RECIPIENT,
    SENDER,
    parse_ratchet_envelope(envelope_json)!,
    receiver_vault,
    message_id,
  );

  await flush_bootstrap_replay();

  return result;
}

async function reply(body: string, receiver_vault: EncryptedVault) {
  h.vault = receiver_vault;

  const data = await encrypt_for_ratchet_recipient(
    RECIPIENT,
    SENDER,
    "davidw",
    body,
    receiver_vault,
  );

  expect(data).not.toBeNull();

  return build_ratchet_envelope(receiver_vault.ratchet_identity_public!, {
    [SENDER]: data!,
  });
}

async function read_reply(
  envelope_json: string,
  sender_vault: EncryptedVault,
  message_id: string,
) {
  h.vault = sender_vault;

  const result = await decrypt_ratchet_message(
    SENDER,
    RECIPIENT,
    parse_ratchet_envelope(envelope_json)!,
    sender_vault,
    message_id,
  );

  await flush_bootstrap_replay();

  return result;
}

async function send_file(text: string, sender_vault: EncryptedVault) {
  h.vault = sender_vault;

  const plan = await plan_sealed_attachments([FILE]);
  const first_contacts = await attachment_first_contacts([RECIPIENT], SENDER);
  const envelope = await send(
    build_subject_bundle("Subject", text, plan.manifest),
    sender_vault,
  );
  const [row] = await encrypt_attachments_with_private_bcc(
    [FILE],
    { to: [RECIPIENT] },
    true,
    false,
    plan.session_keys,
    SENDER,
    first_contacts,
  );

  return { envelope, row };
}

type Sent = Awaited<ReturnType<typeof send_file>>;

describe("a file sent to someone who hasn't confirmed the sender", () => {
  it("opens before a reply, after one, and when the text can't be opened", async () => {
    const account = await openpgp.generateKey({
      type: "ecc",
      curve: "curve25519Legacy",
      userIDs: [{ email: RECIPIENT }],
      passphrase: "p",
      format: "armored",
    });
    const recipient = make_vault((await generate_ratchet_keys())!);
    const sender = make_vault((await generate_ratchet_keys())!);
    const trusted: boolean[] = [];

    async function open_file({ envelope, row }: Sent, id: string) {
      clear_attachment_keys();
      if (envelope) {
        const text = (await receive(envelope, recipient, id))!;
        const bundle = extract_subject_bundle(text);

        trusted.push(is_trusted_ratchet_plaintext(text, id));
        settle_sealed_fields(
          { subject: "" },
          bundle,
          are_fields_sealed(bundle, trusted.at(-1)!, false),
          id,
          "source",
        );
      }
      h.vault = { ...recipient, identity_key: account.privateKey };

      const meta = await resolve_attachment_meta({
        encrypted_meta: (row.recipient_metas?.[RECIPIENT] ??
          row.recipient_encrypted_meta)!,
        mail_item_id: id,
        seq_num: 0,
      });
      const data = await decrypt_attachment_data(
        row.encrypted_data,
        row.data_nonce,
        meta.session_key,
        id,
        0,
        meta.data_version,
      );

      return { name: meta.filename, bytes: [...new Uint8Array(data)] };
    }

    h.owner_key = account.publicKey;
    publish("hello", recipient);
    publish("davidw", sender);

    const first = await send_file("first", sender);
    const second = await send_file("second", sender);
    const sender_store = snapshot();

    restore(new Map());

    const opened = [
      await open_file(first, "first"),
      await open_file(second, "second"),
    ];
    const answer = await reply("answer", recipient);
    const recipient_store = snapshot();

    restore(sender_store);
    expect(await read_reply(answer, sender, "answer")).toBe("answer");

    const third = await send_file("third", sender);

    restore(recipient_store);
    opened.push(await open_file(third, "third"));
    opened.push(await open_file({ ...third, envelope: "" }, "unopened"));
    h.vault = recipient;
    await trust_recipient_keys(
      SENDER,
      sender.ratchet_identity_public!,
      null,
      null,
      false,
      true,
    );
    opened.push(await open_file(second, "second"));
    expect(trusted).toEqual([false, false, false, true]);
    expect(opened).toEqual(
      opened.map(() => ({ name: "plan.pdf", bytes: BYTES })),
    );
  }, 60000);
});
