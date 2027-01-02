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
import type { DecryptedCalendarEvent } from "@/types/calendar";
import type { DecryptedThreadMessage } from "@/types/thread";

import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
  held: [] as string[],
  answers: new Map<string, string>(),
  reactions: [] as Record<string, unknown>[],
  queue_email: vi.fn((email: { on_complete?: () => void }) => {
    queueMicrotask(() => email.on_complete?.());

    return "queued-local-id";
  }),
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
    return h.store.has(key)
      ? JSON.parse(JSON.stringify(h.store.get(key)))
      : null;
  }),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.store.delete(key);
  }),
}));

vi.mock("@/services/api/keys", () => ({
  is_internal_email: (email: string) =>
    email.trim().toLowerCase().endsWith("@astermail.org"),
  get_recipient_public_key: vi.fn(async (_username: string, email: string) => {
    const answer = h.answers.get(email) ?? "external";

    return { data: { public_key: "key", internal: answer === "internal" } };
  }),
  discover_external_keys_batch: vi.fn(async (emails: string[]) => ({
    data: emails.map((email) => ({
      email,
      found: false,
      public_key: null,
      fingerprint: null,
      source: null,
      expires_at: null,
      will_encrypt: false,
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

vi.mock("@/services/crypto/own_address_lookup", () => ({
  held_own_address_forms: async () => new Set(h.held),
}));

vi.mock("@/services/unconfirmed_recipient_keys", () => ({
  find_unconfirmed_recipients: async () => [],
}));

vi.mock("@/services/api/reactions", () => ({
  react_to_message: async (params: Record<string, unknown>) => {
    h.reactions.push(params);

    return { data: { success: true, own_reaction_mail_item_id: "own_1" } };
  },
  unreact_to_message: async () => ({ data: { success: true } }),
}));

vi.mock("@/hooks/use_sender_aliases", () => ({
  get_cached_sender_identity_for_address: () => undefined,
  get_cached_sender_identity_for_routing_token: () => undefined,
  is_sender_alias_cache_populated: () => true,
  ensure_sender_alias_caches: async () => {},
}));

vi.mock("@/services/send_queue_encryption", () => ({
  encrypt_for_recipients: async () => ({
    encrypted_body: "sealed",
    is_encrypted: true,
  }),
  create_sent_envelope: async () => ({
    encrypted_envelope: "sent",
    envelope_nonce: "nonce",
  }),
  check_post_quantum_status: async () => ({
    missing: [],
    downgraded: [],
    untrusted: [],
    unreadable: [],
  }),
}));

import { create_scheduled_email } from "@/services/api/scheduled";
import { send_invitations } from "@/services/calendar/invite_mail";
import { reset_contact_entry_state } from "@/services/crypto/contact_entries";
import { reset_storage_name_state } from "@/services/crypto/storage_key_names";
import {
  set_key_trust_prompt_handler,
  type KeyFingerprintChange,
} from "@/services/key_trust_consent";
import { send_forward } from "@/services/mail_actions";
import { forget_own_addresses } from "@/services/own_address_registry";
import { send_reaction } from "@/services/reaction_actions";
import {
  clear_recipient_classification_cache,
  is_internal_recipient,
} from "@/services/recipient_classification";
import { check_scheduled_send } from "@/services/scheduled_send_gate";
import { seed_known_preferences } from "@/tests/known_preferences";

const ME = "me@astermail.org";
const CATCH_ALL = "anything@own-domain.example";
const SOON = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000);
const HOST = { email: ME, display_name: "Me" };
const GUEST = {
  email: CATCH_ALL,
  display_name: null,
  response: "needs_action" as const,
  is_organizer: false,
};

let prompts: KeyFingerprintChange[][];

function answer_prompts(accepted: boolean): void {
  set_key_trust_prompt_handler(async (changes) => {
    prompts.push(changes);

    return accepted;
  });
}

function forward() {
  return send_forward(
    {
      original: {
        sender_email: "dana@customer.example",
        sender_name: "Dana",
        subject: "Hello",
        body: "hi",
        timestamp: new Date(0).toISOString(),
      },
      message: "fyi",
      recipients: [CATCH_ALL],
    },
    { on_complete: () => {}, on_cancel: () => {} },
    0,
  );
}

function invite(guests = [GUEST]) {
  const event = {
    id: "evt-1",
    calendar_id: "cal-1",
    title: "Planning",
    description: "",
    location: "",
    starts_at: "2027-03-04T09:00:00.000Z",
    ends_at: "2027-03-04T09:30:00.000Z",
    is_all_day: false,
    status: "confirmed",
    attendees: [{ ...HOST, response: "accepted", is_organizer: true }, GUEST],
    tags: [],
    reminder_minutes: null,
    color: null,
    availability: "busy",
    visibility: "default",
    event_kind: "default",
    is_completed: false,
    working_location: null,
    conference_url: "",
    guests_can_modify: false,
    guests_can_invite: true,
    guests_can_see_guests: true,
    recurrence: null,
    recurrence_exceptions: [],
    recurrence_master_id: null,
    occurrence_start: null,
    created_at: "2027-01-01T00:00:00.000Z",
    updated_at: "2027-01-01T00:00:00.000Z",
    uid: "uid-1",
    sequence: 0,
    organizer_email: ME,
  } as unknown as DecryptedCalendarEvent;

  return send_invitations({
    event,
    guests,
    method: "REQUEST",
    organizer: HOST,
    sequence: 0,
    t: (key: string) => key,
    language: "en",
  } as never);
}

function react() {
  return send_reaction(
    {
      id: "item_1",
      message_group_id: "group_1",
      item_type: "received",
      sender_name: "Me",
      sender_email: CATCH_ALL,
      subject: "Hello",
      body: "Hi",
      timestamp: new Date(0).toISOString(),
      is_read: true,
      is_starred: false,
      is_deleted: false,
      is_external: true,
      to_recipients: [{ name: "Me", email: ME }],
    } as DecryptedThreadMessage,
    "👍",
  );
}

async function schedule() {
  const gate = await check_scheduled_send([CATCH_ALL], ME, SOON, false);

  if (!gate.proceed) return gate;

  await create_scheduled_email(
    { identity_key: "identity-current" } as never,
    {
      to_recipients: [CATCH_ALL],
      cc_recipients: [],
      bcc_recipients: [],
      subject: "Plans",
      body: "see you at noon",
      scheduled_at: SOON.toISOString(),
    },
    { sender_email: ME },
  );

  return gate;
}

beforeEach(() => {
  seed_known_preferences();
  h.store.clear();
  h.held = [CATCH_ALL];
  h.answers.clear();
  h.reactions = [];
  h.queue_email.mockClear();
  h.queue_email_to_server.mockClear();
  h.post.mockReset();
  h.post.mockResolvedValue({ data: { id: "s1", success: true } });
  prompts = [];
  reset_storage_name_state();
  reset_contact_entry_state();
  forget_own_addresses();
  clear_recipient_classification_cache();
  set_key_trust_prompt_handler(null);
});

describe("an own catch-all address that is delivered outside", () => {
  it("is sent normally after one answer", async () => {
    answer_prompts(true);

    expect((await forward()).success).toBe(true);
    expect((await forward()).success).toBe(true);
    expect(prompts).toHaveLength(1);
    expect(prompts[0]).toMatchObject([
      { email: CATCH_ALL, now_external: true },
    ]);
    expect(is_internal_recipient(CATCH_ALL)).toBe(false);
  });

  it("gets an invitation after one answer", async () => {
    answer_prompts(true);

    expect(await invite()).toEqual({ sent: 1, failed: 0 });
    expect(await invite()).toEqual({ sent: 1, failed: 0 });
    expect(prompts).toHaveLength(1);
    expect(h.queue_email).toHaveBeenCalledTimes(2);
    expect(is_internal_recipient(CATCH_ALL)).toBe(false);
  });

  it("gets a scheduled message after one answer", async () => {
    answer_prompts(true);

    expect(await schedule()).toMatchObject({ proceed: true });
    expect(await schedule()).toMatchObject({ proceed: true });
    expect(prompts).toHaveLength(1);
    expect(h.post.mock.calls.at(-1)![1]).toMatchObject({ is_external: true });
    expect(h.post.mock.calls.at(-1)![1].delivery).toBeUndefined();
  });

  it("gets a reaction after one answer", async () => {
    answer_prompts(true);

    expect(await react()).toMatchObject({ success: true });
    expect(await react()).toMatchObject({ success: true });
    expect(prompts).toHaveLength(1);
    expect(h.reactions).toHaveLength(2);
    expect(is_internal_recipient(CATCH_ALL)).toBe(false);
  });

  it("needs no second answer in another kind of send", async () => {
    answer_prompts(true);

    await forward();
    expect(await invite()).toEqual({ sent: 1, failed: 0 });
    expect(await schedule()).toMatchObject({ proceed: true });
    expect(await react()).toMatchObject({ success: true });
    expect(prompts).toHaveLength(1);
  });

  it("is asked about once and doesn't stop the other guests", async () => {
    const friend = { ...GUEST, email: "dana@customer.example" };

    answer_prompts(false);

    expect(await invite([GUEST, friend])).toEqual({ sent: 1, failed: 1 });
    expect(prompts).toHaveLength(1);
    expect(h.queue_email).toHaveBeenCalledTimes(1);
    expect(h.queue_email.mock.calls[0][0]).toMatchObject({
      to: [friend.email],
    });
  });

  it("gets nothing when the answer is no", async () => {
    answer_prompts(false);

    expect((await forward()).success).toBe(false);
    expect(await invite()).toEqual({ sent: 0, failed: 1 });
    expect(await schedule()).toMatchObject({ proceed: false });
    expect(await react()).toEqual({ success: false, cancelled: true });
    expect(prompts).toHaveLength(4);
    expect(h.queue_email).not.toHaveBeenCalled();
    expect(h.queue_email_to_server).not.toHaveBeenCalled();
    expect(h.post).not.toHaveBeenCalled();
    expect(h.reactions).toEqual([]);
  });
});
