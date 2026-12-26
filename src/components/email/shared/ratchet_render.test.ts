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
import type { DecryptedEnvelope } from "@/types/email";

import { describe, it, expect, beforeEach, vi } from "vitest";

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
  names: new Map<string, unknown>(),
  continuity: "known" as "known" | "new" | "changed",
}));

vi.mock(
  "@/services/crypto/sender_identity_authentication",
  async (import_original) => ({
    ...(await import_original<
      typeof import("@/services/crypto/sender_identity_authentication")
    >()),
    check_sender_identity_continuity: vi.fn(async () => h.continuity),
  }),
);

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_owner_id: () => null,
  get_vault_from_memory: () =>
    h.vault && {
      data_kek: btoa(String.fromCharCode(...new Uint8Array(32).fill(7))),
      bootstrap_seen: {
        v: 2,
        s: btoa(String.fromCharCode(...new Uint8Array(32).fill(3))),
        e: "",
      },
      data_kek_random: true,
      ...(h.vault as object),
    },
  get_passphrase_from_memory: () => null,
  get_passphrase_bytes: () => null,
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  has_vault_in_memory: () => h.vault !== null,
}));

vi.mock("@/services/account_manager", async (import_original) => ({
  ...(await import_original<typeof import("@/services/account_manager")>()),
  get_current_account: vi.fn(async () => ({ user: { id: "user-render" } })),
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.names),
  encrypted_get: vi.fn(async (key: string) => h.names.get(key) ?? null),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.names.set(key, value);
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.names.delete(key);
  }),
}));

vi.mock("@/services/crypto/ratchet_plaintext_cache", () => ({
  get_authenticated_ratchet_plaintext: vi.fn(async () => null),
  get_cached_ratchet_plaintext: vi.fn(async () => null),
  get_cached_ratchet_sender_key: vi.fn(async () => null),
  set_cached_ratchet_plaintext: vi.fn(async () => {}),
  read_cached_opening: vi.fn(async () => null),
  mark_cached_downgraded: vi.fn(async () => {}),
  is_cached_plaintext_foreign: vi.fn(async () => false),
}));

vi.mock("@/utils/unsubscribe_detector", () => ({
  detect_unsubscribe_info: () => undefined,
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) =>
      url.includes("prekey-bundle")
        ? { data: h.bundle }
        : { code: "NOT_FOUND" },
    ),
    put: vi.fn(async () => ({ data: { state_version: 1 } })),
    post: vi.fn(async () => ({ data: { state_version: 1 } })),
    delete: vi.fn(async () => ({})),
  },
}));

import { process_envelope_body } from "./build_email_from_envelope";

import { trust_recipient_keys } from "@/services/crypto/ratchet_identity_pin";
import { clear_sender_identity_authentication_cache } from "@/services/crypto/sender_identity_authentication";

import { reset_contact_entry_state } from "@/services/crypto/contact_entries";
import { reset_storage_name_state } from "@/services/crypto/storage_key_names";

import {
  generate_ratchet_keys,
  encrypt_for_ratchet_recipient,
  build_ratchet_envelope,
} from "@/services/crypto/ratchet_manager";
import { api_client } from "@/services/api/client";

const SENDER = "sender@astermail.org";
const RECIPIENT = "recipient@astermail.org";

function make_vault(keys: {
  identity_jwk: string;
  identity_public: string;
  signed_prekey_jwk: string;
  signed_prekey_public: string;
}): EncryptedVault {
  return {
    identity_key: "",
    signed_prekey: "",
    signed_prekey_private: "",
    recovery_codes: [],
    ratchet_identity_key: keys.identity_jwk,
    ratchet_identity_public: keys.identity_public,
    ratchet_signed_prekey: keys.signed_prekey_jwk,
    ratchet_signed_prekey_public: keys.signed_prekey_public,
  } as unknown as EncryptedVault;
}

async function build_real_internal_envelope(
  plaintext: string,
  sender_confirmed: boolean = true,
): Promise<{ envelope_json: string; receiver_vault: EncryptedVault }> {
  const sender_keys = (await generate_ratchet_keys())!;
  const receiver_keys = (await generate_ratchet_keys())!;

  const sender_vault = make_vault(sender_keys);
  const receiver_vault = make_vault(receiver_keys);

  h.bundle = {
    kem_identity_key: receiver_keys.identity_public,
    signed_prekey: receiver_keys.signed_prekey_public,
    signed_prekey_signature: "",
    one_time_prekey: null,
    pq_prekey: null,
  };

  h.vault = sender_vault;

  const recipient_data = await encrypt_for_ratchet_recipient(
    SENDER,
    RECIPIENT,
    "recipient",
    plaintext,
    sender_vault,
  );

  expect(recipient_data).not.toBeNull();
  expect(recipient_data!.header.message_number).toBe(0);

  const envelope_json = build_ratchet_envelope(
    sender_vault.ratchet_identity_public!,
    {
      [RECIPIENT]: recipient_data!,
    },
  );

  expect(envelope_json).toContain("double_ratchet_v2");

  h.names.clear();
  h.bundle = {
    kem_identity_key: sender_keys.identity_public,
    signed_prekey: sender_keys.signed_prekey_public,
    signed_prekey_signature: "",
    one_time_prekey: null,
    pq_prekey: null,
  };
  reset_storage_name_state();
  reset_contact_entry_state();

  if (sender_confirmed) {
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

  return { envelope_json, receiver_vault };
}

function envelope_with(body: string): DecryptedEnvelope {
  return {
    from: { name: "Support", email: SENDER },
    to: [{ name: "", email: RECIPIENT }],
    cc: [],
    bcc: [],
    subject: "",
    body_text: body,
    body_html: body,
  } as unknown as DecryptedEnvelope;
}

describe("internal ratchet mail rendering", () => {
  beforeEach(() => {
    h.vault = null;
    h.bundle = null;
    h.names.clear();
    clear_sender_identity_authentication_cache();
    reset_storage_name_state();
    reset_contact_entry_state();
    h.continuity = "known";
  });

  it("shows a first message from an unseen sender key as end to end encrypted with an unconfirmed sender", async () => {
    const secret = "A first message from a key this device has not seen.";
    const { envelope_json, receiver_vault } =
      await build_real_internal_envelope(secret, false);

    h.vault = receiver_vault;
    h.continuity = "new";

    const result = await process_envelope_body(
      envelope_with(envelope_json),
      RECIPIENT,
      "msg-first",
    );

    expect(result.body_text).toBe(secret);
    expect(result.e2e_verified).toBe(true);
    expect(result.e2e_sender_bound).toBe(false);
    expect(result.e2e_details_sealed).toBeFalsy();
  });

  it.each([
    ["Sealed text", ""],
    ["<p>Sealed text</p>", "Sealed text"],
  ])("renders only what was sealed in %s", async (secret, shown_html) => {
    const { envelope_json, receiver_vault } =
      await build_real_internal_envelope(secret, false);

    h.vault = receiver_vault;
    h.continuity = "new";

    const result = await process_envelope_body(
      { ...envelope_with(envelope_json), body_html: "<p>Other text</p>" },
      RECIPIENT,
      "msg-sealed-only",
    );

    expect(result.body_text).toBe(secret);
    expect(result.e2e_verified).toBe(true);
    expect(result.safe_html ?? "").toContain(shown_html);
    expect(result.safe_html ?? "").not.toContain("Other text");
  });

  it("keeps a message from a changed sender key end to end encrypted without binding the sender", async () => {
    const secret = "A message after the sender key changed.";
    const { envelope_json, receiver_vault } =
      await build_real_internal_envelope(secret, false);

    h.vault = receiver_vault;
    h.continuity = "changed";

    const result = await process_envelope_body(
      envelope_with(envelope_json),
      RECIPIENT,
      "msg-changed",
    );

    expect(result.body_text).toBe(secret);
    expect(result.e2e_verified).toBe(true);
    expect(result.e2e_sender_bound).toBe(false);
  });

  it("renders the decrypted plaintext, never the raw double_ratchet_v2 envelope (success path)", async () => {
    const secret =
      "Here is how to sign in to the browser. Use the code 481920.";
    const { envelope_json, receiver_vault } =
      await build_real_internal_envelope(secret);

    h.vault = receiver_vault;

    const result = await process_envelope_body(
      envelope_with(envelope_json),
      RECIPIENT,
      "msg-1",
    );

    // The body the UI shows must be the real plaintext.
    expect(result.body_text).toBe(secret);

    // The HTML the UI prefers (html_content) must NOT be the raw envelope.
    expect(result.safe_html ?? "").not.toContain("double_ratchet_v2");
    expect(result.safe_html ?? "").not.toContain("sender_identity_key");

    // Nothing anywhere in the rendered output may leak the envelope JSON.
    expect(JSON.stringify(result)).not.toContain("double_ratchet_v2");
    expect(result.e2e_verified).toBe(true);
    expect(result.e2e_sender_bound).toBe(true);
  });

  it("does not mark a plain server delivered body as end to end verified", async () => {
    h.vault = make_vault((await generate_ratchet_keys())!);

    const result = await process_envelope_body(
      envelope_with("<p>Hello from the server</p>"),
      RECIPIENT,
      "msg-plain",
    );

    expect(result.body_text).toBe("<p>Hello from the server</p>");
    expect(result.e2e_verified).toBe(false);
  });

  it("falls back to the undecryptable sentinel (not the raw envelope) when keys do not match (failure path)", async () => {
    const { envelope_json } = await build_real_internal_envelope("secret body");

    // A receiver whose vault keys do not match the bundle the sender used.
    const wrong_keys = (await generate_ratchet_keys())!;

    h.vault = make_vault(wrong_keys);

    const result = await process_envelope_body(
      envelope_with(envelope_json),
      RECIPIENT,
      "msg-2",
    );

    // Failure must surface the sentinel (UI turns this into "message
    // unavailable"), and must NEVER surface the raw envelope.
    expect(result.body_text).toBe("\x00ASTER_RATCHET_UNDECRYPTABLE\x00");
    expect(result.safe_html ?? "").not.toContain("double_ratchet_v2");
    expect(JSON.stringify(result)).not.toContain("double_ratchet_v2");
    expect(result.e2e_verified).toBe(false);
  });

  it("persists ratchet state to the server when decrypting a fresh-bootstrap message", async () => {
    const { envelope_json, receiver_vault } =
      await build_real_internal_envelope("a short reply");

    h.vault = receiver_vault;
    h.names.clear();
    clear_sender_identity_authentication_cache();
    reset_storage_name_state();
    reset_contact_entry_state();

    // Ignore the writes the sender made while building the envelope; we only
    // care about what the RECEIVE/decrypt path does.
    (api_client.put as ReturnType<typeof vi.fn>).mockClear();
    (api_client.post as ReturnType<typeof vi.fn>).mockClear();

    const result = await process_envelope_body(
      envelope_with(envelope_json),
      RECIPIENT,
      "msg-3",
    );

    expect(result.body_text).toBe("a short reply");

    const receive_writes =
      (api_client.put as ReturnType<typeof vi.fn>).mock.calls.length +
      (api_client.post as ReturnType<typeof vi.fn>).mock.calls.length;

    expect(receive_writes).toBeGreaterThan(0);
  });

  it("persists ratchet state to the server when SENDING a fresh-bootstrap message", async () => {
    const sender_keys = (await generate_ratchet_keys())!;
    const receiver_keys = (await generate_ratchet_keys())!;

    h.bundle = {
      kem_identity_key: receiver_keys.identity_public,
      signed_prekey: receiver_keys.signed_prekey_public,
      signed_prekey_signature: "",
      one_time_prekey: null,
      pq_prekey: null,
    };

    const sender_vault = make_vault(sender_keys);

    h.vault = sender_vault;

    (api_client.put as ReturnType<typeof vi.fn>).mockClear();
    (api_client.post as ReturnType<typeof vi.fn>).mockClear();

    const recipient_data = await encrypt_for_ratchet_recipient(
      SENDER,
      RECIPIENT,
      "recipient",
      "a brand new conversation",
      sender_vault,
    );

    expect(recipient_data).not.toBeNull();
    expect(recipient_data!.header.message_number).toBe(0);

    const send_writes =
      (api_client.put as ReturnType<typeof vi.fn>).mock.calls.length +
      (api_client.post as ReturnType<typeof vi.fn>).mock.calls.length;

    expect(send_writes).toBeGreaterThan(0);
  });
});

function server_built_envelope(body: string): DecryptedEnvelope {
  return {
    from: { name: "Support", email: SENDER },
    to: [{ name: "", email: RECIPIENT }],
    cc: [],
    bcc: [],
    subject: "",
    body_text: body,
    body_html: "",
  } as unknown as DecryptedEnvelope;
}

describe("server built recipient envelope", () => {
  beforeEach(() => {
    h.vault = null;
    h.bundle = null;
    h.names.clear();
    clear_sender_identity_authentication_cache();
    reset_storage_name_state();
    reset_contact_entry_state();
  });

  it("renders html when the server sets body_html to an empty string", async () => {
    const html = "<p>Hello there</p>";
    const { envelope_json, receiver_vault } =
      await build_real_internal_envelope(html);

    h.vault = receiver_vault;

    const result = await process_envelope_body(
      server_built_envelope(envelope_json),
      RECIPIENT,
      "msg-server-1",
    );

    expect(result.body_text).toBe(html);
    expect(result.safe_html).toBe(html);
  });
});
