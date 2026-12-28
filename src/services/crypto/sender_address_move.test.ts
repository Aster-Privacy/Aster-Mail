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

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock(
  "@/services/crypto/own_address_lookup",
  () => import("@/tests/own_address_lookup_stub"),
);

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

const h = vi.hoisted(() => ({
  vault: null as unknown,
  primary: "pat@astermail.org",
  store: new Map<string, unknown>(),
  routes: new Map<string, unknown>(),
  upload_status: 200,
  down_for: null as string | null,
  failures_left: 0,
  down_only: null as RegExp | null,
  copies: [] as {
    dedupe_key: string;
    plaintext: string;
    binding: PlaintextBinding;
    unconfirmed_sender: boolean;
  }[],
  serve_copies: false,
  opening_settled: false,
}));

vi.mock("@/services/api/mail", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/mail")>()),
  get_mail_item: vi.fn(async () => ({ error: "unavailable" })),
}));

vi.mock("@/services/crypto/session_opening_record", async (import_original) => {
  const actual =
    await import_original<
      typeof import("@/services/crypto/session_opening_record")
    >();

  return {
    ...actual,
    settle_opening: vi.fn(
      async (...args: Parameters<typeof actual.settle_opening>) =>
        h.opening_settled ? "settled" : actual.settle_opening(...args),
    ),
  };
});

vi.mock("@/services/account_manager", async (import_original) => ({
  ...(await import_original<typeof import("@/services/account_manager")>()),
  accounts_storage_unreadable: vi.fn(() => false),
  get_current_account: vi.fn(async () => ({
    user: {
      id: "user-1",
      email: h.primary,
      username: h.primary.split("@")[0],
    },
  })),
  get_current_account_id: vi.fn(async () => "user-1"),
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) =>
    h.store.has(key) ? JSON.parse(JSON.stringify(h.store.get(key))) : null,
  ),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.store.delete(key);
  }),
  encrypted_replace_unopenable: vi.fn(async () => false),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "user-1",
  is_vault_owned_by: () => true,
  on_vault_cleared: () => () => undefined,
  on_vault_stored: () => () => undefined,
  get_vault_account_epoch: () => 0,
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
  store_vault_in_memory: vi.fn(async (vault: unknown) => {
    h.vault = vault;
  }),
}));

vi.mock(
  "@/services/crypto/ratchet_peer_session_fallback",
  async (import_original) => {
    const actual =
      await import_original<
        typeof import("@/services/crypto/ratchet_peer_session_fallback")
      >();

    return {
      ...actual,
      decrypt_with_peer_session: vi.fn(actual.decrypt_with_peer_session),
    };
  },
);

vi.mock("@/services/api/calendar", () => ({}));
vi.mock("@/services/calendar/sync_engine", () => ({
  calendar_sync_engine: {},
}));

vi.mock("@/services/crypto/message_escrow", () => ({
  upload_to_escrow: vi.fn(
    async (
      dedupe_key: string,
      plaintext: string,
      binding: PlaintextBinding,
      unconfirmed_sender: boolean,
    ) => {
      h.copies.push({ dedupe_key, plaintext, binding, unconfirmed_sender });

      return true;
    },
  ),
  fetch_from_escrow: vi.fn(async (dedupe_key: string) => {
    const copy = h.copies.find((entry) => entry.dedupe_key === dedupe_key);

    return h.serve_copies && copy
      ? {
          plaintext: copy.plaintext,
          verified: true,
          unconfirmed_sender: copy.unconfirmed_sender,
          downgraded: false,
          account_unbound: false,
          sent_at: undefined,
          server_sent_at: undefined,
        }
      : null;
  }),
  fetch_verified_from_escrow: vi.fn(async () => null),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) => {
      if (
        h.down_for &&
        h.failures_left > 0 &&
        url.includes(`email=${encodeURIComponent(h.down_for)}`) &&
        (h.down_only === null || h.down_only.test(url))
      ) {
        h.failures_left -= 1;

        return { error: "unavailable", code: "SERVER_ERROR", status: 503 };
      }

      return h.routes.has(url)
        ? { data: JSON.parse(JSON.stringify(h.routes.get(url))), status: 200 }
        : { code: "NOT_FOUND", error: "not found", status: 404 };
    }),
    put: vi.fn(async (url: string) => {
      if (url === "/crypto/v1/ratchet/address-bundle") {
        return h.upload_status === 200
          ? { data: { success: true, active: true }, status: 200 }
          : { error: "refused", status: h.upload_status };
      }

      return { data: { state_version: 1 } };
    }),
    post: vi.fn(async () => ({ data: { state_version: 1 } })),
    delete: vi.fn(async () => ({})),
  },
}));

import {
  fingerprint_to_hex,
  own_owner_fingerprint,
  sign_prekey_bundle_upload,
} from "@/services/crypto/handshake_keys/bundle_signing";
import { address_owner_binding_text } from "@/services/crypto/address_entry_owner_binding";
import { sign_cleartext } from "@/services/crypto/key_manager_pgp_signing";
import { load_openpgp } from "@/services/crypto/openpgp_loader";
import { derive_conversation_id } from "@/services/crypto/ratchet_conversation";
import { load_ratchet_state } from "@/services/crypto/ratchet_state_store";
import { X3DH_VERSION_ACCOUNT_BOUND } from "@/services/crypto/x3dh";
import {
  generate_ratchet_keys,
  encrypt_for_ratchet_recipient,
  build_ratchet_envelope,
  parse_ratchet_envelope,
  decrypt_ratchet_message,
} from "@/services/crypto/ratchet_manager";
import { reset_vault_refresh_state } from "@/services/crypto/vault_refresh";
import {
  decrypt_with_peer_session,
  reset_peer_session_index,
} from "@/services/crypto/ratchet_peer_session_fallback";
import {
  check_and_pin_identity,
  check_owner_key_pin,
  first_contact_standing,
  lookup_identity_pin_record,
  trust_recipient_keys,
} from "@/services/crypto/ratchet_identity_pin";
import {
  set_cached_ratchet_plaintext,
  type PlaintextBinding,
} from "@/services/crypto/ratchet_plaintext_cache";
import { RATCHET_PLAINTEXT_PREFIX } from "@/services/crypto/storage_key_names";
import { mail_item_provenance } from "@/services/calendar/invite_store";
import { clear_ratchet_lookup_misses } from "@/services/crypto/ratchet_prekey_bundle";
import {
  clear_address_identity_directory_state,
  ensure_address_entry,
} from "@/services/crypto/address_identity_directory";
import {
  account_key_set,
  clear_address_key_set_cache,
  sign_address_entry,
  type SignedAddressEntry,
} from "@/services/crypto/address_identity_entry";
import {
  derive_address_sender_identity,
  type SenderIdentity,
} from "@/services/crypto/address_sender_identity";
import {
  authenticate_sender_identity,
  clear_sender_identity_authentication_cache,
  has_received_sender_identity,
  is_sender_check_unfinished,
} from "@/services/crypto/sender_identity_authentication";
import {
  clear_ratchet_verification_status,
  get_message_sender_identity,
  get_peer_identity_event,
  is_trusted_ratchet_plaintext,
  is_unconfirmed_sender_plaintext,
} from "@/services/crypto/ratchet_verification_status";
import { resolve_sender_identity } from "@/services/send_queue_body_encryption";
import { get_mail_item } from "@/services/api/mail";
import { fetch_from_escrow } from "@/services/crypto/message_escrow";

const OLD_EMAIL = "pat@astermail.org";
const NEW_EMAIL = "rivers@astermail.org";
const SUPPORT_EMAIL = "support@astermail.org";
const PASSPHRASE = "correct horse battery staple";
const REOPEN_AFTER_MS = 31 * 1000;
const THIRD_EMAIL = "lake@astermail.org";
const ACCOUNT_KEY_LOOKUPS = /\/(identity|prekey-bundle)\/[^/?]+\?email=[^&]+$/;
const ALWAYS = Number.POSITIVE_INFINITY;
const real_now = Date.now.bind(Date);

type Keys = NonNullable<Awaited<ReturnType<typeof generate_ratchet_keys>>>;
type Envelope = NonNullable<ReturnType<typeof parse_ratchet_envelope>>;

function make_vault(keys: Keys): EncryptedVault {
  return {
    identity_key: "",
    ratchet_identity_key: keys.identity_jwk,
    ratchet_identity_public: keys.identity_public,
    ratchet_signed_prekey: keys.signed_prekey_jwk,
    ratchet_signed_prekey_public: keys.signed_prekey_public,
  } as unknown as EncryptedVault;
}

function lookup(kind: string, email: string, scoped = false): string {
  const username = email.split("@")[0];
  const scope = scoped ? "&scope=address" : "";

  return `/crypto/v1/ratchet/${kind}/${encodeURIComponent(username)}?email=${encodeURIComponent(email)}${scope}`;
}

function history_lookup(email: string, scoped = false): string {
  const username = email.split("@")[0];
  const scope = scoped ? "&scope=address" : "";

  return `/crypto/v1/ratchet/prekey-bundle/${encodeURIComponent(username)}/history?email=${encodeURIComponent(email)}${scope}`;
}

function account_bundle(vault: EncryptedVault) {
  return {
    kem_identity_key: vault.ratchet_identity_public,
    signed_prekey: vault.ratchet_signed_prekey_public,
    signed_prekey_signature: "",
    one_time_prekey: null,
    pq_prekey: null,
  };
}

function scoped_bundle(
  entry: SignedAddressEntry,
  owner_signature: string | null = null,
) {
  return {
    owner_signature,
    kem_identity_key: entry.kem_identity_key,
    signed_prekey: entry.signed_prekey,
    signed_prekey_signature: entry.signed_prekey_signature,
    pq_kem_public_key: entry.pq_kem_public_key ?? null,
    one_time_prekey: null,
    pq_prekey: null,
    address_scoped: true,
  };
}

function key_history(identity_key: string) {
  return {
    user_id: "owner",
    entries: [
      {
        kem_identity_key: identity_key,
        first_published_at: "2026-11-12T00:00:00Z",
        last_published_at: "2026-11-12T00:00:00Z",
      },
    ],
    history_complete: true,
  };
}

function serve_account(email: string, vault: EncryptedVault): void {
  for (const kind of ["prekey-bundle", "identity"]) {
    h.routes.set(lookup(kind, email), account_bundle(vault));
    h.routes.set(lookup(kind, email, true), account_bundle(vault));
  }

  h.routes.set(
    history_lookup(email),
    key_history(vault.ratchet_identity_public!),
  );
  clear_ratchet_lookup_misses();
}

function serve_entry(email: string, vault: EncryptedVault): void {
  const entry = sign_address_entry(vault, email);

  expect(entry).not.toBeNull();

  for (const kind of ["prekey-bundle", "identity"]) {
    h.routes.set(lookup(kind, email, true), scoped_bundle(entry!));
  }

  h.routes.set(history_lookup(email, true), {
    ...key_history(entry!.kem_identity_key),
    address_scoped: true,
  });
  clear_ratchet_lookup_misses();
}

async function serve_bound_entry(
  email: string,
  vault: EncryptedVault,
): Promise<void> {
  serve_entry(email, vault);

  const entry = sign_address_entry(vault, email)!;
  const owner_signature = await sign_cleartext(
    vault.identity_key,
    PASSPHRASE,
    address_owner_binding_text(entry.address, entry),
  );

  for (const kind of ["prekey-bundle", "identity"]) {
    h.routes.set(
      lookup(kind, email, true),
      scoped_bundle(entry, owner_signature),
    );
  }
}

interface AccountOwner {
  vault: EncryptedVault;
  public_key: string;
  bundle: Record<string, unknown>;
}

async function make_account_owner(email: string): Promise<AccountOwner> {
  const openpgp = await load_openpgp();
  const { privateKey: identity_key, publicKey: public_key } =
    await openpgp.generateKey({
      type: "ecc",
      userIDs: [{ email }],
      passphrase: PASSPHRASE,
      format: "armored",
    });
  const keys = (await generate_ratchet_keys())!;
  const vault = {
    ...make_vault(keys),
    identity_key,
    ratchet_pq_identity_key: keys.pq_identity_secret,
    ratchet_pq_identity_public: keys.pq_identity_public,
    ratchet_pq_identity_seed: keys.pq_identity_seed,
  } as unknown as EncryptedVault;
  const { signature, account_fields } = await sign_prekey_bundle_upload(
    vault,
    PASSPHRASE,
    keys.identity_public,
    keys.signed_prekey_public,
  );

  return {
    vault,
    public_key,
    bundle: {
      ...account_bundle(vault),
      signed_prekey_signature: signature,
      pq_kem_public_key: keys.pq_identity_public,
      x3dh_max_version: X3DH_VERSION_ACCOUNT_BOUND,
      ...account_fields,
    },
  };
}

function serve_account_owner(email: string, owner: AccountOwner): void {
  serve_account(email, owner.vault);

  for (const kind of ["prekey-bundle", "identity"]) {
    h.routes.set(lookup(kind, email), owner.bundle);
    h.routes.set(lookup(kind, email, true), owner.bundle);
  }

  h.routes.set(
    `/crypto/v1/keys/public/${email.split("@")[0]}?email=${encodeURIComponent(email)}`,
    { public_key: owner.public_key },
  );
}

const sender_store = new Map<string, unknown>();
const reader_store = new Map<string, unknown>();

async function as_party<T>(
  party: Map<string, unknown>,
  task: () => Promise<T>,
): Promise<T> {
  h.store.clear();
  for (const [key, value] of party) h.store.set(key, value);

  try {
    return await task();
  } finally {
    party.clear();
    for (const [key, value] of h.store) party.set(key, value);
  }
}

async function send(
  sender_vault: EncryptedVault,
  from: string,
  to: string,
  body: string,
  bootstrap: boolean,
  identity?: SenderIdentity,
): Promise<Envelope> {
  return as_party(sender_store, async () => {
    h.vault = sender_vault;

    const data = await encrypt_for_ratchet_recipient(
      from,
      to,
      to.split("@")[0],
      body,
      sender_vault,
      identity,
    );

    expect(data).not.toBeNull();

    const sealed = bootstrap
      ? data!
      : {
          ...data!,
          ephemeral_key: undefined as unknown as string,
          pq_ciphertext: undefined,
          pq_key_id: undefined,
          recovery: undefined,
        };

    return parse_ratchet_envelope(
      build_ratchet_envelope(
        identity?.identity_public ?? sender_vault.ratchet_identity_public!,
        { [to]: sealed },
      ),
    )!;
  });
}

async function read(
  reader_vault: EncryptedVault,
  our_email: string,
  sender_email: string,
  envelope: Envelope,
  message_id: string,
  sent_at?: number,
): Promise<string | null> {
  return as_party(reader_store, async () => {
    h.vault = reader_vault;

    try {
      return await decrypt_ratchet_message(
        our_email,
        sender_email,
        envelope,
        reader_vault,
        message_id,
        sent_at,
      );
    } catch {
      return null;
    }
  });
}

describe("mail after a sender moves to a new primary address", () => {
  let sender_vault: EncryptedVault;
  let reader_vault: EncryptedVault;
  let clock_offset = 0;

  function reset_parties(): void {
    h.vault = null;
    h.primary = OLD_EMAIL;
    h.store.clear();
    h.routes.clear();
    h.upload_status = 200;
    h.down_for = null;
    h.failures_left = 0;
    h.down_only = null;
    h.copies.length = 0;
    h.serve_copies = false;
    h.opening_settled = false;
    vi.mocked(get_mail_item).mockClear();
    vi.mocked(fetch_from_escrow).mockClear();
    vi.mocked(decrypt_with_peer_session).mockClear();
    sender_store.clear();
    reader_store.clear();
    reset_vault_refresh_state();
    reset_peer_session_index();
    clear_ratchet_lookup_misses();
    clear_address_identity_directory_state();
    clear_address_key_set_cache();
    clear_sender_identity_authentication_cache();
    clear_ratchet_verification_status();
    localStorage.clear();
  }

  beforeEach(async () => {
    reset_parties();
    clock_offset = 0;
    vi.spyOn(Date, "now").mockImplementation(() => real_now() + clock_offset);

    sender_vault = make_vault((await generate_ratchet_keys())!);
    reader_vault = make_vault((await generate_ratchet_keys())!);
    serve_account(OLD_EMAIL, sender_vault);
    serve_account(SUPPORT_EMAIL, reader_vault);

    const opener = await send(
      sender_vault,
      OLD_EMAIL,
      SUPPORT_EMAIL,
      "opener",
      true,
    );

    expect(
      await read(reader_vault, SUPPORT_EMAIL, OLD_EMAIL, opener, "m-0"),
    ).toBe("opener");
  });

  afterEach(() => {
    vi.mocked(Date.now).mockRestore();
  });

  function fail_lookups(count: number): void {
    h.down_for = NEW_EMAIL;
    h.failures_left = count;
  }

  function send_in_old_session(body: string): Promise<Envelope> {
    return send(sender_vault, OLD_EMAIL, SUPPORT_EMAIL, body, false);
  }

  function read_from_new(
    envelope: Envelope,
    message_id: string,
  ): Promise<string | null> {
    return read(reader_vault, SUPPORT_EMAIL, NEW_EMAIL, envelope, message_id);
  }

  function choose_identity(): Promise<SenderIdentity> {
    return as_party(sender_store, async () => {
      h.vault = sender_vault;

      return resolve_sender_identity(NEW_EMAIL, sender_vault);
    });
  }

  async function send_from_new(
    body: string,
    identity: SenderIdentity,
  ): Promise<Envelope> {
    return send(sender_vault, NEW_EMAIL, SUPPORT_EMAIL, body, true, identity);
  }

  function check_new_sender(identity_key: string) {
    return as_party(reader_store, async () => {
      h.vault = reader_vault;

      return authenticate_sender_identity(NEW_EMAIL, identity_key, Date.now());
    });
  }

  function as_reader<T>(task: () => Promise<T>): Promise<T> {
    return as_party(reader_store, async () => {
      h.vault = reader_vault;

      return task();
    });
  }

  function check_is_unfinished(identity_key: string): Promise<boolean> {
    return as_reader(() => is_sender_check_unfinished(NEW_EMAIL, identity_key));
  }

  function has_received_from_new(identity_key: string): Promise<boolean> {
    return as_reader(() =>
      has_received_sender_identity(NEW_EMAIL, identity_key),
    );
  }

  function copies_of(plaintext: string) {
    return h.copies.filter((copy) => copy.plaintext === plaintext);
  }

  function refill_from_copies(): Promise<void> {
    return as_reader(async () => {
      for (const copy of h.copies) {
        await set_cached_ratchet_plaintext(
          copy.dedupe_key,
          copy.plaintext,
          false,
          copy.binding,
          copy.unconfirmed_sender,
        );
      }
    });
  }

  function drop_saved_messages(): void {
    for (const key of [...reader_store.keys()]) {
      if (key.startsWith(RATCHET_PLAINTEXT_PREFIX)) reader_store.delete(key);
    }
  }

  function trusts_invite(message_id: string): boolean {
    return mail_item_provenance(
      {
        item_type: "received",
        is_external: false,
        created_at: "2026-11-12T00:00:00Z",
      },
      get_message_sender_identity(message_id),
    ).trusted;
  }

  async function expect_closed(envelope: Envelope): Promise<void> {
    vi.mocked(decrypt_with_peer_session).mockClear();

    expect(await read_from_new(envelope, "m-1")).toBeNull();
    expect(decrypt_with_peer_session).not.toHaveBeenCalled();
    expect(get_message_sender_identity("m-1")).not.toBe("verified");
    expect(
      await check_is_unfinished(sender_vault.ratchet_identity_public!),
    ).toBe(false);
  }

  describe("in the session that was open before the move", () => {
    beforeEach(() => {
      serve_account(NEW_EMAIL, sender_vault);
    });

    it("opens when every lookup answers", async () => {
      const envelope = await send_in_old_session("moved");

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
    });

    it("opens when a single lookup request fails", async () => {
      const envelope = await send_in_old_session("moved");

      fail_lookups(1);

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
    });

    it("opens without a verified mark while the directory is down", async () => {
      const envelope = await send_in_old_session("moved");

      fail_lookups(ALWAYS);

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(get_message_sender_identity("m-1")).toBe("unverified");
    });

    it("opens on the first retry after the directory answers again", async () => {
      const envelope = await send_in_old_session("moved");

      fail_lookups(ALWAYS);
      await read_from_new(envelope, "m-1");

      fail_lookups(0);

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
    });

    it("opens on a later retry after the directory answers again", async () => {
      const envelope = await send_in_old_session("moved");

      fail_lookups(ALWAYS);
      await read_from_new(envelope, "m-1");

      fail_lookups(0);
      clock_offset = REOPEN_AFTER_MS;

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
    });

    it("never reports a verified sender while the directory is down", async () => {
      const envelope = await send_in_old_session("moved");

      fail_lookups(ALWAYS);
      await read_from_new(envelope, "m-1");

      expect(get_message_sender_identity("m-1")).not.toBe("verified");
      expect(
        await check_new_sender(sender_vault.ratchet_identity_public!),
      ).toBe("unverified");
      expect(
        await check_is_unfinished(sender_vault.ratchet_identity_public!),
      ).toBe(true);
    });

    it("saves nothing for the new address while the directory is down", async () => {
      const envelope = await send_in_old_session("moved");
      const key = sender_vault.ratchet_identity_public!;

      fail_lookups(ALWAYS);

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(is_trusted_ratchet_plaintext("moved")).toBe(false);
      expect(is_trusted_ratchet_plaintext("moved", "m-1")).toBe(false);
      expect(await has_received_from_new(key)).toBe(false);
      expect(
        await as_reader(() => lookup_identity_pin_record(NEW_EMAIL)),
      ).toBeNull();
      expect(
        await as_reader(() => first_contact_standing(NEW_EMAIL, key)),
      ).toBe("absent");
      expect(
        await as_reader(async () =>
          load_ratchet_state(
            await derive_conversation_id(SUPPORT_EMAIL, NEW_EMAIL),
          ),
        ),
      ).toBeNull();
    });

    it("does not trust an invite while the sender check is unfinished", async () => {
      const envelope = await send_in_old_session("moved");

      fail_lookups(ALWAYS);

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(trusts_invite("m-1")).toBe(false);

      clear_ratchet_verification_status();

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(get_message_sender_identity("m-1")).toBe("unverified");
      expect(trusts_invite("m-1")).toBe(false);
    });

    it("checks the sender again when a saved message is reopened", async () => {
      const envelope = await send_in_old_session("moved");
      const key = sender_vault.ratchet_identity_public!;

      fail_lookups(ALWAYS);

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(await has_received_from_new(key)).toBe(false);

      fail_lookups(0);
      clock_offset = REOPEN_AFTER_MS;
      vi.mocked(decrypt_with_peer_session).mockClear();

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(decrypt_with_peer_session).not.toHaveBeenCalled();
      expect(await has_received_from_new(key)).toBe(true);
    });

    it("keeps a saved message unverified when the directory answers with another key", async () => {
      const other_vault = make_vault((await generate_ratchet_keys())!);
      const envelope = await send_in_old_session("moved");
      const key = sender_vault.ratchet_identity_public!;

      fail_lookups(ALWAYS);
      expect(await read_from_new(envelope, "m-1")).toBe("moved");

      fail_lookups(0);
      serve_account(NEW_EMAIL, other_vault);
      clock_offset = REOPEN_AFTER_MS;
      await read_from_new(envelope, "m-1");

      expect(get_message_sender_identity("m-1")).not.toBe("verified");
      expect(await has_received_from_new(key)).toBe(false);
    });

    it("keeps the unverified record after a restart when the directory answers with another key", async () => {
      const other_vault = make_vault((await generate_ratchet_keys())!);
      const envelope = await send_in_old_session("moved");

      fail_lookups(ALWAYS);
      expect(await read_from_new(envelope, "m-1")).toBe("moved");

      fail_lookups(0);
      serve_account(NEW_EMAIL, other_vault);
      clock_offset = REOPEN_AFTER_MS;
      clear_ratchet_verification_status();

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(get_message_sender_identity("m-1")).toBe("unverified");
      expect(trusts_invite("m-1")).toBe(false);
    });

    it("keeps an invite untrusted after a refill from the saved copies", async () => {
      const envelope = await send_in_old_session("moved");

      fail_lookups(ALWAYS);
      expect(await read_from_new(envelope, "m-1")).toBe("moved");

      await refill_from_copies();
      clear_ratchet_verification_status();

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(trusts_invite("m-1")).toBe(false);

      drop_saved_messages();
      await refill_from_copies();
      clear_ratchet_verification_status();

      const reopened = await read_from_new(envelope, "m-1");

      expect(reopened !== null && trusts_invite("m-1")).toBe(false);
      expect(copies_of("moved")).toHaveLength(0);
    });

    it("writes the saved copy once after the sender check succeeds", async () => {
      const envelope = await send_in_old_session("moved");

      fail_lookups(ALWAYS);
      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(copies_of("moved")).toHaveLength(0);

      clock_offset = REOPEN_AFTER_MS;
      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(copies_of("moved")).toHaveLength(0);

      fail_lookups(0);
      clock_offset = 2 * REOPEN_AFTER_MS;
      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(copies_of("moved")).toMatchObject([{ unconfirmed_sender: true }]);

      clock_offset = 3 * REOPEN_AFTER_MS;
      clear_ratchet_verification_status();
      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(copies_of("moved")).toHaveLength(1);
    });

    it("keeps the lanes and an untrusted invite through an outage and a reopening from the copy", async () => {
      const envelope = await send_in_old_session("moved");
      const lane_reads = () =>
        vi.mocked(get_mail_item).mock.calls.filter(([id]) => id === "m-1");

      fail_lookups(ALWAYS);

      for (const offset of [0, REOPEN_AFTER_MS]) {
        clock_offset = offset;
        expect(await read_from_new(envelope, "m-1")).toBe("moved");
        expect(copies_of("moved")).toHaveLength(0);
        expect(lane_reads()).toHaveLength(0);
      }

      fail_lookups(0);
      clock_offset = 2 * REOPEN_AFTER_MS;
      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(copies_of("moved")).toMatchObject([{ unconfirmed_sender: true }]);
      await vi.waitFor(() => expect(lane_reads()).toHaveLength(1));

      drop_saved_messages();
      clear_ratchet_verification_status();
      h.serve_copies = true;

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(fetch_from_escrow).toHaveBeenCalled();
      expect(get_message_sender_identity("m-1")).toBe("unverified");
      expect(trusts_invite("m-1")).toBe(false);
    });

    it.each([
      { confirmed: true, unconfirmed_sender: false },
      { confirmed: false, unconfirmed_sender: true },
    ])(
      "writes one final copy for an unsettled opening, confirmed: $confirmed",
      async ({ confirmed, unconfirmed_sender }) => {
        const envelope = await send_in_old_session("moved");
        const key = sender_vault.ratchet_identity_public!;

        fail_lookups(ALWAYS);
        expect(await read_from_new(envelope, "m-1")).toBe("moved");
        expect(copies_of("moved")).toHaveLength(0);

        let changed = 0;

        for (const value of reader_store.values()) {
          const entry = value as Record<string, unknown> | null;

          if (entry?.plaintext === "moved") {
            entry.unsettled = true;
            changed += 1;
          }
        }
        expect(changed).toBe(1);

        if (confirmed) {
          await as_reader(() =>
            trust_recipient_keys(NEW_EMAIL, key, null, null, false, true),
          );
        }
        h.opening_settled = true;
        fail_lookups(0);
        clock_offset = REOPEN_AFTER_MS;

        expect(await read_from_new(envelope, "m-1")).toBe("moved");
        expect(copies_of("moved")).toMatchObject([{ unconfirmed_sender }]);
      },
    );

    it("writes the saved copy after the check when the contact was confirmed meanwhile", async () => {
      const envelope = await send_in_old_session("moved");
      const key = sender_vault.ratchet_identity_public!;

      fail_lookups(ALWAYS);
      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(copies_of("moved")).toHaveLength(0);

      expect(
        await as_reader(() =>
          trust_recipient_keys(NEW_EMAIL, key, null, null, false, true),
        ),
      ).toBe("trusted");
      fail_lookups(0);
      clock_offset = REOPEN_AFTER_MS;

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(copies_of("moved")).toHaveLength(1);
    });

    it("writes no copy when the directory answers with another key", async () => {
      const other_vault = make_vault((await generate_ratchet_keys())!);
      const envelope = await send_in_old_session("moved");

      fail_lookups(ALWAYS);
      expect(await read_from_new(envelope, "m-1")).toBe("moved");

      fail_lookups(0);
      serve_account(NEW_EMAIL, other_vault);
      clock_offset = REOPEN_AFTER_MS;

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(copies_of("moved")).toHaveLength(0);
    });

    it("writes the copy at the first opening when every lookup answers", async () => {
      const envelope = await send_in_old_session("moved");

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(copies_of("moved")).toHaveLength(1);
    });

    it("keeps an ordinary message from a new contact marked as new when it is reopened", async () => {
      const third_vault = make_vault((await generate_ratchet_keys())!);

      serve_account(THIRD_EMAIL, third_vault);

      const envelope = await send(
        third_vault,
        THIRD_EMAIL,
        SUPPORT_EMAIL,
        "ordinary",
        true,
      );
      const reopen = () =>
        read(reader_vault, SUPPORT_EMAIL, THIRD_EMAIL, envelope, "m-t");

      expect(await reopen()).toBe("ordinary");
      expect(get_message_sender_identity("m-t")).toBe("first_contact");

      clear_ratchet_verification_status();

      expect(await reopen()).toBe("ordinary");
      expect(is_unconfirmed_sender_plaintext("ordinary")).toBe(true);
      expect(get_message_sender_identity("m-t")).toBe("first_contact");
    });

    it("shows no mark when a message from a confirmed sender is reopened", async () => {
      const third_vault = make_vault((await generate_ratchet_keys())!);
      const key = third_vault.ratchet_identity_public!;

      serve_account(THIRD_EMAIL, third_vault);

      const envelope = await send(
        third_vault,
        THIRD_EMAIL,
        SUPPORT_EMAIL,
        "ordinary",
        true,
      );
      const reopen = () =>
        read(reader_vault, SUPPORT_EMAIL, THIRD_EMAIL, envelope, "m-t");

      expect(await reopen()).toBe("ordinary");
      expect(get_message_sender_identity("m-t")).toBe("first_contact");
      expect(
        await as_reader(() =>
          trust_recipient_keys(THIRD_EMAIL, key, null, null, false, true),
        ),
      ).toBe("trusted");

      for (let opening = 0; opening < 2; opening += 1) {
        clear_ratchet_verification_status();

        expect(await reopen()).toBe("ordinary");
        expect(is_unconfirmed_sender_plaintext("ordinary")).toBe(false);
        expect(get_message_sender_identity("m-t")).not.toBe("unverified");
        expect(get_message_sender_identity("m-t")).not.toBe("first_contact");
      }
    });

    it("stays closed during an outage when the saved owner key does not admit the sender", async () => {
      const other_owner = await make_account_owner(NEW_EMAIL);
      const envelope = await send_in_old_session("moved");

      await as_reader(() =>
        check_owner_key_pin(NEW_EMAIL, other_owner.public_key),
      );
      fail_lookups(ALWAYS);

      await expect_closed(envelope);
    });

    it("stays closed during an outage when another key is saved for the new address", async () => {
      const other_vault = make_vault((await generate_ratchet_keys())!);
      const envelope = await send_in_old_session("moved");

      await as_reader(() =>
        check_and_pin_identity(NEW_EMAIL, other_vault.ratchet_identity_public!),
      );
      fail_lookups(ALWAYS);

      await expect_closed(envelope);
    });

    it("stays closed when the key is not listed and the history is incomplete", async () => {
      const other_vault = make_vault((await generate_ratchet_keys())!);
      const envelope = await send_in_old_session("moved");

      serve_account(NEW_EMAIL, other_vault);
      h.routes.set(history_lookup(NEW_EMAIL), {
        ...key_history(other_vault.ratchet_identity_public!),
        history_complete: false,
      });

      await expect_closed(envelope);
    });

    it("stays closed when the directory answers that the new address has no keys", async () => {
      const envelope = await send_in_old_session("moved");

      for (const route of [...h.routes.keys()]) {
        if (route.includes(encodeURIComponent(NEW_EMAIL))) {
          h.routes.delete(route);
        }
      }

      await expect_closed(envelope);
    });

    it("stays closed when the history lists another key and the other lookups fail", async () => {
      const other_vault = make_vault((await generate_ratchet_keys())!);
      const envelope = await send_in_old_session("moved");

      serve_account(NEW_EMAIL, other_vault);
      h.down_only = ACCOUNT_KEY_LOOKUPS;
      fail_lookups(ALWAYS);

      await expect_closed(envelope);
      expect(
        await check_new_sender(sender_vault.ratchet_identity_public!),
      ).toBe("mismatch");
    });

    describe("with another contact who has a session of their own", () => {
      let third_vault: EncryptedVault;

      beforeEach(async () => {
        third_vault = make_vault((await generate_ratchet_keys())!);
        serve_account(THIRD_EMAIL, third_vault);

        const opener = await send(
          third_vault,
          THIRD_EMAIL,
          SUPPORT_EMAIL,
          "third opener",
          true,
        );

        expect(
          await read(reader_vault, SUPPORT_EMAIL, THIRD_EMAIL, opener, "m-t"),
        ).toBe("third opener");
      });

      it("stays closed during an outage when the envelope names the key of that contact", async () => {
        const envelope = await send_in_old_session("moved");

        fail_lookups(ALWAYS);

        expect(
          await read_from_new(
            {
              ...envelope,
              sender_identity_key: third_vault.ratchet_identity_public!,
            },
            "m-1",
          ),
        ).toBeNull();
        expect(get_message_sender_identity("m-1")).not.toBe("verified");
      });

      it("never verifies a message of that contact for the new address", async () => {
        const envelope = await send(
          third_vault,
          THIRD_EMAIL,
          SUPPORT_EMAIL,
          "third",
          false,
        );

        fail_lookups(ALWAYS);
        await read_from_new(envelope, "m-1");

        expect(get_message_sender_identity("m-1")).not.toBe("verified");
        expect(is_trusted_ratchet_plaintext("third", "m-1")).toBe(false);

        fail_lookups(0);
        clock_offset = REOPEN_AFTER_MS;
        await read_from_new(envelope, "m-1");

        expect(get_message_sender_identity("m-1")).not.toBe("verified");
        expect(
          await has_received_from_new(third_vault.ratchet_identity_public!),
        ).toBe(false);
      });
    });

    it("stays closed when the new address belongs to another key", async () => {
      const other_vault = make_vault((await generate_ratchet_keys())!);
      const envelope = await send_in_old_session("moved");

      serve_account(NEW_EMAIL, other_vault);

      expect(await read_from_new(envelope, "m-1")).not.toBe("moved");
      expect(get_message_sender_identity("m-1")).not.toBe("verified");
      expect(
        await check_new_sender(sender_vault.ratchet_identity_public!),
      ).toBe("mismatch");
    });
  });

  describe("from a client that still remembers the old primary address", () => {
    it("opens when the new address has no entry of its own", async () => {
      h.upload_status = 404;
      serve_account(NEW_EMAIL, sender_vault);

      const identity = await choose_identity();

      expect(identity.identity_public).toBe(
        sender_vault.ratchet_identity_public,
      );

      const envelope = await send_from_new("moved", identity);

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
    });

    it("opens when the directory still lists the entry of the new address", async () => {
      const mover = await make_account_owner(NEW_EMAIL);

      sender_vault = mover.vault;
      serve_account_owner(NEW_EMAIL, mover);
      await serve_bound_entry(NEW_EMAIL, sender_vault);

      const identity = await choose_identity();

      expect(identity.identity_public).not.toBe(
        sender_vault.ratchet_identity_public,
      );

      const envelope = await send_from_new("moved", identity);

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(await check_new_sender(identity.identity_public)).toBe("verified");
    });

    async function move_after_entry_was_active(): Promise<void> {
      await as_party(sender_store, async () => {
        h.vault = sender_vault;
        expect(await ensure_address_entry(sender_vault, NEW_EMAIL)).toBe(true);
      });

      clear_address_identity_directory_state();
      h.upload_status = 400;
      serve_account(NEW_EMAIL, sender_vault);
      serve_entry(NEW_EMAIL, sender_vault);
    }

    function hide_account_lookups(): void {
      const entry = sign_address_entry(sender_vault, NEW_EMAIL)!;

      for (const kind of ["prekey-bundle", "identity"]) {
        h.routes.delete(lookup(kind, NEW_EMAIL));
      }

      h.routes.delete(history_lookup(NEW_EMAIL));
      h.routes.set(history_lookup(NEW_EMAIL, true), {
        ...key_history(entry.kem_identity_key),
        history_complete: false,
        address_scoped: true,
      });
      clear_ratchet_lookup_misses();
    }

    async function save_entry_key(): Promise<void> {
      serve_account(NEW_EMAIL, sender_vault);
      serve_entry(NEW_EMAIL, sender_vault);

      const identity = await choose_identity();

      expect(identity.identity_public).not.toBe(
        sender_vault.ratchet_identity_public,
      );

      const envelope = await send_from_new("before", identity);

      expect(await read_from_new(envelope, "m-e")).toBe("before");
      await as_reader(() =>
        check_and_pin_identity(NEW_EMAIL, identity.identity_public),
      );
      expect(
        await as_reader(() => lookup_identity_pin_record(NEW_EMAIL)),
      ).not.toBeNull();
    }

    async function expect_account_key_opens_unverified(): Promise<void> {
      const identity = await choose_identity();

      expect(identity.identity_public).toBe(
        sender_vault.ratchet_identity_public,
      );

      const envelope = await send_from_new("moved", identity);

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
      expect(get_message_sender_identity("m-1")).toBe("unverified");
      expect(await check_new_sender(identity.identity_public)).toBe(
        "unverified",
      );
    }

    it("uses the account key when the upload of the entry is refused", async () => {
      await move_after_entry_was_active();

      expect((await choose_identity()).identity_public).toBe(
        sender_vault.ratchet_identity_public,
      );
    });

    it("opens while the directory still serves the old entry and refuses its upload", async () => {
      await move_after_entry_was_active();

      const envelope = await send_from_new("moved", await choose_identity());

      expect(await read_from_new(envelope, "m-1")).toBe("moved");
    });

    it("opens unverified for a recipient who saved the entry key", async () => {
      await save_entry_key();
      await move_after_entry_was_active();

      await expect_account_key_opens_unverified();
    });

    it("opens unverified when only the entry is visible for the address", async () => {
      await move_after_entry_was_active();
      hide_account_lookups();

      await expect_account_key_opens_unverified();
    });

    it("opens unverified when only the entry is visible and its key was saved", async () => {
      await save_entry_key();
      await move_after_entry_was_active();
      hide_account_lookups();

      await expect_account_key_opens_unverified();
    });

    it("keeps the old session closed when only the entry is visible for the address", async () => {
      await move_after_entry_was_active();
      hide_account_lookups();

      await expect_closed(await send_in_old_session("moved"));
    });
  });

  describe("mail sent to the moved address", () => {
    async function send_to_entry(body: string): Promise<Envelope> {
      const entry = sign_address_entry(sender_vault, NEW_EMAIL)!;

      sender_store.clear();
      reader_store.clear();
      reset_peer_session_index();
      serve_account(NEW_EMAIL, sender_vault);
      serve_entry(NEW_EMAIL, sender_vault);

      await as_party(sender_store, async () => {
        h.vault = reader_vault;
        await check_and_pin_identity(NEW_EMAIL, entry.kem_identity_key);
      });

      const envelope = await send(
        reader_vault,
        SUPPORT_EMAIL,
        NEW_EMAIL,
        body,
        true,
      );
      const state = await as_party(sender_store, async () =>
        load_ratchet_state(
          await derive_conversation_id(SUPPORT_EMAIL, NEW_EMAIL),
        ),
      );

      expect(state?.get_bootstrap()?.recipient_identity_key).toBe(
        entry.kem_identity_key,
      );
      h.primary = NEW_EMAIL;

      return envelope;
    }

    it("opens with the keys of the old entry after the move", async () => {
      const envelope = await send_to_entry("reply");

      expect(
        await read(sender_vault, NEW_EMAIL, SUPPORT_EMAIL, envelope, "m-r"),
      ).toBe("reply");
    });

    it("opens with the keys of the old entry after a key rotation", async () => {
      const envelope = await send_to_entry("reply");
      const rotated = {
        ...make_vault((await generate_ratchet_keys())!),
        ratchet_previous_keys: [
          {
            ratchet_identity_key: sender_vault.ratchet_identity_key,
            ratchet_identity_public: sender_vault.ratchet_identity_public,
            ratchet_signed_prekey: sender_vault.ratchet_signed_prekey,
            ratchet_signed_prekey_public:
              sender_vault.ratchet_signed_prekey_public,
          },
        ],
      } as unknown as EncryptedVault;

      serve_account(NEW_EMAIL, rotated);

      expect(
        await read(rotated, NEW_EMAIL, SUPPORT_EMAIL, envelope, "m-r"),
      ).toBe("reply");
    });
  });

  it("opens and verifies the first message from a client that knows the new address", async () => {
    h.primary = NEW_EMAIL;
    serve_account(NEW_EMAIL, sender_vault);

    const identity = await choose_identity();

    expect(identity.identity_public).toBe(sender_vault.ratchet_identity_public);

    const envelope = await send_from_new("moved", identity);

    expect(await read_from_new(envelope, "m-1")).toBe("moved");
    expect(await check_new_sender(identity.identity_public)).toBe("verified");
  });

  describe("first message opened while the sender cannot be looked up", () => {
    let writer_vault: EncryptedVault;

    beforeEach(async () => {
      writer_vault = make_vault((await generate_ratchet_keys())!);
      serve_account(THIRD_EMAIL, writer_vault);
    });

    async function open_during_outage(only: RegExp | null): Promise<Envelope> {
      const envelope = await send(
        writer_vault,
        THIRD_EMAIL,
        SUPPORT_EMAIL,
        "hello",
        true,
      );

      h.down_for = THIRD_EMAIL;
      h.down_only = only;
      h.failures_left = ALWAYS;

      expect(await reopen(envelope)).toBe("hello");
      expect(get_message_sender_identity("m-1")).toBe("unverified");

      h.failures_left = 0;

      return envelope;
    }

    function reopen(envelope: Envelope): Promise<string | null> {
      return read(reader_vault, SUPPORT_EMAIL, THIRD_EMAIL, envelope, "m-1");
    }

    function restart(): void {
      clock_offset += REOPEN_AFTER_MS;
      clear_ratchet_lookup_misses();
      clear_sender_identity_authentication_cache();
      clear_ratchet_verification_status();
    }

    it.each([
      ["every lookup", null],
      ["the current key lookups", ACCOUNT_KEY_LOOKUPS],
    ])(
      "marks a new sender once the directory answers, after %s failed",
      async (_label, only) => {
        const envelope = await open_during_outage(only);

        restart();

        expect(await reopen(envelope)).toBe("hello");
        expect(get_message_sender_identity("m-1")).toBe("first_contact");
      },
    );

    it.each([
      ["every lookup", null],
      ["the current key lookups", ACCOUNT_KEY_LOOKUPS],
    ])(
      "keeps the sender unverified when the directory answers with another key, after %s failed",
      async (_label, only) => {
        const envelope = await open_during_outage(only);
        const other_vault = make_vault((await generate_ratchet_keys())!);

        serve_account(THIRD_EMAIL, other_vault);
        restart();

        expect(await reopen(envelope)).toBe("hello");
        expect(get_message_sender_identity("m-1")).toBe("unverified");
      },
    );

    it("keeps the sender unverified while the directory stays unreachable", async () => {
      const envelope = await open_during_outage(null);

      h.failures_left = ALWAYS;
      restart();

      expect(await reopen(envelope)).toBe("hello");
      expect(get_message_sender_identity("m-1")).toBe("unverified");
    });
  });

  describe("sent the way 1.5.3 sends it", () => {
    let mover: AccountOwner;
    let support: AccountOwner;

    beforeEach(async () => {
      reset_parties();
      mover = await make_account_owner(OLD_EMAIL);
      support = await make_account_owner(SUPPORT_EMAIL);
      sender_vault = mover.vault;
      reader_vault = support.vault;
      serve_account_owner(OLD_EMAIL, mover);
      serve_account_owner(SUPPORT_EMAIL, support);

      const opener = await send(
        sender_vault,
        OLD_EMAIL,
        SUPPORT_EMAIL,
        "opener",
        true,
      );

      expect(
        await read(reader_vault, SUPPORT_EMAIL, OLD_EMAIL, opener, "m-0"),
      ).toBe("opener");

      h.primary = NEW_EMAIL;
      serve_account_owner(NEW_EMAIL, mover);
    });

    async function send_first_from_1_5_3(body: string) {
      const identity = await choose_identity();

      return as_party(sender_store, async () => {
        h.vault = sender_vault;

        const data = await encrypt_for_ratchet_recipient(
          NEW_EMAIL,
          SUPPORT_EMAIL,
          SUPPORT_EMAIL.split("@")[0],
          body,
          sender_vault,
          identity,
        );
        const stored = await load_ratchet_state(
          await derive_conversation_id(NEW_EMAIL, SUPPORT_EMAIL),
        );

        expect(data?.x3dh_v).toBe(X3DH_VERSION_ACCOUNT_BOUND);
        expect(stored).not.toBeNull();

        return {
          identity,
          data: {
            ...data!,
            ifp: stored!.get_bootstrap()?.initiator_fingerprint,
          },
        };
      });
    }

    function seal(
      first: Awaited<ReturnType<typeof send_first_from_1_5_3>>,
    ): Envelope {
      return parse_ratchet_envelope(
        build_ratchet_envelope(first.identity.identity_public, {
          [SUPPORT_EMAIL]: first.data,
        }),
      )!;
    }

    it("opens the first message from the new address", async () => {
      const first = await send_first_from_1_5_3("moved");

      expect(first.data.ifp).toBe(
        fingerprint_to_hex(await own_owner_fingerprint(sender_vault)),
      );
      expect(await read_from_new(seal(first), "m-1")).toBe("moved");
      expect(await check_new_sender(first.identity.identity_public)).toBe(
        "verified",
      );
    });

    it("stays closed when the first message lacks the account key field", async () => {
      const first = await send_first_from_1_5_3("moved");
      const incomplete = {
        ...first,
        data: { ...first.data, ifp: undefined },
      };

      expect(await read_from_new(seal(incomplete), "m-1")).toBeNull();
    });
  });

  describe("sent with the key of an address entry", () => {
    let mover: AccountOwner;
    let other: AccountOwner;
    let entry_identity: SenderIdentity;
    let other_identity: SenderIdentity;

    beforeEach(async () => {
      mover = await make_account_owner(NEW_EMAIL);
      other = await make_account_owner(NEW_EMAIL);
      sender_vault = mover.vault;
      entry_identity = entry_identity_of(mover);
      other_identity = entry_identity_of(other);
      sender_store.clear();
      reader_store.clear();
      serve_account_owner(NEW_EMAIL, mover);
    });

    function entry_identity_of(owner: AccountOwner): SenderIdentity {
      return derive_address_sender_identity(
        owner.vault.ratchet_identity_key,
        NEW_EMAIL,
      )!;
    }

    function forget_lookups(): void {
      clear_ratchet_lookup_misses();
      clear_sender_identity_authentication_cache();
    }

    function send_from_other(body: string, bootstrap = true) {
      return send(
        other.vault,
        NEW_EMAIL,
        SUPPORT_EMAIL,
        body,
        bootstrap,
        other_identity,
      );
    }

    function send_follow_up(body: string): Promise<Envelope> {
      return send(
        sender_vault,
        NEW_EMAIL,
        SUPPORT_EMAIL,
        body,
        false,
        entry_identity,
      );
    }

    async function session_key(): Promise<string | null> {
      return as_reader(async () => {
        const state = await load_ratchet_state(
          await derive_conversation_id(SUPPORT_EMAIL, NEW_EMAIL),
        );

        return state?.get_remote_identity_key() ?? null;
      });
    }

    async function expect_not_saved(identity_key: string): Promise<void> {
      expect(await has_received_from_new(identity_key)).toBe(false);
      expect(
        await as_reader(() => lookup_identity_pin_record(NEW_EMAIL)),
      ).toBeNull();
    }

    it("shows an entry that only signs itself as unverified and does not save its key", async () => {
      serve_entry(NEW_EMAIL, other.vault);

      const envelope = await send_from_other("first");

      expect(await read_from_new(envelope, "m-1")).toBe("first");
      expect(get_message_sender_identity("m-1")).toBe("unverified");
      expect(await check_new_sender(other_identity.identity_public)).toBe(
        "unverified",
      );
      await expect_not_saved(other_identity.identity_public);
    });

    it("keeps the open session when an entry that only signs itself starts another", async () => {
      h.primary = NEW_EMAIL;

      const account_key = mover.vault.ratchet_identity_public!;
      const opener = await send_from_new("opener", await choose_identity());

      expect(await read_from_new(opener, "m-1")).toBe("opener");
      expect(await session_key()).toBe(account_key);

      const kept_sender = new Map(sender_store);

      sender_store.clear();
      serve_entry(NEW_EMAIL, other.vault);
      forget_lookups();
      await read_from_new(await send_from_other("second"), "m-2");

      expect(get_message_sender_identity("m-2")).toBe("unverified");
      expect(await session_key()).toBe(account_key);
      expect(await has_received_from_new(other_identity.identity_public)).toBe(
        false,
      );

      sender_store.clear();
      for (const [key, value] of kept_sender) sender_store.set(key, value);

      const next = await send(
        sender_vault,
        NEW_EMAIL,
        SUPPORT_EMAIL,
        "third",
        false,
      );

      expect(await read_from_new(next, "m-3")).toBe("third");
    });

    it("shows first contact for an entry signed by its account key", async () => {
      await serve_bound_entry(NEW_EMAIL, sender_vault);

      const envelope = await send_from_new("first", entry_identity);

      expect(await read_from_new(envelope, "m-1")).toBe("first");
      expect(get_message_sender_identity("m-1")).toBe("first_contact");
      expect(await check_new_sender(entry_identity.identity_public)).toBe(
        "verified",
      );
    });

    async function save_mover_then_serve_other(): Promise<void> {
      await as_reader(async () => {
        expect(await check_owner_key_pin(NEW_EMAIL, mover.public_key)).toBe(
          "first",
        );
        expect(
          await check_and_pin_identity(
            NEW_EMAIL,
            entry_identity.identity_public,
          ),
        ).toBe("first");
      });
      serve_account_owner(NEW_EMAIL, other);
    }

    it("opens mail as unverified with a key change notice when a new account key signs the entry of a saved account", async () => {
      await save_mover_then_serve_other();
      await serve_bound_entry(NEW_EMAIL, other.vault);
      forget_lookups();

      const envelope = await send_from_other("first");

      expect(await read_from_new(envelope, "m-1")).toBe("first");
      expect(get_message_sender_identity("m-1")).toBe("unverified");
      expect(get_peer_identity_event(NEW_EMAIL)?.event).toBe("rotated");
      expect(await check_new_sender(other_identity.identity_public)).toBe(
        "unverified",
      );
      expect(await has_received_from_new(other_identity.identity_public)).toBe(
        false,
      );
      expect(await session_key()).toBeNull();
    });

    it("verifies the new key of a saved account right after the reader trusts it", async () => {
      await save_mover_then_serve_other();
      await serve_bound_entry(NEW_EMAIL, other.vault);
      forget_lookups();

      const key = other_identity.identity_public;

      await read_from_new(await send_from_other("first"), "m-1");
      expect(
        await as_reader(() =>
          trust_recipient_keys(
            NEW_EMAIL,
            key,
            other.public_key,
            null,
            true,
            true,
          ),
        ),
      ).toBe("trusted");

      expect(get_peer_identity_event(NEW_EMAIL)).toBeNull();
      expect(await check_new_sender(key)).toBe("verified");

      sender_store.clear();

      const restarted = await send_from_other("second");

      expect(await read_from_new(restarted, "m-2")).toBe("second");
      expect(get_message_sender_identity("m-2")).toBe("verified");
      expect(await session_key()).toBe(key);
    });

    it("keeps late mail under the remembered old key verified after the account key changes", async () => {
      const old_key = entry_identity.identity_public;

      await serve_bound_entry(NEW_EMAIL, mover.vault);
      forget_lookups();
      expect(
        await as_reader(() =>
          trust_recipient_keys(
            NEW_EMAIL,
            old_key,
            mover.public_key,
            null,
            true,
            true,
          ),
        ),
      ).toBe("trusted");
      expect(
        await read_from_new(await send_from_new("first", entry_identity), "m-1"),
      ).toBe("first");
      expect(await session_key()).toBe(old_key);

      sender_store.clear();

      const late = await send_from_new("late", entry_identity);

      serve_account_owner(NEW_EMAIL, other);
      await serve_bound_entry(NEW_EMAIL, {
        ...other.vault,
        ratchet_previous_keys: [account_key_set(mover.vault)!],
      });
      h.routes.set(history_lookup(NEW_EMAIL, true), {
        user_id: "owner",
        entries: [
          {
            kem_identity_key: other_identity.identity_public,
            first_published_at: "2026-12-01T00:00:00Z",
            last_published_at: "2026-12-01T00:00:00Z",
          },
          {
            kem_identity_key: old_key,
            first_published_at: "2026-11-12T00:00:00Z",
            last_published_at: "2026-11-12T00:00:00Z",
          },
        ],
        history_complete: true,
        address_scoped: true,
      });
      forget_lookups();

      expect(
        await read(
          reader_vault,
          SUPPORT_EMAIL,
          NEW_EMAIL,
          late,
          "m-2",
          Date.parse("2026-11-20T00:00:00Z"),
        ),
      ).toBe("late");
      expect(get_message_sender_identity("m-2")).toBe("verified");
      expect(await session_key()).toBe(old_key);
    });

    it("never saves the key of an unsigned entry served with a new account key", async () => {
      await save_mover_then_serve_other();
      serve_entry(NEW_EMAIL, other.vault);
      forget_lookups();

      const saved = await as_reader(() =>
        lookup_identity_pin_record(NEW_EMAIL),
      );
      const messages = [
        await send_from_other("first"),
        await send_from_other("second", false),
      ];

      for (const [index, envelope] of messages.entries()) {
        await read_from_new(envelope, `m-${index}`);
        forget_lookups();
        expect(await check_new_sender(other_identity.identity_public)).toBe(
          "unverified",
        );
        expect(get_message_sender_identity(`m-${index}`)).not.toBe("verified");
        expect(get_message_sender_identity(`m-${index}`)).not.toBe(
          "first_contact",
        );
      }

      expect(await has_received_from_new(other_identity.identity_public)).toBe(
        false,
      );
      expect(await session_key()).toBeNull();
      expect(
        await as_reader(() => lookup_identity_pin_record(NEW_EMAIL)),
      ).toEqual(saved);
    });

    it("keeps opening mail from an unsigned entry in one session and in a new one", async () => {
      serve_entry(NEW_EMAIL, sender_vault);

      const opener = await send_from_new("first", entry_identity);

      expect(await read_from_new(opener, "m-1")).toBe("first");
      expect(await read_from_new(await send_follow_up("second"), "m-2")).toBe(
        "second",
      );

      sender_store.clear();

      const restarted = await send_from_new("third", entry_identity);

      expect(await read_from_new(restarted, "m-3")).toBe("third");
      expect(await read_from_new(await send_follow_up("fourth"), "m-4")).toBe(
        "fourth",
      );

      clear_ratchet_verification_status();
      expect(await read_from_new(opener, "m-1")).toBe("first");

      for (const message_id of ["m-1", "m-3", "m-4"]) {
        expect(get_message_sender_identity(message_id)).not.toBe("verified");
        expect(get_message_sender_identity(message_id)).not.toBe(
          "first_contact",
        );
      }

      await expect_not_saved(entry_identity.identity_public);
    });

    it("opens mail from an unsigned entry next to a session with the account key", async () => {
      h.primary = NEW_EMAIL;

      const opener = await send_from_new("opener", await choose_identity());

      expect(await read_from_new(opener, "m-1")).toBe("opener");

      sender_store.clear();
      serve_entry(NEW_EMAIL, sender_vault);
      forget_lookups();

      const envelope = await send_from_new("second", entry_identity);

      expect(await read_from_new(envelope, "m-2")).toBe("second");
      expect(get_message_sender_identity("m-2")).toBe("unverified");
      expect(await session_key()).toBe(mover.vault.ratchet_identity_public);
    });

    it("gives a session from an unsigned entry no trust until its key passes the normal check", async () => {
      serve_entry(NEW_EMAIL, sender_vault);

      const opener = await send_from_new("first", entry_identity);

      expect(await read_from_new(opener, "m-1")).toBe("first");
      forget_lookups();
      expect(await read_from_new(await send_follow_up("second"), "m-2")).toBe(
        "second",
      );
      expect(get_message_sender_identity("m-2")).toBe("unverified");
      await expect_not_saved(entry_identity.identity_public);

      await serve_bound_entry(NEW_EMAIL, sender_vault);
      forget_lookups();

      expect(await check_new_sender(entry_identity.identity_public)).toBe(
        "verified",
      );
    });

    it.each(["bound entry", "account key"])(
      "shows a mismatch for the key of an unsigned entry once a different %s appears",
      async (kind) => {
        serve_entry(NEW_EMAIL, other.vault);

        const opener = await send_from_other("first");

        expect(await read_from_new(opener, "m-1")).toBe("first");
        expect(get_message_sender_identity("m-1")).toBe("unverified");

        serve_account_owner(NEW_EMAIL, mover);

        if (kind === "bound entry") {
          await serve_bound_entry(NEW_EMAIL, sender_vault);
        }

        forget_lookups();

        expect(await check_new_sender(other_identity.identity_public)).toBe(
          "mismatch",
        );
        await read_from_new(await send_from_other("second", false), "m-2");
        expect(get_message_sender_identity("m-2")).not.toBe("verified");
        expect(get_message_sender_identity("m-2")).not.toBe("first_contact");
        await expect_not_saved(other_identity.identity_public);
      },
    );
  });
});
