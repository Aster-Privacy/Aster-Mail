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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  clear_pending_send_stash,
  has_pending_send_stash,
  take_pending_send_stash,
} from "@/components/compose/pending_send_stash";
import { api_client } from "@/services/api/client";
import { send_via_external_account } from "@/services/api/external_accounts";
import {
  apply_sending_status,
  reset_sending_state,
} from "@/services/sending_state";

const queue_email_to_server = vi.fn();
const queue_email = vi.fn();
const execute_external_send = vi.fn();
let undo_send_delay_ms = 0;
const undo_send_add = vi.fn();
const store_pending_send_payload = vi.fn();
const peek_pending_send_payload = vi.fn();
const reopen_undone_send = vi.fn();
const remember_queued_send_draft = vi.fn();
const forget_queued_send_draft = vi.fn();
let waiting_drafts = 0;
const adjust_stats_drafts = vi.fn();

vi.mock("@/services/queued_send_drafts", () => ({
  mark_queued_send_delivered: vi.fn(),
  remember_queued_send_draft: (...args: unknown[]) =>
    remember_queued_send_draft(...args),
  forget_queued_send_draft: (...args: unknown[]) => {
    waiting_drafts = Math.max(0, waiting_drafts - 1);
    forget_queued_send_draft(...args);
  },
  waiting_queued_send_draft_count: () => waiting_drafts,
}));

vi.mock("@/services/send_queue", () => ({
  queue_email_to_server: (...args: unknown[]) => queue_email_to_server(...args),
  queue_email: (...args: unknown[]) => queue_email(...args),
  execute_external_send: (...args: unknown[]) => execute_external_send(...args),
  get_undo_send_delay_ms: () => undo_send_delay_ms,
}));

vi.mock("@/hooks/use_undo_send", () => ({
  undo_send_manager: {
    add: (...args: unknown[]) => undo_send_add(...args),
    remove: vi.fn(),
  },
  store_pending_send_payload: (...args: unknown[]) =>
    store_pending_send_payload(...args),
  peek_pending_send_payload: (...args: unknown[]) =>
    peek_pending_send_payload(...args),
  reopen_undone_send: (...args: unknown[]) => reopen_undone_send(...args),
}));

vi.mock("@/services/api/external_accounts", () => ({
  send_via_external_account: vi.fn(),
}));

vi.mock("@/services/crypto/attachment_crypto", () => ({
  prepare_external_attachments: vi.fn(async () => []),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(() => "toast_1"),
  dismiss_toast: vi.fn(),
}));

vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: vi.fn(),
}));

vi.mock("@/hooks/use_mail_stats", () => ({
  invalidate_mail_stats: vi.fn(),
  adjust_stats_drafts: (...args: unknown[]) => adjust_stats_drafts(...args),
}));

const emit_thread_reply_optimistic = vi.fn();
const emit_thread_reply_sent = vi.fn();
const emit_thread_reply_cancelled = vi.fn();

vi.mock("@/hooks/mail_events", () => ({
  emit_email_sent: vi.fn(),
  emit_thread_reply_optimistic: (...args: unknown[]) =>
    emit_thread_reply_optimistic(...args),
  emit_thread_reply_sent: (...args: unknown[]) =>
    emit_thread_reply_sent(...args),
  emit_thread_reply_cancelled: (...args: unknown[]) =>
    emit_thread_reply_cancelled(...args),
}));

const {
  execute_internal_send,
  execute_mixed_send,
  execute_external_email_send,
  execute_external_account_email_send,
} = await import("@/components/compose/compose_send_actions");
const { clear_mobile_compose_stash, read_mobile_compose_stash } =
  await import("@/components/toast/undone_send_draft");

function make_ctx(overrides: Record<string, unknown> = {}) {
  return {
    undo_send_enabled: false,
    undo_send_seconds: 0,
    undo_send_period: "off",
    message: "",
    session_storage_key: "compose_test",
    on_close: vi.fn(),
    reset_form: vi.fn(),
    set_queued_email_id: vi.fn(),
    t: (key: string) => key,
    ...overrides,
  } as never;
}

const email_data = {
  to: ["someone@example.com"],
  subject: "hello",
  body: "body",
};

describe("send actions report whether the message was handed off", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    undo_send_delay_ms = 0;
  });

  it("reports failure when the immediate internal queue refuses the message", async () => {
    queue_email.mockReturnValue(null);

    await expect(execute_internal_send(make_ctx(), email_data)).resolves.toBe(
      false,
    );
  });

  it("reports success when the immediate internal queue accepts the message", async () => {
    queue_email.mockReturnValue("queued_1");

    await expect(execute_internal_send(make_ctx(), email_data)).resolves.toBe(
      true,
    );
  });

  it("closes the window and keeps the draft when an immediate external send throws", async () => {
    execute_external_send.mockRejectedValue(new Error("smtp refused"));
    const confirm_draft_deleted = vi.fn(async () => {});
    const ctx = make_ctx({ confirm_draft_deleted }) as unknown as {
      on_close: ReturnType<typeof vi.fn>;
    };

    await expect(
      execute_external_email_send(ctx as never, email_data),
    ).resolves.toBe(false);

    expect(ctx.on_close).toHaveBeenCalledTimes(1);
    expect(confirm_draft_deleted).not.toHaveBeenCalled();
  });

  it("reopens the message when an immediate external send throws", async () => {
    execute_external_send.mockRejectedValue(new Error("smtp refused"));

    await execute_external_email_send(make_ctx(), email_data);

    expect(reopen_undone_send).toHaveBeenCalledTimes(1);
    const [, pending, payload] = reopen_undone_send.mock.calls[0];

    expect(pending.to).toEqual(email_data.to);
    expect(payload.subject).toBe("hello");
    expect(payload.body).toBe("body");
  });

  it("reopens a failed mobile send without writing it to browser storage", async () => {
    const draft_fields = {
      draft_options: { force_pgp: true, other_option: 1 },
      unknown_fields: { other_field: "kept" },
    };

    sessionStorage.clear();
    execute_external_send.mockRejectedValue(new Error("smtp refused"));

    await execute_external_email_send(
      make_ctx({
        session_storage_key: "astermail_mobile_compose",
        draft_fields,
      }),
      {
        ...email_data,
        subject: "private subject",
        body: "private body",
        bcc: ["hidden@example.com"],
        expires_at: "2099-01-02T03:04:05.000Z",
        expiry_password: "swordfish",
      },
    );

    expect(JSON.parse(read_mobile_compose_stash()!)).toMatchObject({
      subject: "private subject",
      expires_at: "2099-01-02T03:04:05.000Z",
      expiry_password: "swordfish",
      ...draft_fields,
    });
    clear_mobile_compose_stash();

    const stored = JSON.stringify([
      Object.values({ ...sessionStorage }),
      Object.values({ ...localStorage }),
    ]);

    expect(stored).not.toContain("private subject");
    expect(stored).not.toContain("private body");
    expect(stored).not.toContain("hidden@example.com");
    expect(stored).not.toContain("swordfish");
    expect(reopen_undone_send).toHaveBeenCalledWith(
      expect.any(String),
      expect.anything(),
      expect.objectContaining({
        subject: "private subject",
        body: "private body",
        bcc: ["hidden@example.com"],
      }),
    );
  });

  it("does not reopen the message when an immediate external send succeeds", async () => {
    execute_external_send.mockResolvedValue(undefined);

    await execute_external_email_send(make_ctx(), email_data);

    expect(reopen_undone_send).not.toHaveBeenCalled();
  });

  it("closes the window before an immediate external send finishes", async () => {
    let finish_send: () => void = () => {};

    execute_external_send.mockReturnValue(
      new Promise<void>((resolve) => {
        finish_send = resolve;
      }),
    );
    const confirm_draft_deleted = vi.fn(async () => {});
    const ctx = make_ctx({ confirm_draft_deleted }) as unknown as {
      on_close: ReturnType<typeof vi.fn>;
    };

    const pending = execute_external_email_send(ctx as never, email_data);

    expect(ctx.on_close).toHaveBeenCalledTimes(1);
    expect(confirm_draft_deleted).not.toHaveBeenCalled();

    finish_send();
    await pending;

    expect(confirm_draft_deleted).toHaveBeenCalledTimes(1);
  });

  it("keeps the draft while a secure external send is only scheduled", async () => {
    undo_send_delay_ms = 30000;
    const confirm_draft_deleted = vi.fn(async () => {});

    await expect(
      execute_external_email_send(make_ctx({ confirm_draft_deleted }), {
        ...email_data,
        secure_external: true,
      }),
    ).resolves.toBe(false);

    expect(confirm_draft_deleted).not.toHaveBeenCalled();
  });

  it("never puts an expiring external send without a password in the undo queue", async () => {
    undo_send_delay_ms = 30000;

    await execute_external_email_send(make_ctx(), {
      ...email_data,
      expires_at: "2030-01-01T00:00:00.000Z",
    });

    expect(queue_email_to_server).not.toHaveBeenCalled();
    expect(undo_send_add).toHaveBeenCalledTimes(1);
  });

  it("deletes the draft once the scheduled secure external send is delivered", async () => {
    undo_send_delay_ms = 30000;
    execute_external_send.mockResolvedValue(undefined);
    const confirm_draft_deleted = vi.fn(async () => {});

    await execute_external_email_send(make_ctx({ confirm_draft_deleted }), {
      ...email_data,
      secure_external: true,
    });

    const pending = undo_send_add.mock.calls[0][0] as {
      on_send_immediately: () => Promise<void>;
    };

    await pending.on_send_immediately();

    expect(confirm_draft_deleted).toHaveBeenCalledTimes(1);
  });

  it("keeps the encryption requirement on an expiring send without a password", async () => {
    execute_external_send.mockResolvedValue(undefined);

    await execute_external_email_send(
      make_ctx(),
      { ...email_data, expires_at: "2030-01-01T00:00:00.000Z" },
      false,
      null,
      true,
    );

    expect(execute_external_send.mock.calls[0][0]).toMatchObject({
      encryption_options: { require_encryption: true },
    });
  });

  it("keeps the encryption choice on an expiring send without a password", async () => {
    execute_external_send.mockResolvedValue(undefined);

    await execute_external_email_send(
      make_ctx(),
      { ...email_data, expires_at: "2030-01-01T00:00:00.000Z" },
      true,
      true,
    );

    expect(execute_external_send.mock.calls[0][0].force_pgp).toBe(true);
  });

  it("leaves the encryption choice off a password link", async () => {
    execute_external_send.mockResolvedValue(undefined);

    await execute_external_email_send(
      make_ctx(),
      {
        ...email_data,
        expires_at: "2030-01-01T00:00:00.000Z",
        expiry_password: "Correct-Horse-Battery-9",
        secure_external: true,
      },
      true,
      true,
    );

    expect(execute_external_send.mock.calls[0][0].force_pgp).toBeUndefined();
  });

  it("leaves a password link out of the encryption requirement", async () => {
    execute_external_send.mockResolvedValue(undefined);

    await execute_external_email_send(
      make_ctx(),
      {
        ...email_data,
        expires_at: "2030-01-01T00:00:00.000Z",
        expiry_password: "Correct-Horse-Battery-9",
        secure_external: true,
      },
      false,
      null,
      true,
    );

    expect(execute_external_send.mock.calls[0][0]).toMatchObject({
      encryption_options: { require_encryption: false },
    });
  });
});

describe("the stashed plaintext message is cleared once it is no longer needed", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    undo_send_delay_ms = 30000;
    clear_pending_send_stash("compose_test");
  });

  it("clears the stash after a queued internal send is delivered", async () => {
    queue_email_to_server.mockResolvedValue({ queue_id: "q1" });

    await execute_internal_send(
      make_ctx({ message: "secret body" }),
      email_data,
    );

    expect(has_pending_send_stash("compose_test")).toBe(true);

    const callbacks = queue_email_to_server.mock.calls[0][2] as {
      on_sent: () => void;
    };

    callbacks.on_sent();

    expect(has_pending_send_stash("compose_test")).toBe(false);
  });

  it("keeps the stash when a queued internal send fails", async () => {
    queue_email_to_server.mockResolvedValue({ queue_id: "q2" });

    await execute_internal_send(
      make_ctx({ message: "secret body" }),
      email_data,
    );

    const callbacks = queue_email_to_server.mock.calls[0][2] as {
      on_error: (error: string) => void;
    };

    callbacks.on_error("smtp refused");

    expect(has_pending_send_stash("compose_test")).toBe(true);
  });

  it("clears the stash after a scheduled secure external send is delivered", async () => {
    execute_external_send.mockResolvedValue(undefined);

    await execute_external_email_send(make_ctx({ message: "secret body" }), {
      ...email_data,
      secure_external: true,
    });

    expect(has_pending_send_stash("compose_test")).toBe(true);

    const pending = undo_send_add.mock.calls[0][0] as {
      on_send_immediately: () => Promise<void>;
    };

    await pending.on_send_immediately();

    expect(has_pending_send_stash("compose_test")).toBe(false);
  });
});

describe("the pending payload keeps the draft context for undo", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    undo_send_delay_ms = 10_000;
  });

  it("stores the reply context, expiry, and thread token alongside the message", async () => {
    queue_email_to_server.mockResolvedValue({ queue_id: "queue_9" });

    const ctx = make_ctx({
      undo_send_enabled: true,
      undo_send_seconds: 10,
      undo_send_period: "seconds",
      edit_draft: {
        id: "",
        version: 0,
        draft_type: "reply",
        reply_to_id: "mail-uuid",
        rfc_message_id: "<abc@example.com>",
        thread_token: "thread-1",
        to_recipients: [],
        cc_recipients: [],
        bcc_recipients: [],
        subject: "",
        message: "",
        updated_at: "",
      },
    });

    await execute_internal_send(ctx, {
      ...email_data,
      expires_at: "2030-01-01T00:00:00.000Z",
    });

    expect(store_pending_send_payload).toHaveBeenCalledWith(
      "queue_9",
      expect.objectContaining({
        draft_type: "reply",
        reply_to_id: "mail-uuid",
        rfc_message_id: "<abc@example.com>",
        thread_token: "thread-1",
        expires_at: "2030-01-01T00:00:00.000Z",
        restore_verbatim: true,
      }),
    );
    expect(undo_send_add).toHaveBeenCalledWith(
      expect.objectContaining({ thread_token: "thread-1" }),
    );
  });
});

describe("undo keeps the compose mode", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    undo_send_delay_ms = 10_000;
    clear_pending_send_stash("compose_test");
  });

  const undo_ctx = (overrides: Record<string, unknown> = {}) =>
    make_ctx({
      undo_send_enabled: true,
      undo_send_seconds: 10,
      undo_send_period: "seconds",
      message: "a &lt;b&gt;<br>c",
      ...overrides,
    });

  it("marks a plain text message in the undo payload and the stash", async () => {
    queue_email_to_server.mockResolvedValue({ queue_id: "queue_plain" });

    await execute_internal_send(undo_ctx({ is_plain_text: true }), {
      ...email_data,
      body: "a &lt;b&gt;<br>c",
    });

    expect(store_pending_send_payload).toHaveBeenCalledWith(
      "queue_plain",
      expect.objectContaining({
        body: "a &lt;b&gt;<br>c",
        is_plain_text: true,
      }),
    );
    expect(take_pending_send_stash("compose_test")).toMatchObject({
      message: "a &lt;b&gt;<br>c",
      is_plain_text: true,
    });
  });

  it("leaves a rich message unmarked", async () => {
    queue_email_to_server.mockResolvedValue({ queue_id: "queue_rich" });

    await execute_internal_send(undo_ctx(), email_data);

    expect(
      store_pending_send_payload.mock.calls[0][1].is_plain_text,
    ).toBeUndefined();
    expect(
      take_pending_send_stash("compose_test")?.is_plain_text,
    ).toBeUndefined();
  });
});

describe("send actions stop before closing when the plan lacks the feature", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    undo_send_delay_ms = 30000;
  });

  const locked_ctx = (on_close: () => void) =>
    make_ctx({
      on_close,
      limits_loaded: true,
      is_feature_locked: (key: string) =>
        key === "has_email_expiration" ||
        key === "has_password_protected_messages",
    });

  it("keeps the composer open for a locked password-protected external send", async () => {
    const on_close = vi.fn();

    await expect(
      execute_external_email_send(locked_ctx(on_close), {
        ...email_data,
        expires_at: "2030-01-01T00:00:00.000Z",
        expiry_password: "hunter22",
        secure_external: true,
      }),
    ).resolves.toBe(false);

    expect(on_close).not.toHaveBeenCalled();
    expect(undo_send_add).not.toHaveBeenCalled();
    expect(execute_external_send).not.toHaveBeenCalled();
  });

  it("never queues a locked internal send with an expiry", async () => {
    const on_close = vi.fn();

    await expect(
      execute_internal_send(locked_ctx(on_close), {
        ...email_data,
        expires_at: "2030-01-01T00:00:00.000Z",
      }),
    ).resolves.toBe(false);

    expect(on_close).not.toHaveBeenCalled();
    expect(queue_email_to_server).not.toHaveBeenCalled();
  });

  it("sends normally when the plan includes the feature", async () => {
    undo_send_delay_ms = 0;
    execute_external_send.mockResolvedValue(undefined);

    await execute_external_email_send(
      make_ctx({ limits_loaded: true, is_feature_locked: () => false }),
      {
        ...email_data,
        expires_at: "2030-01-01T00:00:00.000Z",
        expiry_password: "hunter22",
        secure_external: true,
      },
    );

    expect(execute_external_send).toHaveBeenCalledTimes(1);
  });
});

describe("a queued send that fails after compose closes returns to Drafts", () => {
  const attachment = {
    id: "att_1",
    name: "photo.jpg",
    size: "1 MB",
    size_bytes: 1_048_576,
    mime_type: "image/jpeg",
    data: new ArrayBuffer(8),
  };

  const with_attachment = {
    ...email_data,
    attachments: [attachment],
  } as never;

  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
  });

  it("saves the message with its attachments when the server queue fails", async () => {
    undo_send_delay_ms = 10_000;
    queue_email_to_server.mockResolvedValue({ queue_id: "q_fail" });
    const on_send_failed = vi.fn();

    await execute_internal_send(make_ctx({ on_send_failed }), with_attachment);

    const callbacks = queue_email_to_server.mock.calls[0][2] as {
      on_error: (error: string) => void;
    };

    callbacks.on_error("timeout");

    expect(on_send_failed).toHaveBeenCalledTimes(1);
    expect(on_send_failed).toHaveBeenCalledWith(
      expect.objectContaining({ attachments: [attachment] }),
    );
  });

  it("saves the message with its attachments when an immediate send fails", async () => {
    undo_send_delay_ms = 0;
    queue_email.mockReturnValue("local_fail");
    const on_send_failed = vi.fn();

    await execute_internal_send(make_ctx({ on_send_failed }), with_attachment);

    const queued = queue_email.mock.calls[0][0] as {
      on_error: (error: string) => void;
    };

    queued.on_error("upload failed");

    expect(on_send_failed).toHaveBeenCalledWith(
      expect.objectContaining({ attachments: [attachment] }),
    );
  });

  it("leaves compose open without a new draft when the send fails before hand-off", async () => {
    undo_send_delay_ms = 10_000;
    const on_send_failed = vi.fn();
    const on_close = vi.fn();

    queue_email_to_server.mockImplementation(
      async (
        _data: unknown,
        _delay: number,
        callbacks: { on_error: (e: string) => void },
      ) => {
        callbacks.on_error("no keys");

        return null;
      },
    );

    await expect(
      execute_internal_send(
        make_ctx({ on_send_failed, on_close }),
        with_attachment,
      ),
    ).resolves.toBe(false);

    expect(on_send_failed).not.toHaveBeenCalled();
    expect(on_close).not.toHaveBeenCalled();
  });
});

describe("a sent reply appears in its thread right away", () => {
  const reply_draft = {
    id: "",
    version: 0,
    draft_type: "reply",
    reply_to_id: "original-1",
    thread_token: "thread-7",
    to_recipients: [],
    cc_recipients: [],
    bcc_recipients: [],
    subject: "",
    message: "",
    updated_at: "",
  };
  const echo_sender = { name: "Me", email: "me@example.com" };
  const reply_data = { ...email_data, thread_id: "thread-7" };

  function server_queue_callbacks(): {
    on_sent: () => void;
    on_cancelled: () => void;
    on_error: (error: string) => void;
  } {
    return queue_email_to_server.mock.calls[0][2];
  }

  beforeEach(() => {
    vi.clearAllMocks();
    undo_send_delay_ms = 10_000;
    queue_email_to_server.mockResolvedValue({ queue_id: "queue_echo" });
  });

  function reply_ctx(overrides: Record<string, unknown> = {}) {
    return make_ctx({
      undo_send_enabled: true,
      undo_send_seconds: 10,
      undo_send_period: "seconds",
      edit_draft: reply_draft,
      echo_sender,
      ...overrides,
    });
  }

  it("keeps an edited subject in the same thread", async () => {
    await execute_internal_send(reply_ctx(), {
      ...reply_data,
      subject: "Different topic",
      in_reply_to: "<original@example.com>",
    });

    expect(queue_email_to_server.mock.calls[0][0]).toEqual(
      expect.objectContaining({
        subject: "Different topic",
        thread_id: "thread-7",
        in_reply_to: "<original@example.com>",
      }),
    );
    expect(store_pending_send_payload).toHaveBeenCalledWith(
      "queue_echo",
      expect.objectContaining({ subject: "Different topic" }),
    );
  });

  it("adds the reply to the thread as soon as it is queued", async () => {
    await execute_internal_send(reply_ctx(), reply_data);

    expect(emit_thread_reply_optimistic).toHaveBeenCalledTimes(1);
    expect(emit_thread_reply_optimistic).toHaveBeenCalledWith(
      expect.objectContaining({
        thread_token: "thread-7",
        original_email_id: "original-1",
        optimistic_id: "queue_echo",
        sender_email: "me@example.com",
        subject: "hello",
        body: "body",
      }),
    );
    expect(undo_send_add).toHaveBeenCalledWith(
      expect.objectContaining({ optimistic_id: "queue_echo" }),
    );
  });

  it("shows a plain text reply in the thread exactly as it is sent", async () => {
    const body = "First line<br>Use &lt;project&gt;";

    await execute_internal_send(reply_ctx({ is_plain_text: true }), {
      ...reply_data,
      body,
    });

    expect(queue_email_to_server.mock.calls[0][0]).toEqual(
      expect.objectContaining({ body }),
    );
    expect(emit_thread_reply_optimistic).toHaveBeenCalledWith(
      expect.objectContaining({ body }),
    );
  });

  it("removes the reply from the thread when the send is undone", async () => {
    await execute_internal_send(reply_ctx(), reply_data);
    server_queue_callbacks().on_cancelled();

    expect(emit_thread_reply_cancelled).toHaveBeenCalledWith({
      optimistic_id: "queue_echo",
      thread_token: "thread-7",
    });
    expect(emit_thread_reply_sent).not.toHaveBeenCalled();
  });

  it("removes the reply from the thread when the send fails", async () => {
    await execute_internal_send(reply_ctx(), reply_data);
    server_queue_callbacks().on_error("failed");

    expect(emit_thread_reply_cancelled).toHaveBeenCalledTimes(1);
  });

  it("confirms the reply once it is delivered", async () => {
    await execute_internal_send(reply_ctx(), reply_data);
    server_queue_callbacks().on_sent();

    expect(emit_thread_reply_sent).toHaveBeenCalledWith({
      thread_token: "thread-7",
      original_email_id: "original-1",
      optimistic_id: "queue_echo",
    });
    server_queue_callbacks().on_cancelled();
    expect(emit_thread_reply_cancelled).not.toHaveBeenCalled();
  });

  it("keeps typed tags in a plain text reply as text in the thread", async () => {
    await execute_internal_send(reply_ctx({ is_plain_text: true }), {
      ...reply_data,
      body: "&lt;b&gt;hi&lt;/b&gt;",
    });

    const echoed = emit_thread_reply_optimistic.mock.calls[0][0];

    expect(echoed.body).not.toContain("<b>");
  });

  it("does not add a new message or forward to a thread", async () => {
    await execute_internal_send(
      reply_ctx({ edit_draft: { ...reply_draft, draft_type: "forward" } }),
      reply_data,
    );
    await execute_internal_send(
      reply_ctx({ edit_draft: undefined }),
      email_data,
    );

    expect(emit_thread_reply_optimistic).not.toHaveBeenCalled();
  });
});

describe("undo and queued sends keep the draft until delivery", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    undo_send_delay_ms = 30000;
  });

  const kept = { id: "draft_1", version: 3 };

  it("keeps the draft when a scheduled secure external send is undone", async () => {
    const confirm_draft_deleted = vi.fn(async () => {});
    const persist_unsent_draft = vi.fn(async () => ({
      id: "draft_2",
      version: 4,
    }));
    const payload: Record<string, unknown> = {};

    peek_pending_send_payload.mockReturnValue(payload);

    await execute_external_email_send(
      make_ctx({ confirm_draft_deleted, persist_unsent_draft }),
      { ...email_data, secure_external: true },
    );

    const pending = undo_send_add.mock.calls[0][0] as {
      on_undo?: () => void;
    };

    pending.on_undo?.();
    await Promise.resolve();
    await Promise.resolve();

    expect(confirm_draft_deleted).not.toHaveBeenCalled();
    expect(persist_unsent_draft).toHaveBeenCalledTimes(1);
    expect(payload).toMatchObject({ draft_id: "draft_2", draft_version: 4 });
  });

  it("keeps the draft when a connected account send is undone", async () => {
    const confirm_draft_deleted = vi.fn(async () => {});
    const persist_unsent_draft = vi.fn(async () => null);

    await expect(
      execute_external_account_email_send(
        make_ctx({ confirm_draft_deleted, persist_unsent_draft }),
        { ...email_data, sender_alias_hash: "account_token" },
      ),
    ).resolves.toBe(false);

    const pending = undo_send_add.mock.calls[0][0] as {
      on_undo?: () => void;
      timeout_id: number;
    };

    window.clearTimeout(pending.timeout_id);
    pending.on_undo?.();
    await Promise.resolve();

    expect(confirm_draft_deleted).not.toHaveBeenCalled();
    expect(persist_unsent_draft).toHaveBeenCalledTimes(1);
  });

  it("stores the kept draft in the undo payload", async () => {
    queue_email_to_server.mockResolvedValue({ queue_id: "queue_d" });

    await execute_internal_send(
      make_ctx({ get_kept_draft: () => kept }),
      email_data,
    );

    expect(store_pending_send_payload).toHaveBeenCalledWith(
      "queue_d",
      expect.objectContaining({ draft_id: "draft_1", draft_version: 3 }),
    );
  });

  it("deletes the draft only when a queued internal send is delivered", async () => {
    queue_email_to_server.mockResolvedValue({ queue_id: "queue_s" });
    const confirm_draft_deleted = vi.fn(async () => {});

    await expect(
      execute_internal_send(
        make_ctx({ confirm_draft_deleted, get_kept_draft: () => kept }),
        email_data,
      ),
    ).resolves.toBe(true);

    expect(confirm_draft_deleted).not.toHaveBeenCalled();
    expect(remember_queued_send_draft).toHaveBeenCalledWith(
      "queue_s",
      "draft_1",
    );

    const callbacks = queue_email_to_server.mock.calls[0][2] as {
      on_sent: () => void;
    };

    waiting_drafts = 1;
    adjust_stats_drafts.mockClear();
    callbacks.on_sent();

    expect(confirm_draft_deleted).toHaveBeenCalledTimes(1);
    expect(forget_queued_send_draft).not.toHaveBeenCalledWith("queue_s");

    await vi.waitFor(() =>
      expect(forget_queued_send_draft).toHaveBeenCalledWith("queue_s"),
    );
    expect(adjust_stats_drafts).toHaveBeenCalledWith(-1);
  });

  it("tracks a draft whose first save lands after the hand-off", async () => {
    queue_email_to_server.mockResolvedValue({ queue_id: "queue_l" });
    let resolve_draft: (draft: typeof kept) => void = () => {};
    const await_kept_draft = () =>
      new Promise<typeof kept>((resolve) => {
        resolve_draft = resolve;
      });

    await execute_internal_send(
      make_ctx({ get_kept_draft: () => null, await_kept_draft }),
      email_data,
    );

    expect(remember_queued_send_draft).not.toHaveBeenCalledWith(
      "queue_l",
      "draft_1",
    );

    resolve_draft(kept);
    await Promise.resolve();
    await Promise.resolve();

    expect(remember_queued_send_draft).toHaveBeenCalledWith(
      "queue_l",
      "draft_1",
    );
  });

  it("does not track a late draft once the send has settled", async () => {
    queue_email_to_server.mockResolvedValue({ queue_id: "queue_m" });
    let resolve_draft: (draft: typeof kept) => void = () => {};
    const await_kept_draft = () =>
      new Promise<typeof kept>((resolve) => {
        resolve_draft = resolve;
      });

    await execute_internal_send(
      make_ctx({ get_kept_draft: () => null, await_kept_draft }),
      email_data,
    );

    const callbacks = queue_email_to_server.mock.calls[0][2] as {
      on_cancelled: () => void;
    };

    callbacks.on_cancelled();
    resolve_draft(kept);
    await Promise.resolve();
    await Promise.resolve();

    expect(remember_queued_send_draft).not.toHaveBeenCalledWith(
      "queue_m",
      "draft_1",
    );
  });

  it("keeps the draft when a queued internal send is canceled or fails", async () => {
    queue_email_to_server.mockResolvedValue({ queue_id: "queue_c" });
    const confirm_draft_deleted = vi.fn(async () => {});

    await execute_internal_send(
      make_ctx({ confirm_draft_deleted }),
      email_data,
    );

    const callbacks = queue_email_to_server.mock.calls[0][2] as {
      on_cancelled: () => void;
      on_error: (error: string) => void;
    };

    callbacks.on_cancelled();
    callbacks.on_error("smtp refused");

    expect(confirm_draft_deleted).not.toHaveBeenCalled();
    expect(forget_queued_send_draft).toHaveBeenCalledWith("queue_c");
  });

  it("deletes the draft only when a queued external send is delivered", async () => {
    queue_email_to_server.mockResolvedValue({ queue_id: "queue_e" });
    const confirm_draft_deleted = vi.fn(async () => {});

    await expect(
      execute_external_email_send(
        make_ctx({ confirm_draft_deleted }),
        email_data,
      ),
    ).resolves.toBe(true);

    expect(confirm_draft_deleted).not.toHaveBeenCalled();

    const callbacks = queue_email_to_server.mock.calls[0][2] as {
      on_sent: () => void;
    };

    callbacks.on_sent();

    expect(confirm_draft_deleted).toHaveBeenCalledTimes(1);
  });

  it("deletes the draft only when an immediate internal send completes", async () => {
    undo_send_delay_ms = 0;
    queue_email.mockReturnValue("local_1");
    const confirm_draft_deleted = vi.fn(async () => {});

    await execute_internal_send(
      make_ctx({ confirm_draft_deleted }),
      email_data,
    );

    expect(confirm_draft_deleted).not.toHaveBeenCalled();

    const options = queue_email.mock.calls[0][0] as {
      on_complete: () => void;
    };

    options.on_complete();

    expect(confirm_draft_deleted).toHaveBeenCalledTimes(1);
  });
});

describe("a sent reply carries the server id to the thread", () => {
  const reply_ctx = (overrides: Record<string, unknown> = {}) =>
    make_ctx({
      echo_sender: { name: "Me", email: "me@example.com" },
      edit_draft: {
        id: "",
        version: 0,
        draft_type: "reply",
        reply_to_id: "mail-uuid",
        thread_token: "thread-7",
        to_recipients: [],
        cc_recipients: [],
        bcc_recipients: [],
        subject: "",
        message: "",
        updated_at: "",
      },
      ...overrides,
    });
  const reply_data = { ...email_data, thread_id: "thread-7" };

  function optimistic_id_of_echo(): string {
    const echo = emit_thread_reply_optimistic.mock.calls[0][0] as {
      optimistic_id: string;
    };

    return echo.optimistic_id;
  }

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("passes the id from a server queued reply", async () => {
    undo_send_delay_ms = 10_000;
    queue_email_to_server.mockResolvedValue({ queue_id: "queue_7" });

    await execute_internal_send(
      reply_ctx({
        undo_send_enabled: true,
        undo_send_seconds: 10,
        undo_send_period: "seconds",
      }),
      reply_data,
    );

    const callbacks = queue_email_to_server.mock.calls[0][2] as {
      on_sent: (sent_id?: string) => void;
    };

    callbacks.on_sent("server_mail_7");

    expect(emit_thread_reply_sent).toHaveBeenCalledWith({
      thread_token: "thread-7",
      original_email_id: "mail-uuid",
      optimistic_id: optimistic_id_of_echo(),
      sent_id: "server_mail_7",
    });
  });

  it("passes the id from an immediately sent reply", async () => {
    undo_send_delay_ms = 0;
    queue_email.mockReturnValue("local_8");

    await execute_internal_send(reply_ctx(), reply_data);

    const queued = queue_email.mock.calls[0][0] as {
      on_complete: (sent_id?: string) => void;
    };

    queued.on_complete("server_mail_8");

    expect(emit_thread_reply_sent).toHaveBeenCalledWith({
      thread_token: "thread-7",
      original_email_id: "mail-uuid",
      optimistic_id: optimistic_id_of_echo(),
      sent_id: "server_mail_8",
    });
  });

  it("passes the id from an immediate external reply", async () => {
    undo_send_delay_ms = 0;
    execute_external_send.mockResolvedValue("server_mail_9");

    await execute_external_email_send(reply_ctx(), reply_data);

    expect(emit_thread_reply_sent).toHaveBeenCalledWith({
      thread_token: "thread-7",
      original_email_id: "mail-uuid",
      optimistic_id: optimistic_id_of_echo(),
      sent_id: "server_mail_9",
    });
  });
});

describe("connected account sends carry pasted images as inline parts", () => {
  const pasted_body = '<p>See this</p><img src="data:image/png;base64,AQID">';

  beforeEach(async () => {
    vi.clearAllMocks();
    undo_send_delay_ms = 0;
    const crypto_module = await import("@/services/crypto/attachment_crypto");

    vi.mocked(crypto_module.prepare_external_attachments).mockImplementation(((
      attachments: { name: string; content_id?: string; is_inline?: boolean }[],
    ) =>
      attachments.map((a) => ({
        data: "",
        filename: a.name,
        content_type: "image/png",
        size_bytes: 3,
        content_id: a.content_id,
        is_inline: a.is_inline,
      }))) as never);
  });

  async function sent_call() {
    const accounts = await import("@/services/api/external_accounts");
    const send = vi.mocked(accounts.send_via_external_account);

    expect(send).toHaveBeenCalledTimes(1);

    return send.mock.calls[0];
  }

  it("moves a pasted image out of the body on an immediate send", async () => {
    const accounts = await import("@/services/api/external_accounts");

    vi.mocked(accounts.send_via_external_account).mockResolvedValue({
      data: {},
    } as never);

    await execute_external_account_email_send(make_ctx(), {
      ...email_data,
      body: pasted_body,
      sender_alias_hash: "account_token",
    });

    const call = await sent_call();
    const body = call[5] as string;
    const attachments = call[6] as {
      content_id?: string;
      is_inline?: boolean;
    }[];

    expect(body).not.toContain("data:image");
    expect(body).toMatch(/cid:img_[^"]+@astermail\.org/);
    expect(attachments).toHaveLength(1);
    expect(attachments[0].is_inline).toBe(true);
    expect(body).toContain(`cid:${attachments[0].content_id}`);
  });

  it("moves a pasted image out of the body when an undo send goes out", async () => {
    undo_send_delay_ms = 30000;
    const accounts = await import("@/services/api/external_accounts");

    vi.mocked(accounts.send_via_external_account).mockResolvedValue({
      data: {},
    } as never);

    await execute_external_account_email_send(make_ctx(), {
      ...email_data,
      body: pasted_body,
      sender_alias_hash: "account_token",
    });

    const pending = undo_send_add.mock.calls[0][0] as {
      on_send_immediately: () => Promise<void>;
      timeout_id: number;
    };

    window.clearTimeout(pending.timeout_id);
    await pending.on_send_immediately();

    const call = await sent_call();
    const attachments = call[6] as { is_inline?: boolean }[];

    expect(call[5]).not.toContain("data:image");
    expect(attachments?.[0]?.is_inline).toBe(true);
  });

  it("keeps a plain text body unchanged", async () => {
    const accounts = await import("@/services/api/external_accounts");

    vi.mocked(accounts.send_via_external_account).mockResolvedValue({
      data: {},
    } as never);

    await execute_external_account_email_send(
      make_ctx({ is_plain_text: true }),
      {
        ...email_data,
        body: "plain words",
        sender_alias_hash: "account_token",
      },
    );

    const call = await sent_call();

    expect(call[5]).toBe("plain words");
    expect(call[6]).toBeUndefined();
  });

  it("sends the account display name as the sender name", async () => {
    const accounts = await import("@/services/api/external_accounts");

    vi.mocked(accounts.send_via_external_account).mockResolvedValue({
      data: {},
    } as never);

    await execute_external_account_email_send(make_ctx(), {
      ...email_data,
      sender_alias_hash: "account_token",
      sender_display_name: "Jane Doe",
    });

    const call = await sent_call();

    expect(call[9]).toBe("Jane Doe");
  });
});

describe("an immediate internal send keeps the lane notice until it seals", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    undo_send_delay_ms = 0;
  });

  function hand_off_send() {
    const release = vi.fn();
    const defer_lane_release = vi.fn(() => release);

    return {
      release,
      ctx: make_ctx({ defer_lane_release }),
      defer_lane_release,
    };
  }

  it("holds the notice past the hand-off and releases it once delivered", async () => {
    queue_email.mockReturnValue("queued_1");
    const { release, ctx, defer_lane_release } = hand_off_send();

    await expect(execute_internal_send(ctx, email_data)).resolves.toBe(true);
    expect(defer_lane_release).toHaveBeenCalledTimes(1);
    expect(release).not.toHaveBeenCalled();

    queue_email.mock.calls[0][0].on_complete("sent_1");
    expect(release).toHaveBeenCalledTimes(1);
  });

  it("releases the notice when the queued send fails or is canceled", async () => {
    for (const end of ["on_error", "on_cancel"] as const) {
      queue_email.mockClear();
      queue_email.mockReturnValue("queued_1");
      const { release, ctx } = hand_off_send();

      await execute_internal_send(ctx, email_data);
      queue_email.mock.calls[0][0][end]("failed");
      expect(release).toHaveBeenCalledTimes(1);
    }
  });

  it("releases the notice when the queue refuses the message", async () => {
    queue_email.mockReturnValue(null);
    const { release, ctx } = hand_off_send();

    await expect(execute_internal_send(ctx, email_data)).resolves.toBe(false);
    expect(release).toHaveBeenCalledTimes(1);
  });
});

describe("undo entries keep the account that wrote the message", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    undo_send_delay_ms = 30000;
    clear_pending_send_stash("compose_test");
  });

  function added_owner(): string | undefined {
    const pending = undo_send_add.mock.calls[0][0] as {
      owner_account_id?: string;
      timeout_id?: number;
    };

    if (pending.timeout_id !== undefined) {
      window.clearTimeout(pending.timeout_id);
    }

    return pending.owner_account_id;
  }

  it("records the owner on a queued internal send", async () => {
    queue_email_to_server.mockResolvedValue({ queue_id: "queue_owned" });

    await execute_internal_send(
      make_ctx({ send_owner: "account-a" }),
      email_data,
    );

    expect(added_owner()).toBe("account-a");
  });

  it("records the owner on a scheduled external send", async () => {
    await execute_external_email_send(make_ctx({ send_owner: "account-a" }), {
      ...email_data,
      secure_external: true,
    });

    expect(added_owner()).toBe("account-a");
  });

  it("records the owner on a connected account send", async () => {
    await execute_external_account_email_send(
      make_ctx({ send_owner: "account-a" }),
      { ...email_data, sender_alias_hash: "account_token" },
    );

    expect(added_owner()).toBe("account-a");
  });
});

describe("send actions while sending is limited", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(api_client, "get").mockResolvedValue({ error: "offline" });
    apply_sending_status({ sending_limited: true });
  });

  afterEach(() => {
    reset_sending_state();
    vi.restoreAllMocks();
  });

  it.each([
    ["internal", execute_internal_send],
    ["mixed", execute_mixed_send],
    ["external", execute_external_email_send],
    ["connected account", execute_external_account_email_send],
  ])("keeps the window open for a %s send", async (_name, execute) => {
    const ctx = make_ctx() as unknown as {
      on_close: ReturnType<typeof vi.fn>;
      reset_form: ReturnType<typeof vi.fn>;
    };

    await expect(
      execute(
        ctx as never,
        { ...email_data, sender_alias_hash: "token-1" } as never,
      ),
    ).resolves.toBe(false);

    expect(queue_email).not.toHaveBeenCalled();
    expect(queue_email_to_server).not.toHaveBeenCalled();
    expect(execute_external_send).not.toHaveBeenCalled();
    expect(send_via_external_account).not.toHaveBeenCalled();
    expect(undo_send_add).not.toHaveBeenCalled();
    expect(ctx.on_close).not.toHaveBeenCalled();
    expect(ctx.reset_form).not.toHaveBeenCalled();
  });
});

describe("a message with send options is saved before it is handed off", () => {
  const expiring = { ...email_data, expires_at: "2027-03-01T10:00:00.000Z" };
  const protected_data = {
    ...expiring,
    expiry_password: "correct horse",
    secure_external: true,
  };
  const saved_draft = { id: "draft_9", version: 2 };

  beforeEach(() => {
    vi.clearAllMocks();
    undo_send_delay_ms = 10_000;
    queue_email_to_server.mockResolvedValue({ queue_id: "queued_1" });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  function slow_save() {
    let finish: (draft: typeof saved_draft) => void = () => undefined;
    const persist_unsent_draft = vi.fn(
      () =>
        new Promise<typeof saved_draft>((resolve) => {
          finish = resolve;
        }),
    );

    return { persist_unsent_draft, finish: () => finish(saved_draft) };
  }

  const settle = async () => {
    for (let i = 0; i < 10; i += 1) await Promise.resolve();
  };

  it.each([
    ["internal", execute_internal_send],
    ["mixed", execute_mixed_send],
  ])("saves an expiring %s message before queueing it", async (_, send) => {
    const save = slow_save();
    const pending = send(make_ctx(save), expiring);

    await settle();
    expect(save.persist_unsent_draft).toHaveBeenCalledWith(expiring);
    expect(queue_email_to_server).not.toHaveBeenCalled();

    save.finish();
    await expect(pending).resolves.toBe(true);
    expect(queue_email_to_server).toHaveBeenCalledTimes(1);
  });

  it("saves a password message before starting the undo timer", async () => {
    const save = slow_save();
    const pending = execute_external_email_send(make_ctx(save), protected_data);

    await settle();
    expect(save.persist_unsent_draft).toHaveBeenCalledWith(protected_data);
    expect(undo_send_add).not.toHaveBeenCalled();

    save.finish();
    await pending;
    expect(undo_send_add).toHaveBeenCalledTimes(1);
    clearTimeout(undo_send_add.mock.calls[0][0].timeout_id);
  });

  it("queues anyway when the save hangs and tracks the draft when it lands", async () => {
    vi.useFakeTimers();
    const save = slow_save();
    const payload: Record<string, unknown> = {};

    peek_pending_send_payload.mockReturnValue(payload);
    const pending = execute_internal_send(make_ctx(save), expiring);

    await vi.advanceTimersByTimeAsync(8_000);
    await expect(pending).resolves.toBe(true);
    expect(queue_email_to_server).toHaveBeenCalledTimes(1);

    save.finish();
    await settle();
    expect(remember_queued_send_draft).toHaveBeenCalledWith(
      "queued_1",
      "draft_9",
    );
    expect(payload.draft_id).toBe("draft_9");
  });

  it("queues anyway when the save fails", async () => {
    const persist_unsent_draft = vi.fn().mockRejectedValue(new Error("no"));

    await expect(
      execute_internal_send(make_ctx({ persist_unsent_draft }), expiring),
    ).resolves.toBe(true);
    expect(queue_email_to_server).toHaveBeenCalledTimes(1);
  });

  it("adds no save for a queued message without send options", async () => {
    const persist_unsent_draft = vi.fn();

    await execute_internal_send(make_ctx({ persist_unsent_draft }), email_data);

    expect(persist_unsent_draft).not.toHaveBeenCalled();
  });
});
