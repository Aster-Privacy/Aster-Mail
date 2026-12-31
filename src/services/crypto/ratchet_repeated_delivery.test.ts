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
import type { SerializedState } from "@/services/crypto/double_ratchet";
import type { RatchetEnvelope } from "@/services/crypto/ratchet_types";

import { describe, it, expect, beforeEach, vi, onTestFinished } from "vitest";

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
  bundle: null as unknown,
  history: null as unknown,
  store: new Map<string, unknown>(),
  cache: new Map<
    string,
    {
      plaintext: string;
      sender_key: string | null;
      delivery?: string;
      position?: string;
      unauthenticated?: boolean;
    }
  >(),
  cache_on: false,
  real_cache: false,
  sender_key_override: null as string | null,
  sender_key_fails: false,
  queued: [] as string[],
  queued_seen: new Set<string>(),
  escrow: null as unknown,
  escrow_verified: null as string | null,
  opening_record_fails: false,
  opening_writes_fail: false,
  sender_lookup_fails: false,
  delivery_log_fails: false,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_account_epoch: () => 0,
  get_vault_owner_id: () => "user-1",
  has_passphrase_in_memory: () => false,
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

vi.mock("@/services/crypto/vault_cas_write", async (import_original) => {
  const real =
    await import_original<typeof import("@/services/crypto/vault_cas_write")>();

  return {
    ...real,
    write_vault_merged: async (
      request: Parameters<typeof real.write_vault_merged>[0],
    ) => {
      const next = request.next as { bootstrap_seen?: unknown };
      const base = request.base as { bootstrap_seen?: unknown } | null;

      if (next.bootstrap_seen !== base?.bootstrap_seen) {
        return { status: "written" } as Awaited<
          ReturnType<typeof real.write_vault_merged>
        >;
      }

      return real.write_vault_merged(request);
    },
  };
});

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: async (key: string) => {
    if (h.opening_record_fails && key.startsWith("ratchet_session_opened_")) {
      throw new Error("record closed");
    }
    if (h.delivery_log_fails && key.startsWith("ratchet_delivery_log_")) {
      throw new Error("log closed");
    }

    return h.store.has(key)
      ? JSON.parse(JSON.stringify(h.store.get(key)))
      : undefined;
  },
  encrypted_set: async (key: string, value: unknown) => {
    if (h.opening_writes_fail && key.startsWith("ratchet_session_opened_")) {
      throw new Error("record closed");
    }

    h.store.set(key, JSON.parse(JSON.stringify(value)));
  },
  encrypted_delete: async (key: string) => {
    h.store.delete(key);
  },
}));

vi.mock(
  "@/services/crypto/ratchet_plaintext_cache",
  async (import_original) => {
    const real =
      await import_original<Record<string, (...args: unknown[]) => unknown>>();
    const fake: Record<string, (...args: never[]) => unknown> = {
      get_authenticated_ratchet_plaintext: async (key: string) => {
        const entry = h.cache_on ? h.cache.get(key) : undefined;

        return entry && !entry.unauthenticated ? entry.plaintext : null;
      },
      get_cached_ratchet_plaintext: vi.fn(
        async (
          key: string,
          binding?: { delivery?: string },
          read?: { skip_unverified?: boolean },
        ) => {
          const entry = h.cache_on ? h.cache.get(key) : undefined;

          if (!entry) return null;
          if (entry.unauthenticated) {
            if (read?.skip_unverified) return null;
            mark_unauthenticated_plaintext(entry.plaintext, key);
          }
          if (entry.delivery && binding?.delivery) {
            if (entry.delivery !== binding.delivery) return null;
          }

          return entry.plaintext;
        },
      ),
      get_cached_ratchet_delivery: vi.fn(
        async (key: string) => h.cache.get(key)?.delivery ?? null,
      ),
      get_cached_ratchet_position: vi.fn(
        async (key: string) => h.cache.get(key)?.position ?? null,
      ),
      get_cached_ratchet_sender_key: vi.fn(async (key: string) => {
        if (h.sender_key_fails) throw new Error("cache closed");

        return h.sender_key_override ?? h.cache.get(key)?.sender_key ?? null;
      }),
      set_cached_ratchet_plaintext: vi.fn(
        async (
          key: string,
          plaintext: string,
          unauthenticated?: boolean,
          binding?: { delivery?: string; position?: string },
          _unconfirmed?: boolean,
          sender_key?: string,
        ) => {
          const kept = h.cache.get(key);

          if (unauthenticated) {
            if (!kept || kept.unauthenticated) {
              h.cache.set(key, {
                plaintext,
                sender_key: null,
                unauthenticated: true,
              });
            }

            return;
          }

          const delivery = binding?.delivery ?? h.cache.get(key)?.delivery;
          const position = binding?.position ?? h.cache.get(key)?.position;

          h.cache.set(key, {
            plaintext,
            sender_key: sender_key ?? h.cache.get(key)?.sender_key ?? null,
            ...(delivery ? { delivery } : {}),
            ...(position ? { position } : {}),
          });
        },
      ),
      read_cached_opening: vi.fn(async () => null),
      mark_cached_downgraded: vi.fn(async () => {}),
      mark_cached_unproven: vi.fn(async () => {}),
      forget_deleted_plaintext: async () => {},
    };

    return Object.fromEntries(
      Object.entries(fake).map(([name, fake_fn]) => [
        name,
        vi.fn((...args: never[]) =>
          h.real_cache ? real[name](...args) : fake_fn(...args),
        ),
      ]),
    );
  },
);

vi.mock("@/services/crypto/pin_identity", async (import_original) => {
  const real =
    await import_original<typeof import("@/services/crypto/pin_identity")>();

  return {
    ...real,
    resolve_pin_contact: async (
      ...args: Parameters<typeof real.resolve_pin_contact>
    ) => (h.sender_lookup_fails ? null : real.resolve_pin_contact(...args)),
  };
});

vi.mock("@/services/crypto/message_escrow", () => ({
  upload_to_escrow: vi.fn(async () => {}),
  fetch_from_escrow: vi.fn(async () => h.escrow),
  fetch_verified_from_escrow: vi.fn(async () => h.escrow_verified),
}));

vi.mock("@/services/crypto/ensure_ratchet_keys", () => ({
  ensure_ratchet_keys: vi.fn(async () => true),
}));

vi.mock("@/services/crypto/lane_replay_sync", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/lane_replay_sync")
  >()),
  queue_lane_replay: vi.fn(),
}));

vi.mock("@/services/crypto/delivery_log_sync", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/delivery_log_sync")
  >()),
  queue_delivery_log: (entries: string[]) => {
    for (const entry of entries) {
      if (h.queued_seen.has(entry)) continue;

      h.queued_seen.add(entry);
      h.queued.push(entry);
    }
  },
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) => {
      if (url.includes("/history") && h.history) return { data: h.history };

      return url.includes("prekey-bundle")
        ? { data: h.bundle }
        : { code: "NOT_FOUND" };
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
  check_and_pin_identity,
  trust_recipient_keys,
} from "@/services/crypto/ratchet_identity_pin";
import { clear_prekey_consumed_memory } from "@/services/crypto/prekey_consumed_log";
import { clear_sender_identity_authentication_cache } from "@/services/crypto/sender_identity_authentication";
import { reset_contact_entry_state } from "@/services/crypto/contact_entries";
import {
  DELIVERY_LOG_LOCAL_LIMIT,
  delivery_item,
  delivery_key,
  judge_delivery,
  merge_delivery_logs,
  pack_delivery_entry,
  delivery_sender_tag,
  read_delivery_log,
} from "@/services/crypto/delivery_log";
import { with_delivery_log } from "@/services/crypto/delivery_log_store";
import {
  clear_held_openings,
  open_as_one_item,
} from "@/services/crypto/session_opening_record";
import {
  fetch_verified_from_escrow,
  upload_to_escrow,
} from "@/services/crypto/message_escrow";
import {
  forget_deleted_plaintext,
  get_authenticated_ratchet_plaintext,
  set_cached_ratchet_plaintext,
} from "@/services/crypto/ratchet_plaintext_cache";
import {
  delivered,
  MAX_PARTNER_ENTRIES,
  type DeliveryAttempt,
} from "@/services/crypto/ratchet_repeated_delivery";
import {
  clear_ratchet_verification_status,
  get_message_sender_identity,
  is_end_to_end_ratchet_plaintext,
  is_repeated_delivery,
  is_trusted_ratchet_plaintext,
  is_unauthenticated_plaintext,
  is_unconfirmed_sender_plaintext,
  mark_unauthenticated_plaintext,
  mark_unconfirmed_sender_plaintext,
} from "@/services/crypto/ratchet_verification_status";
import { set_trust_own_addresses } from "@/lib/sender_trust_store";
import { encode_ratchet_header_ad } from "@/services/crypto/handshake_encoding";
import { derive_key_commitment } from "@/services/crypto/ratchet_key_commitment";
import { seal_unbound_recovery_lane } from "@/services/crypto/ratchet_recovery_lane";
import { derive_conversation_id } from "@/services/crypto/ratchet_conversation";
import { array_to_base64 } from "@/services/crypto/base64";
import { DoubleRatchet } from "@/services/crypto/double_ratchet";
import { other_point_form } from "@/services/crypto/p256_point_form";
import {
  load_ratchet_state,
  save_ratchet_state,
} from "@/services/crypto/ratchet_state_store";

const SENDER = "sender@astermail.org";
const RECIPIENT = "recipient@astermail.org";
const ALIAS = "support@astermail.org";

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

async function seal(
  body: string,
  sender_vault: EncryptedVault,
  addresses: string[],
): Promise<string> {
  h.vault = sender_vault;

  const recipients: RatchetEnvelope["recipients"] = {};

  for (const address of addresses) {
    const data = await encrypt_for_ratchet_recipient(
      SENDER,
      address,
      "recipient",
      body,
      sender_vault,
    );

    expect(data).not.toBeNull();
    recipients[address] = data!;
  }

  return build_ratchet_envelope(
    sender_vault.ratchet_identity_public!,
    recipients,
  );
}

async function mailbox(
  bodies: string[],
  addresses: string[] = [RECIPIENT],
  offer: Record<string, unknown> = {},
) {
  const sender_vault = make_vault((await generate_ratchet_keys())!);
  const receiver_vault = make_vault((await generate_ratchet_keys())!);

  h.bundle = {
    kem_identity_key: receiver_vault.ratchet_identity_public,
    signed_prekey: receiver_vault.ratchet_signed_prekey_public,
    signed_prekey_signature: "",
    one_time_prekey: null,
    pq_prekey: null,
    pq_kem_public_key: receiver_vault.ratchet_pq_identity_public,
    ...offer,
  };

  const envelopes: string[] = [];

  for (const body of bodies) {
    envelopes.push(await seal(body, sender_vault, addresses));
  }

  h.store.clear();
  h.vault = receiver_vault;
  await check_and_pin_identity(SENDER, sender_vault.ratchet_identity_public!);

  return { envelopes, receiver_vault, sender_vault };
}

type Reshape = (envelope: RatchetEnvelope) => RatchetEnvelope | void;

async function open(
  envelope_json: string,
  vault: EncryptedVault,
  message_id: string,
  reshape?: Reshape,
  sender = SENDER,
): Promise<string | null> {
  h.vault = vault;

  const parsed = parse_ratchet_envelope(envelope_json)!;
  const envelope = reshape?.(parsed) ?? parsed;

  return decrypt_ratchet_message(
    RECIPIENT,
    sender,
    envelope,
    vault,
    message_id,
  ).catch(() => null);
}

function snapshot_state() {
  return new Map(
    [...h.store.entries()].map(([key, value]) => [
      key,
      JSON.parse(JSON.stringify(value)),
    ]),
  );
}

function restore_state(snapshot: Map<string, unknown>) {
  h.store.clear();
  reset_contact_entry_state();

  for (const [key, value] of snapshot) {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }
}

const shown = new Map<string, string | null>();

async function forge_lane(
  envelope_json: string,
  receiver_vault: EncryptedVault,
  sender_vault: EncryptedVault,
  body: string,
): Promise<Reshape> {
  const parsed = parse_ratchet_envelope(envelope_json)!;
  const entry = parsed.recipients[RECIPIENT];
  const message_key = crypto.getRandomValues(new Uint8Array(32));
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const key = await crypto.subtle.importKey(
    "raw",
    message_key,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"],
  );
  const ciphertext = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv: nonce,
      additionalData: encode_ratchet_header_ad(entry.header)!,
    },
    key,
    new TextEncoder().encode(body),
  );
  const kc = await derive_key_commitment(message_key);
  const recovery = await seal_unbound_recovery_lane(
    array_to_base64(message_key),
    await derive_conversation_id(RECIPIENT, SENDER),
    sender_vault.ratchet_identity_public!,
    {
      identity_public: receiver_vault.ratchet_identity_public!,
      pq_identity_public: receiver_vault.ratchet_pq_identity_public,
    },
  );

  return (envelope) => {
    const target = envelope.recipients[RECIPIENT];

    target.ciphertext = array_to_base64(new Uint8Array(ciphertext));
    target.nonce = array_to_base64(nonce);
    target.kc = kc;
    target.recovery = recovery;
  };
}

function evict_unauthenticated_marks(): void {
  for (let index = 0; index < 600; index++) {
    mark_unauthenticated_plaintext(`other ${index}`, `other-${index}`);
  }
}

function sender_identity_of(envelope_json: string): string {
  return parse_ratchet_envelope(envelope_json)!.sender_identity_key;
}

function cached_deliveries(): (string | undefined)[] {
  return [...h.cache.values()].map((entry) => entry.delivery);
}

async function view(
  envelope_json: string,
  vault: EncryptedVault,
  message_id: string,
  reshape?: Reshape,
): Promise<string | null> {
  const text = await open(envelope_json, vault, message_id, reshape);

  shown.set(message_id, text);

  return text;
}

function clean(items: string[]): string[] {
  return items.filter((item) => {
    const text = shown.get(item);

    return (
      typeof text === "string" &&
      !is_repeated_delivery(item) &&
      is_end_to_end_ratchet_plaintext(text, item)
    );
  });
}

describe("repeated deliveries of one message", () => {
  beforeEach(() => {
    h.vault = null;
    h.bundle = null;
    h.store.clear();
    h.cache.clear();
    h.cache_on = false;
    h.real_cache = false;
    h.history = null;
    h.sender_key_override = null;
    h.sender_key_fails = false;
    h.queued = [];
    h.queued_seen = new Set();
    h.escrow = null;
    h.escrow_verified = null;
    h.opening_record_fails = false;
    h.opening_writes_fail = false;
    h.sender_lookup_fails = false;
    h.delivery_log_fails = false;
    shown.clear();
    localStorage.clear();
    clear_prekey_consumed_memory();
    clear_ratchet_verification_status();
    reset_contact_entry_state();
    set_trust_own_addresses([]);
  });

  it("leaves a message unverified when its delivery cannot be judged", async () => {
    const { envelopes, receiver_vault } = await mailbox(["see you at noon"]);

    h.sender_key_fails = true;

    const text = await open(envelopes[0], receiver_vault, "item-1");

    expect(text).toBe("see you at noon");
    expect(get_message_sender_identity("item-1")).toBe("unverified");
    expect(is_repeated_delivery("item-1")).toBe(false);
  });

  it("marks a message that arrives again under another item", async () => {
    const { envelopes, receiver_vault } = await mailbox([
      "first note",
      "approve the payment",
    ]);

    expect(await open(envelopes[0], receiver_vault, "item-0")).toBe(
      "first note",
    );

    const first = await open(envelopes[1], receiver_vault, "item-1");

    expect(first).toBe("approve the payment");
    expect(is_repeated_delivery("item-1")).toBe(false);

    const trusted = is_trusted_ratchet_plaintext(first!, "item-1");
    const confirmed = is_end_to_end_ratchet_plaintext(first!, "item-1");
    const repeat = await open(envelopes[1], receiver_vault, "item-2");

    expect(repeat).toBe("approve the payment");
    expect(is_repeated_delivery("item-2")).toBe(true);
    expect(is_trusted_ratchet_plaintext(repeat!, "item-2")).toBe(false);
    expect(is_end_to_end_ratchet_plaintext(repeat!, "item-2")).toBe(false);
    expect(get_message_sender_identity("item-2")).toBe("unverified");
    expect(is_repeated_delivery("item-1")).toBe(false);
    expect(is_trusted_ratchet_plaintext(first!, "item-1")).toBe(trusted);
    expect(is_end_to_end_ratchet_plaintext(first!, "item-1")).toBe(confirmed);
    expect(confirmed).toBe(true);
  });

  function kept_entries() {
    return [...snapshot_state()]
      .filter(
        ([key]) =>
          key.startsWith("ratchet_state_") ||
          key.startsWith("ratchet_bootstrap_seen_"),
      )
      .sort(([left], [right]) => left.localeCompare(right));
  }

  function restart(state: Map<string, unknown>) {
    restore_state(state);
    clear_prekey_consumed_memory();
    clear_ratchet_verification_status();
    clear_sender_identity_authentication_cache();
  }

  function opening_record_keys() {
    return [...h.store.keys()].filter((key) =>
      key.startsWith("ratchet_session_opened_"),
    );
  }

  function delivery_log_entries() {
    return [...snapshot_state()].filter(([key]) =>
      key.startsWith("ratchet_delivery_log_"),
    );
  }

  const repeat_situations: [string, () => void][] = [
    ["in the same run", () => {}],
    ["after a restart", () => restart(snapshot_state())],
    [
      "when its opening record was dropped",
      () => {
        restart(snapshot_state());

        const keys = opening_record_keys();

        expect(keys).toHaveLength(1);
        h.store.set(keys[0], { f: Date.now(), e: [] });
      },
    ],
    [
      "when its opening record cannot be read",
      () => {
        restart(snapshot_state());
        expect(opening_record_keys()).toHaveLength(1);
        h.opening_record_fails = true;
      },
    ],
    [
      "when the delivery log cannot be read",
      () => {
        restart(snapshot_state());
        expect(delivery_log_entries()).not.toHaveLength(0);
        h.delivery_log_fails = true;
      },
    ],
  ];

  const without_recovery: Reshape = (envelope) => {
    for (const entry of Object.values(envelope.recipients)) {
      Reflect.deleteProperty(entry, "recovery");
    }
  };

  it.each(repeat_situations)(
    "marks a second item and leaves the session as it was %s",
    async (_name, prepare) => {
      const { envelopes, receiver_vault } = await mailbox([
        "first note",
        "approve the payment",
      ]);

      await open(envelopes[0], receiver_vault, "item-0");
      expect(await open(envelopes[1], receiver_vault, "item-1")).toBe(
        "approve the payment",
      );
      prepare();
      await expect_marked_second_item(envelopes[1], receiver_vault);
    },
  );

  it("marks a second item and leaves the session as it was after another device opened the first", async () => {
    const { envelopes, receiver_vault } = await mailbox([
      "first note",
      "approve the payment",
    ]);

    await open(envelopes[0], receiver_vault, "item-0");

    const second_device = snapshot_state();

    await open(envelopes[1], receiver_vault, "item-1");
    restart(second_device);
    await expect_marked_second_item(envelopes[1], {
      ...receiver_vault,
      delivery_log: merge_delivery_logs(undefined, h.queued),
    } as EncryptedVault);
  });

  it.each(repeat_situations)(
    "marks a second item without recovery data and leaves the session as it was %s",
    async (_name, prepare) => {
      const { envelopes, receiver_vault } = await mailbox([
        "first note",
        "approve the payment",
      ]);

      await open(envelopes[0], receiver_vault, "item-0", without_recovery);
      expect(
        await open(envelopes[1], receiver_vault, "item-1", without_recovery),
      ).toBe("approve the payment");
      prepare();
      await expect_marked_second_item(
        envelopes[1],
        receiver_vault,
        without_recovery,
      );
    },
  );

  it.each(
    repeat_situations.flatMap(([name, prepare]) => [
      { name, prepare, lane: "with", reshape: undefined },
      { name, prepare, lane: "without", reshape: without_recovery },
    ]),
  )(
    "never saves a second item $lane recovery data as a normal opening $name",
    async ({ prepare, reshape }) => {
      const { envelopes, receiver_vault } = await mailbox([
        "first note",
        "approve the payment",
      ]);

      h.real_cache = true;
      await open(envelopes[0], receiver_vault, "item-0", reshape);
      expect(await open(envelopes[1], receiver_vault, "item-1", reshape)).toBe(
        "approve the payment",
      );
      prepare();
      await expect_marked_second_item(envelopes[1], receiver_vault, reshape);
      expect(await saved_as_normal(envelopes[1], "item-1")).toBe(
        "approve the payment",
      );
      expect(await saved_as_normal(envelopes[1], "item-2")).toBeNull();
    },
  );

  async function saved_as_normal(envelope_json: string, message_id: string) {
    const { header } =
      parse_ratchet_envelope(envelope_json)!.recipients[RECIPIENT];

    return get_authenticated_ratchet_plaintext(
      `${message_id}:${header.dh_public}:${header.message_number}`,
      {
        sender: SENDER,
        conversation_id: await derive_conversation_id(RECIPIENT, SENDER),
        owner_id: "user-1",
      },
    );
  }

  it.each([
    ["the same item", "item-2", false],
    ["a new item", "item-3", false],
    ["the same item while its mark is evicted", "item-2", true],
    ["a new item while its mark is evicted", "item-3", true],
  ])(
    "keeps deleted recovery text unverified when the envelope returns as %s",
    async (_name, message_id, evicts) => {
      const { envelopes, receiver_vault, sender_vault } = await mailbox([
        "first note",
        "pay the invoice",
      ]);
      const forged = await forge_lane(
        envelopes[1],
        receiver_vault,
        sender_vault,
        "pay the invoice",
      );
      const unproven_only: Reshape = (envelope) => {
        forged(envelope);
        without_ephemeral(envelope);
      };

      h.real_cache = true;
      await view(envelopes[1], receiver_vault, "item-2", unproven_only);
      expect(clean(["item-2"])).toEqual([]);

      await forget_deleted_plaintext(["item-2"]);
      clear_ratchet_verification_status();
      shown.clear();

      if (evicts) {
        onTestFinished(() => {
          vi.mocked(fetch_verified_from_escrow).mockImplementation(
            async () => h.escrow_verified,
          );
        });
        vi.mocked(fetch_verified_from_escrow).mockImplementation(async () => {
          evict_unauthenticated_marks();

          return null;
        });
      }

      await view(envelopes[1], receiver_vault, message_id, unproven_only);

      expect(shown.get(message_id)).toBe("pay the invoice");
      expect(clean([message_id])).toEqual([]);
      expect(await saved_as_normal(envelopes[1], message_id)).toBeNull();
    },
  );

  it.each([
    ["the logged item", "item-1", false],
    ["another item", "item-2", true],
  ])(
    "uses the delivery log for a key below the floor when it is opened by %s",
    async (_name, message_id, marked) => {
      const { envelopes, receiver_vault } = await mailbox([
        "first note",
        "approve the payment",
      ]);

      await open(envelopes[0], receiver_vault, "item-0");
      await open(envelopes[1], receiver_vault, "item-1");
      expect(delivery_log_entries()).not.toHaveLength(0);

      const keys = opening_record_keys();

      expect(keys).toHaveLength(1);
      h.store.set(keys[0], { f: 0, e: [] });
      restart(snapshot_state());
      clear_held_openings();

      const opened = await open_as_one_item(
        SENDER,
        parse_ratchet_envelope(envelopes[1])!.recipients[RECIPIENT],
        message_id,
        async () => ({
          plaintext: "approve the payment",
          sender_identity_key: "sender-key",
          archived: true,
          weak_bootstrap: false,
          account_unbound: false,
          first_contact: false,
          below_floor: true,
        }),
      );

      expect(opened?.plaintext).toBe("approve the payment");
      expect(opened?.unauthenticated === true).toBe(marked);
      expect(opened?.sender_identity_key).toBe(marked ? null : "sender-key");
    },
  );

  it.each(repeat_situations.slice(0, 2))(
    "keeps the first item clean after a second one without recovery data %s",
    async (_name, prepare) => {
      const { envelopes, receiver_vault } = await mailbox([
        "first note",
        "approve the payment",
      ]);

      await open(envelopes[0], receiver_vault, "item-0", without_recovery);
      await view(envelopes[1], receiver_vault, "item-1", without_recovery);
      expect(clean(["item-1"])).toEqual(["item-1"]);

      prepare();
      expect(
        await view(envelopes[1], receiver_vault, "item-2", without_recovery),
      ).toBe("approve the payment");
      expect(
        await view(envelopes[1], receiver_vault, "item-1", without_recovery),
      ).toBe("approve the payment");
      expect(clean(["item-1", "item-2"])).toEqual(["item-1"]);
    },
  );

  it("marks a second item without recovery data after another device opened the first", async () => {
    const { envelopes, receiver_vault } = await mailbox([
      "first note",
      "approve the payment",
    ]);

    await open(envelopes[0], receiver_vault, "item-0", without_recovery);

    const second_device = snapshot_state();

    await open(envelopes[1], receiver_vault, "item-1", without_recovery);
    restart(second_device);

    const merged = {
      ...receiver_vault,
      delivery_log: merge_delivery_logs(undefined, h.queued),
    } as EncryptedVault;

    await expect_marked_second_item(envelopes[1], merged, without_recovery);
    await view(envelopes[1], merged, "item-1", without_recovery);
    expect(clean(["item-1"])).toEqual(["item-1"]);
  });

  it("opens one more item at most and keeps the session when both records of the first are lost", async () => {
    const { envelopes, receiver_vault } = await mailbox([
      "first note",
      "approve the payment",
    ]);
    const kept_sessions = () =>
      kept_entries().filter(([key]) => key.startsWith("ratchet_state_"));

    await open(envelopes[0], receiver_vault, "item-0", without_recovery);
    await open(envelopes[1], receiver_vault, "item-1", without_recovery);

    const lost = [...snapshot_state()].filter(
      ([key]) =>
        key.startsWith("ratchet_session_opened_") ||
        key.startsWith("ratchet_delivery_log_"),
    );

    expect(lost.length).toBeGreaterThan(1);

    const state = snapshot_state();

    for (const [key] of lost) state.delete(key);
    restart(state);

    const before = kept_sessions();

    expect(before).not.toHaveLength(0);
    expect(
      await open(envelopes[1], receiver_vault, "item-2", without_recovery),
    ).toBe("approve the payment");
    expect(kept_sessions()).toEqual(before);
    expect(
      await open(envelopes[1], receiver_vault, "item-3", without_recovery),
    ).toBeNull();
    expect(kept_sessions()).toEqual(before);
  });

  async function expect_marked_second_item(
    envelope: string,
    vault: EncryptedVault,
    reshape?: Reshape,
  ) {
    const before = kept_entries();

    expect(before.length).toBeGreaterThan(1);

    for (let round = 0; round < 2; round++) {
      const text = await open(envelope, vault, "item-2", reshape);

      expect(text).toBe("approve the payment");
      expect(is_repeated_delivery("item-2")).toBe(true);
      expect(is_trusted_ratchet_plaintext(text!, "item-2")).toBe(false);
      expect(is_end_to_end_ratchet_plaintext(text!, "item-2")).toBe(false);
      expect(get_message_sender_identity("item-2")).toBe("unverified");
      expect(kept_entries()).toEqual(before);
    }
  }

  it("keeps a message clean when the same item is opened again", async () => {
    const { envelopes, receiver_vault } = await mailbox([
      "first note",
      "see you at noon",
    ]);

    await open(envelopes[0], receiver_vault, "item-0");

    const first = await open(envelopes[1], receiver_vault, "item-1");
    const confirmed = is_end_to_end_ratchet_plaintext(first!, "item-1");

    for (let round = 0; round < 3; round++) {
      const again = await open(envelopes[1], receiver_vault, "item-1");

      expect(again).toBe("see you at noon");
      expect(is_repeated_delivery("item-1")).toBe(false);
      expect(get_message_sender_identity("item-1")).not.toBe("mismatch");
    }

    h.cache_on = true;

    expect(await open(envelopes[1], receiver_vault, "item-1")).toBe(
      "see you at noon",
    );
    expect(is_repeated_delivery("item-1")).toBe(false);
    expect(is_end_to_end_ratchet_plaintext(first!, "item-1")).toBe(confirmed);
  });

  it("opens a message and keeps the delivery log when the log cannot be read", async () => {
    const { envelopes, receiver_vault } = await mailbox([
      "first note",
      "approve the payment",
    ]);

    await open(envelopes[0], receiver_vault, "item-0");

    const log = delivery_log_entries();

    expect(log).not.toHaveLength(0);
    h.delivery_log_fails = true;

    for (const item of ["item-1", "item-2", "item-1"]) {
      expect(await view(envelopes[1], receiver_vault, item)).toBe(
        "approve the payment",
      );
    }
    expect(clean(["item-1", "item-2"])).toEqual(["item-1"]);
    expect(delivery_log_entries()).toEqual(log);
  });

  function without_new_fields(state: Map<string, unknown>) {
    const earlier = new Map<string, unknown>();

    for (const [key, value] of state) {
      if (key.startsWith("ratchet_session_opened_")) continue;

      earlier.set(key, value);

      if (!key.startsWith("ratchet_state_")) continue;

      for (const session of [value].flat() as SerializedState[]) {
        delete session.reached_chains;

        for (const skipped of session.state.skipped_message_keys) {
          delete skipped.replayed;
        }
      }
    }

    return earlier;
  }

  it.each<[string, Reshape | undefined]>([
    ["with recovery data", undefined],
    ["without recovery data", without_recovery],
  ])(
    "keeps earlier cached text clean and marks a second item %s",
    async (_name, reshape) => {
      const { envelopes, receiver_vault } = await mailbox([
        "first note",
        "approve the payment",
      ]);

      h.cache_on = true;
      await open(envelopes[0], receiver_vault, "item-0", reshape);
      await open(envelopes[1], receiver_vault, "item-1", reshape);
      expect(opening_record_keys()).toHaveLength(1);
      restart(without_new_fields(snapshot_state()));
      expect(opening_record_keys()).toHaveLength(0);

      expect(await view(envelopes[1], receiver_vault, "item-1", reshape)).toBe(
        "approve the payment",
      );
      expect(clean(["item-1"])).toEqual(["item-1"]);
      expect(opening_record_keys()).toHaveLength(0);
      await expect_marked_second_item(envelopes[1], receiver_vault, reshape);
    },
  );

  function stored_sessions(state: Map<string, unknown>) {
    return [...state]
      .filter(([key]) => key.startsWith("ratchet_state_"))
      .flatMap(([, value]) => [value].flat() as SerializedState[])
      .filter((entry) => entry?.state);
  }

  it.each<[string, Reshape | undefined]>([
    ["with recovery data", undefined],
    ["without recovery data", without_recovery],
  ])(
    "opens new, read, repeated and delayed messages after an earlier version rewrote the session %s",
    async (_name, reshape) => {
      const { envelopes, receiver_vault } = await mailbox([
        "first note",
        "approve the payment",
        "delayed note",
        "later note",
        "new note",
      ]);
      const read = (index: number, item: string) =>
        view(envelopes[index], receiver_vault, item, reshape);

      await read(0, "item-first");
      await read(1, "item-read");
      await read(3, "item-later");

      const rewritten = snapshot_state();
      const sessions = stored_sessions(rewritten);

      expect(sessions.some((entry) => entry.reached_chains?.length)).toBe(true);
      expect(
        sessions.flatMap((entry) => entry.state.skipped_message_keys),
      ).toHaveLength(1);
      for (const entry of sessions) delete entry.reached_chains;

      const reopen_rewritten = () => {
        restart(rewritten);
        shown.clear();
        expect(JSON.stringify([...h.store])).not.toContain("reached_chains");
      };

      reopen_rewritten();
      expect(await read(4, "item-new")).toBe("new note");
      expect(clean(["item-new"])).toEqual(["item-new"]);
      expect(
        stored_sessions(snapshot_state()).some(
          (entry) => entry.reached_chains?.length,
        ),
      ).toBe(true);

      reopen_rewritten();
      expect(await read(1, "item-read")).toBe("approve the payment");
      expect(clean(["item-read"])).toEqual(["item-read"]);

      reopen_rewritten();
      await expect_marked_second_item(envelopes[1], receiver_vault, reshape);

      reopen_rewritten();
      expect(await read(2, "item-delayed")).toBe("delayed note");
      expect(await read(2, "item-delayed-copy")).toBe("delayed note");
      expect(is_repeated_delivery("item-delayed-copy")).toBe(true);
      expect(clean(["item-delayed", "item-delayed-copy"])).toEqual([
        "item-delayed",
      ]);
    },
  );

  const label_ranks = { refused: 0, marked: 1, normal: 2 };

  function shown_label(item: string): keyof typeof label_ranks {
    if (typeof shown.get(item) !== "string") return "refused";

    return clean([item]).length === 1 ? "normal" : "marked";
  }

  it.each<[string, Reshape | undefined]>([
    ["with recovery data", undefined],
    ["without recovery data", without_recovery],
  ])(
    "never shows a better label than an earlier version after that version rewrote the session %s",
    async (_name, reshape) => {
      const bodies = [
        "first note",
        "approve the payment",
        "delayed note",
        "later note",
        "new note",
      ];
      const { envelopes, receiver_vault } = await mailbox(bodies);
      const read = (index: number, item: string) =>
        view(envelopes[index], receiver_vault, item, reshape);

      await read(0, "item-0");
      await read(1, "item-1");
      await read(3, "item-3");

      const rewritten = snapshot_state();
      const sessions = stored_sessions(rewritten);

      expect(sessions.some((entry) => entry.reached_chains?.length)).toBe(true);
      for (const entry of sessions) delete entry.reached_chains;

      const earlier_labels: [
        number,
        string,
        keyof typeof label_ranks,
        string?,
      ][] = [
        [0, "item-0-copy", "refused"],
        [1, "item-1-copy", "marked"],
        [2, "item-2-copy", "marked", "item-2"],
        [3, "item-3-copy", "marked"],
        [4, "item-4-copy", "marked", "item-4"],
        [0, "item-0", "normal"],
        [1, "item-1", "normal"],
        [2, "item-2", "normal"],
        [3, "item-3", "normal"],
        [4, "item-4", "normal"],
      ];

      for (const [index, item, earlier, read_first] of earlier_labels) {
        restart(rewritten);
        shown.clear();
        if (read_first) await read(index, read_first);

        const text = await read(index, item);

        expect([item, text]).toEqual([
          item,
          earlier === "refused" ? null : bodies[index],
        ]);
        expect(
          label_ranks[shown_label(item)],
          `${item} is ${shown_label(item)}`,
        ).toBeLessThanOrEqual(label_ranks[earlier]);
      }
    },
  );

  it.each([
    ["cached", false],
    ["saved", true],
  ])(
    "marks a repeat again from %s text after the marks are lost",
    async (_name, real_cache) => {
      const { envelopes, receiver_vault } = await mailbox([
        "first note",
        "wire it today",
      ]);

      h.cache_on = true;
      h.real_cache = real_cache;
      await open(envelopes[0], receiver_vault, "item-0");
      await open(envelopes[1], receiver_vault, "item-1");
      await open(envelopes[1], receiver_vault, "item-2");

      expect(is_repeated_delivery("item-2")).toBe(true);

      clear_ratchet_verification_status();

      const cached = await open(envelopes[1], receiver_vault, "item-2");

      expect(cached).toBe("wire it today");
      expect(is_repeated_delivery("item-2")).toBe(true);
      expect(is_end_to_end_ratchet_plaintext(cached!, "item-2")).toBe(false);

      await open(envelopes[1], receiver_vault, "item-1");

      expect(is_repeated_delivery("item-1")).toBe(false);
    },
  );

  it("marks whichever item is opened second, whatever order they arrived in", async () => {
    const { envelopes, receiver_vault } = await mailbox([
      "first note",
      "meet at the gate",
    ]);

    await open(envelopes[0], receiver_vault, "item-0");
    await open(envelopes[1], receiver_vault, "copy");
    await open(envelopes[1], receiver_vault, "original");

    expect(is_repeated_delivery("copy")).toBe(false);
    expect(is_repeated_delivery("original")).toBe(true);
  });

  it("leaves mail this account sealed itself alone and ignores address lists", async () => {
    const { envelopes, receiver_vault, sender_vault } = await mailbox([
      "first note",
      "draft kept for later",
      "another note",
    ]);

    await open(envelopes[0], receiver_vault, "item-0");
    set_trust_own_addresses([SENDER]);
    await open(envelopes[2], receiver_vault, "listed-1");
    await open(envelopes[2], receiver_vault, "listed-2");

    expect(is_repeated_delivery("listed-2")).toBe(true);

    h.sender_key_override = sender_vault.ratchet_identity_public!;
    await view(envelopes[2], receiver_vault, "listed-3");

    expect(clean(["listed-3"])).toEqual([]);

    h.sender_key_override = receiver_vault.ratchet_identity_public!;

    expect(await open(envelopes[1], receiver_vault, "own-1")).toBe(
      "draft kept for later",
    );
    expect(await open(envelopes[1], receiver_vault, "own-2")).toBe(
      "draft kept for later",
    );
    expect(is_repeated_delivery("own-1")).toBe(false);
    expect(is_repeated_delivery("own-2")).toBe(false);
  });

  it("recognizes the message however the server respells what it does not protect", async () => {
    const { envelopes, receiver_vault } = await mailbox([
      "first note",
      "pay the invoice",
    ]);

    await open(envelopes[0], receiver_vault, "item-0");
    await open(envelopes[1], receiver_vault, "item-1");

    const spaced = (value: string) =>
      ` ${value.slice(0, 4)}\n${value.slice(4)}`;
    const reshapes: Record<string, { reshape?: Reshape; sender?: string }> = {
      plain: {},
      spaced_nonce: {
        reshape: (envelope) => {
          const entry = envelope.recipients[RECIPIENT];

          entry.nonce = spaced(entry.nonce);
          entry.ciphertext = spaced(entry.ciphertext);
        },
      },
      spaced_header_key: {
        reshape: (envelope) => {
          const entry = envelope.recipients[RECIPIENT];

          entry.header = {
            ...entry.header,
            dh_public: spaced(entry.header.dh_public),
          };
        },
      },
      reordered_header: {
        reshape: (envelope) => {
          const entry = envelope.recipients[RECIPIENT];

          entry.header = Object.fromEntries(
            [...Object.entries(entry.header), ["extra", 1]].reverse(),
          ) as typeof entry.header;
        },
      },
      renamed_recipient: {
        reshape: (envelope) => ({
          ...envelope,
          recipients: {
            "Recipient@AsterMail.org": envelope.recipients[RECIPIENT],
          },
        }),
      },
      alias_recipient: {
        reshape: (envelope) => ({
          ...envelope,
          recipients: { [ALIAS]: envelope.recipients[RECIPIENT] },
        }),
      },
      unrelated_recipient: {
        reshape: (envelope) => ({
          ...envelope,
          recipients: {
            "someone@example.org": envelope.recipients[RECIPIENT],
          },
        }),
      },
      changed_recovery: {
        reshape: (envelope) => {
          Reflect.deleteProperty(envelope.recipients[RECIPIENT], "recovery");
        },
      },
      uppercase_sender: { sender: "Sender@AsterMail.org" },
      tagged_sender: { sender: "sender+billing@astermail.org" },
      dotted_sender: { sender: "sen.der@astermail.org" },
    };
    const opened: string[] = [];

    for (const [name, { reshape, sender }] of Object.entries(reshapes)) {
      const item = `again-${name}`;
      const text = await open(
        envelopes[1],
        receiver_vault,
        item,
        reshape,
        sender,
      );

      if (text === null) continue;

      opened.push(name);
      expect(text).toBe("pay the invoice");
      expect([name, is_repeated_delivery(item)]).toEqual([name, true]);
      expect(is_end_to_end_ratchet_plaintext(text, item)).toBe(false);
    }

    expect(opened).toContain("plain");
    expect(is_repeated_delivery("item-1")).toBe(false);
  });

  it("marks a repeat whose sealed body was changed so only the recovery data opens", async () => {
    const { envelopes, receiver_vault } = await mailbox([
      "first note",
      "pay the invoice",
    ]);
    const changed_body: Reshape = (envelope) => {
      const entry = envelope.recipients[RECIPIENT];
      const bytes = Uint8Array.from(atob(entry.ciphertext), (char) =>
        char.charCodeAt(0),
      );

      bytes[0] ^= 1;
      entry.ciphertext = btoa(String.fromCharCode(...bytes));
    };

    await view(envelopes[0], receiver_vault, "item-0");
    await view(envelopes[1], receiver_vault, "item-1");
    await view(envelopes[1], receiver_vault, "item-2", changed_body);

    expect(clean(["item-1"])).toEqual(["item-1"]);
    expect(clean(["item-2"])).toEqual([]);
  });

  it("keeps recovery text unverified when its mark is evicted during the escrow lookup", async () => {
    const { envelopes, receiver_vault, sender_vault } = await mailbox([
      "first note",
      "pay the invoice",
    ]);
    const forged = await forge_lane(
      envelopes[1],
      receiver_vault,
      sender_vault,
      "pay the invoice",
    );
    const unproven_only: Reshape = (envelope) => {
      forged(envelope);
      without_ephemeral(envelope);
    };

    h.cache_on = true;
    vi.mocked(fetch_verified_from_escrow).mockRejectedValueOnce(
      Object.assign(new Error("offline"), { name: "EscrowUnavailableError" }),
    );
    await view(envelopes[1], receiver_vault, "item-1", unproven_only);
    vi.mocked(fetch_verified_from_escrow).mockClear();
    vi.mocked(set_cached_ratchet_plaintext).mockClear();
    let release = () => {};
    const held = new Promise<void>((resolve) => {
      release = resolve;
    });

    vi.mocked(fetch_verified_from_escrow).mockImplementationOnce(async () => {
      await held;

      return null;
    });

    const opening = view(envelopes[1], receiver_vault, "item-2", unproven_only);

    await vi.waitFor(() =>
      expect(fetch_verified_from_escrow).toHaveBeenCalled(),
    );
    evict_unauthenticated_marks();
    release();
    await opening;

    expect(clean(["item-2"])).toEqual([]);
    expect(
      vi.mocked(set_cached_ratchet_plaintext).mock.calls.map((call) => call[2]),
    ).toEqual([true]);

    clear_ratchet_verification_status();
    await view(envelopes[1], receiver_vault, "item-2", unproven_only);

    expect(clean(["item-2"])).toEqual([]);
  });

  it("keeps kept recovery text unverified when its mark is evicted before it is settled", async () => {
    const { envelopes, receiver_vault, sender_vault } = await mailbox([
      "first note",
      "pay the invoice",
    ]);
    const forged = await forge_lane(
      envelopes[1],
      receiver_vault,
      sender_vault,
      "pay the invoice",
    );
    const unproven_only: Reshape = (envelope) => {
      forged(envelope);
      without_ephemeral(envelope);
    };
    const unavailable = Object.assign(new Error("offline"), {
      name: "EscrowUnavailableError",
    });

    h.cache_on = true;
    vi.mocked(fetch_verified_from_escrow).mockRejectedValueOnce(unavailable);
    await view(envelopes[1], receiver_vault, "item-2", unproven_only);

    const [key, entry] = [...h.cache.entries()].find(
      ([, kept]) => kept.unauthenticated,
    )!;

    h.cache.set(key, { ...entry, sender_key: entry.sender_key ?? "kept-key" });
    h.sender_key_override = sender_identity_of(envelopes[1]);
    mark_unconfirmed_sender_plaintext(entry.plaintext, key);
    vi.mocked(set_cached_ratchet_plaintext).mockClear();
    onTestFinished(() => {
      vi.mocked(fetch_verified_from_escrow).mockImplementation(
        async () => h.escrow_verified,
      );
    });
    vi.mocked(fetch_verified_from_escrow).mockImplementation(async () => {
      evict_unauthenticated_marks();

      return null;
    });

    await view(envelopes[1], {} as EncryptedVault, "item-2", unproven_only);

    expect(clean(["item-2"])).toEqual([]);
    expect(
      vi
        .mocked(set_cached_ratchet_plaintext)
        .mock.calls.filter((call) => call[2] === false),
    ).toEqual([]);
  });

  const without_ephemeral: Reshape = (envelope) => {
    for (const entry of Object.values(envelope.recipients)) {
      Reflect.deleteProperty(entry, "ephemeral_key");
    }
  };
  const with_other_ephemeral: Reshape = (envelope) => {
    const entry = envelope.recipients[RECIPIENT];

    entry.ephemeral_key = entry.header.dh_public;
  };
  const mirrored_ephemeral: Reshape = (envelope) => {
    const entry = envelope.recipients[RECIPIENT];

    entry.ephemeral_key = other_point_form(entry.ephemeral_key!)!;
  };

  it.each([
    ["the opening key left out", without_ephemeral],
    ["another opening key", with_other_ephemeral],
  ])(
    "marks the full message after a copy with %s was opened",
    async (_, reshape) => {
      const { envelopes, receiver_vault } = await mailbox(["pay the invoice"]);

      expect(await view(envelopes[0], receiver_vault, "item-1", reshape)).toBe(
        "pay the invoice",
      );
      expect(await view(envelopes[0], receiver_vault, "item-2")).toBe(
        "pay the invoice",
      );
      expect(clean(["item-1", "item-2"])).toEqual(["item-1"]);
      expect(is_repeated_delivery("item-2")).toBe(true);
    },
  );

  it.each([
    ["the opening key left out", without_ephemeral],
    ["another opening key", with_other_ephemeral],
  ])(
    "marks a copy with %s after the full message was opened",
    async (_, reshape) => {
      const { envelopes, receiver_vault } = await mailbox(["pay the invoice"]);

      await view(envelopes[0], receiver_vault, "item-1");
      expect(await view(envelopes[0], receiver_vault, "item-2", reshape)).toBe(
        "pay the invoice",
      );
      expect(clean(["item-1", "item-2"])).toEqual(["item-1"]);
      expect(is_repeated_delivery("item-2")).toBe(true);
    },
  );

  it("marks an opening key in its other point form when signed keys are required", async () => {
    vi.stubEnv("VITE_REQUIRE_SIGNED_RATCHET_KEYS", "1");
    onTestFinished(() => {
      vi.unstubAllEnvs();
    });

    const copy_first = await mailbox(["pay the invoice"]);

    expect(
      await view(
        copy_first.envelopes[0],
        copy_first.receiver_vault,
        "item-1",
        mirrored_ephemeral,
      ),
    ).toBe("pay the invoice");
    expect(
      await view(copy_first.envelopes[0], copy_first.receiver_vault, "item-2"),
    ).toBe("pay the invoice");
    expect(clean(["item-1", "item-2"])).toEqual(["item-1"]);
    expect(is_repeated_delivery("item-2")).toBe(true);
  });

  it("marks a later copy with the other point form when signed keys are required", async () => {
    vi.stubEnv("VITE_REQUIRE_SIGNED_RATCHET_KEYS", "1");
    onTestFinished(() => {
      vi.unstubAllEnvs();
    });

    const { envelopes, receiver_vault } = await mailbox(["pay the invoice"]);

    await view(envelopes[0], receiver_vault, "item-1");
    expect(
      await view(envelopes[0], receiver_vault, "item-2", mirrored_ephemeral),
    ).toBe("pay the invoice");
    expect(clean(["item-1", "item-2"])).toEqual(["item-1"]);
    expect(is_repeated_delivery("item-2")).toBe(true);
  });

  it("opens only the first copy with the other point form by default", async () => {
    const { envelopes, receiver_vault } = await mailbox(["pay the invoice"]);

    expect(
      await view(envelopes[0], receiver_vault, "item-1", mirrored_ephemeral),
    ).toBe("pay the invoice");
    expect(await view(envelopes[0], receiver_vault, "item-2")).toBeNull();
    expect(
      await view(envelopes[0], receiver_vault, "item-3", mirrored_ephemeral),
    ).toBeNull();
    for (const item of ["item-1", "item-2", "item-3"]) {
      expect(is_repeated_delivery(item)).toBe(false);
    }
  });

  it("keeps a later copy with the other point form closed by default", async () => {
    const { envelopes, receiver_vault } = await mailbox(["pay the invoice"]);

    expect(await view(envelopes[0], receiver_vault, "item-1")).toBe(
      "pay the invoice",
    );
    expect(
      await view(envelopes[0], receiver_vault, "item-2", mirrored_ephemeral),
    ).toBeNull();
    expect(clean(["item-1"])).toEqual(["item-1"]);
    expect(is_repeated_delivery("item-2")).toBe(false);
  });

  it("shows the saved text when the key commitment of an opened item is unreadable", async () => {
    const { envelopes, receiver_vault } = await mailbox(["pay the invoice"]);
    const unreadable_commitment: Reshape = (envelope) => {
      const entry = envelope.recipients[RECIPIENT];

      entry.kc = "AA";
      entry.header.v = Math.max(entry.header.v ?? 1, 3);
    };

    h.cache_on = true;
    await view(envelopes[0], receiver_vault, "item-1");

    expect(
      await view(envelopes[0], receiver_vault, "item-1", unreadable_commitment),
    ).toBe("pay the invoice");
    expect(
      await view(envelopes[0], receiver_vault, "item-2", unreadable_commitment),
    ).toBeNull();
  });

  it("keeps the full message clean after a copy with changed bytes failed to open", async () => {
    const { envelopes, receiver_vault } = await mailbox(["pay the invoice"]);
    const changed_body: Reshape = (envelope) => {
      const entry = envelope.recipients[RECIPIENT];
      const bytes = Uint8Array.from(atob(entry.ciphertext), (char) =>
        char.charCodeAt(0),
      );

      bytes[0] ^= 1;
      entry.ciphertext = btoa(String.fromCharCode(...bytes));
    };

    expect(
      await view(envelopes[0], receiver_vault, "item-1", changed_body),
    ).toBeNull();
    await view(envelopes[0], receiver_vault, "item-2");

    expect(clean(["item-1", "item-2"])).toEqual(["item-2"]);
  });

  it("keeps one item clean when it opens by the recovery data and then in full", async () => {
    const { envelopes, receiver_vault } = await mailbox(["pay the invoice"]);

    for (const reshape of [
      without_ephemeral,
      without_ephemeral,
      undefined,
      with_other_ephemeral,
    ]) {
      await view(envelopes[0], receiver_vault, "item-1", reshape);

      expect(clean(["item-1"])).toEqual(["item-1"]);
    }
  });

  it("keeps the address and alias items clean when the second opens by the recovery data", async () => {
    set_trust_own_addresses([ALIAS]);

    const { envelopes, receiver_vault } = await mailbox(
      ["pay the invoice"],
      [RECIPIENT, ALIAS],
    );
    const items = ["to-address", "to-alias", "extra"];

    await view(envelopes[0], receiver_vault, items[0]);
    await view(envelopes[0], receiver_vault, items[1], without_ephemeral);
    await view(envelopes[0], receiver_vault, items[2], without_ephemeral);

    expect(clean(items)).toEqual(items.slice(0, 2));
  });

  it("shares first openings with a second device through the vault", async () => {
    const { envelopes, receiver_vault } = await mailbox([
      "first note",
      "send the report",
    ]);

    await open(envelopes[0], receiver_vault, "item-0");

    const second_device = snapshot_state();

    h.queued = [];
    await open(envelopes[1], receiver_vault, "item-1");

    expect(h.queued).toHaveLength(2);

    const synced_vault = {
      ...receiver_vault,
      delivery_log: merge_delivery_logs(undefined, h.queued),
    } as EncryptedVault;

    restore_state(second_device);
    clear_ratchet_verification_status();

    expect(await open(envelopes[1], synced_vault, "item-1")).toBe(
      "send the report",
    );
    expect(is_repeated_delivery("item-1")).toBe(false);

    restore_state(second_device);

    expect(await open(envelopes[1], synced_vault, "item-2")).toBe(
      "send the report",
    );
    expect(is_repeated_delivery("item-2")).toBe(true);

    restore_state(second_device);
    await open(envelopes[1], receiver_vault, "item-3");

    expect(is_repeated_delivery("item-3")).toBe(false);
  });

  it("gives one clean item per sealed copy when a message is sent to the address and an alias", async () => {
    for (const order of [
      ["to-address", "to-alias"],
      ["to-alias", "to-address"],
    ]) {
      h.store.clear();
      h.cache.clear();
      h.queued = [];
      clear_prekey_consumed_memory();
      clear_ratchet_verification_status();
      reset_contact_entry_state();
      set_trust_own_addresses([ALIAS]);

      const { envelopes, receiver_vault } = await mailbox(
        ["first note", "second note", "third note"],
        [RECIPIENT, ALIAS],
      );

      for (const index of [2, 0, 1]) {
        const items = [...order, "extra"].map((name) => `${name}-${index}`);
        const fresh = snapshot_state();

        const body = ["first note", "second note", "third note"][index];

        for (const item of items) {
          await view(envelopes[index], receiver_vault, item);
        }

        const opened_by_both = index !== 2;
        const clean_items = items.slice(0, opened_by_both ? 2 : 1);

        expect([shown.get(items[0]), shown.get(items[1])]).toEqual(
          opened_by_both ? [body, body] : [body, null],
        );
        expect(clean(items)).toEqual(clean_items);

        for (const item of [...items].reverse()) {
          await view(envelopes[index], receiver_vault, item);
        }

        expect(clean(items).every((item) => clean_items.includes(item))).toBe(
          true,
        );

        h.cache_on = true;

        for (const item of items) {
          await view(envelopes[index], receiver_vault, item);
          await view(envelopes[index], receiver_vault, item);
        }

        h.cache_on = false;

        expect(clean(items)).toEqual(clean_items);

        const synced_vault = {
          ...receiver_vault,
          delivery_log: merge_delivery_logs(undefined, h.queued),
        } as EncryptedVault;
        const here = snapshot_state();

        restore_state(fresh);
        clear_ratchet_verification_status();
        clear_prekey_consumed_memory();
        shown.clear();

        for (const item of [...items].reverse()) {
          await view(envelopes[index], synced_vault, item);
        }

        expect(clean(items).length).toBeLessThanOrEqual(2);

        if (opened_by_both) expect(clean(items)).not.toContain(items[2]);

        restore_state(here);
        clear_ratchet_verification_status();
      }
    }
  });

  it.each([
    ["to-address", "to-alias"],
    ["to-alias", "to-address"],
  ])(
    "keeps %s and %s readable and clean from the saved copies",
    async (...order) => {
      h.real_cache = true;
      set_trust_own_addresses([ALIAS]);

      const { envelopes, receiver_vault } = await mailbox(
        ["first note", "second note"],
        [RECIPIENT, ALIAS],
      );
      const read_all = async (items: string[]) => {
        for (const item of items) {
          await view(envelopes[0], receiver_vault, item);
        }

        return items.map((item) => shown.get(item));
      };
      const texts = ["first note", "first note"];

      expect(await view(envelopes[1], receiver_vault, "opener")).toBe(
        "second note",
      );

      expect(await read_all(order)).toEqual(texts);
      expect(clean(order)).toEqual(order);

      for (const round of [[...order].reverse(), order, order]) {
        clear_ratchet_verification_status();
        clear_prekey_consumed_memory();
        shown.clear();

        expect(await read_all(round)).toEqual(texts);
        expect(clean(order)).toEqual(order);
      }

      await view(envelopes[0], receiver_vault, "extra");

      expect(clean([...order, "extra"])).toEqual(order);
    },
  );

  it.each([
    ["to-address", "to-alias"],
    ["to-alias", "to-address"],
  ])(
    "opens %s and %s when each item holds only its own copy",
    async (...order) => {
      set_trust_own_addresses([ALIAS]);

      const { envelopes, receiver_vault } = await mailbox(
        ["first note", "second note"],
        [RECIPIENT, ALIAS],
      );
      const own_copy =
        (address: string): Reshape =>
        (envelope) => ({
          ...envelope,
          recipients: { [address]: envelope.recipients[address] },
        });
      const bodies = ["first note", "second note"];
      const read = (item: string, index: number) =>
        view(
          envelopes[index],
          receiver_vault,
          `${item}-${index}`,
          own_copy(item === "to-alias" ? ALIAS : RECIPIENT),
        );

      for (const index of [0, 1]) {
        const items = order.map((item) => `${item}-${index}`);

        for (const round of [order, [...order].reverse(), order]) {
          for (const item of round) {
            expect(await read(item, index)).toBe(bodies[index]);
          }

          expect(clean(items)).toEqual(items);
          clear_ratchet_verification_status();
          clear_prekey_consumed_memory();
          shown.clear();
        }
      }
    },
  );

  it("marks a second item whose other entry belongs to a different message", async () => {
    set_trust_own_addresses([ALIAS]);

    const { envelopes, receiver_vault } = await mailbox(
      ["first note", "pay the invoice", "another message"],
      [RECIPIENT, ALIAS],
    );
    const other = parse_ratchet_envelope(envelopes[2])!.recipients[ALIAS];
    const without_alias: Reshape = (envelope) => ({
      ...envelope,
      recipients: { [RECIPIENT]: envelope.recipients[RECIPIENT] },
    });
    const spliced: Reshape = (envelope) => ({
      ...envelope,
      recipients: {
        [RECIPIENT]: envelope.recipients[RECIPIENT],
        [ALIAS]: other,
      },
    });

    await open(envelopes[0], receiver_vault, "item-0");

    expect(
      await view(envelopes[1], receiver_vault, "item-1", without_alias),
    ).toBe("pay the invoice");
    expect(await view(envelopes[1], receiver_vault, "item-2", spliced)).toBe(
      "pay the invoice",
    );
    expect(is_repeated_delivery("item-1")).toBe(false);
    expect(is_repeated_delivery("item-2")).toBe(true);

    await view(envelopes[1], receiver_vault, "item-2", spliced);

    expect(is_repeated_delivery("item-2")).toBe(true);

    await view(envelopes[1], receiver_vault, "item-3");
    await view(envelopes[1], receiver_vault, "item-4");

    const items = ["item-1", "item-2", "item-3", "item-4"];

    expect(clean(items)).toContain("item-1");
    expect(clean(items)).not.toContain("item-2");
    expect(clean(items).length).toBeLessThanOrEqual(2);
  });

  it("marks a second item whose logged other entry opens to different text", async () => {
    set_trust_own_addresses([ALIAS]);

    const { envelopes, receiver_vault } = await mailbox(
      ["another message", "pay the invoice"],
      [RECIPIENT, ALIAS],
    );
    const other = parse_ratchet_envelope(envelopes[0])!.recipients[ALIAS];
    const only_address: Reshape = (envelope) => ({
      ...envelope,
      recipients: { [RECIPIENT]: envelope.recipients[RECIPIENT] },
    });
    const only_alias: Reshape = (envelope) => ({
      ...envelope,
      recipients: { [ALIAS]: other },
    });
    const spliced: Reshape = (envelope) => ({
      ...envelope,
      recipients: {
        [RECIPIENT]: envelope.recipients[RECIPIENT],
        [ALIAS]: other,
      },
    });

    await view(envelopes[0], receiver_vault, "item-0", only_address);

    expect(await view(envelopes[0], receiver_vault, "item-2", only_alias)).toBe(
      "another message",
    );
    expect(is_repeated_delivery("item-2")).toBe(false);
    expect(
      await view(envelopes[1], receiver_vault, "item-1", only_address),
    ).toBe("pay the invoice");

    h.cache_on = true;

    expect(await view(envelopes[1], receiver_vault, "item-2", spliced)).toBe(
      "pay the invoice",
    );
    expect(is_repeated_delivery("item-2")).toBe(true);
    expect(is_repeated_delivery("item-1")).toBe(false);
  });

  it("does not mark an item when the different text of its other entry is unproven", async () => {
    set_trust_own_addresses([ALIAS]);

    const { envelopes, receiver_vault } = await mailbox(
      ["another message", "pay the invoice"],
      [RECIPIENT, ALIAS],
    );
    const only =
      (address: string): Reshape =>
      (envelope) => ({
        ...envelope,
        recipients: { [address]: envelope.recipients[address] },
      });
    const envelope = parse_ratchet_envelope(envelopes[1])!;
    const own_entry = envelope.recipients[RECIPIENT];
    const alias_entry = envelope.recipients[ALIAS];

    await view(envelopes[0], receiver_vault, "item-0", only(RECIPIENT));
    await view(envelopes[0], receiver_vault, "item-0", only(ALIAS));
    await view(envelopes[1], receiver_vault, "item-2", only(ALIAS));
    await view(envelopes[1], receiver_vault, "item-1", only(RECIPIENT));

    const own_key = await delivery_key(own_entry);
    const alias_key = await delivery_key(alias_entry);
    const logged = await with_delivery_log((entries) => ({
      result: [entries.get(own_key!)?.m, entries.get(alias_key!)?.m],
      changed: [],
    }));

    expect(logged).toEqual([
      await delivery_item("item-1"),
      await delivery_item("item-2"),
    ]);

    const mark = (item: string, { header }: typeof own_entry) =>
      `${item}:${header.dh_public}:${header.message_number}`;
    const opened = h.cache.get(mark("item-1", own_entry));

    expect(opened?.sender_key).toBeTruthy();
    h.cache.set(mark("item-2", own_entry), { ...opened! });

    const attempt = vi.fn<DeliveryAttempt>(async () => {
      mark_unauthenticated_plaintext(
        "unproven text",
        mark("item-2", alias_entry),
      );

      return { plaintext: "unproven text", error: null };
    });

    expect(
      await delivered({
        plaintext: "pay the invoice",
        opening: {
          attempt,
          args: [
            RECIPIENT,
            RECIPIENT,
            SENDER,
            envelope,
            receiver_vault,
            own_entry,
            "item-2",
          ],
        },
      }),
    ).toBe("pay the invoice");
    expect(attempt).toHaveBeenCalledTimes(1);
    expect(attempt.mock.calls[0][0]).toBe(ALIAS);
    expect(is_repeated_delivery("item-2")).toBe(false);
  });

  it("marks an item whose sealed body was left out", async () => {
    const { envelopes, receiver_vault } = await mailbox(["first note"]);
    const without_body: Reshape = (envelope) => {
      envelope.recipients[RECIPIENT].ciphertext = "";
    };

    expect(await open(envelopes[0], receiver_vault, "item-1")).toBe(
      "first note",
    );

    h.cache_on = true;

    expect(await open(envelopes[0], receiver_vault, "item-1")).toBe(
      "first note",
    );
    expect(is_repeated_delivery("item-1")).toBe(false);
    expect(
      await open(envelopes[0], receiver_vault, "item-1", without_body),
    ).toBe("first note");
    expect(is_repeated_delivery("item-1")).toBe(true);
  });

  it("does not mark an item without a sealed body when its sender key is unknown", async () => {
    const { envelopes, receiver_vault } = await mailbox(["first note"]);
    const without_body: Reshape = (envelope) => {
      envelope.recipients[RECIPIENT].ciphertext = "";
    };

    await open(envelopes[0], receiver_vault, "item-1");
    h.cache_on = true;

    for (const entry of h.cache.values()) entry.sender_key = null;

    expect(
      await open(envelopes[0], receiver_vault, "item-1", without_body),
    ).toBe("first note");
    expect(is_repeated_delivery("item-1")).toBe(false);
  });

  it("looks at no more other entries than its limit and prefers this account's addresses", async () => {
    const crowd = (envelope: RatchetEnvelope): RatchetEnvelope => {
      const filler = envelope.recipients[ALIAS];
      const others = Object.fromEntries(
        Array.from({ length: MAX_PARTNER_ENTRIES + 1 }, (_, index) => [
          `guest-${index}@example.org`,
          { ...filler, nonce: btoa(`guest-nonce-${index}`) },
        ]),
      );

      return {
        ...envelope,
        recipients: {
          [RECIPIENT]: envelope.recipients[RECIPIENT],
          ...others,
          [ALIAS]: filler,
        },
      };
    };
    const { envelopes, receiver_vault } = await mailbox(
      ["first note", "second note"],
      [RECIPIENT, ALIAS],
    );

    await view(envelopes[0], receiver_vault, "unlisted-1", crowd);
    await view(envelopes[0], receiver_vault, "unlisted-2", crowd);

    expect(clean(["unlisted-1", "unlisted-2"])).toEqual(["unlisted-1"]);

    set_trust_own_addresses([ALIAS]);
    await view(envelopes[1], receiver_vault, "listed-1", crowd);
    await view(envelopes[1], receiver_vault, "listed-2", crowd);

    expect(clean(["listed-1", "listed-2"])).toHaveLength(2);
  });

  it("refuses an envelope that lists this account's address twice and marks nothing", async () => {
    const { envelopes, receiver_vault } = await mailbox(["first note"]);
    const doubled: Reshape = (envelope) => ({
      ...envelope,
      recipients: {
        [RECIPIENT]: envelope.recipients[RECIPIENT],
        "Recipient@AsterMail.org": envelope.recipients[RECIPIENT],
      },
    });

    expect(await open(envelopes[0], receiver_vault, "item-1", doubled)).toBe(
      null,
    );
    expect(is_repeated_delivery("item-1")).toBe(false);
    expect(await open(envelopes[0], receiver_vault, "item-2")).toBe(
      "first note",
    );
    expect(is_repeated_delivery("item-2")).toBe(false);
  });

  it("marks an item whose id is spelled like another message's cached text", async () => {
    const { envelopes, receiver_vault } = await mailbox(["first note"]);

    h.cache_on = true;

    expect(await open(envelopes[0], receiver_vault, "item-1")).toBe(
      "first note",
    );

    const cache_keys = [...h.cache.keys()].filter((key) =>
      key.startsWith("item-1:"),
    );
    const without_us: Reshape = (envelope) => ({
      ...envelope,
      recipients: { "someone@example.org": envelope.recipients[RECIPIENT] },
    });

    expect(cache_keys.length).toBeGreaterThan(0);

    for (const key of cache_keys) {
      const text = await open(envelopes[0], receiver_vault, key, without_us);

      expect(text === null || is_repeated_delivery(key)).toBe(true);
      expect(text !== null && is_trusted_ratchet_plaintext(text, key)).toBe(
        false,
      );
    }
  });

  it("leaves an item's own kept text unmarked when this account's entry is gone", async () => {
    const { envelopes, receiver_vault } = await mailbox(["first note"]);
    const without_us: Reshape = (envelope) => ({
      ...envelope,
      recipients: {},
    });

    h.cache_on = true;
    h.cache.set("bare-item", { plaintext: "kept text", sender_key: null });

    const text = await open(
      envelopes[0],
      receiver_vault,
      "bare-item",
      without_us,
    );

    expect(text).toBe("kept text");
    expect(is_repeated_delivery("bare-item")).toBe(false);
  });

  it("marks kept text whose item id is spelled like an entry of another item", async () => {
    const { envelopes, receiver_vault } = await mailbox(["first note"]);
    const without_us: Reshape = (envelope) => ({
      ...envelope,
      recipients: {},
    });

    h.cache_on = true;
    h.cache.set("old-item", { plaintext: "kept text", sender_key: null });
    h.cache.set("old-item:key:1", { plaintext: "kept text", sender_key: null });

    expect(
      await open(envelopes[0], receiver_vault, "old-item", without_us),
    ).toBe("kept text");
    expect(is_repeated_delivery("old-item")).toBe(false);
    expect(
      await open(envelopes[0], receiver_vault, "old-item:key:1", without_us),
    ).toBe("kept text");
    expect(is_repeated_delivery("old-item:key:1")).toBe(true);
    expect(is_trusted_ratchet_plaintext("kept text", "old-item:key:1")).toBe(
      false,
    );
  });

  it("gives no notice for old mail next to a full log and stays quick", async () => {
    const { envelopes, receiver_vault } = await mailbox(
      Array.from({ length: 12 }, (_, index) => `old note ${index}`),
    );
    const label = (prefix: string, index: number) =>
      `${prefix}${String(index).padStart(21, "0")}`;
    const full_vault = {
      ...receiver_vault,
      delivery_log: Array.from(
        { length: DELIVERY_LOG_LOCAL_LIMIT },
        (_, index) =>
          pack_delivery_entry({
            k: label("k", index),
            m: label("m", index),
            s: `s${String(index % 50).padStart(7, "0")}`,
            t: 1_790_000_000 + index,
          }),
      ),
    } as EncryptedVault;
    const plain_state = snapshot_state();
    const timed = async (vault: EncryptedVault, prefix: string) => {
      const started = performance.now();

      for (const [index, envelope] of envelopes.entries()) {
        expect(await open(envelope, vault, `${prefix}-${index}`)).toBe(
          `old note ${index}`,
        );
        await open(envelope, vault, `${prefix}-${index}`);
        expect(is_repeated_delivery(`${prefix}-${index}`)).toBe(false);
      }

      return (performance.now() - started) / (envelopes.length * 2);
    };
    const with_full_log = await timed(full_vault, "full");

    restore_state(plain_state);
    clear_prekey_consumed_memory();

    const with_empty_log = await timed(receiver_vault, "empty");

    expect(with_full_log - with_empty_log).toBeLessThan(40);
  });

  it("records several thousand first openings without a false notice", async () => {
    h.vault = make_vault((await generate_ratchet_keys())!);

    const total = 5000;
    const verdicts = new Map<string, number>();
    const claim = async (index: number, item: number) => {
      const key = await delivery_key({
        nonce: btoa(`nonce-${index}`),
        ciphertext: btoa(`ciphertext-${index}`),
      });
      const item_id = await delivery_item(`old-item-${item}`);
      const verdict = await with_delivery_log((entries) => {
        const judged = judge_delivery({
          entries,
          key: key!,
          item: item_id,
          sender: `s${String(index % 300).padStart(7, "0")}`,
          now: 1_790_000_000 + index,
          record: true,
          siblings: [],
        });

        return { result: judged.verdict, changed: judged.changed };
      });

      verdicts.set(String(verdict), (verdicts.get(String(verdict)) ?? 0) + 1);

      return verdict;
    };
    const started = performance.now();

    for (let index = 0; index < total; index++) await claim(index, index);

    const elapsed = performance.now() - started;

    expect(verdicts).toEqual(new Map([["first", total]]));

    for (let index = total - 500; index < total; index++) {
      expect(await claim(index, index)).toBe("same_item");
    }

    expect(await claim(total - 1, total + 1)).toBe("repeat");

    const stored = [...h.store.values()].find(
      (value) => Array.isArray(value) && value.length > 1000,
    );

    expect(read_delivery_log(stored).size).toBe(DELIVERY_LOG_LOCAL_LIMIT);
    expect(elapsed / total).toBeLessThan(40);
  }, 120_000);

  it("records nothing when kept text is served for changed sealed bytes", async () => {
    const { envelopes, receiver_vault } = await mailbox([
      "first note",
      "pay the invoice",
    ]);

    h.cache_on = true;
    await open(envelopes[0], receiver_vault, "item-0");
    await open(envelopes[1], receiver_vault, "item-1");

    const queued = h.queued.length;

    for (let index = 0; index < 3; index++) {
      expect(
        await open(envelopes[1], receiver_vault, "item-1", (envelope) => {
          envelope.recipients[RECIPIENT].ciphertext = btoa(`changed-${index}`);
        }),
      ).toBeNull();
    }

    expect(h.queued.length).toBe(queued);
    expect(is_repeated_delivery("item-1")).toBe(false);
  });

  it("still marks a repeat after changed sealed bytes are served for a full log of kept items", async () => {
    for (const flood of [true, false]) {
      h.store.clear();
      h.cache.clear();
      h.queued = [];
      h.queued_seen = new Set();
      reset_contact_entry_state();
      clear_ratchet_verification_status();
      clear_prekey_consumed_memory();

      let clock = 1_790_000_000_000;
      const spy = vi.spyOn(Date, "now").mockImplementation(() => clock);

      try {
        const { envelopes, receiver_vault, sender_vault } = await mailbox([
          "first note",
          "approve the payment",
        ]);

        h.cache_on = true;
        await open(envelopes[0], receiver_vault, "item-0");
        await open(envelopes[1], receiver_vault, "item-1");

        if (flood) {
          const sender = await delivery_sender_tag(
            sender_vault.ratchet_identity_public!,
          );
          const label = (prefix: string, index: number) =>
            `${prefix}${String(index).padStart(21, "0")}`;

          clock += 60_000;
          await with_delivery_log((entries) => {
            const changed = Array.from(
              { length: DELIVERY_LOG_LOCAL_LIMIT - 4 },
              (_, index) => ({
                k: label("k", index),
                m: label("m", index),
                s: sender,
                t: Math.floor(clock / 1000),
              }),
            );

            for (const entry of changed) entries.set(entry.k, entry);

            return { result: null, changed };
          });

          for (let index = 0; index < 6; index++) {
            clock += 1000;
            await open(envelopes[1], receiver_vault, "item-1", (envelope) => {
              envelope.recipients[RECIPIENT].ciphertext = btoa(
                `changed-${index}`,
              );
            });
          }
        }

        clear_ratchet_verification_status();
        clock += 1000;

        expect(await open(envelopes[1], receiver_vault, "item-2")).toBe(
          "approve the payment",
        );
        expect(is_repeated_delivery("item-2")).toBe(true);
      } finally {
        spy.mockRestore();
      }
    }
  }, 120_000);

  it("records nothing when a lane without sender proof is upgraded from escrow", async () => {
    const { envelopes, receiver_vault, sender_vault } = await mailbox([
      "pay the invoice",
    ]);

    expect(await open(envelopes[0], receiver_vault, "item-1")).toBe(
      "pay the invoice",
    );

    const recorded = h.queued.length;
    const deliveries = cached_deliveries();
    const sender_keys = [...h.cache.values()].map((entry) => entry.sender_key);

    expect(recorded).toBeGreaterThan(0);
    expect(sender_keys.every((key) => key !== null)).toBe(true);

    h.escrow_verified = "pay the invoice";

    for (let round = 0; round < 3; round++) {
      const forged = await forge_lane(
        envelopes[0],
        receiver_vault,
        sender_vault,
        `forged ${round}`,
      );

      expect(await open(envelopes[0], receiver_vault, "item-1", forged)).toBe(
        "pay the invoice",
      );
      expect(is_repeated_delivery("item-1")).toBe(false);
    }

    expect(h.queued.length).toBe(recorded);
    expect(cached_deliveries()).toEqual(deliveries);
    expect([...h.cache.values()].map((entry) => entry.sender_key)).toEqual(
      sender_keys,
    );
  });

  it("records nothing for a lane without sender proof under a new item", async () => {
    const { envelopes, receiver_vault, sender_vault } = await mailbox([
      "first note",
      "pay the invoice",
    ]);

    await open(envelopes[0], receiver_vault, "item-0");

    const recorded = h.queued.length;

    h.escrow_verified = "pay the invoice";

    const forged = await forge_lane(
      envelopes[1],
      receiver_vault,
      sender_vault,
      "forged body",
    );

    await open(envelopes[1], receiver_vault, "item-1", forged);

    expect(h.queued.length).toBe(recorded);
    expect(cached_deliveries().filter(Boolean).length).toBe(1);
  });

  it("records nothing when the text comes from the escrow fallback", async () => {
    const { envelopes, receiver_vault } = await mailbox(["pay the invoice"]);

    expect(await open(envelopes[0], receiver_vault, "item-1")).toBe(
      "pay the invoice",
    );

    const recorded = h.queued.length;
    const deliveries = cached_deliveries();

    h.escrow = {
      plaintext: "pay the invoice",
      verified: true,
      unconfirmed_sender: false,
      downgraded: false,
      account_unbound: false,
    };

    const changed = await open(
      envelopes[0],
      receiver_vault,
      "item-1",
      (envelope) => {
        const target = envelope.recipients[RECIPIENT];
        const bytes = Uint8Array.from(atob(target.ciphertext), (c) =>
          c.charCodeAt(0),
        );

        bytes[0] ^= 1;
        target.ciphertext = btoa(String.fromCharCode(...bytes));
        Reflect.deleteProperty(target, "recovery");
      },
    );

    expect(changed).toBe("pay the invoice");
    expect(is_repeated_delivery("item-1")).toBe(false);
    expect(h.queued.length).toBe(recorded);
    expect(cached_deliveries()).toEqual(deliveries);
  });

  it("keeps and shows the opened text when a forged lane arrives for the same item", async () => {
    h.real_cache = true;

    const { envelopes, receiver_vault, sender_vault } = await mailbox([
      "pay the invoice",
    ]);

    expect(await open(envelopes[0], receiver_vault, "item-1")).toBe(
      "pay the invoice",
    );

    const forged = await forge_lane(
      envelopes[0],
      receiver_vault,
      sender_vault,
      "forged body",
    );
    const replaced = await open(envelopes[0], receiver_vault, "item-1", forged);
    const reopened = await open(envelopes[0], receiver_vault, "item-1");

    for (const text of [replaced, reopened]) {
      expect(text).toBe("pay the invoice");
      expect(is_unauthenticated_plaintext(text, "item-1")).toBe(false);
    }

    expect(is_repeated_delivery("item-1")).toBe(false);
  });

  it("keeps and shows the opened text when the escrow fallback is unverified", async () => {
    h.real_cache = true;

    const { envelopes, receiver_vault } = await mailbox(["pay the invoice"]);

    expect(await open(envelopes[0], receiver_vault, "item-1")).toBe(
      "pay the invoice",
    );

    h.escrow = {
      plaintext: "forged body",
      verified: false,
      unconfirmed_sender: false,
      downgraded: false,
      account_unbound: true,
    };

    const changed = await open(
      envelopes[0],
      receiver_vault,
      "item-1",
      (envelope) => {
        const target = envelope.recipients[RECIPIENT];
        const bytes = Uint8Array.from(atob(target.ciphertext), (c) =>
          c.charCodeAt(0),
        );

        bytes[0] ^= 1;
        target.ciphertext = btoa(String.fromCharCode(...bytes));
        Reflect.deleteProperty(target, "recovery");
      },
    );

    expect(changed).toBe("pay the invoice");
    expect(is_unauthenticated_plaintext(changed, "item-1")).toBe(false);
    expect(await open(envelopes[0], receiver_vault, "item-1")).toBe(
      "pay the invoice",
    );
  });

  it("opens the sealed bytes when only unverified text was kept for the item", async () => {
    h.real_cache = true;

    const { envelopes, receiver_vault, sender_vault } = await mailbox([
      "pay the invoice",
    ]);
    const forged = await forge_lane(
      envelopes[0],
      receiver_vault,
      sender_vault,
      "forged body",
    );
    const first = await open(envelopes[0], receiver_vault, "item-1", forged);

    expect(first).toBe("forged body");
    expect(is_unauthenticated_plaintext(first, "item-1")).toBe(true);

    for (let round = 0; round < 2; round++) {
      const text = await open(envelopes[0], receiver_vault, "item-1");

      expect(text).toBe("pay the invoice");
      expect(is_unauthenticated_plaintext(text, "item-1")).toBe(false);
    }

    const again = await open(envelopes[0], receiver_vault, "item-1", forged);

    expect(again).toBe("pay the invoice");
    expect(is_unauthenticated_plaintext(again, "item-1")).toBe(false);
  });

  it("still shows kept unverified text when the sealed bytes no longer open", async () => {
    h.real_cache = true;

    const { envelopes, receiver_vault, sender_vault } = await mailbox([
      "pay the invoice",
    ]);
    const forged = await forge_lane(
      envelopes[0],
      receiver_vault,
      sender_vault,
      "lane body",
    );

    expect(await open(envelopes[0], receiver_vault, "item-1", forged)).toBe(
      "lane body",
    );

    const kept = await open(
      envelopes[0],
      receiver_vault,
      "item-1",
      (envelope) => {
        const target = envelope.recipients[RECIPIENT];
        const bytes = Uint8Array.from(atob(target.ciphertext), (c) =>
          c.charCodeAt(0),
        );

        bytes[0] ^= 1;
        target.ciphertext = btoa(String.fromCharCode(...bytes));
        Reflect.deleteProperty(target, "recovery");
      },
    );

    expect(kept).toBe("lane body");
    expect(is_unauthenticated_plaintext(kept, "item-1")).toBe(true);
  });

  function make_older_entry(from: string, to: string): void {
    for (const [name, value] of h.store) {
      const entry = value as { plaintext?: string; stored_at?: number };

      if (entry?.plaintext === from) {
        h.store.set(name, { plaintext: to, stored_at: entry.stored_at });
      }
    }
  }

  function break_sealed_bytes(envelope: RatchetEnvelope): void {
    const target = envelope.recipients[RECIPIENT];
    const bytes = Uint8Array.from(atob(target.ciphertext), (c) =>
      c.charCodeAt(0),
    );

    bytes[0] ^= 1;
    target.ciphertext = btoa(String.fromCharCode(...bytes));
    Reflect.deleteProperty(target, "recovery");
  }

  it("opens the sealed bytes when only an older entry without a sender was kept", async () => {
    h.real_cache = true;

    const { envelopes, receiver_vault, sender_vault } = await mailbox([
      "pay the invoice",
    ]);
    const forged = await forge_lane(
      envelopes[0],
      receiver_vault,
      sender_vault,
      "forged body",
    );

    await open(envelopes[0], receiver_vault, "item-1", forged);
    make_older_entry("forged body", "older body");

    for (let round = 0; round < 2; round++) {
      const text = await open(envelopes[0], receiver_vault, "item-1");

      expect(text).toBe("pay the invoice");
      expect(is_unauthenticated_plaintext(text, "item-1")).toBe(false);
    }
  });

  it("still shows an older entry without a sender when the sealed bytes no longer open", async () => {
    h.real_cache = true;

    const { envelopes, receiver_vault, sender_vault } = await mailbox([
      "pay the invoice",
    ]);
    const forged = await forge_lane(
      envelopes[0],
      receiver_vault,
      sender_vault,
      "forged body",
    );

    await open(envelopes[0], receiver_vault, "item-1", forged);
    make_older_entry("forged body", "older body");

    const kept = await open(
      envelopes[0],
      receiver_vault,
      "item-1",
      break_sealed_bytes,
    );

    expect(kept).toBe("older body");
    expect(is_unauthenticated_plaintext(kept, "item-1")).toBe(true);
  });

  it("keeps a clean opening clean when the same text was marked for another item", async () => {
    const { envelopes, receiver_vault } = await mailbox([
      "first note",
      "approve the payment",
    ]);

    expect(await open(envelopes[0], receiver_vault, "item-0")).toBe(
      "first note",
    );

    mark_unauthenticated_plaintext("approve the payment", "other-item:abc:0");

    const text = await open(envelopes[1], receiver_vault, "item-1");

    expect(text).toBe("approve the payment");
    expect(is_unauthenticated_plaintext(text, "item-1")).toBe(false);
    expect(is_end_to_end_ratchet_plaintext(text!, "item-1")).toBe(true);
    expect(get_message_sender_identity("item-1")).toBe(
      get_message_sender_identity("item-0"),
    );
    expect(
      [...h.cache.values()].some(
        (entry) => entry.plaintext === "approve the payment",
      ),
    ).toBe(true);
    expect(
      is_unauthenticated_plaintext("approve the payment", "other-item:abc:0"),
    ).toBe(true);
  });

  it("keeps the unverified mark on an escrow copy that is also flagged", async () => {
    const { envelopes, receiver_vault } = await mailbox([
      "first note",
      "pay the invoice",
    ]);

    expect(await open(envelopes[0], receiver_vault, "item-0")).toBe(
      "first note",
    );

    h.escrow = {
      plaintext: "stored body",
      verified: false,
      unconfirmed_sender: false,
      downgraded: true,
      account_unbound: false,
    };

    const text = await open(
      envelopes[1],
      receiver_vault,
      "item-1",
      (envelope) => {
        const target = envelope.recipients[RECIPIENT];
        const bytes = Uint8Array.from(atob(target.ciphertext), (c) =>
          c.charCodeAt(0),
        );

        bytes[0] ^= 1;
        target.ciphertext = btoa(String.fromCharCode(...bytes));
        Reflect.deleteProperty(target, "recovery");
      },
    );

    expect(text).toBe("stored body");
    expect(is_unauthenticated_plaintext(text, "item-1")).toBe(true);
    expect(is_end_to_end_ratchet_plaintext(text!, "item-1")).toBe(false);
    expect(get_message_sender_identity("item-1")).toBe("unverified");
  });
});

describe("the unconfirmed mark on a cached weak opening", () => {
  beforeEach(() => {
    h.vault = null;
    h.bundle = null;
    h.store.clear();
    h.cache.clear();
    h.cache_on = false;
    h.real_cache = true;
    h.history = null;
    h.sender_key_override = null;
    h.sender_key_fails = false;
    h.escrow = null;
    h.escrow_verified = null;
    localStorage.clear();
    clear_prekey_consumed_memory();
    clear_ratchet_verification_status();
    reset_contact_entry_state();
    set_trust_own_addresses([]);
  });

  async function reopen_after(change: (created_at: number) => number) {
    const { envelopes, receiver_vault, sender_vault } = await mailbox(
      ["weak note"],
      [RECIPIENT],
      { pq_kem_public_key: null },
    );
    const first = await open(envelopes[0], receiver_vault, "item-0");

    expect(first).toBe("weak note");
    expect(is_unconfirmed_sender_plaintext(first!, "item-0")).toBe(true);

    const conversation = await derive_conversation_id(RECIPIENT, SENDER);
    const session = (await load_ratchet_state(conversation))!;
    const saved = await session.serialize();

    expect(saved.state.weak_bootstrap).toBe(true);
    saved.state.peer_answered = true;
    saved.state.created_at = change(saved.state.created_at);
    await save_ratchet_state(DoubleRatchet.deserialize(saved));
    h.bundle = {
      kem_identity_key: sender_vault.ratchet_identity_public,
      signed_prekey: sender_vault.ratchet_signed_prekey_public,
      signed_prekey_signature: "",
      one_time_prekey: null,
      pq_prekey: null,
      pq_kem_public_key: sender_vault.ratchet_pq_identity_public,
    };
    h.history = {
      user_id: "sender",
      entries: [
        {
          kem_identity_key: sender_vault.ratchet_identity_public,
          first_published_at: "2026-09-04T00:00:00Z",
          last_published_at: "2026-09-04T00:00:00Z",
        },
      ],
      history_complete: true,
    };
    clear_sender_identity_authentication_cache();
    await trust_recipient_keys(
      SENDER,
      sender_vault.ratchet_identity_public!,
      null,
      null,
      false,
      true,
    );
    clear_ratchet_verification_status();

    const again = await open(envelopes[0], receiver_vault, "item-0");

    expect(again).toBe("weak note");

    return is_unconfirmed_sender_plaintext(again!, "item-0");
  }

  it("clears once the session that opened the message is answered", async () => {
    expect(await reopen_after((created_at) => created_at)).toBe(false);
  });

  it("stays when another session has replaced the one that opened it", async () => {
    expect(await reopen_after((created_at) => created_at + 1)).toBe(true);
  });
});

describe("a message opened while its opening record is unavailable", () => {
  beforeEach(() => {
    h.vault = null;
    h.bundle = null;
    h.store.clear();
    h.cache.clear();
    h.cache_on = false;
    h.real_cache = true;
    h.history = null;
    h.sender_key_override = null;
    h.sender_key_fails = false;
    h.queued = [];
    h.queued_seen = new Set();
    h.escrow = null;
    h.escrow_verified = null;
    recover();
    localStorage.clear();
    clear_held_openings();
    clear_prekey_consumed_memory();
    clear_ratchet_verification_status();
    clear_sender_identity_authentication_cache();
    reset_contact_entry_state();
    set_trust_own_addresses([]);
  });

  type Failure =
    "opening_record_fails" | "opening_writes_fail" | "sender_lookup_fails";

  const failures: [string, Failure][] = [
    ["the record cannot be read", "opening_record_fails"],
    ["the record cannot be saved", "opening_writes_fail"],
    ["the sender lookup fails", "sender_lookup_fails"],
  ];

  function recover() {
    h.opening_record_fails = false;
    h.opening_writes_fail = false;
    h.sender_lookup_fails = false;
    h.delivery_log_fails = false;
  }

  function restart() {
    restore_state(snapshot_state());
    clear_held_openings();
    clear_prekey_consumed_memory();
    clear_ratchet_verification_status();
    clear_sender_identity_authentication_cache();
  }

  function restore_sessions(state: Map<string, unknown>) {
    for (const key of [...h.store.keys()]) {
      if (key.startsWith("ratchet_state_")) h.store.delete(key);
    }
    for (const [key, value] of state) {
      if (key.startsWith("ratchet_state_")) {
        h.store.set(key, JSON.parse(JSON.stringify(value)));
      }
    }
  }

  const without_lane: Reshape = (envelope) => {
    for (const entry of Object.values(envelope.recipients)) {
      Reflect.deleteProperty(entry, "recovery");
    }
  };

  function label_of(message_id: string) {
    return {
      unauthenticated: is_unauthenticated_plaintext("second note", message_id),
      unconfirmed: is_unconfirmed_sender_plaintext("second note", message_id),
      identity: get_message_sender_identity(message_id),
    };
  }

  async function confirmed_sender(open_first = true) {
    const { envelopes, receiver_vault, sender_vault } = await mailbox([
      "first note",
      "second note",
    ]);

    h.bundle = {
      kem_identity_key: sender_vault.ratchet_identity_public,
      signed_prekey: sender_vault.ratchet_signed_prekey_public,
      signed_prekey_signature: "",
      one_time_prekey: null,
      pq_prekey: null,
      pq_kem_public_key: sender_vault.ratchet_pq_identity_public,
    };
    h.history = {
      user_id: "sender",
      entries: [
        {
          kem_identity_key: sender_vault.ratchet_identity_public,
          first_published_at: "2026-09-04T00:00:00Z",
          last_published_at: "2026-09-04T00:00:00Z",
        },
      ],
      history_complete: true,
    };
    clear_sender_identity_authentication_cache();
    await trust_recipient_keys(
      SENDER,
      sender_vault.ratchet_identity_public!,
      null,
      null,
      false,
      true,
    );

    if (open_first) {
      expect(
        await open(envelopes[0], receiver_vault, "item-0", without_lane),
      ).toBe("first note");
    }

    const read = (message_id: string, reshape = without_lane) =>
      open(envelopes[1], receiver_vault, message_id, reshape);

    return { read };
  }

  it.each(failures)(
    "gets its normal label on a later open when %s at first",
    async (_failure, failure) => {
      const { read } = await confirmed_sender();
      const before = snapshot_state();

      expect(await read("item-1")).toBe("second note");

      const settled = label_of("item-1");

      expect(settled).toMatchObject({
        unauthenticated: false,
        unconfirmed: false,
        identity: "verified",
      });
      restart();
      expect(await read("item-1")).toBe("second note");

      const normal = label_of("item-1");

      expect(normal).toMatchObject({
        unauthenticated: false,
        unconfirmed: false,
      });

      restore_state(before);
      restart();
      h[failure] = true;

      expect(await read("item-1")).toBe("second note");
      expect(label_of("item-1")).toMatchObject({
        unauthenticated: false,
        unconfirmed: true,
        identity: "unverified",
      });

      recover();
      restart();

      expect(await read("item-1")).toBe("second note");
      expect(label_of("item-1")).toEqual(settled);

      restart();

      expect(await read("item-1")).toBe("second note");
      expect(label_of("item-1")).toEqual(normal);
    },
  );

  it.each(failures)(
    "stays marked after recovery for a second item when %s",
    async (_failure, failure) => {
      const { read } = await confirmed_sender();
      const before = snapshot_state();

      expect(await read("item-1")).toBe("second note");
      restart();
      expect(await read("item-1")).toBe("second note");

      const normal = label_of("item-1");

      restore_sessions(before);
      restart();
      h[failure] = true;
      h.delivery_log_fails = true;

      expect(await read("item-2")).toBe("second note");
      expect(is_trusted_ratchet_plaintext("second note", "item-2")).toBe(false);
      expect(get_message_sender_identity("item-2")).toBe("unverified");

      recover();

      for (let opened = 0; opened < 2; opened++) {
        restart();

        expect(await read("item-2")).toBe("second note");
        expect(is_trusted_ratchet_plaintext("second note", "item-2")).toBe(
          false,
        );
        expect(label_of("item-2")).toMatchObject({
          unauthenticated: true,
          identity: "unverified",
        });
      }

      expect(await read("item-1")).toBe("second note");
      expect(label_of("item-1")).toEqual(normal);
    },
  );

  it.each(failures)(
    "corrects its escrow copy once it settles when %s at first",
    async (_failure, failure) => {
      const upload = vi.mocked(upload_to_escrow);
      const uploads = () =>
        upload.mock.calls.filter(([, text]) => text === "second note");
      const { read } = await confirmed_sender();

      upload.mockClear();
      upload.mockResolvedValue(true);
      onTestFinished(() => {
        upload.mockReset();
      });
      h[failure] = true;

      expect(await read("item-1")).toBe("second note");
      expect(uploads()).toHaveLength(1);
      expect(uploads()[0][3]).toBe(true);

      recover();
      restart();

      expect(await read("item-1")).toBe("second note");
      expect(uploads()).toHaveLength(2);
      expect(uploads()[1][0]).toBe(uploads()[0][0]);
      expect(uploads()[1][3]).toBe(false);
      expect(uploads()[1][4]).toBe(false);

      restart();

      expect(await read("item-1")).toBe("second note");
      expect(uploads()).toHaveLength(2);
    },
  );

  it.each([
    ["without saved text", false],
    ["with saved text", true],
  ])(
    "gives a message that opened only by the recovery data its normal label again %s",
    async (_name, real_cache) => {
      h.real_cache = real_cache;

      const { read } = await confirmed_sender(false);
      const only_lane: Reshape = (envelope) => {
        for (const entry of Object.values(envelope.recipients)) {
          Reflect.deleteProperty(entry, "ephemeral_key");
        }
      };
      const expect_normal_label = async (names_sender: boolean) => {
        const text = await read("item-1", only_lane);
        const { unauthenticated, unconfirmed, identity } = label_of("item-1");

        expect(text).toBe("second note");
        expect(is_repeated_delivery("item-1")).toBe(false);
        expect(is_end_to_end_ratchet_plaintext(text!, "item-1")).toBe(true);
        expect({ unauthenticated, unconfirmed }).toEqual({
          unauthenticated: false,
          unconfirmed: false,
        });
        if (names_sender) expect(identity).toBe("verified");
        expect(
          [...h.store.keys()].filter((key) => key.startsWith("ratchet_state_")),
        ).toEqual([]);
      };

      await expect_normal_label(true);
      await expect_normal_label(true);
      restart();
      await expect_normal_label(!real_cache);
      restart();
      await expect_normal_label(!real_cache);
    },
  );
});

vi.mock("@/services/api/mail", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  get_mail_item: vi.fn(async () => ({
    data: {
      encrypted_envelope: JSON.stringify(saved_item.envelope),
      envelope_nonce: "",
    },
  })),
  rewrap_mail_item_envelope: vi.fn(
    async (_id: string, data: { encrypted_envelope: string }) => {
      saved_item.envelope = JSON.parse(data.encrypted_envelope);

      return {};
    },
  ),
}));

vi.mock("@/services/crypto/mail_legacy_migration", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  open_resealed_text: vi.fn(async (sealed: { encrypted: string }) => {
    return sealed.encrypted;
  }),
  reseal_stored_envelope: vi.fn(async (data: unknown) => ({
    encrypted: JSON.stringify(data),
    nonce: "",
  })),
  safe_sha256_hex: vi.fn(async () => "hash"),
}));

describe("the saved message after it was read", () => {
  beforeEach(() => {
    h.store.clear();
    h.cache.clear();
    h.cache_on = false;
    h.real_cache = false;
    h.history = null;
    h.sender_key_override = null;
    h.sender_key_fails = false;
    h.queued = [];
    h.queued_seen = new Set();
    h.escrow = null;
    h.escrow_verified = null;
    h.opening_record_fails = false;
    h.opening_writes_fail = false;
    h.sender_lookup_fails = false;
    h.delivery_log_fails = false;
  });

  it("opens again without the session, the cache or a readable saved copy", async () => {
    const { envelopes, receiver_vault } = await mailbox(["hello"]);

    saved_item.envelope = { body: envelopes[0] };
    vi.mocked(upload_to_escrow).mockResolvedValue(true);

    expect(
      await open(saved_item.envelope.body, receiver_vault, "kept-item"),
    ).toBe("hello");
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(upload_to_escrow).toHaveBeenCalled();

    h.store.clear();
    h.cache.clear();
    h.escrow = null;
    localStorage.clear();
    clear_prekey_consumed_memory();
    clear_ratchet_verification_status();
    reset_contact_entry_state();

    const replaced = (await generate_ratchet_keys())!;
    const later_vault = {
      ...receiver_vault,
      ratchet_signed_prekey: replaced.signed_prekey_jwk,
      ratchet_signed_prekey_public: replaced.signed_prekey_public,
    };

    expect(await open(saved_item.envelope.body, later_vault, "kept-item")).toBe(
      "hello",
    );
  });
});

const saved_item = vi.hoisted(() => ({
  envelope: { body: "" },
}));
