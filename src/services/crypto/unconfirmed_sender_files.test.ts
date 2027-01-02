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
import { describe, it, expect, beforeAll, beforeEach, vi } from "vitest";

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
  owner_pin: null as { fingerprint: string; conflict: boolean } | null,
  owner_check: "ok" as "ok" | "changed",
  served: null as unknown,
  thread: [] as unknown[],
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

vi.mock("@/services/crypto/ratchet_identity_pin", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/ratchet_identity_pin")
  >()),
  lookup_owner_key_pin: vi.fn(async () => h.owner_pin),
  check_owner_key_pin: vi.fn(async () => h.owner_check),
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

vi.mock("@/services/api/mail", async (import_original) => ({
  ...(await import_original<object>()),
  get_thread_messages: vi.fn(async (thread_token: string) => ({
    data: { thread: { thread_token }, messages: structuredClone(h.thread) },
    error: null,
  })),
}));

vi.mock(
  "@/components/email/shared/decrypt_envelope",
  async (import_original) => ({
    ...(await import_original<object>()),
    decrypt_mail_envelope: vi.fn(async () => structuredClone(h.served)),
  }),
);

import {
  decrypt_attachment_data,
  resolve_attachment_meta,
} from "./attachment_crypto";
import { array_to_base64 } from "./envelope";
import {
  clear_attachment_keys,
  has_sealed_attachment_manifest,
} from "./inbound_attachment_keys";
import * as attachment_lists from "./inbound_attachment_keys";
import { trust_recipient_keys } from "./ratchet_identity_pin";
import {
  generate_ratchet_keys,
  encrypt_for_ratchet_recipient,
  build_ratchet_envelope,
} from "./ratchet_manager";
import {
  clear_ratchet_verification_status,
  is_only_sender_unconfirmed,
  is_trusted_ratchet_plaintext,
  is_unconfirmed_sender_plaintext,
  mark_downgraded_plaintext,
  mark_repeated_delivery,
  mark_unauthenticated_plaintext,
  mark_unconfirmed_sender_plaintext,
  record_message_sender_identity,
} from "./ratchet_verification_status";
import {
  are_fields_sealed,
  settle_sealed_fields,
} from "./sealed_message_fields";
import { clear_sender_identity_authentication_cache } from "./sender_identity_authentication";

import { process_envelope_body } from "@/components/email/shared/build_email_from_envelope";
import { clear_thread_decrypt_cache } from "@/services/thread_decrypt_cache";
import { fetch_and_decrypt_thread_messages } from "@/services/thread_service";
import {
  build_subject_bundle,
  extract_subject_bundle,
} from "@/utils/email_crypto";

const SENDER = "davidw@astermail.org";
const RECIPIENT = "hello@astermail.org";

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

const FILE = { filename: "a.pdf", content_type: "application/pdf" };
const BYTES = new TextEncoder().encode("%PDF-1.7 a listed file");
const FILE_KEY = new Uint8Array(32).fill(9);
const NONCE = new Uint8Array(12).fill(5);
const ROWS = {
  full: {
    data_version: 2,
    ...FILE,
    session_key: array_to_base64(FILE_KEY),
  },
  empty: { data_version: 2, filename: "", content_type: "", session_key: "" },
  bridge: {},
};

let pgp: { publicKey: string; privateKey: string };
let stored_file = "";
let list: Record<string, unknown>[] = [];

async function encrypted_row(row: unknown): Promise<string> {
  return btoa(
    (await openpgp.encrypt({
      message: await openpgp.createMessage({ text: JSON.stringify(row) }),
      encryptionKeys: await openpgp.readKey({ armoredKey: pgp.publicKey }),
    })) as string,
  );
}

async function seal(data: Uint8Array): Promise<string> {
  const key = await crypto.subtle.importKey("raw", FILE_KEY, "AES-GCM", false, [
    "encrypt",
  ]);

  return array_to_base64(
    new Uint8Array(
      await crypto.subtle.encrypt(
        {
          name: "AES-GCM",
          iv: NONCE,
          additionalData: new TextEncoder().encode(
            "aster-attachment-v2|att=0|part=data",
          ),
        },
        key,
        data,
      ),
    ),
  );
}

async function read_file(
  id: string,
  encrypted_meta: string,
  data = stored_file,
): Promise<{ filename: string | null; text: string }> {
  const meta = await resolve_attachment_meta({
    encrypted_meta,
    mail_item_id: id,
    seq_num: 0,
  });
  const opened = await decrypt_attachment_data(
    data,
    array_to_base64(NONCE),
    meta.session_key,
    id,
    0,
    meta.data_version,
  );

  return {
    filename: meta.filename,
    text: new TextDecoder().decode(opened),
  };
}

const OPENED = {
  filename: "a.pdf",
  text: new TextDecoder().decode(BYTES),
};

async function start(): Promise<{ r: EncryptedVault; s: EncryptedVault }> {
  const r = {
    ...make_vault((await generate_ratchet_keys())!),
    identity_key: pgp.privateKey,
  } as EncryptedVault;
  const s = make_vault((await generate_ratchet_keys())!);

  publish("hello", r);
  publish("davidw", s);

  return { r, s };
}

function served(body_text: string) {
  return {
    from: { name: "David", email: SENDER },
    to: [{ name: "", email: RECIPIENT }],
    cc: [],
    bcc: [],
    subject: "",
    body_text,
    raw_headers: [],
    sent_at: "2026-12-01T10:00:00Z",
  };
}

async function open_message(
  envelope: string,
  id: string,
  vault: EncryptedVault,
) {
  h.vault = vault;

  return process_envelope_body(
    served(envelope) as never,
    RECIPIENT,
    id,
    undefined,
    undefined,
    undefined,
    `source-${id}`,
  );
}

describe("files of a message from a sender who is not confirmed", () => {
  beforeAll(async () => {
    pgp = await openpgp.generateKey({
      type: "ecc",
      curve: "curve25519Legacy",
      userIDs: [{ email: RECIPIENT }],
      passphrase: "p",
      format: "armored",
    });
    stored_file = await seal(BYTES);
    list = [
      {
        seq: 0,
        key: array_to_base64(FILE_KEY),
        ...FILE,
        size: BYTES.length,
        sha256: Buffer.from(
          await crypto.subtle.digest("SHA-256", BYTES),
        ).toString("hex"),
      },
    ];
  });

  beforeEach(() => {
    h.directory.clear();
    h.cache.clear();
    h.store.clear();
    h.vault = null;
    clear_ratchet_verification_status();
    clear_sender_identity_authentication_cache();
    clear_attachment_keys();
    clear_thread_decrypt_cache();
  });

  it.each(["full", "empty", "bridge"] as const)(
    "open with a %s row before and after the sender is confirmed",
    async (kind) => {
      const row = await encrypted_row(ROWS[kind]);
      const { r, s } = await start();
      const envelope = await send(build_subject_bundle("s", "one", list), s);

      h.store.clear();

      const shown = await open_message(envelope, "m1", r);

      expect(shown.body_text).toBe("one");
      expect(shown.e2e_sender_bound).toBe(false);
      expect(await read_file("m1", row)).toEqual(OPENED);
      expect(has_sealed_attachment_manifest("m1")).toBe(false);

      await trust_recipient_keys(
        SENDER,
        s.ratchet_identity_public!,
        null,
        null,
        false,
        true,
      );

      expect((await open_message(envelope, "m1", r)).e2e_sender_bound).toBe(
        true,
      );
      expect(has_sealed_attachment_manifest("m1")).toBe(true);
      expect(await read_file("m1", row)).toEqual(OPENED);
    },
    60000,
  );

  it("open again when the conversation comes from the cache", async () => {
    const row = await encrypted_row({});
    const { r, s } = await start();
    const envelope = await send(build_subject_bundle("s", "one", list), s);

    h.store.clear();
    h.vault = r;
    h.served = served(envelope);
    h.thread = [
      {
        id: "m1",
        item_type: "received",
        encrypted_envelope: "env-1",
        envelope_nonce: "nonce-1",
        message_ts: "2026-12-01T10:00:00Z",
        created_at: "2026-12-01T10:00:00Z",
      },
    ];

    const load = async () =>
      (await fetch_and_decrypt_thread_messages("t", RECIPIENT)).messages;
    const { decrypt_mail_envelope } =
      await import("@/components/email/shared/decrypt_envelope");

    expect((await load())[0].body).toBe("one");
    expect(await read_file("m1", row)).toEqual(OPENED);

    clear_attachment_keys();
    await expect(read_file("m1", row)).rejects.toThrow();

    const reads = vi.mocked(decrypt_mail_envelope).mock.calls.length;

    expect((await load())[0].e2e_sender_bound).toBe(false);
    expect(vi.mocked(decrypt_mail_envelope).mock.calls.length).toBe(reads);
    expect(await read_file("m1", row)).toEqual(OPENED);
    expect(has_sealed_attachment_manifest("m1")).toBe(false);
  }, 60000);
});

describe("the file list of a sender who is not confirmed", () => {
  const plain = () => build_subject_bundle("s", "one", list);

  function settle(text: string, id = "m1"): void {
    settle_sealed_fields(
      { subject: "" },
      extract_subject_bundle(text),
      are_fields_sealed({}, is_trusted_ratchet_plaintext(text, id), false),
      id,
      "source",
      is_only_sender_unconfirmed(text, id),
    );
  }

  let row = "";

  beforeEach(async () => {
    clear_ratchet_verification_status();
    clear_attachment_keys();
    h.vault = { identity_key: pgp.privateKey };
    row = await encrypted_row({});
    mark_unconfirmed_sender_plaintext(plain(), "m1:key");
  });

  it("opens the file while nothing else is wrong", async () => {
    settle(plain());

    expect(await read_file("m1", row)).toEqual(OPENED);
  });

  it.each([
    [
      "unauthenticated",
      () => mark_unauthenticated_plaintext(plain(), "m1:key"),
    ],
    ["downgraded", () => mark_downgraded_plaintext(plain(), "m1:key")],
    ["repeated", () => mark_repeated_delivery("m1")],
    [
      "from another key",
      () => record_message_sender_identity("m1", "mismatch"),
    ],
    [
      "evicted",
      () => {
        for (let index = 0; index < 600; index++) {
          mark_unconfirmed_sender_plaintext(`filler ${index}`, "other");
        }
        expect(is_unconfirmed_sender_plaintext(plain(), "m1")).toBe(false);
        mark_unconfirmed_sender_plaintext(plain(), "m1:key");
      },
    ],
  ])("stays closed when the message is also %s", async (_label, mark) => {
    settle(plain());
    expect(await read_file("m1", row)).toEqual(OPENED);

    mark();
    settle(plain());

    await expect(read_file("m1", row)).rejects.toThrow();
  });

  it("stays closed as soon as the message is seen as a repeat", async () => {
    settle(plain());
    mark_repeated_delivery("m1");

    await expect(read_file("m1", row)).rejects.toThrow();
  });

  it("is not used for a row that does not open", async () => {
    settle(plain());

    await expect(read_file("m1", btoa("not a row"))).rejects.toThrow();
  });

  it("never replaces the key of a row", async () => {
    const other = await encrypted_row({
      data_version: 2,
      ...FILE,
      session_key: array_to_base64(new Uint8Array(32).fill(1)),
    });

    settle(plain());

    await expect(read_file("m1", other)).rejects.toThrow();
  });

  it("checks the listed content and size", async () => {
    settle(plain());

    await expect(
      read_file("m1", row, await seal(new Uint8Array(BYTES.length))),
    ).rejects.toThrow("content differs");
    await expect(
      read_file("m1", row, await seal(new Uint8Array(3))),
    ).rejects.toThrow("size differs");
  });

  it("stays closed when two different lists claim the message", async () => {
    const other = build_subject_bundle("s", "two", [
      { ...list[0], filename: "b.pdf" },
    ]);

    mark_unconfirmed_sender_plaintext(other, "m1:key");
    settle(plain());
    settle(other);

    await expect(read_file("m1", row)).rejects.toThrow();

    settle(plain());

    await expect(read_file("m1", row)).rejects.toThrow();
  });

  it.each([
    ["a confirmed sender", false],
    ["an unconfirmed sender", true],
  ])("is dropped when %s sends no list", async (_label, unconfirmed) => {
    if (unconfirmed) mark_unconfirmed_sender_plaintext("Hello", "m1:key");
    settle(plain());
    settle("Hello");

    await expect(read_file("m1", row)).rejects.toThrow();
  });

  it("stays apart from the confirmed list", () => {
    settle(plain());

    expect(attachment_lists.has_envelope_attachment_keys("m1")).toBe(false);
    expect(attachment_lists.get_attachment_entry("m1", 0)).toBeNull();
    expect(attachment_lists.is_list_of_envelope("m1", "source")).toBe(false);
    expect(
      attachment_lists.get_unconfirmed_attachment_entry("m1", 0)?.key,
    ).toBe(list[0].key);
  });
});
