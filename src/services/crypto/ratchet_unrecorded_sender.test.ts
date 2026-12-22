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

import { describe, it, expect, beforeEach, vi } from "vitest";

interface DirectoryEntry {
  bundle: Record<string, unknown>;
  history: string[];
}

const h = vi.hoisted(() => ({
  vault: null as unknown,
  directory: new Map<string, unknown>(),
  store: new Map<string, unknown>(),
  cache: new Map<string, { plaintext: string; sender_key: string | null }>(),
  replay_claim: null as "unknown" | null,
  session_unreadable: false,
}));

vi.mock("@/services/crypto/key_manager_pgp", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/key_manager_pgp")
  >()),
  verify_ratchet_prekey_bundle_detailed: async () => ({
    verdict: "verified" as const,
    format: "v2" as const,
    strict: true,
  }),
}));

vi.mock("@/services/crypto/ratchet_identity_pin", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/ratchet_identity_pin")
  >()),
  lookup_owner_key_pin: vi.fn(async () => null),
  check_owner_key_pin: vi.fn(async () => "ok"),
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
  get_passphrase_bytes: () => null,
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
    if (h.session_unreadable && key.startsWith("ratchet_state_")) {
      throw new Error("read failed");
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
  get_cached_ratchet_plaintext: vi.fn(
    async (key: string) => h.cache.get(key)?.plaintext ?? null,
  ),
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
      _unconfirmed?: boolean,
      sender_key?: string,
    ) => {
      h.cache.set(key, { plaintext, sender_key: sender_key ?? null });
    },
  ),
  read_cached_opening: vi.fn(async () => null),
  mark_cached_downgraded: vi.fn(async () => {}),
}));

vi.mock("@/services/crypto/bootstrap_replay", async (import_original) => {
  const actual =
    await import_original<
      typeof import("@/services/crypto/bootstrap_replay")
    >();

  return {
    ...actual,
    claim_bootstrap: vi.fn(
      async (...args: Parameters<typeof actual.claim_bootstrap>) =>
        h.replay_claim ?? actual.claim_bootstrap(...args),
    ),
  };
});

vi.mock("@/services/crypto/message_escrow", () => ({
  upload_to_escrow: vi.fn(async () => {}),
  fetch_from_escrow: vi.fn(async () => null),
  fetch_verified_from_escrow: vi.fn(async () => null),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) => {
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
            history_complete: true,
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
import { derive_conversation_id } from "@/services/crypto/ratchet_conversation";
import { load_ratchet_state } from "@/services/crypto/ratchet_state_store";
import { flush_bootstrap_replay } from "@/services/crypto/bootstrap_replay_sync";
import { clear_sender_identity_authentication_cache } from "@/services/crypto/sender_identity_authentication";
import { trust_recipient_keys } from "@/services/crypto/ratchet_identity_pin";
import {
  clear_ratchet_verification_status,
  get_message_sender_identity,
  is_trusted_ratchet_plaintext,
} from "@/services/crypto/ratchet_verification_status";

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

function publish(username: string, vault: EncryptedVault) {
  const existing = h.directory.get(username) as DirectoryEntry | undefined;

  h.directory.set(username, {
    bundle: {
      user_id: username,
      kem_identity_key: vault.ratchet_identity_public,
      signed_prekey: vault.ratchet_signed_prekey_public,
      signed_prekey_signature: "",
      one_time_prekey: null,
      pq_prekey: null,
      pq_kem_public_key: vault.ratchet_pq_identity_public,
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

function with_sessions(
  state: Map<string, unknown>,
  change: Record<string, unknown>,
): Map<string, unknown> {
  let changed = 0;
  const next = JSON.parse(JSON.stringify([...state]), (_key, value) => {
    if (!value?.remote_identity_key) return value;

    changed += 1;

    return { ...value, ...change };
  });

  expect(changed).toBeGreaterThan(0);

  return new Map(JSON.parse(JSON.stringify(next)));
}

function recorded_sender_keys(): string[] {
  return (
    JSON.stringify([...h.store]).match(/"remote_identity_key":"[^"]+"/g) ?? []
  );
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

describe("mail from a sender the session cannot name", () => {
  beforeEach(() => {
    h.vault = null;
    h.directory.clear();
    h.replay_claim = null;
    h.session_unreadable = false;
    h.store.clear();
    h.cache.clear();
    localStorage.clear();
    clear_sender_identity_authentication_cache();
    clear_ratchet_verification_status();
  });

  async function establish() {
    const receiver_vault = make_vault((await generate_ratchet_keys())!);
    const sender_vault = make_vault((await generate_ratchet_keys())!);

    publish("hello", receiver_vault);
    publish("davidw", sender_vault);

    restore(new Map());
    const first = await send("first", sender_vault);
    const sender_store = snapshot();

    restore(new Map());
    expect(await receive(first, receiver_vault, "m1")).toBe("first");
    const answer = await reply("answer", receiver_vault);
    const receiver_store = snapshot();

    restore(sender_store);
    expect(await read_reply(answer, sender_vault, "r1")).toBe("answer");

    return {
      first,
      receiver_vault,
      sender_vault,
      sender_store: snapshot(),
      receiver_store,
    };
  }

  async function confirm_sender(
    receiver_vault: EncryptedVault,
    sender_vault: EncryptedVault,
  ) {
    h.vault = receiver_vault;
    await trust_recipient_keys(
      SENDER,
      sender_vault.ratchet_identity_public!,
      null,
      null,
      false,
      true,
    );
  }

  async function share_session() {
    const receiver_vault = make_vault((await generate_ratchet_keys())!);
    const sender_vault = make_vault((await generate_ratchet_keys())!);

    publish("hello", receiver_vault);
    publish("davidw", sender_vault);

    restore(new Map());
    const first = await send("first", sender_vault);
    const next = await send("second", sender_vault);
    const sender_store = snapshot();

    restore(new Map());
    expect(await receive(first, receiver_vault, "m1")).toBe("first");
    const receiver_store = snapshot();

    const session = await load_ratchet_state(
      await derive_conversation_id(RECIPIENT, SENDER),
    );
    const { message } = await session!.encrypt_returning_message_key("later");
    const later = build_ratchet_envelope(
      receiver_vault.ratchet_identity_public!,
      { [SENDER]: { ephemeral_key: "", ...message } },
    );

    return {
      next,
      later,
      receiver_vault,
      sender_vault,
      sender_store,
      receiver_store,
    };
  }

  it("opens mail in a session with no recorded sender key as unconfirmed", async () => {
    const { next, receiver_store, receiver_vault, sender_vault } =
      await share_session();

    restore(with_sessions(receiver_store, { remote_identity_key: undefined }));
    await confirm_sender(receiver_vault, sender_vault);

    expect(await receive(next, receiver_vault, "m2")).toBe("second");
    expect(get_message_sender_identity("m2")).toBe("unverified");
    expect(is_trusted_ratchet_plaintext("second", "m2")).toBe(false);
    expect(recorded_sender_keys()).toEqual([]);
    expect([...h.cache.values()].at(-1)).toEqual({
      plaintext: "second",
      sender_key: null,
    });
  });

  it("verifies mail in a session that recorded the confirmed sender", async () => {
    const { next, receiver_store, receiver_vault, sender_vault } =
      await share_session();

    restore(receiver_store);
    await confirm_sender(receiver_vault, sender_vault);

    expect(await receive(next, receiver_vault, "m2")).toBe("second");
    expect(get_message_sender_identity("m2")).toBe("verified");
    expect(recorded_sender_keys()).not.toEqual([]);
  });

  it("verifies a reply in a session that kept the contact key only in its opening", async () => {
    const { later, receiver_vault, sender_store, sender_vault } =
      await share_session();

    restore(with_sessions(sender_store, { remote_identity_key: undefined }));
    expect(recorded_sender_keys()).toEqual([]);
    h.vault = sender_vault;
    await trust_recipient_keys(
      RECIPIENT,
      receiver_vault.ratchet_identity_public!,
      null,
      null,
      false,
      true,
    );

    expect(await read_reply(later, sender_vault, "r2")).toBe("later");
    expect(get_message_sender_identity("r2")).toBe("verified");
  });

  it.each([
    [null, "verified"],
    ["unknown", "unverified"],
  ] as const)(
    "records an empty first message when its claim is %s as %s",
    async (replay_claim, status) => {
      const receiver_vault = make_vault((await generate_ratchet_keys())!);
      const sender_vault = make_vault((await generate_ratchet_keys())!);

      publish("hello", receiver_vault);
      publish("davidw", sender_vault);

      const empty = await send("", sender_vault);

      restore(new Map());
      await confirm_sender(receiver_vault, sender_vault);
      h.replay_claim = replay_claim;

      expect(await receive(empty, receiver_vault, "m1")).toBe("");
      expect(get_message_sender_identity("m1")).toBe(status);
    },
  );

  it.each([
    [false, "verified"],
    [true, "unverified"],
  ])(
    "judges recovered mail by its session (weak start: %s)",
    async (weak_bootstrap, status) => {
      const { receiver_store, receiver_vault, sender_vault } =
        await establish();

      restore(new Map());
      const recovered = JSON.parse(await send("recovered", sender_vault));

      delete recovered.recipients[RECIPIENT].ephemeral_key;
      restore(
        with_sessions(receiver_store, { weak_bootstrap, peer_answered: false }),
      );
      await confirm_sender(receiver_vault, sender_vault);

      expect(
        await receive(JSON.stringify(recovered), receiver_vault, "m2"),
      ).toBe("recovered");
      expect(get_message_sender_identity("m2")).toBe(status);
    },
  );

  it.each([
    [false, "verified"],
    [true, "unverified"],
  ])(
    "judges a saved message by its session (unreadable: %s)",
    async (session_unreadable, status) => {
      const { first, receiver_store, receiver_vault, sender_vault } =
        await establish();

      restore(receiver_store);
      await confirm_sender(receiver_vault, sender_vault);
      h.session_unreadable = session_unreadable;

      expect(await receive(first, receiver_vault, "m1")).toBe("first");
      expect(get_message_sender_identity("m1")).toBe(status);
    },
  );
});
