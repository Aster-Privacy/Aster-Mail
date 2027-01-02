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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  queue_email: vi.fn(),
  send_simple: vi.fn(),
  build_copies: vi.fn(),
  seal_attachments: vi.fn(),
  signed_payload: vi.fn(),
  send_external: vi.fn(),
  prepared_keys: [] as string[],
}));

vi.mock("./sent_copy_uploads", () => ({
  prepare_sent_copy: vi.fn(
    async (_files: unknown, session_keys?: Uint8Array[]) => {
      for (const key of session_keys ?? []) {
        h.prepared_keys.push(btoa(String.fromCharCode(...key)));
      }

      return [];
    },
  ),
  save_sent_copy: vi.fn(async () => {}),
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("./send_queue_encryption", async (import_original) => ({
  ...(await import_original<typeof import("./send_queue_encryption")>()),
  check_send_readiness_internal: () => ({ ready: true }),
  create_sent_envelope: vi.fn(async () => ({
    encrypted_envelope: "env",
    envelope_nonce: "nonce",
    folder_token: "folder",
  })),
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  get_vault_from_memory: () => ({ identity_key: "identity" }),
  has_passphrase_in_memory: () => true,
}));

vi.mock("./send_queue_envelope", () => ({
  create_sent_envelope: vi.fn(async () => ({
    encrypted_envelope: "env",
    envelope_nonce: "nonce",
    folder_token: "folder",
  })),
}));

vi.mock("./send_private_bcc", async (load_original) => ({
  ...(await load_original<typeof import("./send_private_bcc")>()),
  encrypt_with_private_bcc: vi.fn(async (body: string) => ({
    encrypted_body: body,
    is_encrypted: false,
  })),
  encrypt_attachments_with_private_bcc: h.seal_attachments,
}));

vi.mock("./current_identity", () => ({
  resolve_current_user: vi.fn(async () => ({ email: "me@astermail.org" })),
}));

vi.mock("./recipient_classification", () => ({
  classify_recipients: vi.fn(async () => new Map()),
  is_internal_recipient: (email: string) => email.endsWith("@astermail.org"),
}));

vi.mock("./send_queue_signed_mime", () => ({
  should_attach_signed_mime: () => true,
  build_signed_mime_payload: h.signed_payload,
}));

vi.mock("./client_pgp_copies", () => ({
  CLIENT_COPY_PLACEHOLDER_BODY: " ",
  build_client_pgp_copies: h.build_copies,
}));

vi.mock("./api/send", () => ({
  send_simple_email: h.send_simple,
  send_external_email: h.send_external,
}));

vi.mock("./api/mail", () => ({
  mark_thread_read: vi.fn(async () => undefined),
}));

vi.mock("./undo_send_manager", () => ({
  undo_send_manager: { queue_email: h.queue_email },
}));

import { queue_email_to_server, send_email_with_undo } from "./send_queue";
import { execute_external_send, execute_send } from "./send_queue_execute";
import { create_sent_envelope } from "./send_queue_envelope";
import { encrypt_with_private_bcc } from "./send_private_bcc";
import { create_sent_envelope as create_queued_sent_envelope } from "./send_queue_encryption";
import { api_client } from "./api/client";
import { register_account_count_source } from "./compose_owner";

import { get_active_translations } from "@/lib/i18n/translations";
import {
  PREFERENCES_CACHE_KEY,
  seed_known_preferences,
} from "@/tests/known_preferences";

const REQUIRED_ENCRYPTION = {
  auto_discover_keys: true,
  encrypt_emails: true,
  require_encryption: true,
  obscure_subject: false,
};

function sent_request(): Record<string, unknown> {
  return h.queue_email.mock.calls[0]![0] as Record<string, unknown>;
}

beforeEach(() => {
  seed_known_preferences();
});

describe("queue_email_to_server outside copies", () => {
  beforeEach(() => {
    h.queue_email.mockReset();
    h.queue_email.mockResolvedValue({ queue_id: "q1" });
    h.build_copies.mockReset();
    h.seal_attachments.mockReset();
    h.seal_attachments.mockResolvedValue([]);
    h.signed_payload.mockReset();
    h.signed_payload.mockResolvedValue({
      signed_mime: "bWltZQ==",
      signed_mime_signature: "sig",
      signed_mime_micalg: "pgp-sha512",
    });
  });

  it("sends only the encrypted copies and no readable content", async () => {
    h.build_copies.mockResolvedValue({ "pal@example.com": "armored" });

    await queue_email_to_server(
      {
        to: ["pal@example.com", "friend@astermail.org"],
        subject: "Private subject",
        body: "Private body",
        encryption_options: {
          auto_discover_keys: false,
          encrypt_emails: false,
          require_encryption: false,
          obscure_subject: true,
        },
      },
      5,
    );

    const request = sent_request();

    expect(request.external_pgp_bodies).toEqual({
      "pal@example.com": "armored",
    });
    expect(request.subject).toBe("");
    expect(request.obscure_subject).toBe(true);
    expect(request.body).toBe(" ");
    expect(request.signed_mime).toBeUndefined();
    expect(request.primary_only_signing).toBe(true);
    expect(JSON.stringify(request)).not.toContain("Private subject");
    expect(JSON.stringify(request)).not.toContain("Private body");
    expect(h.build_copies.mock.calls[0]![0].outside_recipients).toEqual([
      "pal@example.com",
    ]);
  });

  it("keeps a visible subject on the queued copies when hiding is off", async () => {
    h.build_copies.mockResolvedValue({ "pal@example.com": "armored" });

    await queue_email_to_server(
      {
        to: ["pal@example.com"],
        subject: "Visible subject",
        body: "Private body",
      },
      5,
    );

    const request = sent_request();

    expect(request.subject).toBe("Visible subject");
    expect(request.obscure_subject).toBe(false);
    expect(request.body).toBe(" ");
    expect(JSON.stringify(request)).not.toContain("Private body");
  });

  it("keeps the existing request when no copies are made", async () => {
    h.build_copies.mockResolvedValue(undefined);

    await queue_email_to_server(
      { to: ["pal@example.com"], subject: "Hello", body: "Body" },
      5,
    );

    const request = sent_request();

    expect(request.external_pgp_bodies).toBeUndefined();
    expect(request.subject).toBe("Hello");
    expect(request.body).toBe("Body");
    expect(request.signed_mime).toBe("bWltZQ==");
  });

  it("seals attachment details when copies carry the attachments", async () => {
    h.build_copies.mockResolvedValue({ "pal@example.com": "armored" });

    await queue_email_to_server(
      {
        to: ["pal@example.com"],
        subject: "s",
        body: "b",
        attachments: [
          {
            id: "a",
            name: "a.pdf",
            size: "4",
            size_bytes: 4,
            mime_type: "application/pdf",
            data: new Uint8Array(4).buffer,
          },
        ],
      } as never,
      5,
    );

    expect(h.seal_attachments).toHaveBeenCalledTimes(1);
    expect(h.seal_attachments.mock.calls[0]![3]).toBe(true);
  });

  it("queues nothing when a file waits for a key review", async () => {
    h.seal_attachments.mockRejectedValue(new Error("review"));

    await queue_email_to_server(
      {
        to: ["friend@astermail.org"],
        subject: "s",
        body: "b",
        attachments: [
          {
            id: "a",
            name: "a.pdf",
            size: "4",
            size_bytes: 4,
            mime_type: "application/pdf",
            data: new Uint8Array(4).buffer,
          },
        ],
      } as never,
      5,
    ).catch(() => undefined);
    expect(h.seal_attachments).toHaveBeenCalledTimes(1);
    expect(h.queue_email).not.toHaveBeenCalled();
  });

  it("skips copies for internal-only sends", async () => {
    await queue_email_to_server(
      { to: ["friend@astermail.org"], subject: "s", body: "b" },
      5,
    );

    expect(h.build_copies).not.toHaveBeenCalled();
    expect(sent_request().external_pgp_bodies).toBeUndefined();
  });
});

describe("execute_send outside copies", () => {
  function queued(extra: Record<string, unknown> = {}) {
    return {
      id: "local-1",
      to: ["pal@example.com", "friend@astermail.org"],
      subject: "Private subject",
      body: "Private body",
      scheduled_time: 0,
      timeout_id: 0,
      callbacks: { on_complete: () => {}, on_cancel: () => {} },
      ...extra,
    } as never;
  }

  function simple_request(): Record<string, unknown> {
    return h.send_simple.mock.calls[0]![0] as Record<string, unknown>;
  }

  beforeEach(() => {
    h.send_simple.mockReset();
    h.send_simple.mockResolvedValue({
      data: { success: true, mail_item_id: "m1" },
    });
    h.build_copies.mockReset();
    h.seal_attachments.mockReset();
    h.seal_attachments.mockResolvedValue([]);
  });

  it("sends only the encrypted copies and no readable content", async () => {
    h.build_copies.mockResolvedValue({ "pal@example.com": "armored" });

    await execute_send(
      queued({
        encryption_options: {
          auto_discover_keys: false,
          encrypt_emails: false,
          require_encryption: false,
          obscure_subject: true,
        },
      }),
    );

    const request = simple_request();

    expect(request.external_pgp_bodies).toEqual({
      "pal@example.com": "armored",
    });
    expect(request.subject).toBe("");
    expect(request.obscure_subject).toBe(true);
    expect(request.body).toBe(" ");
    expect(JSON.stringify(request)).not.toContain("Private subject");
    expect(JSON.stringify(request)).not.toContain("Private body");
    expect(h.build_copies.mock.calls[0]![0].outside_recipients).toEqual([
      "pal@example.com",
    ]);
  });

  it("sends nothing when a file waits for a key review", async () => {
    h.seal_attachments.mockRejectedValue(new Error("review"));

    await execute_send(
      queued({
        to: ["friend@astermail.org"],
        attachments: [
          {
            id: "a",
            name: "a.pdf",
            size: "4",
            size_bytes: 4,
            mime_type: "application/pdf",
            data: new Uint8Array(4).buffer,
          },
        ],
      }),
    ).catch(() => undefined);

    expect(h.seal_attachments).toHaveBeenCalledTimes(1);
    expect(h.send_simple).not.toHaveBeenCalled();
  });

  it("keeps a visible subject on the direct copies when hiding is off", async () => {
    h.build_copies.mockResolvedValue({ "pal@example.com": "armored" });

    await execute_send(queued());

    const request = simple_request();

    expect(request.subject).toBe("Private subject");
    expect(request.obscure_subject).toBe(false);
    expect(request.body).toBe(" ");
    expect(JSON.stringify(request)).not.toContain("Private body");
  });

  it("keeps the existing request when no copies are made", async () => {
    h.build_copies.mockResolvedValue(undefined);

    await execute_send(queued());

    const request = simple_request();

    expect(request.external_pgp_bodies).toBeUndefined();
    expect(request.subject).toBe("Private subject");
  });

  it("skips copies for expiring messages", async () => {
    await execute_send(queued({ expires_at: "2030-01-01T00:00:00Z" }));

    expect(h.build_copies).not.toHaveBeenCalled();
    expect(simple_request().external_pgp_bodies).toBeUndefined();
  });

  it("refuses a locked recipient that has no encrypted copy", async () => {
    h.build_copies.mockResolvedValue(undefined);

    await expect(
      execute_send(queued({ pgp_recipients: ["Pal@Example.com"] })),
    ).rejects.toBeTruthy();

    expect(h.send_simple).not.toHaveBeenCalled();
  });

  it("sends a locked recipient that has an encrypted copy", async () => {
    h.build_copies.mockResolvedValue({ "pal@example.com": "armored" });

    await execute_send(queued({ pgp_recipients: ["pal@example.com"] }));

    expect(simple_request().external_pgp_bodies).toEqual({
      "pal@example.com": "armored",
    });
    expect(simple_request().primary_only_signing).toBe(true);
  });

  it("refuses an expiring outside message under required encryption", async () => {
    await expect(
      execute_send(
        queued({
          expires_at: "2030-01-01T00:00:00Z",
          encryption_options: REQUIRED_ENCRYPTION,
        }),
      ),
    ).rejects.toMatchObject({
      message: get_active_translations().common.expiry_no_pgp,
    });

    expect(h.send_simple).not.toHaveBeenCalled();
  });

  it("refuses an expiring message to a recipient shown as encrypted", async () => {
    await expect(
      execute_send(
        queued({
          expires_at: "2030-01-01T00:00:00Z",
          pgp_recipients: ["pal@example.com"],
        }),
      ),
    ).rejects.toMatchObject({
      message: get_active_translations().common.expiry_no_pgp,
    });

    expect(h.send_simple).not.toHaveBeenCalled();
  });

  it("still sends an expiring message to Aster recipients under required encryption", async () => {
    vi.mocked(encrypt_with_private_bcc).mockResolvedValueOnce({
      encrypted_body: "sealed",
      is_encrypted: true,
    });

    await execute_send(
      queued({
        to: ["friend@astermail.org"],
        expires_at: "2030-01-01T00:00:00Z",
        encryption_options: REQUIRED_ENCRYPTION,
      }),
    );

    expect(h.send_simple).toHaveBeenCalledTimes(1);
  });

  it("does not send when the account changed while the message was prepared", async () => {
    h.build_copies.mockResolvedValue(undefined);
    register_account_count_source(() => 2);

    const live = vi
      .spyOn(api_client, "get_expected_user_id")
      .mockReturnValue("account-b");

    try {
      await expect(
        execute_send(queued({ owner_account_id: "account-a" })),
      ).rejects.toMatchObject({
        message: get_active_translations().common.send_now_other_account,
      });
    } finally {
      live.mockRestore();
      register_account_count_source(() => 0);
    }

    expect(h.send_simple).not.toHaveBeenCalled();
  });
});

describe("outside sends while Require encryption is unknown", () => {
  const unavailable = () =>
    get_active_translations().common.offline_settings_unavailable;

  function direct(to: string[], extra: Record<string, unknown> = {}) {
    return {
      id: "local-1",
      to,
      subject: "Private subject",
      body: "Private body",
      scheduled_time: 0,
      timeout_id: 0,
      callbacks: { on_complete: () => {}, on_cancel: () => {} },
      ...extra,
    } as never;
  }

  beforeEach(() => {
    localStorage.removeItem(PREFERENCES_CACHE_KEY);
    h.queue_email.mockReset();
    h.queue_email.mockResolvedValue({ queue_id: "q1" });
    h.send_simple.mockReset();
    h.send_simple.mockResolvedValue({
      data: { success: true, mail_item_id: "m1" },
    });
    h.build_copies.mockReset();
    h.build_copies.mockResolvedValue(undefined);
    h.seal_attachments.mockReset();
    h.seal_attachments.mockResolvedValue([]);
    h.signed_payload.mockReset();
    h.signed_payload.mockResolvedValue(null);
  });

  it.each([
    ["one outside recipient", ["pal@example.com"]],
    ["mixed recipients", ["friend@astermail.org", "pal@example.com"]],
  ])(
    "queues nothing for %s and sends after the setting loads",
    async (_, to) => {
      const on_error = vi.fn();
      const email = { to, subject: "Hello", body: "Body" };

      expect(await queue_email_to_server(email, 5, { on_error })).toBeNull();
      expect(h.queue_email).not.toHaveBeenCalled();
      expect(on_error).toHaveBeenCalledWith(unavailable());

      seed_known_preferences();

      expect(
        await queue_email_to_server(email, 5, { on_error }),
      ).not.toBeNull();
      expect(h.queue_email).toHaveBeenCalledTimes(1);
      expect(on_error).toHaveBeenCalledTimes(1);
    },
  );

  it("does not take an unconfirmed off as the answer", async () => {
    const on_error = vi.fn();

    await queue_email_to_server(
      {
        to: ["pal@example.com"],
        subject: "Hello",
        body: "Body",
        encryption_options: {
          ...REQUIRED_ENCRYPTION,
          require_encryption: false,
        },
      },
      5,
      { on_error },
    );

    expect(h.queue_email).not.toHaveBeenCalled();
    expect(on_error).toHaveBeenCalledWith(unavailable());
  });

  it("queues mail that is encrypted to every outside recipient", async () => {
    h.build_copies.mockResolvedValue({ "pal@example.com": "armored" });

    await queue_email_to_server(
      { to: ["pal@example.com"], subject: "Hello", body: "Body" },
      5,
    );

    expect(h.queue_email).toHaveBeenCalledTimes(1);
  });

  it("holds mail when only some outside recipients have an encrypted copy", async () => {
    h.build_copies.mockResolvedValue({ "pal@example.com": "armored" });

    await queue_email_to_server(
      {
        to: ["pal@example.com", "eve@example.com"],
        subject: "Hello",
        body: "Body",
      },
      5,
    );

    expect(h.queue_email).not.toHaveBeenCalled();
  });

  it("queues mail to Aster recipients", async () => {
    await queue_email_to_server(
      { to: ["friend@astermail.org"], subject: "Hello", body: "Body" },
      5,
    );

    expect(h.queue_email).toHaveBeenCalledTimes(1);
  });

  it("makes no direct send request until the setting loads", async () => {
    const email = direct(["friend@astermail.org", "pal@example.com"]);

    await expect(execute_send(email)).rejects.toMatchObject({
      message: unavailable(),
    });
    expect(h.send_simple).not.toHaveBeenCalled();

    seed_known_preferences();
    await execute_send(email);

    expect(h.send_simple).toHaveBeenCalledTimes(1);
  });

  it("sends directly to Aster recipients", async () => {
    vi.mocked(encrypt_with_private_bcc).mockResolvedValueOnce({
      encrypted_body: "sealed",
      is_encrypted: true,
    });

    await execute_send(direct(["friend@astermail.org"]));

    expect(h.send_simple).toHaveBeenCalledTimes(1);
  });
});

describe("queue_email_to_server expiring messages", () => {
  beforeEach(() => {
    h.queue_email.mockReset();
    h.queue_email.mockResolvedValue({ queue_id: "q1" });
    h.build_copies.mockReset();
    h.seal_attachments.mockReset();
    h.seal_attachments.mockResolvedValue([]);
    h.signed_payload.mockReset();
    h.signed_payload.mockResolvedValue({
      signed_mime: "bWltZQ==",
      signed_mime_signature: "sig",
      signed_mime_micalg: "pgp-sha512",
    });
  });

  it("skips copies when the message expires", async () => {
    await queue_email_to_server(
      {
        to: ["pal@example.com"],
        subject: "s",
        body: "b",
        expires_at: "2030-01-01T00:00:00Z",
      },
      5,
    );

    expect(h.build_copies).not.toHaveBeenCalled();
    expect(sent_request().external_pgp_bodies).toBeUndefined();
  });

  it("refuses an expiring outside message under required encryption", async () => {
    const on_error = vi.fn();

    const result = await queue_email_to_server(
      {
        to: ["pal@example.com"],
        subject: "s",
        body: "b",
        expires_at: "2030-01-01T00:00:00Z",
        encryption_options: REQUIRED_ENCRYPTION,
      },
      5,
      { on_error },
    );

    expect(result).toBeNull();
    expect(on_error).toHaveBeenCalledWith(
      get_active_translations().common.expiry_no_pgp,
    );
    expect(h.queue_email).not.toHaveBeenCalled();
  });

  it("refuses an expiring message to a recipient shown as encrypted", async () => {
    const on_error = vi.fn();
    const on_error_code = vi.fn();

    const result = await queue_email_to_server(
      {
        to: ["pal@example.com"],
        subject: "s",
        body: "b",
        expires_at: "2030-01-01T00:00:00Z",
        pgp_recipients: ["pal@example.com"],
      },
      5,
      { on_error, on_error_code },
    );

    expect(result).toBeNull();
    expect(on_error).toHaveBeenCalledWith(
      get_active_translations().common.expiry_no_pgp,
    );
    expect(on_error_code).toHaveBeenCalledWith("expiry_without_encryption");
    expect(h.queue_email).not.toHaveBeenCalled();
  });
});

describe("messages with a passed expiration time", () => {
  const now = Date.now();
  const passed = new Date(now - 60_000).toISOString();
  const soon = new Date(now + 60_000).toISOString();
  const envelope = {
    encrypted_envelope: "env",
    envelope_nonce: "nonce",
    folder_token: "folder",
  };

  function message(expires_at?: string) {
    return { to: ["pal@example.com"], subject: "s", body: "b", expires_at };
  }

  function queued(expires_at?: string) {
    return {
      ...message(expires_at),
      id: "local-1",
      scheduled_time: 0,
      timeout_id: 0,
      callbacks: { on_complete: () => {}, on_cancel: () => {} },
    } as never;
  }

  function pass_expiry() {
    vi.spyOn(Date, "now").mockReturnValue(now + 120_000);

    return envelope;
  }

  beforeEach(() => {
    h.queue_email.mockReset();
    h.queue_email.mockResolvedValue({ queue_id: "q1" });
    h.send_simple.mockReset();
    h.send_simple.mockResolvedValue({
      data: { success: true, mail_item_id: "m1" },
    });
    h.build_copies.mockReset();
    h.seal_attachments.mockReset();
    h.seal_attachments.mockResolvedValue([]);
    h.signed_payload.mockReset();
    h.signed_payload.mockResolvedValue({
      signed_mime: "bWltZQ==",
      signed_mime_signature: "sig",
      signed_mime_micalg: "pgp-sha512",
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.mocked(create_sent_envelope).mockResolvedValue(envelope as never);
    vi.mocked(create_queued_sent_envelope).mockResolvedValue(envelope as never);
  });

  it("aren't queued on the server", async () => {
    const on_error = vi.fn();
    const on_error_code = vi.fn();

    expect(
      await queue_email_to_server(message(passed), 5, {
        on_error,
        on_error_code,
      }),
    ).toBeNull();
    expect(h.queue_email).not.toHaveBeenCalled();
    expect(on_error).toHaveBeenCalledExactlyOnceWith(
      get_active_translations().common.message_expiry_passed,
    );
    expect(on_error_code).toHaveBeenCalledExactlyOnceWith("expiry_passed");
  });

  it("aren't queued when the time passes during preparation", async () => {
    const on_error_code = vi.fn();

    vi.mocked(create_queued_sent_envelope).mockImplementationOnce(
      async () => pass_expiry() as never,
    );

    expect(
      await queue_email_to_server(message(soon), 5, { on_error_code }),
    ).toBeNull();
    expect(h.queue_email).not.toHaveBeenCalled();
    expect(on_error_code).toHaveBeenCalledExactlyOnceWith("expiry_passed");
  });

  it("aren't queued when the time passes before the delay ends", async () => {
    const on_error_code = vi.fn();
    const during_delay = new Date(Date.now() + 10_000).toISOString();

    expect(
      await queue_email_to_server(message(during_delay), 30, { on_error_code }),
    ).toBeNull();
    expect(h.queue_email).not.toHaveBeenCalled();
    expect(on_error_code).toHaveBeenCalledExactlyOnceWith("expiry_passed");
  });

  it("don't fall back to the local queue", async () => {
    const on_error = vi.fn();

    expect(
      await send_email_with_undo({ ...message(passed), on_error }, 5),
    ).toBeNull();
    expect(on_error).toHaveBeenCalledTimes(1);
  });

  it("aren't sent directly", async () => {
    await expect(execute_send(queued(passed))).rejects.toMatchObject({
      code: "expiry_passed",
    });
    expect(h.send_simple).not.toHaveBeenCalled();
  });

  it("aren't sent directly when the time passes during preparation", async () => {
    vi.mocked(create_sent_envelope).mockImplementationOnce(
      async () => pass_expiry() as never,
    );

    await expect(execute_send(queued(soon))).rejects.toMatchObject({
      code: "expiry_passed",
    });
    expect(h.send_simple).not.toHaveBeenCalled();
  });

  it.each([
    ["a later expiration time", soon],
    ["no expiration time", undefined],
  ])("doesn't stop a message with %s", async (_name, expires_at) => {
    await queue_email_to_server(message(expires_at), 5);
    await execute_send(queued(expires_at));

    expect(h.queue_email).toHaveBeenCalledTimes(1);
    expect(h.send_simple).toHaveBeenCalledTimes(1);
  });
});

describe("sent copy encryption evidence", () => {
  function evidence_arg(): unknown {
    const calls = [
      ...vi.mocked(create_sent_envelope).mock.calls,
      ...vi.mocked(create_queued_sent_envelope).mock.calls,
    ];

    expect(calls).toHaveLength(1);

    return calls[0]![2];
  }

  beforeEach(() => {
    vi.mocked(create_sent_envelope).mockClear();
    vi.mocked(create_queued_sent_envelope).mockClear();
    h.queue_email.mockReset();
    h.queue_email.mockResolvedValue({ queue_id: "q1" });
    h.send_simple.mockReset();
    h.send_simple.mockResolvedValue({
      data: { success: true, mail_item_id: "m1" },
    });
    h.build_copies.mockReset();
    h.seal_attachments.mockReset();
    h.seal_attachments.mockResolvedValue([]);
    h.signed_payload.mockReset();
    h.signed_payload.mockResolvedValue({
      signed_mime: "bWltZQ==",
      signed_mime_signature: "sig",
      signed_mime_micalg: "pgp-sha512",
    });
  });

  it("records a full encrypted send on the queued sent copy", async () => {
    h.build_copies.mockResolvedValue({ "pal@example.com": "armored" });

    await queue_email_to_server(
      { to: ["pal@example.com"], subject: "s", body: "b" },
      5,
    );

    expect(evidence_arg()).toEqual({
      outside: 1,
      outside_pgp: 1,
      internal_readable: 0,
    });
  });

  it("records a readable internal copy on a mixed queued send", async () => {
    h.build_copies.mockResolvedValue({ "pal@example.com": "armored" });

    await queue_email_to_server(
      {
        to: ["pal@example.com", "friend@astermail.org"],
        subject: "s",
        body: "b",
      },
      5,
    );

    expect(evidence_arg()).toEqual({
      outside: 1,
      outside_pgp: 1,
      internal_readable: 1,
    });
  });

  it("records a send with no encrypted copies as readable", async () => {
    h.build_copies.mockResolvedValue(undefined);

    await execute_send({
      id: "local-2",
      to: ["pal@example.com"],
      subject: "s",
      body: "b",
      scheduled_time: 0,
      timeout_id: 0,
      callbacks: { on_complete: () => {}, on_cancel: () => {} },
    } as never);

    expect(evidence_arg()).toEqual({
      outside: 1,
      outside_pgp: 0,
      internal_readable: 0,
    });
  });

  it("records a full encrypted direct send", async () => {
    h.build_copies.mockResolvedValue({ "pal@example.com": "armored" });

    await execute_send({
      id: "local-3",
      to: ["pal@example.com"],
      subject: "s",
      body: "b",
      scheduled_time: 0,
      timeout_id: 0,
      callbacks: { on_complete: () => {}, on_cancel: () => {} },
    } as never);

    expect(evidence_arg()).toEqual({
      outside: 1,
      outside_pgp: 1,
      internal_readable: 0,
    });
  });
});

describe("the stored copy of a message with files", () => {
  const file = {
    id: "a1",
    name: "notes.txt",
    size: "4 B",
    size_bytes: 4,
    mime_type: "text/plain",
    data: new Uint8Array([1, 2, 3, 4]).buffer,
  };
  const listed = [
    expect.objectContaining({
      seq: 0,
      filename: "notes.txt",
      size: 4,
      key: expect.any(String),
    }),
  ];

  beforeEach(() => {
    h.queue_email.mockReset();
    h.queue_email.mockResolvedValue({ queue_id: "q1" });
    h.build_copies.mockReset();
    h.seal_attachments.mockReset();
    h.seal_attachments.mockResolvedValue([]);
    h.send_simple.mockReset();
    h.send_simple.mockResolvedValue({ data: { success: true } });
    vi.mocked(create_sent_envelope).mockClear();
    vi.mocked(create_queued_sent_envelope).mockClear();
  });

  it("names the files of a queued send", async () => {
    await queue_email_to_server(
      {
        to: ["friend@astermail.org"],
        subject: "Hello",
        body: "Body",
        attachments: [file],
      },
      5,
    );

    expect(vi.mocked(create_queued_sent_envelope).mock.calls[0]![3]).toEqual(
      listed,
    );
  });

  it("names the files of a direct outside send with the stored keys", async () => {
    h.build_copies.mockResolvedValue({ "pal@example.com": "armored" });
    h.send_external.mockResolvedValue({
      data: { success: true, mail_item_id: "m1" },
    });
    h.prepared_keys.length = 0;

    await execute_external_send({
      to: ["pal@example.com"],
      subject: "Hello",
      body: "Body",
      attachments: [file],
    });

    const manifest = vi.mocked(create_sent_envelope).mock.calls[0]![3];

    expect(manifest).toEqual(listed);
    expect(h.prepared_keys).toEqual(manifest!.map((entry) => entry.key));
  });

  describe("sending the same message again", () => {
    const seed = btoa(String.fromCharCode(...new Uint8Array(32).fill(7)));

    async function listed_keys(
      sent_file_seed: string | undefined,
      data: ArrayBuffer = file.data,
    ): Promise<string[]> {
      h.build_copies.mockResolvedValue({ "pal@example.com": "armored" });
      h.send_external.mockResolvedValue({
        data: { success: true, mail_item_id: "m1" },
      });
      h.prepared_keys.length = 0;
      vi.mocked(create_sent_envelope).mockClear();

      await execute_external_send({
        to: ["pal@example.com"],
        subject: "Hello",
        body: "Body",
        attachments: [{ ...file, data }, file],
        sent_file_seed,
      });

      const keys = vi
        .mocked(create_sent_envelope)
        .mock.calls[0]![3]!.map((entry) => entry.key);

      expect(h.prepared_keys).toEqual(keys);

      return keys;
    }

    it("uses the same file keys", async () => {
      const first = await listed_keys(seed);

      expect(new Set(first).size).toBe(2);
      expect(await listed_keys(seed)).toEqual(first);
    });

    it("uses another key for a file with other contents", async () => {
      const first = await listed_keys(seed);
      const second = await listed_keys(seed, new Uint8Array([9]).buffer);

      expect(second[0]).not.toBe(first[0]);
      expect(second[1]).toBe(first[1]);
    });

    it.each([undefined, "", "c2hvcnQ=", "not base64!"])(
      "uses random file keys without a usable seed (%s)",
      async (unusable) => {
        expect(await listed_keys(unusable)).not.toEqual(
          await listed_keys(unusable),
        );
      },
    );
  });

  it("names the files of a direct send", async () => {
    await execute_send({
      id: "local-1",
      to: ["friend@astermail.org"],
      subject: "Hello",
      body: "Body",
      attachments: [file],
      scheduled_time: 0,
      timeout_id: 0,
      callbacks: { on_complete: () => {}, on_cancel: () => {} },
    } as never);

    expect(vi.mocked(create_sent_envelope).mock.calls[0]![3]).toEqual(listed);
  });
});
