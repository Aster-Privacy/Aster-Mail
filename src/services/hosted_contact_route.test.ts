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
  unreadable: new Set<string>(),
  fail_reads: false,
  answers: new Map<string, string>(),
  lookup_gate: null as Promise<void> | null,
  pgp_keys: new Map<string, string>(),
  queue_email: vi.fn((..._args: unknown[]) => "queued-local-id"),
  queue_email_to_server: vi.fn(async (..._args: unknown[]) => ({
    queue_id: "queued-server-id",
  })),
  post: vi.fn(),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "acct-1",
  get_current_account: async () => ({ user: { email: "me@astermail.org" } }),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "acct-1",
  get_vault_from_memory: () => null,
  is_vault_owned_by: () => true,
  get_derived_encryption_key: () => new Uint8Array(32).fill(3),
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
}));

vi.mock("@/services/crypto/secure_memory", () => ({
  zero_uint8_array: () => undefined,
  secure_clear_array: () => undefined,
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
  encrypted_get: vi.fn(async (key: string) => {
    if (h.fail_reads) throw new Error("store unavailable");

    return h.store.has(key) && !h.unreadable.has(key)
      ? JSON.parse(JSON.stringify(h.store.get(key)))
      : null;
  }),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.unreadable.delete(key);
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.unreadable.delete(key);
    h.store.delete(key);
  }),
}));

vi.mock("@/services/api/keys", () => ({
  is_internal_email: (email: string) =>
    email.trim().toLowerCase().endsWith("@astermail.org"),
  get_recipient_public_key: vi.fn(async (_username: string, email: string) => {
    await h.lookup_gate;

    const answer = h.answers.get(email) ?? "external";

    if (answer === "missing") return { code: "NOT_FOUND", status: 404 };
    if (answer === "omitted") return { data: { public_key: "key" } };

    return { data: { public_key: "key", internal: answer === "internal" } };
  }),
  discover_external_keys_batch: vi.fn(async (emails: string[]) => ({
    data: emails.map((email) => ({
      email,
      found: h.pgp_keys.has(email),
      public_key: h.pgp_keys.get(email) ?? null,
      fingerprint: null,
      source: null,
      expires_at: null,
      will_encrypt: h.pgp_keys.has(email),
      fingerprint_change: null,
    })),
  })),
  acknowledge_external_key_fingerprint_change: vi.fn(async () => ({})),
}));

vi.mock("@/services/send_queue", () => ({
  queue_email: h.queue_email,
  queue_email_to_server: h.queue_email_to_server,
}));

vi.mock("@/services/send_queue_execute", () => ({
  assert_required_encryption_keys: vi.fn(async () => undefined),
}));

vi.mock("@/services/post_quantum_consent", () => ({
  ensure_post_quantum_consent: vi.fn(async () => ({
    proceed: true,
    post_quantum_grant: undefined,
  })),
}));

vi.mock("@/services/thread_service", () => ({
  get_or_create_thread_token: vi.fn(async () => undefined),
}));

vi.mock("@/components/compose/compose_shared_core", () => ({
  get_aster_footer: vi.fn(() => ""),
  extract_inline_images: vi.fn((html: string) => ({
    processed_html: html,
    images: [],
  })),
}));

vi.mock("@/lib/html_sanitizer", () => ({
  sanitize_outgoing_html: (html: string) => html,
}));

vi.mock("@/services/api/client", () => ({
  api_client: { post: h.post, get: vi.fn(), patch: vi.fn(), delete: vi.fn() },
}));

vi.mock("@/hooks/use_mail_stats", () => ({ invalidate_mail_stats: vi.fn() }));

vi.mock("@/services/crypto/account_data_writer", () => ({
  account_data_write_key: vi.fn(async () =>
    crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, [
      "encrypt",
      "decrypt",
    ]),
  ),
}));

vi.mock("@/services/send_private_bcc", () => ({
  encrypt_with_private_bcc: vi.fn(async () => ({
    is_encrypted: true,
    encrypted_body: "sealed for the contact",
  })),
  learn_own_addresses: vi.fn(async () => 0),
  SELF_COPY_REQUIRED_CODE: "SELF_COPY_REQUIRED",
}));

vi.mock("@/services/send_queue_recipients", () => ({
  plain_text_to_html: (text: string) => text,
}));

import { create_scheduled_email } from "@/services/api/scheduled";
import {
  open_contact_as,
  reset_contact_entry_state,
  write_contact_entry,
} from "@/services/crypto/contact_entries";
import {
  check_and_pin_identity,
  check_owner_key_pin,
} from "@/services/crypto/ratchet_identity_pin";
import {
  IDENTITY_PIN_PREFIX,
  OWNER_KEY_PIN_PREFIX,
  SENDER_HISTORY_PREFIX,
  reset_storage_name_state,
} from "@/services/crypto/storage_key_names";
import {
  set_key_trust_prompt_handler,
  type KeyFingerprintChange,
} from "@/services/key_trust_consent";
import { send_forward, send_reply } from "@/services/mail_actions";
import {
  begin_recipient_classification_session,
  classify_recipients,
  clear_recipient_classification_cache,
  is_internal_recipient,
} from "@/services/recipient_classification";
import { check_scheduled_send } from "@/services/scheduled_send_gate";
import { seed_known_preferences } from "@/tests/known_preferences";

const contact = "dana@customer.example";
const tagged_contact = "dana+news@customer.example";
const stranger = "new@customer.example";
const SOON = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000);
const DENIALS: ServerAnswer[] = ["external", "omitted", "missing"];

let prompts: KeyFingerprintChange[][];

function answer_prompts(accepted: boolean): void {
  set_key_trust_prompt_handler(async (changes) => {
    prompts.push(changes);

    return accepted;
  });
}

async function server_says(email: string, answer: ServerAnswer): Promise<void> {
  h.answers.set(email, answer);
  if (answer === "missing") h.pgp_keys.delete(email);
  begin_recipient_classification_session();
}

async function write_end_to_end(): Promise<void> {
  h.pgp_keys.set(contact, "key");
  await server_says(contact, "internal");
  await check_owner_key_pin(contact, "key");
  await check_and_pin_identity(contact, btoa("identity-key-material"));
}

function make_unreadable(prefix: string): void {
  const names = [...h.store.keys()].filter((name) => name.startsWith(prefix));

  expect(names).not.toHaveLength(0);

  for (const name of names) h.unreadable.add(name);
}

function schedule_gate(recipients: string[]) {
  return check_scheduled_send(recipients, "me@astermail.org", SOON, false);
}

async function scheduled_request(recipients: string[]) {
  await create_scheduled_email(
    { identity_key: "identity-current" } as never,
    {
      to_recipients: recipients,
      cc_recipients: [],
      bcc_recipients: [],
      subject: "Plans",
      body: "see you at noon",
      scheduled_at: SOON.toISOString(),
    },
    { sender_email: "me@astermail.org" },
  );

  return h.post.mock.calls.at(-1)![1];
}

const original = {
  sender_email: contact,
  sender_name: "Dana",
  subject: "Hello",
  body: "hi",
  timestamp: new Date(0).toISOString(),
};

const callbacks = { on_complete: () => {}, on_cancel: () => {} };

function reply() {
  return send_reply({ original, message: "reply" }, callbacks, 0);
}

function forward(recipients: string[]) {
  return send_forward({ original, message: "fyi", recipients }, callbacks, 0);
}

beforeEach(() => {
  seed_known_preferences();
  h.store.clear();
  h.unreadable.clear();
  h.fail_reads = false;
  h.answers.clear();
  h.lookup_gate = null;
  h.pgp_keys.clear();
  h.queue_email.mockClear();
  h.queue_email_to_server.mockClear();
  h.post.mockReset();
  h.post.mockResolvedValue({ data: { id: "s1", success: true } });
  prompts = [];
  reset_storage_name_state();
  reset_contact_entry_state();
  clear_recipient_classification_cache();
  set_key_trust_prompt_handler(null);
});

describe("a hosted contact the server stops reporting as internal", () => {
  it.each(DENIALS)(
    "keeps its end-to-end route when the answer is %s",
    async (answer) => {
      await write_end_to_end();
      await server_says(contact, answer);
      await classify_recipients([contact]);

      expect(is_internal_recipient(contact)).toBe(true);
    },
  );

  it("keeps the route for a tagged spelling of the address", async () => {
    await write_end_to_end();
    await classify_recipients([tagged_contact]);

    expect(is_internal_recipient(tagged_contact)).toBe(true);
  });

  it("keeps the route for a contact known only by a hosted owner key", async () => {
    await server_says(contact, "internal");
    await check_owner_key_pin(contact, "key");
    await server_says(contact, "external");
    await classify_recipients([contact, tagged_contact]);

    expect(is_internal_recipient(contact)).toBe(true);
    expect(is_internal_recipient(tagged_contact)).toBe(true);
  });

  it("keeps the route for a contact known only from received mail", async () => {
    await write_contact_entry(
      SENDER_HISTORY_PREFIX,
      await open_contact_as(contact, "hosted"),
      [btoa("identity-key-material")],
    );
    await server_says(contact, "external");
    await classify_recipients([contact]);

    expect(is_internal_recipient(contact)).toBe(true);
  });

  it("keeps the route when the saved record cannot be read", async () => {
    await write_end_to_end();
    make_unreadable(IDENTITY_PIN_PREFIX);
    await server_says(contact, "external");
    await classify_recipients([contact]);

    expect(is_internal_recipient(contact)).toBe(true);
  });

  it("refuses to classify when local storage fails", async () => {
    await write_end_to_end();
    await server_says(contact, "external");
    h.fail_reads = true;

    await expect(
      classify_recipients([contact], { require_resolved: true }),
    ).rejects.toThrow(contact);
  });

  it("keeps the route when the answer flips between review and send", async () => {
    await write_end_to_end();
    answer_prompts(true);
    await expect(schedule_gate([contact])).resolves.toMatchObject({
      proceed: true,
    });
    await server_says(contact, "external");

    const request = await scheduled_request([contact]);

    expect(request.is_external).toBe(false);
    expect(request.ephemeral_key).toBeUndefined();
    expect(prompts).toHaveLength(0);
  });

  async function interrupt_lookup(interrupt: () => void) {
    let release = () => {};

    h.answers.set(contact, "internal");
    h.lookup_gate = new Promise((resolve) => {
      release = resolve;
    });

    const pending = classify_recipients([contact], { require_resolved: true });

    interrupt();
    release();

    return pending;
  }

  it("refuses a send whose lookup outlives the account it started in", async () => {
    await expect(
      interrupt_lookup(clear_recipient_classification_cache),
    ).rejects.toThrow(contact);
  });

  it("uses an answer that arrives after another compose window opens", async () => {
    await interrupt_lookup(begin_recipient_classification_session);

    expect(is_internal_recipient(contact)).toBe(true);
  });
});

describe("contacts without an end-to-end record", () => {
  it("leaves a first contact outside without a prompt", async () => {
    answer_prompts(false);

    await expect(schedule_gate([stranger])).resolves.toMatchObject({
      proceed: true,
    });
    expect(is_internal_recipient(stranger)).toBe(false);
    expect((await scheduled_request([stranger])).is_external).toBe(true);
    expect(prompts).toHaveLength(0);
  });

  it.each(["pgp@example.com", "pgp+list@example.com"])(
    "does not ask about the saved key of outside contact %s",
    async (outside) => {
      h.pgp_keys.set(outside, "key");
      answer_prompts(false);
      await classify_recipients([outside]);
      await expect(check_owner_key_pin(outside, "key")).resolves.toBe("first");
      begin_recipient_classification_session();

      await expect(forward([outside])).resolves.toMatchObject({
        success: true,
      });
      expect(is_internal_recipient(outside)).toBe(false);
      expect(prompts).toHaveLength(0);
    },
  );

  it("asks when the saved key of an outside contact cannot be read", async () => {
    await classify_recipients([stranger]);
    await check_owner_key_pin(stranger, "key");
    make_unreadable(OWNER_KEY_PIN_PREFIX);
    begin_recipient_classification_session();
    answer_prompts(false);

    await expect(schedule_gate([stranger])).resolves.toEqual({
      proceed: false,
    });
    expect(prompts).toHaveLength(1);
  });
});

describe("agreeing to send without end-to-end encryption", () => {
  beforeEach(async () => {
    await write_end_to_end();
  });

  it.each(DENIALS)(
    "refuses to schedule without a prompt handler when the answer is %s",
    async (answer) => {
      await server_says(contact, answer);

      await expect(schedule_gate([contact])).resolves.toEqual({
        proceed: false,
      });
    },
  );

  it("does not schedule when the user declines", async () => {
    await server_says(contact, "external");
    answer_prompts(false);

    await expect(schedule_gate([contact, stranger])).resolves.toEqual({
      proceed: false,
    });
    expect(prompts).toEqual([
      [expect.objectContaining({ email: contact, now_external: true })],
    ]);
    expect(is_internal_recipient(contact)).toBe(true);
  });

  it("schedules outside after the user agrees and does not ask again", async () => {
    await server_says(contact, "external");
    answer_prompts(true);

    await expect(schedule_gate([contact])).resolves.toMatchObject({
      proceed: true,
    });
    expect((await scheduled_request([contact])).is_external).toBe(true);

    begin_recipient_classification_session();
    await expect(
      schedule_gate([contact, tagged_contact]),
    ).resolves.toMatchObject({ proceed: true });
    expect(prompts).toHaveLength(1);
  });

  it("asks again once the contact was internal in between", async () => {
    await server_says(contact, "external");
    answer_prompts(true);
    await schedule_gate([contact]);

    await server_says(contact, "internal");
    await schedule_gate([contact]);
    expect(is_internal_recipient(contact)).toBe(true);
    expect(prompts).toHaveLength(1);

    await server_says(contact, "external");
    await schedule_gate([contact]);
    expect(prompts).toHaveLength(2);
  });

  it("asks once for a contact whose saved record stays unreadable", async () => {
    make_unreadable(IDENTITY_PIN_PREFIX);
    await server_says(contact, "missing");
    answer_prompts(true);

    await expect(reply()).resolves.toMatchObject({ success: true });
    begin_recipient_classification_session();
    await expect(reply()).resolves.toMatchObject({ success: true });
    expect(prompts).toHaveLength(1);
  });

  it.each([
    ["reply", reply],
    ["forward", () => forward([contact])],
    ["mixed forward", () => forward([stranger, contact])],
  ])("stops a %s when the user declines", async (_kind, send) => {
    await server_says(contact, "external");
    answer_prompts(false);

    await expect(send()).resolves.toEqual({ success: false });
    expect(h.queue_email).not.toHaveBeenCalled();
    expect(h.queue_email_to_server).not.toHaveBeenCalled();
    expect(prompts).toHaveLength(1);
  });

  it.each(DENIALS)(
    "sends a reply after one agreement when the answer is %s",
    async (answer) => {
      await server_says(contact, answer);
      answer_prompts(true);

      await expect(reply()).resolves.toMatchObject({ success: true });
      expect(h.queue_email_to_server).toHaveBeenCalledTimes(1);
      expect(h.queue_email).not.toHaveBeenCalled();
      expect(is_internal_recipient(contact)).toBe(false);
      expect(prompts).toHaveLength(1);
    },
  );
});
