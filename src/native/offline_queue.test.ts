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
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

const hoisted = vi.hoisted(() => ({
  account_id: { value: "acct_a" as string | null },
  storage_unreadable: { value: false },
  live_account_id: { value: null as string | null },
  connected: { value: true },
  update_item_metadata: vi.fn(async () => ({ success: true })),
  execute_send: vi.fn(async (_email: unknown): Promise<void> => {}),
  execute_external_send: vi.fn(
    async (_email: unknown, _ack?: boolean): Promise<void> => {},
  ),
  queue_email_to_server: vi.fn(
    async (
      _email: unknown,
      _delay: number,
      _callbacks?: {
        on_error?: (message: string) => void;
        on_error_code?: (code: string) => void;
      },
    ): Promise<unknown> => ({ queue_id: "q1", pending_send: {} }),
  ),
  key_changes: { value: [] as unknown[] },
  can_ask: { value: true },
  ensure_post_quantum_consent: vi.fn(
    async (
      _recipients: string[],
      _sender?: string,
      _options?: unknown,
    ): Promise<{
      proceed: boolean;
      post_quantum_grant?: unknown;
      blocked_by?: string;
      message?: string;
    }> => ({ proceed: true }),
  ),
  classify_recipients: vi.fn(
    async (_emails: string[], _options?: unknown): Promise<void> => {},
  ),
  preferences: {
    value: {
      encrypt_emails: false,
      require_encryption: false,
      obscure_subject_when_encrypted: false,
    } as Record<string, boolean> | null,
  },
  vault: { value: null as unknown },
  route_accepted: { value: true },
  can_ask_route: { value: true },
  on_queue_opened: { value: null as (() => void) | null },
  on_step: { value: null as ((kind: string, text?: string) => void) | null },
  seal_version: { value: 2 },
  saved_key_address: { value: null as string | null },
  create_context: vi.fn((..._args: unknown[]) => "ctx_1"),
  save_draft: vi.fn(
    async (
      ..._args: unknown[]
    ): Promise<{
      success: boolean;
      id?: string;
      version?: number;
      held?: boolean;
    }> => ({
      success: true,
      id: "draft_1",
      version: 1,
    }),
  ),
  drop_queued_saves: vi.fn((_context_id: string): void => {}),
  get_mail_item: vi.fn(async (_id: string): Promise<unknown> => ({
    data: {
      encrypted_metadata: "meta",
      metadata_nonce: "nonce",
      metadata_version: 1,
    },
  })),
}));

vi.mock("./capacitor_bridge", () => ({
  is_native_platform: () => false,
  get_network_status: async () => ({ connected: hoisted.connected.value }),
}));

vi.mock("./haptic_feedback", () => ({
  haptic_notification: vi.fn(async () => {}),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => hoisted.account_id.value,
  accounts_storage_unreadable: () => hoisted.storage_unreadable.value,
}));

vi.mock("@/services/compose_owner", () => ({
  send_owner_refusal: (owner: string | null) =>
    owner &&
    hoisted.live_account_id.value &&
    hoisted.live_account_id.value !== owner
      ? "other_account"
      : null,
}));

vi.mock("@/services/api/auth", () => ({
  is_authenticated: () => true,
}));

vi.mock("@/services/api/mail", () => ({
  get_mail_item: hoisted.get_mail_item,
  move_mail_item: vi.fn(),
}));

vi.mock("@/services/crypto/mail_metadata", () => ({
  update_item_metadata: hoisted.update_item_metadata,
}));

vi.mock("@/services/crypto/secure_storage", () => ({
  device_encrypt: async (data: string) => {
    hoisted.on_step.value?.("seal");

    return JSON.stringify({
      v: hoisted.seal_version.value,
      n: "nonce",
      c: Buffer.from(data, "utf8").toString("base64"),
    });
  },
  device_decrypt: async (sealed: string) => {
    hoisted.on_queue_opened.value?.();
    hoisted.on_step.value?.("open", sealed);

    return Buffer.from(JSON.parse(sealed).c, "base64").toString("utf8");
  },
}));

vi.mock("@/services/send_queue_encryption", () => ({
  execute_send: hoisted.execute_send,
  execute_external_send: hoisted.execute_external_send,
}));

vi.mock("@/services/send_queue", () => ({
  queue_email_to_server: hoisted.queue_email_to_server,
}));

vi.mock("@/services/recipient_classification", () => ({
  classify_recipients: hoisted.classify_recipients,
  is_internal_recipient: (email: string) => email.endsWith("@astermail.org"),
}));

vi.mock("@/services/key_trust_consent", () => ({
  can_ask_key_trust: () => hoisted.can_ask_route.value,
  find_key_fingerprint_changes: async () => hoisted.key_changes.value,
  settle_recipient_routes: async (recipients: string[]) => {
    await hoisted.classify_recipients(recipients, { require_resolved: true });

    return hoisted.route_accepted.value;
  },
}));

vi.mock("@/services/post_quantum_consent", () => ({
  can_ask_post_quantum_consent: () => hoisted.can_ask.value,
  ensure_post_quantum_consent: hoisted.ensure_post_quantum_consent,
  describe_consent_block: (block: string) => block,
}));

vi.mock("@/services/current_identity", () => ({
  resolve_current_user: async () => ({ email: "me@astermail.org" }),
}));

vi.mock("@/services/api/preferences", () => ({
  get_cached_preferences: () => hoisted.preferences.value,
  cached_require_encryption: () =>
    hoisted.preferences.value?.require_encryption ?? null,
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  get_vault_from_memory: () => hoisted.vault.value,
}));

vi.mock("@/services/crypto/ratchet_identity_pin", () => ({
  find_saved_recipient_key: async (email: string) =>
    email === hoisted.saved_key_address.value
      ? { fingerprint: "AA", accepted_missing: false, unreadable: false }
      : null,
}));

vi.mock("@/services/crypto/encrypted_drafts", () => ({
  draft_manager: {
    create_context: hoisted.create_context,
    load_context: vi.fn(),
    save_draft: hoisted.save_draft,
    clear_context: vi.fn(),
    drop_queued_saves: hoisted.drop_queued_saves,
  },
}));

import {
  clear_queue,
  enqueue_action,
  forget_sent_file_seeds,
  get_failed_actions,
  get_queue,
  initialize_offline_queue,
  is_permanent_failure,
  process_offline_queue,
  remove_from_queue,
  resume_held_sends,
  retry_failed_actions,
} from "./offline_queue";

import { MAIL_EVENTS } from "@/hooks/mail_events";
import {
  hold_offline_queue,
  set_app_network_locked,
} from "@/services/app_lock_network_gate";
import {
  SENDING_LIMITED_EVENT,
  apply_sending_status,
  reset_sending_state,
} from "@/services/sending_state";
import {
  create_error,
  RecipientClassificationUnavailableError,
  type SendError,
} from "@/services/send_queue_types";
import { assert_expiry_keeps_encryption } from "@/services/expiring_outside_send";
import {
  compose_options_from_draft,
  has_expiry_passed,
} from "@/services/draft_send_options";
import { get_active_translations } from "@/lib/i18n/translations";

const LEGACY_KEY = "aster_offline_queue";
const SCOPED_KEY_A = "aster_offline_queue:acct_a";
const SCOPED_KEY_B = "aster_offline_queue:acct_b";

function unseal(value: string | null): unknown {
  if (!value) return [];

  return JSON.parse(
    Buffer.from(JSON.parse(value).c, "base64").toString("utf8"),
  );
}

function star_action(id: string, retry_count = 0) {
  return {
    id,
    type: "star",
    payload: { email_ids: ["mail_1"], starred: true },
    created_at: Date.now(),
    retry_count,
  };
}

describe("offline queue account scoping", () => {
  beforeEach(() => {
    localStorage.clear();
    hoisted.account_id.value = "acct_a";
    hoisted.update_item_metadata.mockClear();
    hoisted.update_item_metadata.mockResolvedValue({ success: true });
  });

  it("migrates the legacy unscoped queue to the current account key", async () => {
    localStorage.setItem(LEGACY_KEY, JSON.stringify([star_action("a1")]));

    const queue = await get_queue();

    expect(queue).toHaveLength(1);
    expect(queue[0].id).toBe("a1");
    expect(localStorage.getItem(LEGACY_KEY)).toBeNull();
    expect(unseal(localStorage.getItem(SCOPED_KEY_A))).toHaveLength(1);
  });

  it("does not read another account's queue", async () => {
    localStorage.setItem(SCOPED_KEY_B, JSON.stringify([star_action("b1")]));

    const queue = await get_queue();

    expect(queue).toHaveLength(0);
    expect(JSON.parse(localStorage.getItem(SCOPED_KEY_B) || "[]")).toHaveLength(
      1,
    );
  });

  it("falls back to the unscoped key when no account is active", async () => {
    hoisted.account_id.value = null;
    localStorage.setItem(LEGACY_KEY, JSON.stringify([star_action("l1")]));

    const queue = await get_queue();

    expect(queue).toHaveLength(1);
    expect(localStorage.getItem(LEGACY_KEY)).not.toBeNull();
  });
});

describe("offline queue storage at rest", () => {
  beforeEach(() => {
    localStorage.clear();
    hoisted.account_id.value = "acct_a";
    hoisted.connected.value = false;
  });

  afterEach(() => {
    hoisted.connected.value = true;
  });

  it("never stores queued mail content as plaintext", async () => {
    const { enqueue_action } = await import("./offline_queue");

    await enqueue_action("send_email", {
      to: ["friend@example.com"],
      subject: "private subject",
      body: "private body",
    });

    const stored = localStorage.getItem(SCOPED_KEY_A) || "";

    expect(stored).not.toContain("private subject");
    expect(stored).not.toContain("friend@example.com");
  });

  it("queues a recovered send once under its original id", async () => {
    const { enqueue_action } = await import("./offline_queue");
    const payload = {
      to: ["friend@example.com"],
      subject: "recovered",
      body: "body",
    };

    const first_id = await enqueue_action("send_email", payload, "queue_1");
    const second_id = await enqueue_action("send_email", payload, "queue_1");
    const queue = await get_queue();

    expect(first_id).toBe("queue_1");
    expect(second_id).toBe("queue_1");
    expect(queue.filter((action) => action.id === "queue_1")).toHaveLength(1);
  });

  it("reseals a plaintext queue left by an older version", async () => {
    localStorage.setItem(SCOPED_KEY_B, JSON.stringify([star_action("p1")]));
    hoisted.account_id.value = "acct_b";

    const queue = await get_queue();

    expect(queue).toHaveLength(1);
    expect(localStorage.getItem(SCOPED_KEY_B)).not.toContain("p1");
    expect(unseal(localStorage.getItem(SCOPED_KEY_B))).toHaveLength(1);
  });
});

describe("file keys of a queued outside send", () => {
  const payload = {
    to: ["friend@example.com"],
    subject: "Plans",
    body: "<p>Hello</p>",
    attachments: [{ name: "a.txt", data: "AAAA", type: "text/plain" }],
  };

  function sent_seeds(): (string | undefined)[] {
    return hoisted.execute_external_send.mock.calls.map(
      ([email]) => (email as { sent_file_seed?: string }).sent_file_seed,
    );
  }

  function store_older_send(): void {
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([
        {
          id: "older_1",
          type: "send_email",
          payload,
          created_at: Date.now(),
          retry_count: 0,
        },
      ]),
    );
  }

  beforeEach(() => {
    localStorage.clear();
    hoisted.account_id.value = "acct_a";
    hoisted.connected.value = true;
    hoisted.execute_external_send.mockReset();
    hoisted.execute_external_send.mockResolvedValue(undefined);
  });

  afterEach(() => {
    hoisted.connected.value = true;
    hoisted.execute_external_send.mockReset();
    hoisted.execute_external_send.mockResolvedValue(undefined);
  });

  it("stay the same for each attempt and go away after the send", async () => {
    store_older_send();
    hoisted.execute_external_send.mockRejectedValueOnce(new Error("offline"));

    await process_offline_queue();
    await process_offline_queue();

    const [first, second] = sent_seeds();

    expect(atob(first!)).toHaveLength(32);
    expect(second).toBe(first);
    expect(await get_queue()).toHaveLength(0);
    expect(JSON.stringify(unseal(localStorage.getItem(SCOPED_KEY_A)))).toBe(
      "[]",
    );
  });

  it("are saved before the first attempt", async () => {
    store_older_send();

    let stored_seed: unknown;

    hoisted.execute_external_send.mockImplementationOnce(async () => {
      const [action] = unseal(localStorage.getItem(SCOPED_KEY_A)) as {
        payload: { sent_file_seed?: string };
      }[];

      stored_seed = action.payload.sent_file_seed;
    });

    await process_offline_queue();

    expect(stored_seed).toEqual(expect.any(String));
    expect(stored_seed).toBe(sent_seeds()[0]);
  });

  it("differ between messages and stay sealed in storage", async () => {
    hoisted.connected.value = false;
    await enqueue_action("send_email", payload);
    await enqueue_action("send_email", payload);

    const seeds = (await get_queue()).map(
      (action) => (action.payload as { sent_file_seed: string }).sent_file_seed,
    );

    expect(new Set(seeds).size).toBe(2);
    for (const seed of seeds) {
      expect(atob(seed)).toHaveLength(32);
      expect(localStorage.getItem(SCOPED_KEY_A)).not.toContain(seed);
    }
  });

  it("still sends when they cannot be saved", async () => {
    store_older_send();
    await get_queue();

    const set_item = vi
      .spyOn(localStorage, "setItem")
      .mockImplementationOnce(() => {
        throw new Error("storage full");
      });

    await process_offline_queue();
    set_item.mockRestore();

    expect(hoisted.execute_external_send).toHaveBeenCalledTimes(1);
    expect(await get_queue()).toHaveLength(0);
  });

  it("are removed from waiting and failed messages at sign-out", async () => {
    hoisted.connected.value = false;
    await enqueue_action("send_email", payload, "waiting_1");
    localStorage.setItem(
      "aster_offline_failed_queue:acct_a",
      localStorage.getItem(SCOPED_KEY_A)!,
    );
    localStorage.setItem(SCOPED_KEY_B, localStorage.getItem(SCOPED_KEY_A)!);

    await forget_sent_file_seeds("acct_a");

    for (const actions of [await get_queue(), await get_failed_actions()]) {
      expect(actions.map((action) => action.payload)).toEqual([payload]);
    }
    expect(
      JSON.stringify(unseal(localStorage.getItem(SCOPED_KEY_B))),
    ).toContain("sent_file_seed");
  });
});

describe("offline queue replay events", () => {
  let mail_changed_events: number;
  let stats_stale_events: number;
  let failure_events: number;

  const on_mail_changed = () => {
    mail_changed_events++;
  };
  const on_stats_stale = () => {
    stats_stale_events++;
  };
  const on_failure = () => {
    failure_events++;
  };

  beforeEach(() => {
    localStorage.clear();
    hoisted.account_id.value = "acct_a";
    hoisted.update_item_metadata.mockClear();
    hoisted.update_item_metadata.mockResolvedValue({ success: true });
    mail_changed_events = 0;
    stats_stale_events = 0;
    failure_events = 0;
    window.addEventListener(MAIL_EVENTS.MAIL_CHANGED, on_mail_changed);
    window.addEventListener(MAIL_EVENTS.MAIL_STATS_STALE, on_stats_stale);
    window.addEventListener("offline-queue-failure", on_failure);
  });

  afterEach(() => {
    window.removeEventListener(MAIL_EVENTS.MAIL_CHANGED, on_mail_changed);
    window.removeEventListener(MAIL_EVENTS.MAIL_STATS_STALE, on_stats_stale);
    window.removeEventListener("offline-queue-failure", on_failure);
  });

  it("emits MAIL_CHANGED and MAIL_STATS_STALE after a successful replay", async () => {
    localStorage.setItem(SCOPED_KEY_A, JSON.stringify([star_action("a1")]));

    await process_offline_queue();

    expect(hoisted.update_item_metadata).toHaveBeenCalledTimes(1);
    expect(mail_changed_events).toBe(1);
    expect(stats_stale_events).toBe(1);
    expect(await get_queue()).toHaveLength(0);
  });

  it("emits MAIL_CHANGED when an action is dropped after max retries", async () => {
    hoisted.update_item_metadata.mockResolvedValue({ success: false });
    localStorage.setItem(SCOPED_KEY_A, JSON.stringify([star_action("a1", 2)]));

    await process_offline_queue();

    expect(mail_changed_events).toBe(1);
    expect(stats_stale_events).toBe(0);
    expect(failure_events).toBe(1);
    expect(await get_queue()).toHaveLength(0);
  });

  it("replays an action that was parked in the failed store", async () => {
    hoisted.update_item_metadata.mockResolvedValue({ success: false });
    localStorage.setItem(SCOPED_KEY_A, JSON.stringify([star_action("a1", 2)]));

    await process_offline_queue();

    expect(await get_failed_actions()).toHaveLength(1);

    hoisted.update_item_metadata.mockResolvedValue({ success: true });

    await retry_failed_actions();
    await vi.waitFor(async () => {
      expect(await get_queue()).toHaveLength(0);
    });

    expect(await get_failed_actions()).toHaveLength(0);
    expect(hoisted.update_item_metadata).toHaveBeenCalledTimes(2);
  });

  it("emits nothing when the queue is empty", async () => {
    await process_offline_queue();

    expect(mail_changed_events).toBe(0);
    expect(stats_stale_events).toBe(0);
  });
});

describe("offline queue account changes during a replay", () => {
  function send_action(id: string, payload: Record<string, unknown>) {
    return {
      id,
      type: "send_email",
      payload: { subject: "Hello", body: "<p>Hello</p>", ...payload },
      created_at: Date.now(),
      retry_count: 0,
    };
  }

  beforeEach(() => {
    localStorage.clear();
    hoisted.account_id.value = "acct_a";
    hoisted.live_account_id.value = null;
    hoisted.update_item_metadata.mockReset();
    hoisted.update_item_metadata.mockResolvedValue({ success: true });
    hoisted.execute_send.mockReset();
    hoisted.execute_send.mockResolvedValue(undefined);
    hoisted.execute_external_send.mockReset();
    hoisted.execute_external_send.mockResolvedValue(undefined);
    hoisted.queue_email_to_server.mockClear();
    hoisted.classify_recipients.mockReset();
    hoisted.classify_recipients.mockResolvedValue(undefined);
    hoisted.ensure_post_quantum_consent.mockReset();
    hoisted.ensure_post_quantum_consent.mockResolvedValue({ proceed: true });
  });

  afterEach(() => {
    hoisted.account_id.value = "acct_a";
    hoisted.live_account_id.value = null;
    hoisted.classify_recipients.mockReset();
    hoisted.classify_recipients.mockResolvedValue(undefined);
  });

  it("stops at the change and leaves the rest of the queue untouched", async () => {
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([star_action("a1"), star_action("a2")]),
    );
    hoisted.update_item_metadata.mockImplementationOnce(async () => {
      hoisted.account_id.value = "acct_b";

      return { success: true };
    });

    await process_offline_queue();

    expect(hoisted.update_item_metadata).toHaveBeenCalledTimes(1);
    expect(unseal(localStorage.getItem(SCOPED_KEY_A))).toMatchObject([
      { id: "a2", retry_count: 0 },
    ]);
    expect(await get_queue()).toHaveLength(0);
    expect(await get_failed_actions()).toHaveLength(0);
  });

  it("stops when the session already belongs to another account", async () => {
    hoisted.live_account_id.value = "acct_b";
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([send_action("a1", { to: ["friend@astermail.org"] })]),
    );

    await process_offline_queue();

    expect(hoisted.execute_send).not.toHaveBeenCalled();
    expect(await get_queue()).toMatchObject([{ id: "a1", retry_count: 0 }]);
  });

  it("does not send when the account changes while a message is prepared", async () => {
    for (const to of [
      ["friend@astermail.org"],
      ["friend@example.com"],
      ["friend@astermail.org", "friend@example.com"],
    ]) {
      hoisted.account_id.value = "acct_a";
      localStorage.setItem(
        SCOPED_KEY_A,
        JSON.stringify([send_action("a1", { to })]),
      );
      hoisted.classify_recipients.mockImplementationOnce(async () => {
        hoisted.account_id.value = "acct_b";
      });

      await process_offline_queue();

      expect(hoisted.execute_send).not.toHaveBeenCalled();
      expect(hoisted.execute_external_send).not.toHaveBeenCalled();
      expect(hoisted.queue_email_to_server).not.toHaveBeenCalled();
      expect(unseal(localStorage.getItem(SCOPED_KEY_A))).toMatchObject([
        { id: "a1", retry_count: 0 },
      ]);

      hoisted.account_id.value = "acct_a";
      expect(await get_failed_actions()).toHaveLength(0);
    }
  });

  it("does not count a failure caused by the change against the message", async () => {
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([
        {
          ...send_action("a1", { to: ["friend@astermail.org"] }),
          retry_count: 2,
        },
      ]),
    );
    hoisted.execute_send.mockImplementationOnce(async () => {
      hoisted.account_id.value = "acct_b";
      throw new Error("rejected");
    });

    await process_offline_queue();

    hoisted.account_id.value = "acct_a";

    const queue = await get_queue();

    expect(queue).toHaveLength(1);
    expect(queue[0].retry_count).toBe(2);
    expect(queue[0].last_error).toBeUndefined();
    expect(await get_failed_actions()).toHaveLength(0);
  });

  it("removes a delivered message from the queue it came from", async () => {
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([send_action("a1", { to: ["friend@astermail.org"] })]),
    );
    hoisted.execute_send.mockImplementationOnce(async () => {
      hoisted.account_id.value = "acct_b";
    });

    await process_offline_queue();

    hoisted.account_id.value = "acct_a";
    await process_offline_queue();

    expect(hoisted.execute_send).toHaveBeenCalledTimes(1);
    expect(await get_queue()).toHaveLength(0);
  });

  it("continues with the queue of the account that is now active", async () => {
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([star_action("a1"), star_action("a2")]),
    );
    localStorage.setItem(SCOPED_KEY_B, JSON.stringify([star_action("b1")]));
    hoisted.update_item_metadata.mockImplementationOnce(async () => {
      hoisted.account_id.value = "acct_b";

      return { success: true };
    });

    await process_offline_queue();

    expect(hoisted.update_item_metadata).toHaveBeenCalledTimes(2);
    expect(await get_queue()).toHaveLength(0);
    expect(unseal(localStorage.getItem(SCOPED_KEY_A))).toMatchObject([
      { id: "a2", retry_count: 0 },
    ]);
  });

  it("passes the queue owner to every kind of send", async () => {
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([
        send_action("a1", { to: ["friend@astermail.org"] }),
        send_action("a2", { to: ["friend@example.com"] }),
        send_action("a3", {
          to: ["friend@astermail.org", "friend@example.com"],
        }),
      ]),
    );

    await process_offline_queue();

    for (const send of [
      hoisted.execute_send,
      hoisted.execute_external_send,
      hoisted.queue_email_to_server,
    ]) {
      expect(send).toHaveBeenCalledTimes(1);
      expect(send.mock.calls[0][0]).toMatchObject({
        owner_account_id: "acct_a",
      });
    }
  });
});

describe("offline queue web replay triggers", () => {
  beforeEach(() => {
    localStorage.clear();
    hoisted.account_id.value = "acct_a";
    hoisted.update_item_metadata.mockClear();
    hoisted.update_item_metadata.mockResolvedValue({ success: true });
  });

  it("drains the queue when the browser comes back online", async () => {
    await initialize_offline_queue();

    localStorage.setItem(SCOPED_KEY_A, JSON.stringify([star_action("w1")]));

    window.dispatchEvent(new Event("online"));
    await vi.waitFor(async () => {
      expect(await get_queue()).toHaveLength(0);
    });
  });
});

function send_action(id: string, retry_count = 0) {
  return {
    id,
    type: "send_email",
    payload: {
      to: ["friend@astermail.org"],
      subject: "Hello",
      body: "<p>Hello</p>",
      expires_at: "2030-01-01T00:00:00Z",
    },
    created_at: Date.now(),
    retry_count,
  };
}

function http_error(status: number): Error & { status: number } {
  return Object.assign(new Error(`status ${status}`), { status });
}

describe("offline queue permanent failures", () => {
  beforeEach(() => {
    localStorage.clear();
    hoisted.account_id.value = "acct_a";
    hoisted.execute_send.mockReset();
    hoisted.execute_send.mockResolvedValue(undefined);
    hoisted.update_item_metadata.mockClear();
    hoisted.update_item_metadata.mockResolvedValue({ success: true });
  });

  it("classifies client errors as permanent except 401, 408, 409 and 429", () => {
    expect(is_permanent_failure(http_error(400))).toBe(true);
    expect(is_permanent_failure(http_error(403))).toBe(true);
    expect(is_permanent_failure(http_error(404))).toBe(true);
    expect(is_permanent_failure(http_error(413))).toBe(true);
    expect(is_permanent_failure(http_error(422))).toBe(true);
    expect(is_permanent_failure(http_error(401))).toBe(false);
    expect(is_permanent_failure(http_error(408))).toBe(false);
    expect(is_permanent_failure(http_error(409))).toBe(false);
    expect(is_permanent_failure(http_error(429))).toBe(false);
    expect(is_permanent_failure(http_error(500))).toBe(false);
    expect(is_permanent_failure(new Error("offline"))).toBe(false);
    expect(is_permanent_failure(null)).toBe(false);
  });

  it("moves a send rejected with 403 to failed on the first attempt", async () => {
    hoisted.execute_send.mockRejectedValue(http_error(403));
    localStorage.setItem(SCOPED_KEY_A, JSON.stringify([send_action("s1")]));

    await process_offline_queue();

    expect(hoisted.execute_send).toHaveBeenCalledTimes(1);
    expect(await get_queue()).toHaveLength(0);
    const failed = await get_failed_actions();

    expect(failed).toHaveLength(1);
    expect(failed[0].retry_count).toBe(1);
  });

  it("moves a send rejected with 400 to failed on the first attempt", async () => {
    hoisted.execute_send.mockRejectedValue(http_error(400));
    localStorage.setItem(SCOPED_KEY_A, JSON.stringify([send_action("s2")]));

    await process_offline_queue();

    expect(await get_queue()).toHaveLength(0);
    expect(await get_failed_actions()).toHaveLength(1);
  });

  it("keeps a send rejected with 429 in the queue for another attempt", async () => {
    hoisted.execute_send.mockRejectedValue(http_error(429));
    localStorage.setItem(SCOPED_KEY_A, JSON.stringify([send_action("s3")]));

    await process_offline_queue();

    const queue = await get_queue();

    expect(queue).toHaveLength(1);
    expect(queue[0].retry_count).toBe(1);
    expect(await get_failed_actions()).toHaveLength(0);
  });

  it("keeps a send rejected with 408 in the queue for another attempt", async () => {
    hoisted.execute_send.mockRejectedValue(http_error(408));
    localStorage.setItem(SCOPED_KEY_A, JSON.stringify([send_action("s4")]));

    await process_offline_queue();

    expect(await get_queue()).toHaveLength(1);
    expect(await get_failed_actions()).toHaveLength(0);
  });

  it("keeps a send that failed with a server error in the queue", async () => {
    hoisted.execute_send.mockRejectedValue(http_error(503));
    localStorage.setItem(SCOPED_KEY_A, JSON.stringify([send_action("s5")]));

    await process_offline_queue();

    expect(await get_queue()).toHaveLength(1);
    expect(await get_failed_actions()).toHaveLength(0);
  });

  it("moves a star action to failed when the message no longer exists", async () => {
    hoisted.get_mail_item.mockResolvedValueOnce({
      error: "Not found",
      code: "NOT_FOUND",
      status: 404,
    });
    localStorage.setItem(SCOPED_KEY_A, JSON.stringify([star_action("m1")]));

    await process_offline_queue();

    expect(hoisted.update_item_metadata).not.toHaveBeenCalled();
    expect(await get_queue()).toHaveLength(0);
    expect(await get_failed_actions()).toHaveLength(1);
  });
});

describe("offline queue replay gates", () => {
  function send_payload(payload: Record<string, unknown>) {
    return {
      id: "g1",
      type: "send_email",
      payload: { subject: "Hello", body: "<p>Hello</p>", ...payload },
      created_at: Date.now(),
      retry_count: 0,
    };
  }

  beforeEach(() => {
    localStorage.clear();
    hoisted.account_id.value = "acct_a";
    hoisted.execute_send.mockReset();
    hoisted.execute_send.mockResolvedValue(undefined);
    hoisted.execute_external_send.mockReset();
    hoisted.execute_external_send.mockResolvedValue(undefined);
    hoisted.queue_email_to_server.mockClear();
    hoisted.classify_recipients.mockReset();
    hoisted.classify_recipients.mockResolvedValue(undefined);
    hoisted.key_changes.value = [];
    hoisted.route_accepted.value = true;
    hoisted.can_ask_route.value = true;
    hoisted.on_queue_opened.value = null;
    hoisted.can_ask.value = true;
    hoisted.ensure_post_quantum_consent.mockReset();
    hoisted.ensure_post_quantum_consent.mockResolvedValue({ proceed: true });
    hoisted.preferences.value = {
      encrypt_emails: false,
      require_encryption: false,
      obscure_subject_when_encrypted: false,
    };
  });

  it("never replays a password-protected message as plain mail", async () => {
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([
        send_payload({
          to: ["friend@example.com"],
          expiry_password: "correct horse battery staple",
          secure_external: true,
        }),
      ]),
    );

    await process_offline_queue();

    expect(hoisted.execute_send).not.toHaveBeenCalled();
    expect(hoisted.execute_external_send).not.toHaveBeenCalled();
    expect(await get_queue()).toHaveLength(0);
    expect(await get_failed_actions()).toHaveLength(1);
  });

  it("sends mixed Aster and outside recipients through the server queue", async () => {
    hoisted.preferences.value = {
      encrypt_emails: true,
      require_encryption: false,
      obscure_subject_when_encrypted: false,
    };
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([
        send_payload({
          to: ["friend@astermail.org"],
          cc: ["friend@example.com"],
        }),
      ]),
    );

    await process_offline_queue();

    expect(hoisted.execute_send).not.toHaveBeenCalled();
    expect(hoisted.execute_external_send).not.toHaveBeenCalled();
    expect(hoisted.queue_email_to_server).toHaveBeenCalledTimes(1);
    const [sent, delay] = hoisted.queue_email_to_server.mock.calls[0] as [
      Record<string, unknown>,
      number,
    ];

    expect(delay).toBe(1);
    expect(sent.post_quantum_grant).toBeUndefined();
    expect(sent.client_send_id).toBe("g1");
    expect(sent.to).toEqual(["friend@astermail.org"]);
    expect(sent.cc).toEqual(["friend@example.com"]);
    expect(sent.encryption_options).toEqual({
      auto_discover_keys: true,
      encrypt_emails: true,
      require_encryption: false,
      obscure_subject: false,
    });
    expect(await get_queue()).toHaveLength(0);
    expect(await get_failed_actions()).toHaveLength(0);
  });

  it("fails a mixed send for good when the server queue rejects it", async () => {
    hoisted.queue_email_to_server.mockImplementationOnce(
      async (_email, _delay, callbacks) => {
        callbacks?.on_error?.("rejected");

        return null;
      },
    );
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([
        send_payload({
          to: ["friend@astermail.org", "friend@example.com"],
        }),
      ]),
    );

    await process_offline_queue();

    expect(hoisted.queue_email_to_server).toHaveBeenCalledTimes(1);
    expect(await get_queue()).toHaveLength(0);
    const failed = await get_failed_actions();

    expect(failed).toHaveLength(1);
    expect(failed[0].retry_count).toBe(1);
  });

  it("refuses a mixed send when an outside key changed", async () => {
    hoisted.key_changes.value = [{ email: "friend@example.com" }];
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([
        send_payload({
          to: ["friend@astermail.org", "friend@example.com"],
        }),
      ]),
    );

    await process_offline_queue();

    expect(hoisted.queue_email_to_server).not.toHaveBeenCalled();
    expect(await get_failed_actions()).toHaveLength(1);
  });

  it("keeps a mixed send queued while preferences are unavailable", async () => {
    hoisted.preferences.value = null;
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([
        send_payload({
          to: ["friend@astermail.org", "friend@example.com"],
        }),
      ]),
    );

    await process_offline_queue();

    expect(hoisted.queue_email_to_server).not.toHaveBeenCalled();
    expect(await get_queue()).toHaveLength(1);
  });

  it("keeps a send queued when recipients cannot be classified", async () => {
    hoisted.classify_recipients.mockRejectedValue(
      new RecipientClassificationUnavailableError("unresolved", [
        "friend@example.com",
      ]),
    );
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([send_payload({ to: ["friend@example.com"] })]),
    );

    await process_offline_queue();

    expect(hoisted.classify_recipients).toHaveBeenCalledWith(
      ["friend@example.com"],
      { require_resolved: true },
    );
    expect(hoisted.execute_send).not.toHaveBeenCalled();
    expect(hoisted.execute_external_send).not.toHaveBeenCalled();
    expect(hoisted.queue_email_to_server).not.toHaveBeenCalled();

    const queue = await get_queue();

    expect(queue).toHaveLength(1);
    expect(queue[0].retry_count).toBe(1);
    expect(queue[0].payload).toMatchObject({ subject: "Hello" });
    expect(await get_failed_actions()).toHaveLength(0);
  });

  it("parks an unclassifiable send in the failed store instead of dropping it", async () => {
    hoisted.classify_recipients.mockRejectedValue(
      new RecipientClassificationUnavailableError("unresolved", [
        "friend@example.com",
      ]),
    );
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([
        { ...send_payload({ to: ["friend@example.com"] }), retry_count: 2 },
      ]),
    );

    await process_offline_queue();

    expect(hoisted.execute_send).not.toHaveBeenCalled();
    expect(await get_queue()).toHaveLength(0);

    const failed = await get_failed_actions();

    expect(failed).toHaveLength(1);
    expect(failed[0].payload).toMatchObject({ subject: "Hello" });
  });

  it("holds a send whose recipient key needs a confirmation", async () => {
    hoisted.execute_send.mockRejectedValue({
      code: "encryption_failed",
      message: "recipient key needs a confirmation",
    });
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([send_payload({ to: ["friend@astermail.org"] })]),
    );

    await process_offline_queue();
    await process_offline_queue();

    expect(await get_queue()).toHaveLength(1);
    expect(await get_failed_actions()).toHaveLength(0);

    await process_offline_queue();

    expect(await get_queue()).toHaveLength(0);
    expect((await get_failed_actions())[0].payload).toMatchObject({
      to: ["friend@astermail.org"],
      body: "<p>Hello</p>",
    });

    hoisted.execute_send.mockResolvedValue(undefined);
    await retry_failed_actions();
    await vi.waitFor(async () => {
      expect(await get_queue()).toHaveLength(0);
    });

    expect(await get_failed_actions()).toHaveLength(0);
    expect(hoisted.execute_send).toHaveBeenLastCalledWith(
      expect.objectContaining({ to: ["friend@astermail.org"] }),
    );
  });

  it("never sends a password-protected mixed message", async () => {
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([
        send_payload({
          to: ["friend@astermail.org", "friend@example.com"],
          expiry_password: "correct horse battery staple",
          secure_external: true,
        }),
      ]),
    );

    await process_offline_queue();

    expect(hoisted.queue_email_to_server).not.toHaveBeenCalled();
    expect(await get_failed_actions()).toHaveLength(1);
  });

  it("refuses an outside recipient whose key changed", async () => {
    hoisted.key_changes.value = [{ email: "friend@example.com" }];
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([send_payload({ to: ["friend@example.com"] })]),
    );

    await process_offline_queue();

    expect(hoisted.execute_external_send).not.toHaveBeenCalled();
    expect(await get_failed_actions()).toHaveLength(1);
  });

  it("sends outside mail through the external path with required encryption", async () => {
    hoisted.preferences.value = {
      encrypt_emails: false,
      require_encryption: true,
      obscure_subject_when_encrypted: true,
    };
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([send_payload({ to: ["friend@example.com"] })]),
    );

    await process_offline_queue();

    expect(hoisted.execute_send).not.toHaveBeenCalled();
    expect(hoisted.execute_external_send).toHaveBeenCalledTimes(1);
    const sent = hoisted.execute_external_send.mock.calls[0][0] as {
      encryption_options: Record<string, boolean>;
    };

    expect(sent.encryption_options).toEqual({
      auto_discover_keys: true,
      encrypt_emails: false,
      require_encryption: true,
      obscure_subject: true,
    });
    expect(await get_queue()).toHaveLength(0);
  });

  it("lists only the locked recipients that are still outside", async () => {
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([
        send_payload({
          to: ["friend@astermail.org", "dave@example.com"],
          pgp_recipients: ["friend@astermail.org", "dave@example.com"],
        }),
      ]),
    );

    await process_offline_queue();

    expect(hoisted.queue_email_to_server).toHaveBeenCalledTimes(1);
    expect(
      (
        hoisted.queue_email_to_server.mock.calls[0][0] as {
          pgp_recipients?: string[];
        }
      ).pgp_recipients,
    ).toEqual(["dave@example.com"]);
    expect(await get_queue()).toHaveLength(0);
  });

  it("keeps a refused locked message in the failed list after the last attempt", async () => {
    hoisted.execute_external_send.mockRejectedValue(new Error("no key"));
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([
        send_payload({
          to: ["dave@example.com"],
          pgp_recipients: ["dave@example.com"],
        }),
      ]),
    );

    for (let attempt = 0; attempt < 6; attempt++) {
      await process_offline_queue();
    }

    const failed = await get_failed_actions();

    expect(hoisted.execute_external_send).toHaveBeenCalledTimes(3);
    expect(await get_queue()).toHaveLength(0);
    expect(failed).toHaveLength(1);
    expect(failed[0].payload).toMatchObject({
      to: ["dave@example.com"],
      body: "<p>Hello</p>",
      pgp_recipients: ["dave@example.com"],
    });
  });

  it("sends a message queued before locks were recorded", async () => {
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([send_payload({ to: ["dave@example.com"] })]),
    );

    await process_offline_queue();

    expect(hoisted.execute_external_send).toHaveBeenCalledTimes(1);
    expect(
      (
        hoisted.execute_external_send.mock.calls[0][0] as {
          pgp_recipients?: string[];
        }
      ).pgp_recipients,
    ).toBeUndefined();
    expect(await get_queue()).toHaveLength(0);
  });

  it("refuses an expiring outside message under required encryption", async () => {
    for (const to of [
      ["friend@example.com"],
      ["friend@astermail.org", "friend@example.com"],
    ]) {
      localStorage.clear();
      hoisted.preferences.value = {
        encrypt_emails: true,
        require_encryption: true,
        obscure_subject_when_encrypted: false,
      };
      localStorage.setItem(
        SCOPED_KEY_A,
        JSON.stringify([
          send_payload({ to, expires_at: "2030-01-01T00:00:00.000Z" }),
        ]),
      );

      await process_offline_queue();
      await process_offline_queue();
      await process_offline_queue();

      expect(hoisted.execute_external_send).not.toHaveBeenCalled();
      expect(hoisted.queue_email_to_server).not.toHaveBeenCalled();
      expect(await get_queue()).toHaveLength(0);
      expect(await get_failed_actions()).toHaveLength(1);
    }
  });

  it("still sends an expiring outside message without required encryption", async () => {
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([
        send_payload({
          to: ["friend@example.com"],
          expires_at: "2030-01-01T00:00:00.000Z",
        }),
      ]),
    );

    await process_offline_queue();

    expect(hoisted.execute_external_send).toHaveBeenCalledTimes(1);
    expect(await get_failed_actions()).toHaveLength(0);
  });

  it("keeps outside mail queued while preferences are unavailable", async () => {
    hoisted.preferences.value = null;
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([send_payload({ to: ["friend@example.com"] })]),
    );

    await process_offline_queue();

    expect(hoisted.execute_external_send).not.toHaveBeenCalled();
    expect(await get_queue()).toHaveLength(1);
  });

  it("keeps outside mail queued until Require encryption is known", async () => {
    hoisted.preferences.value = {
      encrypt_emails: false,
      obscure_subject_when_encrypted: false,
    };
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([send_payload({ to: ["friend@example.com"] })]),
    );

    await process_offline_queue();

    expect(hoisted.execute_external_send).not.toHaveBeenCalled();
    expect(await get_queue()).toHaveLength(1);

    hoisted.preferences.value = {
      encrypt_emails: false,
      require_encryption: false,
      obscure_subject_when_encrypted: false,
    };
    await process_offline_queue();

    expect(hoisted.execute_external_send).toHaveBeenCalledTimes(1);
    expect(await get_queue()).toHaveLength(0);
  });

  it("replays Aster mail without allowing a post-quantum downgrade", async () => {
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([send_payload({ to: ["friend@astermail.org"] })]),
    );

    await process_offline_queue();

    expect(hoisted.execute_send).toHaveBeenCalledTimes(1);
    expect(
      (hoisted.execute_send.mock.calls[0][0] as Record<string, unknown>)
        .post_quantum_grant,
    ).toBeUndefined();
  });

  it("asks for post-quantum consent on replay and sends with the grant", async () => {
    const grant = { epoch: "e", recipients: ["friend@astermail.org"] };

    hoisted.ensure_post_quantum_consent.mockResolvedValue({
      proceed: true,
      post_quantum_grant: grant,
    });
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([
        send_payload({
          to: ["friend@astermail.org"],
          sender_email: "me@astermail.org",
        }),
      ]),
    );

    await process_offline_queue();

    expect(hoisted.ensure_post_quantum_consent).toHaveBeenCalledWith(
      ["friend@astermail.org"],
      "me@astermail.org",
      { has_attachments: false },
    );
    expect(
      (hoisted.execute_send.mock.calls[0][0] as Record<string, unknown>)
        .post_quantum_grant,
    ).toBe(grant);
    expect(await get_failed_actions()).toHaveLength(0);
  });

  it.each([
    ["an Aster-only", { to: ["friend@astermail.org"] }],
    ["a mixed", { to: ["friend@astermail.org"], cc: ["friend@example.com"] }],
  ])(
    "asks with the account address for %s replay with no sender",
    async (_kind, fields) => {
      localStorage.setItem(
        SCOPED_KEY_A,
        JSON.stringify([send_payload({ ...fields, sender_email: "" })]),
      );

      await process_offline_queue();

      expect(hoisted.ensure_post_quantum_consent).toHaveBeenCalledWith(
        ["friend@astermail.org"],
        "me@astermail.org",
        { has_attachments: false },
      );
    },
  );

  it("asks for post-quantum consent for the Aster part of a mixed replay", async () => {
    const grant = { epoch: "e", recipients: ["friend@astermail.org"] };

    hoisted.ensure_post_quantum_consent.mockResolvedValue({
      proceed: true,
      post_quantum_grant: grant,
    });
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([
        send_payload({
          to: ["friend@astermail.org"],
          cc: ["friend@example.com"],
        }),
      ]),
    );

    await process_offline_queue();

    expect(hoisted.ensure_post_quantum_consent.mock.calls[0][0]).toEqual([
      "friend@astermail.org",
    ]);
    expect(
      (
        hoisted.queue_email_to_server.mock.calls[0][0] as Record<
          string,
          unknown
        >
      ).post_quantum_grant,
    ).toBe(grant);
  });

  it("explains a replay whose outside route was declined", async () => {
    hoisted.route_accepted.value = false;
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([send_payload({ to: ["me@own-domain.example"] })]),
    );

    await process_offline_queue();

    const failed = await get_failed_actions();

    expect(hoisted.execute_send).not.toHaveBeenCalled();
    expect(hoisted.execute_external_send).not.toHaveBeenCalled();
    expect(await get_queue()).toHaveLength(0);
    expect(failed).toHaveLength(1);
    expect(failed[0].last_error).toContain("send it again and confirm");
  });

  it("keeps a replay queued until the outside route can be asked about", async () => {
    hoisted.route_accepted.value = false;
    hoisted.can_ask_route.value = false;
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([send_payload({ to: ["me@own-domain.example"] })]),
    );

    for (let attempt = 0; attempt < 5; attempt++) {
      await process_offline_queue();
    }

    const queue = await get_queue();

    expect(queue).toHaveLength(1);
    expect(queue[0].retry_count).toBe(0);

    hoisted.route_accepted.value = true;
    await process_offline_queue();

    expect(hoisted.execute_external_send).toHaveBeenCalledTimes(1);
    expect(await get_queue()).toHaveLength(0);
  });

  it("keeps a replay queued when the question becomes available too late", async () => {
    hoisted.route_accepted.value = false;
    hoisted.can_ask_route.value = false;
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([send_payload({ to: ["me@own-domain.example"] })]),
    );

    hoisted.on_queue_opened.value = () => {
      if (hoisted.classify_recipients.mock.calls.length > 0) {
        hoisted.can_ask_route.value = true;
      }
    };

    await process_offline_queue();
    hoisted.on_queue_opened.value = null;

    const queue = await get_queue();

    expect(hoisted.can_ask_route.value).toBe(true);
    expect(await get_failed_actions()).toEqual([]);
    expect(queue).toHaveLength(1);
    expect(queue[0].retry_count).toBe(0);
  });

  it.each([true, false])(
    "leaves a message alone that another tab finished during the question, answered %s",
    async (accepted) => {
      hoisted.route_accepted.value = accepted;
      const later = send_payload({ to: ["next@own-domain.example"] });

      later.id = "later";
      localStorage.setItem(
        SCOPED_KEY_A,
        JSON.stringify([
          send_payload({ to: ["me@own-domain.example"] }),
          later,
        ]),
      );
      hoisted.classify_recipients.mockImplementationOnce(async () => {
        localStorage.setItem(SCOPED_KEY_A, JSON.stringify([later]));
      });
      hoisted.classify_recipients.mockImplementationOnce(async () => {
        hoisted.route_accepted.value = true;
      });

      await process_offline_queue();

      expect(await get_failed_actions()).toEqual([]);
      expect(hoisted.execute_external_send).toHaveBeenCalledTimes(1);
      expect(await get_queue()).toHaveLength(0);
    },
  );

  it("fails a replay for good when post-quantum consent is declined", async () => {
    hoisted.ensure_post_quantum_consent.mockResolvedValue({ proceed: false });
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([
        send_payload({
          to: ["friend@astermail.org"],
          cc: ["friend@example.com"],
        }),
        { ...send_payload({ to: ["friend@astermail.org"] }), id: "g2" },
      ]),
    );

    await process_offline_queue();

    expect(hoisted.execute_send).not.toHaveBeenCalled();
    expect(hoisted.queue_email_to_server).not.toHaveBeenCalled();
    expect(await get_queue()).toHaveLength(0);
    expect(await get_failed_actions()).toHaveLength(2);
  });

  it.each([
    [
      "never published",
      {
        shortfall: {
          missing: ["friend@astermail.org"],
          downgraded: [],
          unverified: [],
        },
      },
      "has not published post-quantum keys yet",
    ],
    [
      "not confirmed",
      {
        shortfall: {
          missing: ["friend@astermail.org"],
          downgraded: [],
          unverified: ["friend@astermail.org"],
        },
      },
      "could not confirm post-quantum keys for friend@astermail.org",
    ],
    [
      "downgraded",
      {
        shortfall: {
          missing: ["friend@astermail.org"],
          downgraded: ["friend@astermail.org"],
          unverified: [],
        },
      },
      "found none it can confirm for this message",
    ],
    [
      "changed and not trusted",
      { declined_block: "errors.recipient_key_untrusted" },
      "errors.recipient_key_untrusted",
    ],
  ])(
    "keeps the reason with a declined replay when the keys are %s",
    async (_name, consent, expected) => {
      hoisted.ensure_post_quantum_consent.mockResolvedValue({
        proceed: false,
        ...consent,
      });
      localStorage.setItem(
        SCOPED_KEY_A,
        JSON.stringify([
          send_payload({
            to: ["friend@astermail.org"],
            cc: ["other@astermail.org"],
          }),
        ]),
      );

      await process_offline_queue();

      const failed = await get_failed_actions();

      expect(hoisted.execute_send).not.toHaveBeenCalled();
      expect(failed).toHaveLength(1);
      expect(JSON.stringify(failed[0])).toContain(expected);
    },
  );

  it.each([
    ["the key check is unavailable", true, "errors.key_trust_check_failed"],
    ["nothing can show the consent prompt", false, undefined],
  ])("keeps a replay queued while %s", async (_name, can_ask, blocked_by) => {
    hoisted.can_ask.value = can_ask;
    hoisted.ensure_post_quantum_consent.mockResolvedValue({
      proceed: false,
      blocked_by,
    });
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([send_payload({ to: ["friend@astermail.org"] })]),
    );

    await process_offline_queue();

    expect(hoisted.execute_send).not.toHaveBeenCalled();
    expect(await get_queue()).toHaveLength(1);
    expect(await get_failed_actions()).toHaveLength(0);
  });

  it("does not count a replay against its retries until a prompt can be shown", async () => {
    hoisted.can_ask.value = false;
    hoisted.ensure_post_quantum_consent.mockResolvedValue({ proceed: false });
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([send_payload({ to: ["friend@astermail.org"] })]),
    );

    for (let attempt = 0; attempt < 5; attempt++) {
      await process_offline_queue();
    }

    const queue = await get_queue();

    expect(hoisted.execute_send).not.toHaveBeenCalled();
    expect(queue).toHaveLength(1);
    expect(queue[0].retry_count).toBe(0);
    expect(await get_failed_actions()).toHaveLength(0);
  });

  it("reuses the queued action id on every replay of the same send", async () => {
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([send_payload({ to: ["friend@astermail.org"] })]),
    );
    hoisted.execute_send.mockRejectedValueOnce(new Error("offline"));

    await process_offline_queue();
    await process_offline_queue();

    expect(hoisted.execute_send).toHaveBeenCalledTimes(2);
    const ids = hoisted.execute_send.mock.calls.map(
      (call) => (call[0] as Record<string, unknown>).client_send_id,
    );

    expect(ids).toEqual(["g1", "g1"]);
  });

  describe("around an app lock", () => {
    const aster_only = { to: ["friend@astermail.org"] };
    const mixed = { to: ["friend@astermail.org", "friend@example.com"] };

    function store(...actions: unknown[]) {
      localStorage.setItem(SCOPED_KEY_A, JSON.stringify(actions));
    }

    async function expect_still_queued(ids: string[]) {
      const queue = await get_queue();

      expect(queue.map((action) => action.id)).toEqual(ids);
      expect(queue.every((action) => action.retry_count === 0)).toBe(true);
      expect(await get_failed_actions()).toHaveLength(0);
    }

    beforeEach(() => {
      hoisted.queue_email_to_server.mockReset();
      hoisted.queue_email_to_server.mockResolvedValue({
        queue_id: "q1",
        pending_send: {},
      });
      set_app_network_locked(false);
    });

    afterEach(() => {
      set_app_network_locked(false);
    });

    it.each([
      ["an Aster-only", aster_only, hoisted.execute_send],
      ["a mixed", mixed, hoisted.queue_email_to_server],
    ])(
      "keeps %s send whose prompt the lock closed and sends it after unlock",
      async (_kind, fields, send) => {
        hoisted.ensure_post_quantum_consent.mockImplementationOnce(async () => {
          set_app_network_locked(true);

          return { proceed: false };
        });
        store(send_payload(fields), {
          ...send_payload(aster_only),
          id: "g2",
        });

        await process_offline_queue();

        expect(hoisted.ensure_post_quantum_consent).toHaveBeenCalledTimes(1);
        expect(send).not.toHaveBeenCalled();
        await expect_still_queued(["g1", "g2"]);

        set_app_network_locked(false);
        await process_offline_queue();

        expect(send).toHaveBeenCalledWith(
          expect.objectContaining({ client_send_id: "g1" }),
          ...(send === hoisted.execute_send
            ? []
            : [expect.anything(), expect.anything()]),
        );
        expect(await get_queue()).toHaveLength(0);
        expect(await get_failed_actions()).toHaveLength(0);
      },
    );

    it("asks again when the app locked and unlocked before the answer", async () => {
      hoisted.ensure_post_quantum_consent.mockImplementationOnce(async () => {
        set_app_network_locked(true);
        set_app_network_locked(false);

        return { proceed: false };
      });
      store(send_payload(aster_only));

      await process_offline_queue();

      expect(hoisted.ensure_post_quantum_consent).toHaveBeenCalledTimes(2);
      expect(hoisted.execute_send).toHaveBeenCalledTimes(1);
      expect(await get_queue()).toHaveLength(0);
      expect(await get_failed_actions()).toHaveLength(0);
    });

    it("replays nothing while locked", async () => {
      set_app_network_locked(true);
      store(send_payload(aster_only), star_action("a1"));

      await process_offline_queue();

      expect(hoisted.ensure_post_quantum_consent).not.toHaveBeenCalled();
      expect(hoisted.execute_send).not.toHaveBeenCalled();
      await expect_still_queued(["g1", "a1"]);
    });

    it("sends nothing while held and each message once after release", async () => {
      const release = hold_offline_queue();

      store(send_payload(aster_only));

      await process_offline_queue();
      expect(hoisted.execute_send).not.toHaveBeenCalled();
      await expect_still_queued(["g1"]);

      release();
      await process_offline_queue();
      await process_offline_queue();
      expect(hoisted.execute_send).toHaveBeenCalledTimes(1);
      expect(await get_queue()).toHaveLength(0);
    });

    it("stops before the next message when a hold starts", async () => {
      let release = () => {};

      hoisted.execute_send.mockImplementationOnce(async () => {
        release = hold_offline_queue();
        throw new Error("offline");
      });
      store(send_payload(aster_only), {
        ...send_payload(aster_only),
        id: "g2",
      });

      await process_offline_queue();
      expect(hoisted.execute_send).toHaveBeenCalledTimes(1);
      await expect_still_queued(["g1", "g2"]);

      release();
      await process_offline_queue();
      expect(hoisted.execute_send).toHaveBeenCalledTimes(3);
      expect(await get_queue()).toHaveLength(0);
    });

    it("keeps a decline given while unlocked final after an earlier lock", async () => {
      set_app_network_locked(true);
      set_app_network_locked(false);
      hoisted.ensure_post_quantum_consent.mockResolvedValue({ proceed: false });
      store(send_payload(aster_only));

      await process_offline_queue();

      expect(hoisted.ensure_post_quantum_consent).toHaveBeenCalledTimes(1);
      expect(await get_queue()).toHaveLength(0);
      expect(await get_failed_actions()).toHaveLength(1);
    });

    it("replays once more when the unlock comes before the replay ends", async () => {
      let answer = (_consent: { proceed: boolean }) => {};

      hoisted.ensure_post_quantum_consent.mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            answer = resolve;
          }),
      );
      store(send_payload(aster_only), {
        ...send_payload(aster_only),
        id: "g2",
      });

      const interrupted = process_offline_queue();

      await vi.waitFor(() => {
        expect(hoisted.ensure_post_quantum_consent).toHaveBeenCalledTimes(1);
      });
      set_app_network_locked(true);
      set_app_network_locked(false);
      await process_offline_queue();
      expect(hoisted.execute_send).not.toHaveBeenCalled();

      answer({ proceed: false });
      await interrupted;

      expect(
        hoisted.execute_send.mock.calls.map(
          (call) => (call[0] as Record<string, unknown>).client_send_id,
        ),
      ).toEqual(["g1", "g2"]);
      expect(await get_queue()).toHaveLength(0);
      expect(await get_failed_actions()).toHaveLength(0);
    });

    it("does not repeat a replay that keeps failing after one lock", async () => {
      hoisted.execute_send.mockRejectedValue(new Error("offline"));
      hoisted.execute_send.mockImplementationOnce(async () => {
        set_app_network_locked(true);
        set_app_network_locked(false);
        throw new Error("offline");
      });
      store(send_payload(aster_only));

      await process_offline_queue();

      expect(hoisted.execute_send).toHaveBeenCalledTimes(2);
      expect((await get_queue())[0].retry_count).toBe(1);
    });

    it("keeps a mixed send the server queue could not take during a lock", async () => {
      hoisted.queue_email_to_server.mockImplementationOnce(
        async (_email, _delay, callbacks) => {
          set_app_network_locked(true);
          callbacks?.on_error?.("locked");

          return null;
        },
      );
      store(send_payload(mixed));

      await process_offline_queue();
      await expect_still_queued(["g1"]);

      set_app_network_locked(false);
      await process_offline_queue();

      expect(hoisted.queue_email_to_server).toHaveBeenCalledTimes(2);
      expect(await get_queue()).toHaveLength(0);
      expect(await get_failed_actions()).toHaveLength(0);
    });

    it("sends once when two replays start together", async () => {
      store(send_payload(aster_only));

      await Promise.all([process_offline_queue(), process_offline_queue()]);

      expect(hoisted.execute_send).toHaveBeenCalledTimes(1);
      expect(await get_queue()).toHaveLength(0);
    });
  });

  it("passes the queued action id to an outside send", async () => {
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([send_payload({ to: ["friend@example.com"] })]),
    );

    await process_offline_queue();

    expect(
      (
        hoisted.execute_external_send.mock.calls[0][0] as Record<
          string,
          unknown
        >
      ).client_send_id,
    ).toBe("g1");
  });
});

describe("offline queue while sending is limited", () => {
  const announced = vi.fn();

  beforeEach(() => {
    localStorage.clear();
    hoisted.account_id.value = "acct_a";
    hoisted.execute_send.mockReset();
    hoisted.execute_send.mockResolvedValue(undefined);
    hoisted.update_item_metadata.mockClear();
    announced.mockReset();
    window.addEventListener(SENDING_LIMITED_EVENT, announced);
  });

  afterEach(async () => {
    window.removeEventListener(SENDING_LIMITED_EVENT, announced);
    reset_sending_state();
    resume_held_sends();
    await process_offline_queue();
    await vi.waitFor(async () => {
      expect(await get_queue()).toHaveLength(0);
    });
  });

  it("keeps the message, never retries it, and says so once", async () => {
    apply_sending_status({ sending_limited: true });
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([send_action("s1"), send_action("s2"), star_action("a1")]),
    );

    await process_offline_queue();
    await process_offline_queue();

    const queue = await get_queue();

    expect(hoisted.execute_send).not.toHaveBeenCalled();
    expect(hoisted.update_item_metadata).toHaveBeenCalledTimes(1);
    expect(queue.map((action) => action.id)).toEqual(["s1", "s2"]);
    expect(queue.every((action) => action.retry_count === 0)).toBe(true);
    expect(await get_failed_actions()).toHaveLength(0);
    expect(announced).toHaveBeenCalledTimes(1);
  });

  it("keeps a message the server refuses and sends it after sending is back", async () => {
    hoisted.execute_send.mockImplementationOnce(async () => {
      apply_sending_status({ sending_limited: true });
      throw http_error(403);
    });
    localStorage.setItem(SCOPED_KEY_A, JSON.stringify([send_action("s3")]));

    await process_offline_queue();
    await process_offline_queue();

    expect(hoisted.execute_send).toHaveBeenCalledTimes(1);
    expect(await get_queue()).toHaveLength(1);
    expect(await get_failed_actions()).toHaveLength(0);

    apply_sending_status({ sending_limited: false });
    resume_held_sends();

    await vi.waitFor(async () => {
      expect(hoisted.execute_send).toHaveBeenCalledTimes(2);
      expect(await get_queue()).toHaveLength(0);
    });
  });
});

describe("offline queue expiring outside messages", () => {
  const failures: Array<{ reason?: string; in_drafts?: boolean }> = [];
  const on_failure = (event: Event) => {
    failures.push((event as CustomEvent).detail);
  };

  function queue_expiring(
    id: string,
    payload: Record<string, unknown> = {},
    retry_count = 0,
  ) {
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([
        {
          id,
          type: "send_email",
          payload: {
            to: ["friend@example.com"],
            subject: "Plans",
            body: "<p>Hello</p>",
            expires_at: "2030-01-01T00:00:00.000Z",
            ...payload,
          },
          created_at: Date.now(),
          retry_count,
        },
      ]),
    );
  }

  beforeEach(() => {
    localStorage.clear();
    reset_sending_state();
    failures.length = 0;
    hoisted.drop_queued_saves.mockReset();
    hoisted.can_ask.value = true;
    hoisted.ensure_post_quantum_consent.mockReset();
    hoisted.ensure_post_quantum_consent.mockResolvedValue({ proceed: true });
    hoisted.account_id.value = "acct_a";
    hoisted.live_account_id.value = null;
    hoisted.vault.value = { identity_key: "test" };
    hoisted.saved_key_address.value = null;
    hoisted.key_changes.value = [];
    hoisted.preferences.value = {
      encrypt_emails: false,
      require_encryption: false,
      obscure_subject_when_encrypted: false,
    };
    hoisted.create_context.mockClear();
    hoisted.save_draft.mockReset();
    hoisted.save_draft.mockResolvedValue({
      success: true,
      id: "draft_1",
      version: 1,
    });
    hoisted.classify_recipients.mockReset();
    hoisted.classify_recipients.mockResolvedValue(undefined);
    hoisted.execute_external_send.mockReset();
    hoisted.execute_external_send.mockImplementation(async (email) => {
      const params = email as Parameters<
        typeof assert_expiry_keeps_encryption
      >[0] & { to: string[] };

      await assert_expiry_keeps_encryption(params, params.to);
    });
    hoisted.queue_email_to_server.mockReset();
    hoisted.queue_email_to_server.mockImplementation(
      async (email, _delay, callbacks) => {
        const params = email as Parameters<
          typeof assert_expiry_keeps_encryption
        >[0] & { to: string[] };

        try {
          await assert_expiry_keeps_encryption(
            params,
            params.to.filter((to) => !to.endsWith("@astermail.org")),
          );
        } catch (error) {
          const { code, message } = error as SendError;

          if (code) callbacks?.on_error_code?.(code);
          callbacks?.on_error?.(message);

          return null;
        }

        return { queue_id: "q1", pending_send: {} };
      },
    );
    window.addEventListener("offline-queue-failure", on_failure);
  });

  afterEach(() => {
    window.removeEventListener("offline-queue-failure", on_failure);
    hoisted.vault.value = null;
    hoisted.saved_key_address.value = null;
  });

  it("returns a refused message to the owner's drafts once", async () => {
    queue_expiring("exp_1", {
      force_pgp: true,
      cc: ["other@example.com"],
      sender_email: "alias@astermail.org",
      attachments: [{ name: "a.txt", data: btoa("hello"), type: "text/plain" }],
    });

    await process_offline_queue();
    await process_offline_queue();

    expect(hoisted.save_draft).toHaveBeenCalledTimes(1);
    expect(hoisted.create_context.mock.calls[0][3]).toBe("acct_a");
    expect(hoisted.save_draft.mock.calls[0][1]).toMatchObject({
      to_recipients: ["friend@example.com"],
      cc_recipients: ["other@example.com"],
      subject: "Plans",
      message: "<p>Hello</p>",
      from_email: "alias@astermail.org",
      attachments: [
        { name: "a.txt", mime_type: "text/plain", data_base64: btoa("hello") },
      ],
    });
    expect(await get_queue()).toHaveLength(0);
    expect(await get_failed_actions()).toHaveLength(0);
    expect(failures).toEqual([
      expect.objectContaining({
        in_drafts: true,
        reason: get_active_translations().common.expiry_no_pgp,
      }),
    ]);
  });

  it("keeps the expiry and encryption choice on the returned draft", async () => {
    queue_expiring("exp_options", { force_pgp: true });

    await process_offline_queue();

    expect(hoisted.save_draft).toHaveBeenCalledTimes(1);
    expect(hoisted.save_draft.mock.calls[0][1]).toMatchObject({
      message_expires_at: "2030-01-01T00:00:00.000Z",
      draft_options: { force_pgp: true },
    });
  });

  it("keeps a passed expiry and password so the draft stays held", async () => {
    queue_expiring("exp_passed", {
      expires_at: "2020-01-01T00:00:00.000Z",
      expiry_password: "correct horse battery staple",
    });

    await process_offline_queue();

    expect(hoisted.save_draft).toHaveBeenCalledTimes(1);

    const restored = compose_options_from_draft(
      hoisted.save_draft.mock.calls[0][1] as Parameters<
        typeof compose_options_from_draft
      >[0],
    );

    expect(restored).toMatchObject({
      expires_at: "2020-01-01T00:00:00.000Z",
      expiry_password: "correct horse battery staple",
    });
    expect(has_expiry_passed(restored.expires_at)).toBe(true);
    expect(hoisted.execute_external_send).not.toHaveBeenCalled();
  });

  it("returns a mixed message with a saved key to drafts", async () => {
    hoisted.saved_key_address.value = "friend@example.com";
    hoisted.preferences.value = {
      encrypt_emails: true,
      require_encryption: false,
      obscure_subject_when_encrypted: false,
    };
    queue_expiring("exp_2", {
      to: ["friend@astermail.org", "friend@example.com"],
    });

    await process_offline_queue();

    expect(hoisted.queue_email_to_server).toHaveBeenCalledTimes(1);
    expect(hoisted.save_draft).toHaveBeenCalledTimes(1);
    expect(await get_queue()).toHaveLength(0);
    expect(await get_failed_actions()).toHaveLength(0);
  });

  it("recognizes a refusal whose text is in another language", async () => {
    hoisted.execute_external_send.mockRejectedValue(
      create_error(
        "encryption_failed",
        "Texte dans une autre langue",
        422,
        "expiry_without_encryption",
      ),
    );
    queue_expiring("exp_7");

    await process_offline_queue();

    expect(hoisted.save_draft).toHaveBeenCalledTimes(1);
    expect(await get_queue()).toHaveLength(0);
    expect(await get_failed_actions()).toHaveLength(0);
  });

  it("returns a mixed refusal to drafts whatever its text says", async () => {
    hoisted.queue_email_to_server.mockImplementation(
      async (_email, _delay, callbacks) => {
        callbacks?.on_error_code?.("expiry_without_encryption");
        callbacks?.on_error?.("Texte dans une autre langue");

        return null;
      },
    );
    queue_expiring("exp_8", {
      to: ["friend@astermail.org", "friend@example.com"],
    });

    await process_offline_queue();

    expect(hoisted.save_draft).toHaveBeenCalledTimes(1);
    expect(await get_queue()).toHaveLength(0);
    expect(await get_failed_actions()).toHaveLength(0);
  });

  it("returns a message to drafts when encryption is required", async () => {
    hoisted.preferences.value = {
      encrypt_emails: true,
      require_encryption: true,
      obscure_subject_when_encrypted: false,
    };
    queue_expiring("exp_9");

    await process_offline_queue();

    expect(hoisted.execute_external_send).not.toHaveBeenCalled();
    expect(hoisted.save_draft).toHaveBeenCalledTimes(1);
    expect(await get_queue()).toHaveLength(0);
    expect(await get_failed_actions()).toHaveLength(0);
  });

  it("saves the draft on the next pass when the first save fails", async () => {
    hoisted.save_draft.mockResolvedValueOnce({ success: false });
    queue_expiring("exp_10", { force_pgp: true });

    await process_offline_queue();

    expect((await get_queue()).map((action) => action.id)).toEqual(["exp_10"]);
    expect(await get_failed_actions()).toHaveLength(0);
    expect(failures).toHaveLength(0);

    await process_offline_queue();

    expect(hoisted.save_draft).toHaveBeenCalledTimes(2);
    expect(await get_queue()).toHaveLength(0);
    expect(await get_failed_actions()).toHaveLength(0);
    expect(failures).toEqual([expect.objectContaining({ in_drafts: true })]);
  });

  it("keeps the message with its reason when the draft is never saved", async () => {
    const reason = get_active_translations().common.expiry_no_pgp;

    hoisted.save_draft.mockResolvedValue({ success: false });
    queue_expiring("exp_3", { force_pgp: true });

    await process_offline_queue();
    await process_offline_queue();
    await process_offline_queue();

    const failed = await get_failed_actions();

    expect(await get_queue()).toHaveLength(0);
    expect(failed.map((action) => action.id)).toEqual(["exp_3"]);
    expect(failed[0].last_error).toBe(reason);
    expect(failures).toEqual([
      expect.objectContaining({ in_drafts: false, reason }),
    ]);

    hoisted.save_draft.mockResolvedValue({ success: true, id: "draft_3" });
    await retry_failed_actions();

    await vi.waitFor(async () => {
      expect(hoisted.save_draft).toHaveBeenCalledTimes(4);
      expect(await get_queue()).toHaveLength(0);
      expect(await get_failed_actions()).toHaveLength(0);
    });
  });

  it("leaves the message queued when the account changes during the save", async () => {
    hoisted.save_draft.mockImplementationOnce(async () => {
      hoisted.account_id.value = "acct_b";

      return { success: false };
    });
    queue_expiring("exp_4", { force_pgp: true });

    await process_offline_queue();

    hoisted.account_id.value = "acct_a";
    expect((await get_queue()).map((action) => action.id)).toEqual(["exp_4"]);
    expect(await get_failed_actions()).toHaveLength(0);
    expect(failures).toHaveLength(0);
  });

  it("leaves one copy when the draft is held for another account", async () => {
    const held_drafts = new Set<string>();

    hoisted.drop_queued_saves.mockImplementation((context_id) => {
      held_drafts.delete(context_id);
    });
    hoisted.save_draft.mockImplementationOnce(async (context_id) => {
      held_drafts.add(context_id as string);
      hoisted.account_id.value = "acct_b";

      return { success: false, held: true };
    });
    queue_expiring("exp_11", { force_pgp: true });

    await process_offline_queue();

    hoisted.account_id.value = "acct_a";
    expect(held_drafts.size).toBe(0);
    expect((await get_queue()).map((action) => action.id)).toEqual(["exp_11"]);
    expect(failures).toHaveLength(0);

    await process_offline_queue();

    expect(hoisted.save_draft).toHaveBeenCalledTimes(2);
    expect(held_drafts.size).toBe(0);
    expect(await get_queue()).toHaveLength(0);
    expect(failures).toEqual([expect.objectContaining({ in_drafts: true })]);
  });

  it("does not save the draft again after a restart before removal", async () => {
    const set_item = vi.spyOn(localStorage, "setItem");

    queue_expiring("exp_12", { force_pgp: true });
    await process_offline_queue();

    const before_removal = set_item.mock.calls
      .filter(([key]) => key === SCOPED_KEY_A)
      .map(([, value]) => value)
      .filter((value) => value.startsWith("{"))
      .filter((value) => (unseal(value) as unknown[]).length > 0)
      .at(-1);

    set_item.mockRestore();
    expect(before_removal).toBeDefined();
    expect(hoisted.save_draft).toHaveBeenCalledTimes(1);

    localStorage.setItem(SCOPED_KEY_A, before_removal!);
    failures.length = 0;
    vi.resetModules();
    const restarted = await import("./offline_queue");

    await restarted.process_offline_queue();

    expect(hoisted.save_draft).toHaveBeenCalledTimes(1);
    expect(hoisted.execute_external_send).toHaveBeenCalledTimes(1);
    expect(await restarted.get_queue()).toHaveLength(0);
    expect(await restarted.get_failed_actions()).toHaveLength(0);
    expect(failures).toEqual([expect.objectContaining({ in_drafts: true })]);
  });

  it("counts draft saves apart from earlier send attempts", async () => {
    hoisted.save_draft.mockResolvedValue({ success: false });
    queue_expiring("exp_13", { force_pgp: true }, 2);

    await process_offline_queue();
    await process_offline_queue();

    expect(await get_queue()).toEqual([
      expect.objectContaining({
        id: "exp_13",
        retry_count: 2,
        draft_save_count: 2,
      }),
    ]);
    expect(await get_failed_actions()).toHaveLength(0);

    await process_offline_queue();

    expect(hoisted.save_draft).toHaveBeenCalledTimes(3);
    expect(await get_queue()).toHaveLength(0);
    expect(await get_failed_actions()).toHaveLength(1);
  });

  it("sends an allowed expiring message once", async () => {
    queue_expiring("exp_5");

    await process_offline_queue();
    await process_offline_queue();

    expect(hoisted.execute_external_send).toHaveBeenCalledTimes(1);
    expect(hoisted.save_draft).not.toHaveBeenCalled();
    expect(await get_queue()).toHaveLength(0);
    expect(await get_failed_actions()).toHaveLength(0);
  });

  it("lists other refusals as failed without making a draft", async () => {
    hoisted.execute_external_send.mockRejectedValue(
      Object.assign(new Error("Recipient refused"), { status: 422 }),
    );
    queue_expiring("exp_6");

    await process_offline_queue();

    expect(hoisted.save_draft).not.toHaveBeenCalled();
    expect(await get_failed_actions()).toHaveLength(1);
    expect(failures).toEqual([
      expect.objectContaining({
        in_drafts: false,
        reason: "Recipient refused",
      }),
    ]);
  });

  describe("with a passed expiration time", () => {
    const PASSED = "2020-01-01T00:00:00.000Z";

    function expect_nothing_sent() {
      expect(hoisted.classify_recipients).not.toHaveBeenCalled();
      expect(hoisted.execute_external_send).not.toHaveBeenCalled();
      expect(hoisted.queue_email_to_server).not.toHaveBeenCalled();
      expect(hoisted.execute_send).not.toHaveBeenCalled();
    }

    beforeEach(() => {
      hoisted.execute_send.mockClear();
    });

    it.each([
      ["outside", { to: ["friend@example.com"] }],
      ["mixed", { to: ["friend@astermail.org", "friend@example.com"] }],
      ["Aster", { to: ["friend@astermail.org"] }],
      ["password", { expiry_password: "secret", secure_external: true }],
    ])("returns the %s message to drafts once", async (name, payload) => {
      queue_expiring(`past_1_${name}`, { ...payload, expires_at: PASSED });

      await process_offline_queue();
      await process_offline_queue();

      expect_nothing_sent();
      expect(hoisted.save_draft).toHaveBeenCalledTimes(1);
      expect(await get_queue()).toHaveLength(0);
      expect(await get_failed_actions()).toHaveLength(0);
      expect(failures).toEqual([
        expect.objectContaining({
          in_drafts: true,
          code: "expiry_passed",
          reason: get_active_translations().common.message_expiry_passed,
        }),
      ]);
    });

    it("keeps the message queued while the draft can't be saved", async () => {
      hoisted.save_draft.mockResolvedValue({ success: false });
      queue_expiring("past_2", { expires_at: PASSED }, 2);

      for (let pass = 0; pass < 4; pass++) await process_offline_queue();

      expect_nothing_sent();
      expect(hoisted.save_draft).toHaveBeenCalledTimes(4);
      expect(await get_queue()).toEqual([
        expect.objectContaining({ id: "past_2", retry_count: 2 }),
      ]);
      expect(await get_failed_actions()).toHaveLength(0);
      expect(failures).toEqual([
        expect.objectContaining({
          in_drafts: false,
          reason: get_active_translations().common.message_expiry_passed,
        }),
      ]);

      hoisted.save_draft.mockResolvedValue({
        success: true,
        id: "draft_1",
        version: 1,
      });
      await process_offline_queue();

      expect(await get_queue()).toHaveLength(0);
      expect(failures).toHaveLength(2);
      expect(failures[1]).toMatchObject({ in_drafts: true });
    });

    it("keeps the message queued without an unlocked vault", async () => {
      hoisted.vault.value = null;
      queue_expiring("past_3", { expires_at: PASSED });

      for (let pass = 0; pass < 4; pass++) await process_offline_queue();

      expect_nothing_sent();
      expect(await get_queue()).toHaveLength(1);
      expect(await get_failed_actions()).toHaveLength(0);
    });

    it("returns a message that expires while it's prepared", async () => {
      hoisted.execute_external_send.mockRejectedValue(
        create_error("send_failed", "Expired", 422, "expiry_passed"),
      );
      queue_expiring("past_4");

      await process_offline_queue();

      expect(hoisted.save_draft).toHaveBeenCalledTimes(1);
      expect(await get_queue()).toHaveLength(0);
      expect(failures).toEqual([
        expect.objectContaining({ in_drafts: true, code: "expiry_passed" }),
      ]);
    });

    it("sends a message without an expiration time", async () => {
      queue_expiring("past_5", { expires_at: undefined });

      await process_offline_queue();

      expect(hoisted.execute_external_send).toHaveBeenCalledTimes(1);
      expect(hoisted.save_draft).not.toHaveBeenCalled();
      expect(await get_queue()).toHaveLength(0);
    });

    it("clears a returned message on the next pass when storage fails", async () => {
      queue_expiring("past_6", { expires_at: PASSED });

      const real_set_item = localStorage.setItem.bind(localStorage);
      const set_item = vi
        .spyOn(localStorage, "setItem")
        .mockImplementation((key, value) => {
          if (
            key === SCOPED_KEY_A &&
            hoisted.save_draft.mock.calls.length > 0
          ) {
            throw new Error("storage full");
          }
          real_set_item(key, value);
        });

      await process_offline_queue().catch(() => undefined);
      set_item.mockRestore();

      expect(await get_queue()).toHaveLength(1);
      expect(failures).toHaveLength(0);

      const stored = (await get_queue())[0];

      localStorage.setItem(
        SCOPED_KEY_A,
        JSON.stringify([
          {
            ...stored,
            payload: {
              ...(stored.payload as Record<string, unknown>),
              expires_at: "2030-01-01T00:00:00.000Z",
            },
          },
        ]),
      );
      await process_offline_queue();

      expect_nothing_sent();
      expect(hoisted.save_draft).toHaveBeenCalledTimes(1);
      expect(await get_queue()).toHaveLength(0);
      expect(failures).toEqual([
        expect.objectContaining({ in_drafts: true, code: "expiry_passed" }),
      ]);
    });
  });

  it("clears the earlier result when failed messages are retried", async () => {
    hoisted.save_draft.mockResolvedValue({ success: false });
    queue_expiring("retry_1", { force_pgp: true });

    for (let pass = 0; pass < 3; pass++) await process_offline_queue();

    expect(await get_failed_actions()).toEqual([
      expect.objectContaining({
        draft_save_count: 3,
        last_error_code: "expiry_without_encryption",
      }),
    ]);

    hoisted.connected.value = false;

    try {
      await retry_failed_actions();
    } finally {
      hoisted.connected.value = true;
    }

    const [revived] = await get_queue();

    expect(revived.id).toBe("retry_1");
    expect(revived.draft_save_count).toBeUndefined();
    expect(revived.last_error).toBeUndefined();
    expect(revived.last_error_code).toBeUndefined();
    expect(await get_failed_actions()).toHaveLength(0);
  });

  it("continues with later messages while a draft save is held", async () => {
    hoisted.save_draft.mockResolvedValueOnce({ success: false, held: true });
    queue_expiring("held_1", { force_pgp: true });

    const [first] = JSON.parse(localStorage.getItem(SCOPED_KEY_A)!);

    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify([
        first,
        {
          ...first,
          id: "held_2",
          payload: { ...first.payload, force_pgp: undefined },
        },
      ]),
    );

    await process_offline_queue();

    expect(hoisted.execute_external_send).toHaveBeenCalledTimes(2);
    expect((await get_queue()).map((action) => action.id)).toEqual(["held_1"]);
    expect(failures).toHaveLength(0);
  });
});

describe("offline queue when storage or the device key fails", () => {
  const FAILED_KEY_A = "aster_offline_failed_queue:acct_a";

  function message(id: string) {
    return {
      id,
      type: "send_email",
      payload: { to: ["out@example.com"], subject: id, body: "hello" },
      created_at: Date.now(),
      retry_count: 0,
    };
  }

  function seal(actions: unknown[]): string {
    return JSON.stringify({
      v: 2,
      n: "nonce",
      c: Buffer.from(JSON.stringify(actions), "utf8").toString("base64"),
    });
  }

  function ids_in(key: string): string[] {
    const stored = localStorage.getItem(key);

    if (!stored) return [];

    const parsed = JSON.parse(stored);
    const lists = Array.isArray(parsed)
      ? [parsed]
      : [stored, ...(parsed.kept ?? [])].map(unseal);

    return (lists.flat() as { id: string }[]).map((action) => action.id);
  }

  function sent_ids(): string[] {
    return hoisted.execute_external_send.mock.calls.map(
      ([email]) => (email as { subject: string }).subject,
    );
  }

  const stopped_kinds = new Set<string>();

  function fail_at(
    step: number,
    stops: boolean,
    kinds?: string[],
  ): () => number {
    let taken = 0;

    hoisted.on_step.value = (kind) => {
      if (kinds && !kinds.includes(kind)) return;
      taken += 1;
      if (stops ? taken >= step : taken === step) {
        stopped_kinds.add(kind);
        throw new Error("stopped");
      }
    };

    return () => taken;
  }

  beforeEach(() => {
    localStorage.clear();
    hoisted.account_id.value = "acct_a";
    hoisted.live_account_id.value = null;
    hoisted.connected.value = true;
    hoisted.seal_version.value = 2;
    stopped_kinds.clear();
    hoisted.execute_external_send.mockReset();
    hoisted.execute_external_send.mockResolvedValue(undefined);

    const storage = localStorage;

    vi.stubGlobal("localStorage", {
      getItem: (key: string) => storage.getItem(key),
      setItem: (key: string, value: string) => {
        hoisted.on_step.value?.("write");
        storage.setItem(key, value);
      },
      removeItem: (key: string) => {
        hoisted.on_step.value?.("remove");
        storage.removeItem(key);
      },
      clear: () => storage.clear(),
    });
  });

  afterEach(() => {
    hoisted.on_step.value = null;
    hoisted.seal_version.value = 2;
    vi.unstubAllGlobals();
    hoisted.execute_external_send.mockReset();
    hoisted.execute_external_send.mockResolvedValue(undefined);
  });

  describe.each([
    ["sealed", seal],
    ["plain", JSON.stringify],
  ])("an older %s queue", (_name, store) => {
    it.each([
      ["stops", true],
      ["fails once", false],
    ])(
      "is moved and sent once when a step %s at any point",
      async (_kind, stops) => {
        for (let step = 1; ; step += 1) {
          localStorage.clear();
          hoisted.execute_external_send.mockClear();
          localStorage.setItem(LEGACY_KEY, store([message("a"), message("b")]));
          localStorage.setItem(SCOPED_KEY_A, seal([message("c")]));

          const taken = fail_at(step, stops);

          await get_queue().catch(() => undefined);
          hoisted.on_step.value = null;

          expect(
            new Set([...ids_in(LEGACY_KEY), ...ids_in(SCOPED_KEY_A)]),
          ).toEqual(new Set(["a", "b", "c"]));

          await process_offline_queue();
          await process_offline_queue();

          expect(sent_ids().sort()).toEqual(["a", "b", "c"]);
          expect(localStorage.getItem(LEGACY_KEY)).toBeNull();
          expect(ids_in(SCOPED_KEY_A)).toEqual([]);
          if (taken() < step) {
            expect([...stopped_kinds].sort()).toEqual([
              "open",
              "remove",
              "seal",
              "write",
            ]);

            return;
          }
        }
      },
    );
  });

  it("removes the older queue only after the new one was read back", async () => {
    localStorage.setItem(LEGACY_KEY, seal([message("a")]));

    const steps: string[] = [];

    hoisted.on_step.value = (kind) => steps.push(kind);
    await get_queue();

    const removed = steps.indexOf("remove");

    expect(removed).toBeGreaterThan(0);
    expect(steps.slice(0, removed).slice(-2)).toEqual(["write", "open"]);
  });

  it("leaves an older queue alone while it can't be opened", async () => {
    const stored = seal([message("a")]);

    localStorage.setItem(LEGACY_KEY, stored);
    fail_at(1, true, ["open"]);

    expect(await get_queue()).toEqual([]);
    expect(localStorage.getItem(LEGACY_KEY)).toBe(stored);
  });

  it("gives an older queue to one account only", async () => {
    localStorage.setItem(LEGACY_KEY, seal([message("a")]));
    hoisted.on_step.value = (kind) => {
      if (kind === "remove") throw new Error("stopped");
    };
    await get_queue();
    hoisted.on_step.value = null;
    expect(localStorage.getItem(LEGACY_KEY)).not.toBeNull();

    hoisted.account_id.value = "acct_b";
    expect(await get_queue()).toEqual([]);

    hoisted.account_id.value = "acct_a";
    expect((await get_queue()).map((action) => action.id)).toEqual(["a"]);
    expect(localStorage.getItem(LEGACY_KEY)).toBeNull();
  });

  it("sends a moved message once while the older queue can't be opened", async () => {
    localStorage.setItem(LEGACY_KEY, seal([message("a")]));
    fail_at(1, false, ["remove"]);
    await get_queue();
    expect(ids_in(LEGACY_KEY)).toEqual(["a"]);

    hoisted.on_step.value = (kind, text) => {
      if (kind === "open" && text?.includes("owner"))
        throw new Error("stopped");
    };
    await process_offline_queue();
    hoisted.on_step.value = null;
    await process_offline_queue();

    expect(sent_ids()).toEqual(["a"]);
    expect(localStorage.getItem(LEGACY_KEY)).toBeNull();
  });

  it("leaves an older queue in place without a lasting device key", async () => {
    const stored = seal([message("a")]);

    localStorage.setItem(LEGACY_KEY, stored);
    hoisted.seal_version.value = 3;
    await get_queue();

    expect(ids_in(LEGACY_KEY)).toEqual(["a"]);
    expect(localStorage.getItem(SCOPED_KEY_A)).toBeNull();
  });

  it("keeps the queue while it can't be opened", async () => {
    localStorage.setItem(SCOPED_KEY_A, seal([message("a")]));
    fail_at(1, true, ["open"]);

    expect(await get_queue()).toEqual([]);
    hoisted.on_step.value = null;
    expect((await get_queue()).map((action) => action.id)).toEqual(["a"]);
  });

  async function add_while_unopened(id: string): Promise<void> {
    hoisted.connected.value = false;
    fail_at(1, true, ["open"]);
    await enqueue_action("send_email", message(id).payload, id);
    hoisted.on_step.value = null;
    hoisted.connected.value = true;
  }

  async function expect_sent_once(ids: string[]): Promise<void> {
    await process_offline_queue();
    await process_offline_queue();

    expect(sent_ids().sort()).toEqual(ids);
    expect(ids_in(SCOPED_KEY_A)).toEqual([]);
  }

  it("keeps both when a message is added meanwhile", async () => {
    localStorage.setItem(SCOPED_KEY_A, seal([message("a")]));
    await add_while_unopened("b");
    await expect_sent_once(["a", "b"]);
  });

  it("keeps a moved message when the new queue can't be opened next", async () => {
    localStorage.setItem(LEGACY_KEY, seal([message("a")]));
    await get_queue();
    await add_while_unopened("c");
    await expect_sent_once(["a", "c"]);
  });

  it("keeps a retried message when the queue can't be opened next", async () => {
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify({
        ...JSON.parse(seal([message("a")])),
        kept: [JSON.stringify({ ...JSON.parse(seal([message("b")])), v: 3 })],
        gone: ["f"],
      }),
    );
    localStorage.setItem(FAILED_KEY_A, seal([message("f")]));
    hoisted.connected.value = false;
    hoisted.on_step.value = (kind, text) => {
      if (kind === "open" && JSON.parse(text!).v === 3) {
        throw new Error("stopped");
      }
    };
    await retry_failed_actions();
    expect(ids_in(FAILED_KEY_A)).toEqual([]);
    await add_while_unopened("g");
    await expect_sent_once(["a", "b", "f", "g"]);
  });

  it("returns an earlier message while the newest can't be opened", async () => {
    localStorage.setItem(
      SCOPED_KEY_A,
      JSON.stringify({
        ...JSON.parse(seal([message("lost")])),
        v: 3,
        kept: [seal([message("a")])],
      }),
    );
    hoisted.on_step.value = (kind, text) => {
      if (kind === "open" && JSON.parse(text!).v === 3) {
        throw new Error("stopped");
      }
    };

    expect((await get_queue()).map((action) => action.id)).toEqual(["a"]);
    await process_offline_queue();
    await process_offline_queue();
    expect(sent_ids()).toEqual(["a"]);
  });

  it.each([
    ["stops", true],
    ["fails once", false],
  ])(
    "sends each message once when opening %s during a replay",
    async (_kind, stops) => {
      for (let step = 1; ; step += 1) {
        localStorage.clear();
        hoisted.execute_external_send.mockClear();
        localStorage.setItem(SCOPED_KEY_A, seal([message("a"), message("b")]));

        const taken = fail_at(step, stops, ["open"]);

        await process_offline_queue();
        hoisted.on_step.value = null;
        await expect_sent_once(["a", "b"]);
        if (taken() < step) return;
      }
    },
  );

  it.each([
    ["stops", true],
    ["fails once", false],
  ])(
    "lists a refused message as failed when a step %s at any point",
    async (_kind, stops) => {
      hoisted.execute_external_send.mockRejectedValue(
        Object.assign(new Error("refused"), { status: 403 }),
      );

      for (let step = 1; ; step += 1) {
        localStorage.clear();
        localStorage.setItem(SCOPED_KEY_A, seal([message("a")]));

        const taken = fail_at(step, stops);

        await process_offline_queue().catch(() => undefined);
        hoisted.on_step.value = null;
        expect([...ids_in(SCOPED_KEY_A), ...ids_in(FAILED_KEY_A)]).toContain(
          "a",
        );

        await process_offline_queue();
        expect(ids_in(SCOPED_KEY_A)).toEqual([]);
        expect(ids_in(FAILED_KEY_A)).toEqual(["a"]);
        if (taken() < step) return;
      }
    },
  );

  it("never sends a message again once its move to failed began", async () => {
    localStorage.setItem(
      SCOPED_KEY_A,
      seal([{ ...message("a"), is_failed: true }]),
    );

    await process_offline_queue();

    expect(sent_ids()).toEqual([]);
    expect(ids_in(FAILED_KEY_A)).toEqual(["a"]);

    await retry_failed_actions();
    await vi.waitFor(() => expect(sent_ids()).toEqual(["a"]));
  });

  it("sends a message that is retried during a run", async () => {
    localStorage.setItem(
      SCOPED_KEY_A,
      seal([message("a"), { ...message("b"), is_failed: true }]),
    );
    hoisted.execute_external_send.mockImplementationOnce(async () => {
      await retry_failed_actions();
    });

    await process_offline_queue();

    expect(ids_in(FAILED_KEY_A)).toEqual([]);
    expect(sent_ids()).toEqual(["a", "b"]);
    expect(ids_in(SCOPED_KEY_A)).toEqual([]);
  });

  it("keeps messages added in two tabs at the same time", async () => {
    let last: Promise<unknown> = Promise.resolve();

    vi.stubGlobal(
      "navigator",
      Object.create(navigator, {
        locks: {
          value: {
            request: (_name: string, run: () => Promise<unknown>) => {
              const next = last.then(run);

              last = next.catch(() => undefined);

              return next;
            },
          },
        },
      }),
    );
    hoisted.connected.value = false;

    vi.resetModules();

    const other_tab = await import("./offline_queue");

    await Promise.all([
      enqueue_action("send_email", message("a").payload, "a"),
      other_tab.enqueue_action("send_email", message("b").payload, "b"),
    ]);

    expect(ids_in(SCOPED_KEY_A).sort()).toEqual(["a", "b"]);
  });

  function open_as_the_app_does(is_session_over: boolean): void {
    hoisted.on_step.value = (kind, text) => {
      if (kind !== "open") return;

      const { v } = JSON.parse(text!);

      if (
        (v === 3 && is_session_over) ||
        (v === 2 && hoisted.seal_version.value === 3)
      ) {
        throw new Error("stopped");
      }
    };
  }

  function reload_with_key(): void {
    open_as_the_app_does(true);
    hoisted.seal_version.value = 2;
  }

  async function queued_ids(): Promise<string[]> {
    return (await get_queue()).map((action) => action.id).sort();
  }

  async function failed_ids(): Promise<string[]> {
    return (await get_failed_actions()).map((action) => action.id).sort();
  }

  function kept_in(key: string): string[] {
    return JSON.parse(localStorage.getItem(key)!).kept ?? [];
  }

  describe.each([
    ["plain", true, (actions: unknown[]) => JSON.stringify(actions)],
    [
      "legacy",
      true,
      (actions: unknown[]) =>
        JSON.stringify({ ...JSON.parse(seal(actions)), v: 1 }),
    ],
    ["lasting", false, seal],
  ])("a %s list while the device key is missing", (_name, opens, store) => {
    const if_opens = (...ids: string[]) => (opens ? ids : []);

    beforeEach(() => {
      hoisted.connected.value = false;
      hoisted.seal_version.value = 3;
      open_as_the_app_does(false);
    });

    it("returns each waiting message once after a reload", async () => {
      localStorage.setItem(
        SCOPED_KEY_A,
        store([message("a"), message("b"), message("c")]),
      );
      await enqueue_action("send_email", message("d").payload, "d");
      await remove_from_queue("a");
      for (const id of ["e", "f", "g", "h"]) {
        await enqueue_action("send_email", message(id).payload, id);
      }

      expect(await queued_ids()).toEqual([
        ...if_opens("b", "c"),
        ...["d", "e", "f", "g", "h"],
      ]);
      expect(kept_in(SCOPED_KEY_A)).toHaveLength(1);

      reload_with_key();

      expect(await queued_ids()).toEqual(["b", "c"]);
      hoisted.connected.value = true;
      await process_offline_queue();
      await process_offline_queue();
      expect(sent_ids().sort()).toEqual(["b", "c"]);
    });

    it("sends each message once over reloads without the key", async () => {
      localStorage.setItem(SCOPED_KEY_A, store([message("a"), message("b")]));
      await remove_from_queue("a");
      open_as_the_app_does(true);

      expect(await queued_ids()).toEqual(if_opens("b"));
      open_as_the_app_does(false);
      hoisted.connected.value = true;
      await process_offline_queue();
      reload_with_key();
      await process_offline_queue();

      expect(sent_ids()).toEqual(["b"]);
      expect(await queued_ids()).toEqual([]);
    });

    it("keeps a failed list and a retried message", async () => {
      localStorage.setItem(FAILED_KEY_A, store([message("f")]));
      await retry_failed_actions();

      expect(await queued_ids()).toEqual(if_opens("f"));
      reload_with_key();
      expect(await queued_ids()).toEqual(if_opens("f"));
      expect(await failed_ids()).toEqual(opens ? [] : ["f"]);
    });

    it("keeps earlier failed messages when one is added", async () => {
      hoisted.connected.value = true;
      localStorage.setItem(FAILED_KEY_A, store([message("f")]));
      localStorage.setItem(
        SCOPED_KEY_A,
        JSON.stringify({
          ...JSON.parse(seal([{ ...message("a"), is_failed: true }])),
          v: 3,
        }),
      );
      await process_offline_queue();

      expect(await failed_ids()).toEqual(["a", ...if_opens("f")]);
      reload_with_key();
      expect(await failed_ids()).toEqual(["f"]);
    });

    it("stays empty after a reload once it was cleared", async () => {
      localStorage.setItem(SCOPED_KEY_A, store([message("a")]));
      await clear_queue();
      reload_with_key();

      expect(await queued_ids()).toEqual([]);
    });
  });

  it("drops the kept list once all its messages are handled", async () => {
    hoisted.connected.value = false;
    hoisted.seal_version.value = 3;
    localStorage.setItem(SCOPED_KEY_A, JSON.stringify([message("a")]));
    await remove_from_queue("a");
    await enqueue_action("send_email", message("b").payload, "b");
    await remove_from_queue("b");
    await enqueue_action("send_email", message("c").payload, "c");

    expect(JSON.parse(localStorage.getItem(SCOPED_KEY_A)!)).not.toHaveProperty(
      "kept",
    );
    expect(JSON.parse(localStorage.getItem(SCOPED_KEY_A)!)).not.toHaveProperty(
      "gone",
    );
  });

  it("never lists a retried message as failed again", async () => {
    localStorage.setItem(
      FAILED_KEY_A,
      JSON.stringify({
        ...JSON.parse(seal([message("f")])),
        kept: [JSON.stringify({ ...JSON.parse(seal([message("f")])), v: 3 })],
      }),
    );
    open_as_the_app_does(true);
    await retry_failed_actions();
    await vi.waitFor(() => expect(sent_ids()).toEqual(["f"]));
    hoisted.on_step.value = null;

    expect(await failed_ids()).toEqual([]);
    await retry_failed_actions();
    await process_offline_queue();
    expect(sent_ids()).toEqual(["f"]);
  });
});
