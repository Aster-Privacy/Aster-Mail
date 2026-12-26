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
import { beforeEach, describe, expect, it, vi } from "vitest";

type ServerAnswer = "internal" | "external" | "omitted" | "missing";

const h = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
  answer: "internal" as string,
  vault: {
    identity_key: "identity-secret",
    ratchet_identity_key: "",
    ratchet_identity_public: "",
  },
  queue_email: vi.fn(),
  send_simple_email: vi.fn(),
  post: vi.fn(),
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "acct-1",
  get_current_account: async () => ({
    user: { id: "user-1", username: "me", email: "me@astermail.org" },
  }),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "acct-1",
  get_derived_encryption_key: () => new Uint8Array(32).fill(3),
  get_vault_from_memory: () => h.vault,
  are_storage_keys_settled: () => false,
  get_passphrase_from_memory: () => "passphrase",
  get_passphrase_bytes: () => new Uint8Array(32).fill(7),
  has_passphrase_in_memory: () => true,
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
}));

vi.mock("@/services/crypto/openpgp_loader", () => ({
  load_openpgp: async () => ({
    readKey: async ({ armoredKey }: { armoredKey: string }) => ({
      getFingerprint: () => `fp_${armoredKey}`,
    }),
  }),
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: async (key: string) => h.store.get(key) ?? null,
  encrypted_set: async (key: string, value: unknown) => {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  },
  encrypted_delete: async (key: string) => {
    h.store.delete(key);
  },
}));

vi.mock("@/services/crypto/key_manager", () => ({
  encrypt_message_multi: vi.fn(async () => "SEALED"),
}));

vi.mock("@/services/crypto/ensure_ratchet_keys", () => ({
  ensure_ratchet_keys: vi.fn(async () => undefined),
}));

vi.mock("@/services/crypto/mail_metadata", () => ({
  encrypt_mail_metadata: vi.fn(async () => ({
    encrypted_metadata: "metadata",
    metadata_nonce: "nonce",
  })),
}));

vi.mock("@/services/crypto/account_data_writer", () => ({
  account_data_write_key: vi.fn(async () =>
    crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, [
      "encrypt",
      "decrypt",
    ]),
  ),
}));

vi.mock("@/utils/email_crypto", () => ({
  build_subject_bundle: (subject: string, body: string) => `${subject} ${body}`,
  derive_own_public_key: vi.fn(async () => null),
  discover_external_recipient_keys: vi.fn(async () => ({
    recipients_with_keys: [],
  })),
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: vi.fn(async () => {
    if (h.answer === "missing") return { code: "NOT_FOUND", status: 404 };
    if (h.answer === "omitted") return { data: { public_key: "key" } };

    return { data: { public_key: "key", internal: h.answer === "internal" } };
  }),
}));

vi.mock("@/services/api/send", () => ({
  send_simple_email: h.send_simple_email,
  send_external_email: vi.fn(),
}));

vi.mock("@/services/api/client", () => ({
  api_client: { post: h.post, get: vi.fn(), patch: vi.fn(), delete: vi.fn() },
}));

vi.mock("@/services/undo_send_manager", () => ({
  undo_send_manager: { queue_email: h.queue_email },
}));

vi.mock("@/hooks/use_mail_stats", () => ({ invalidate_mail_stats: vi.fn() }));

import { create_scheduled_email } from "@/services/api/scheduled";
import { accept_external_route } from "@/services/crypto/hosted_contact_route";
import { issue_post_quantum_grant } from "@/services/crypto/post_quantum_grant";
import {
  accept_missing_recipient_key,
  check_and_pin_identity,
  check_owner_key_pin,
} from "@/services/crypto/ratchet_identity_pin";
import { reset_contact_entry_state } from "@/services/crypto/contact_entries";
import { reset_storage_name_state } from "@/services/crypto/storage_key_names";
import {
  begin_recipient_classification_session,
  classify_recipients,
  clear_recipient_classification_cache,
} from "@/services/recipient_classification";
import { queue_email_to_server } from "@/services/send_queue";
import { execute_send } from "@/services/send_queue_encryption";
import { seed_known_preferences } from "@/tests/known_preferences";

const contact = "dana@customer.example";
const secret = "see you at noon";
const DENIALS: ServerAnswer[] = ["external", "omitted", "missing"];
const READABLE_KEY_DENIALS: ServerAnswer[] = ["external", "omitted"];

const message = () => ({
  to: [contact],
  subject: "Plans",
  body: secret,
  sender_email: "me@astermail.org",
  post_quantum_grant: issue_post_quantum_grant([contact], {}),
});

async function undo_send(): Promise<void> {
  await queue_email_to_server(message(), 10);
}

async function send_at_once(): Promise<void> {
  await execute_send({
    ...message(),
    id: "queued-1",
    scheduled_time: Date.now(),
    timeout_id: 0,
    callbacks: { on_complete: () => {}, on_cancel: () => {} },
  });
}

async function schedule(): Promise<void> {
  await create_scheduled_email(
    h.vault as never,
    {
      to_recipients: [contact],
      cc_recipients: [],
      bcc_recipients: [],
      subject: "Plans",
      body: secret,
      scheduled_at: new Date(
        Date.now() + 2 * 24 * 60 * 60 * 1000,
      ).toISOString(),
    },
    {
      sender_email: "me@astermail.org",
      post_quantum_grant: issue_post_quantum_grant([contact], {}),
    },
  );
}

async function server_says(answer: ServerAnswer): Promise<void> {
  h.answer = answer;
  begin_recipient_classification_session();
}

async function know_owner_key(): Promise<void> {
  await server_says("internal");
  await classify_recipients([contact]);
  await check_owner_key_pin(contact, "key");
}

async function know_identity(): Promise<void> {
  await server_says("internal");
  await classify_recipients([contact]);
  await check_and_pin_identity(contact, btoa("identity-key-material"));
}

function scheduled_request() {
  return h.post.mock.calls.find(([path]) => path === "/mail/v1/scheduled")![1];
}

beforeEach(() => {
  h.store.clear();
  seed_known_preferences();
  h.queue_email.mockReset();
  h.queue_email.mockResolvedValue({ queue_id: "q1" });
  h.send_simple_email.mockReset();
  h.send_simple_email.mockResolvedValue({
    data: { success: true, mail_item_id: "mail-1" },
  });
  h.post.mockReset();
  h.post.mockResolvedValue({ data: { id: "s1", success: true } });
  reset_storage_name_state();
  reset_contact_entry_state();
  clear_recipient_classification_cache();
});

describe("mail to a known hosted contact the server calls external", () => {
  it.each(READABLE_KEY_DENIALS)(
    "leaves the undo-send queue sealed when the answer is %s",
    async (answer) => {
      await know_owner_key();
      await server_says(answer);
      await undo_send();

      expect(h.queue_email).toHaveBeenCalledTimes(1);

      const request = h.queue_email.mock.calls[0]![0];

      expect(request).toMatchObject({
        body: "SEALED",
        is_e2e_encrypted: true,
        hosted_recipients: [contact],
      });
      expect(JSON.stringify(request)).not.toContain(secret);
    },
  );

  it.each(READABLE_KEY_DENIALS)(
    "leaves an immediate send sealed when the answer is %s",
    async (answer) => {
      await know_owner_key();
      await server_says(answer);
      await send_at_once();

      expect(h.send_simple_email).toHaveBeenCalledTimes(1);

      const request = h.send_simple_email.mock.calls[0]![0];

      expect(request).toMatchObject({ body: "SEALED", is_e2e_encrypted: true });
      expect(JSON.stringify(request)).not.toContain(secret);
    },
  );

  it.each(READABLE_KEY_DENIALS)(
    "schedules a sealed copy without a shared key when the answer is %s",
    async (answer) => {
      await know_owner_key();
      await server_says(answer);
      await schedule();

      expect(h.post).toHaveBeenCalledTimes(1);

      const request = scheduled_request();

      expect(request.is_external).toBe(false);
      expect(request.ephemeral_key).toBeUndefined();
      expect(request.delivery).toMatchObject({
        internal_encrypted_body: "SEALED",
        hosted_recipients: [contact],
      });
      expect(JSON.stringify(request)).not.toContain(secret);
    },
  );

  it.each(DENIALS)(
    "sends nothing when the pinned session cannot be used and the answer is %s",
    async (answer) => {
      await know_identity();
      await server_says(answer);
      await undo_send();

      await expect(send_at_once()).rejects.toBeDefined();
      await expect(schedule()).rejects.toBeDefined();
      expect(h.queue_email).not.toHaveBeenCalled();
      expect(h.send_simple_email).not.toHaveBeenCalled();
      expect(h.post).not.toHaveBeenCalled();
    },
  );

  it("uses the external route on every path after the user agrees", async () => {
    await know_identity();
    await accept_external_route(contact);
    await accept_missing_recipient_key(contact);
    await server_says("external");
    await undo_send();
    await send_at_once();
    await schedule();

    expect(h.queue_email.mock.calls[0]![0].body).toContain(secret);
    expect(h.send_simple_email.mock.calls[0]![0].body).toContain(secret);
    expect(scheduled_request().ephemeral_key).toBeDefined();
  });
});
