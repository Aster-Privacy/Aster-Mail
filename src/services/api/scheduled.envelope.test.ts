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
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import { en } from "@/lib/i18n/translations/en";

const post = vi.fn();
const get = vi.fn();
const context_fallback = vi.fn();
const plain_fallback = vi.fn();
const patch = vi.fn();
const remove = vi.fn();
const private_bcc = vi.fn();
const note_purged_mail = vi.fn();
let internal = true;
let write_key: CryptoKey;

vi.mock("./client", () => ({
  api_client: {
    post: (...args: unknown[]) => post(...args),
    get: (...args: unknown[]) => get(...args),
    patch: (...args: unknown[]) => patch(...args),
    delete: (...args: unknown[]) => remove(...args),
  },
}));

vi.mock("./keys", () => ({ is_internal_email: () => true }));
vi.mock("@/services/api/keys", () => ({ is_internal_email: () => true }));
vi.mock("@/services/recipient_classification", () => ({
  classify_recipients: vi.fn(async () => new Map()),
  is_internal_recipient: () => internal,
}));
vi.mock("@/hooks/use_mail_stats", () => ({ invalidate_mail_stats: vi.fn() }));
vi.mock("@/services/search/index_removals", () => ({
  note_purged_mail: (...args: unknown[]) => note_purged_mail(...args),
}));
vi.mock("@/services/crypto/legacy_keks", () => ({
  decrypt_aes_gcm_with_fallback: (...args: unknown[]) =>
    plain_fallback(...args),
  decrypt_account_context_with_fallback: (...args: unknown[]) =>
    context_fallback(...args),
}));
vi.mock("@/services/crypto/account_data_writer", () => ({
  account_data_write_key: vi.fn(async () => write_key),
}));
vi.mock("@/services/send_private_bcc", () => ({
  encrypt_with_private_bcc: (...args: unknown[]) => private_bcc(...args),
  learn_own_addresses: vi.fn(async () => 0),
  SELF_COPY_REQUIRED_CODE: "SELF_COPY_REQUIRED",
}));
vi.mock("@/utils/email_crypto", () => ({
  build_subject_bundle: (subject: string, body: string) =>
    JSON.stringify({ subject, body }),
}));

vi.mock("@/services/api/domains", () => ({
  add_domain_address: vi.fn(() => {
    throw new Error("Wildcard sending must not create an address");
  }),
}));

vi.mock("@/services/send_queue_recipients", () => ({
  plain_text_to_html: (text: string) => text.replace(/\n/g, "<br>"),
}));

const { compute_scheduled_content_tag } =
  await import("@/services/crypto/scheduled_content_tag");
const {
  cancel_scheduled_email,
  create_scheduled_email,
  get_scheduled_email,
  reschedule_email,
  server_readable_content,
} = await import("./scheduled");

const SOON = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString();
const TOO_FAR = new Date(Date.now() + 29 * 24 * 60 * 60 * 1000).toISOString();
const OPTIONS = { sender_email: "me@astermail.org" };

function to_bytes(base64: string): Uint8Array {
  return Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
}

function to_base64(bytes: Uint8Array): string {
  return btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(""));
}

async function stored_with_ephemeral_key(subject: string) {
  const fields = content({ subject });
  const raw_key = crypto.getRandomValues(new Uint8Array(32));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await crypto.subtle.importKey(
    "raw",
    raw_key,
    { name: "AES-GCM" },
    false,
    ["encrypt"],
  );
  const sealed = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    new TextEncoder().encode(
      JSON.stringify({
        ...fields,
        content_tag: await compute_scheduled_content_tag("identity", fields),
      }),
    ),
  );

  return {
    id: "s1",
    encrypted_envelope: to_base64(new Uint8Array(sealed)),
    envelope_nonce: to_base64(iv),
    scheduled_at: SOON,
    status: "pending",
    created_at: SOON,
    updated_at: SOON,
    ephemeral_key: to_base64(raw_key),
  };
}

async function open_with(
  key: CryptoKey,
  request: { encrypted_envelope: string; envelope_nonce: string },
) {
  const plaintext = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: to_bytes(request.envelope_nonce) },
    key,
    to_bytes(request.encrypted_envelope),
  );

  return JSON.parse(new TextDecoder().decode(plaintext));
}

async function open_envelope(request: {
  encrypted_envelope: string;
  envelope_nonce: string;
  ephemeral_key?: string;
}) {
  if (!request.ephemeral_key) return open_with(write_key, request);

  const key = await crypto.subtle.importKey(
    "raw",
    to_bytes(request.ephemeral_key),
    { name: "AES-GCM" },
    false,
    ["decrypt"],
  );

  return open_with(key, request);
}

function content(overrides: Record<string, unknown> = {}) {
  return {
    to_recipients: ["a@astermail.org"],
    cc_recipients: [],
    bcc_recipients: [],
    subject: "s",
    body: "b",
    scheduled_at: SOON,
    ...overrides,
  };
}

beforeAll(async () => {
  write_key = await crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
});

beforeEach(() => {
  internal = true;
  post.mockReset();
  post.mockResolvedValue({
    data: { id: "s1", scheduled_at: SOON, success: true },
  });
  private_bcc.mockReset();
  private_bcc.mockResolvedValue({
    is_encrypted: true,
    encrypted_body: "sealed-shared",
    recipient_bodies: { "hidden@astermail.org": "sealed-hidden" },
  });
});

describe("scheduled envelope", () => {
  it("carries the sender and threading fields when present", async () => {
    await create_scheduled_email(
      {} as never,
      content({
        from: { name: "Me", email: "alias@example.com" },
        in_reply_to: "<orig@example.com>",
        thread_id: "thread-1",
      }),
      { ...OPTIONS, sender_alias_hash: "hash" },
    );

    const request = post.mock.calls.at(-1)![1];
    const envelope = await open_envelope(request);

    expect(request.sender_alias_hash).toBe("hash");
    expect(envelope.from).toEqual({ name: "Me", email: "alias@example.com" });
    expect(envelope.in_reply_to).toBe("<orig@example.com>");
    expect(envelope.thread_id).toBe("thread-1");
  });

  it("omits the optional fields when absent", async () => {
    await create_scheduled_email({} as never, content(), OPTIONS);

    const envelope = await open_envelope(post.mock.calls.at(-1)![1]);

    expect(envelope).not.toHaveProperty("from");
    expect(envelope).not.toHaveProperty("in_reply_to");
    expect(envelope).not.toHaveProperty("thread_id");
  });

  it("seals a wildcard From address without registering an individual address", async () => {
    await create_scheduled_email(
      {} as never,
      content({ from: { name: "Me", email: "shopping@my.example" } }),
      OPTIONS,
    );
    const request = post.mock.calls.at(-1)![1];

    expect(request.sender_alias_hash).toBeUndefined();
    const { add_domain_address } = await import("@/services/api/domains");

    expect(add_domain_address).not.toHaveBeenCalled();
    expect((await open_envelope(request)).from.email).toBe(
      "shopping@my.example",
    );
  });

  it("never gives the server a readable key for Aster recipients", async () => {
    await create_scheduled_email(
      {} as never,
      content({ bcc_recipients: ["hidden@astermail.org"] }),
      OPTIONS,
    );
    const request = post.mock.calls.at(-1)![1];

    expect(request).not.toHaveProperty("ephemeral_key");
    expect(request).not.toHaveProperty("base_nonce");
    expect(request.is_external).toBe(false);
    expect(request.delivery.internal_encrypted_body).toBe("sealed-shared");
    expect(request.delivery.recipient_bodies).toEqual({
      "hidden@astermail.org": "sealed-hidden",
    });
    expect(request.delivery.bcc).toEqual(["hidden@astermail.org"]);
    expect(JSON.stringify(request)).not.toContain('"body":"b"');
    expect(private_bcc).toHaveBeenCalledWith(
      expect.any(String),
      {
        to: ["a@astermail.org"],
        cc: [],
        bcc: ["hidden@astermail.org"],
      },
      "me@astermail.org",
      undefined,
    );
  });

  it("refuses to schedule when end-to-end sealing fails", async () => {
    private_bcc.mockResolvedValue({ is_encrypted: false });

    await expect(
      create_scheduled_email({} as never, content(), OPTIONS),
    ).rejects.toThrow();
    expect(post).not.toHaveBeenCalled();
  });

  it("uses a delivery key only for outside recipients", async () => {
    internal = false;

    await create_scheduled_email(
      { identity_key: "identity" } as never,
      content({ to_recipients: ["a@example.com"] }),
      OPTIONS,
    );
    const request = post.mock.calls.at(-1)![1];

    expect(request.is_external).toBe(true);
    expect(typeof request.ephemeral_key).toBe("string");
    expect(request).not.toHaveProperty("delivery");
    expect(private_bcc).not.toHaveBeenCalled();
  });

  it("names the sending address when the server refuses it", async () => {
    post.mockResolvedValue({
      error: "Forbidden",
      code: "FORBIDDEN",
      status: 403,
      server_code: "SENDER_NOT_AUTHORIZED",
    });

    const response = await create_scheduled_email(
      {} as never,
      content(),
      OPTIONS,
    );

    expect(response.data).toBeUndefined();
    expect(response.server_code).toBe("SENDER_NOT_AUTHORIZED");
    expect(response.error).toBe(en.errors.sender_address_refused);
  });

  it("keeps the server message for any other refusal", async () => {
    post.mockResolvedValue({
      error: "Forbidden",
      code: "FORBIDDEN",
      status: 403,
      server_code: "FORBIDDEN",
    });

    const response = await create_scheduled_email(
      {} as never,
      content(),
      OPTIONS,
    );

    expect(response.error).toBe("Forbidden");
  });

  it("strips line breaks from the subject and sender name", async () => {
    await create_scheduled_email(
      {} as never,
      content({
        subject: "Hello\r\nBcc: x@example.com\0",
        from: { name: "Me\nX-Extra: 1", email: "alias@example.com" },
      }),
      { ...OPTIONS, sender_display_name: "Me\r\nX-Extra: 1" },
    );

    const request = post.mock.calls.at(-1)![1];
    const envelope = await open_envelope(request);

    expect(envelope.subject).toBe("HelloBcc: x@example.com");
    expect(envelope.from.name).toBe("MeX-Extra: 1");
    expect(request.delivery.sender_display_name).toBe("MeX-Extra: 1");
  });

  it("rejects times more than 28 days ahead", async () => {
    await expect(
      create_scheduled_email(
        {} as never,
        content({ scheduled_at: TOO_FAR }),
        OPTIONS,
      ),
    ).rejects.toThrow();
    expect(post).not.toHaveBeenCalled();
  });
});

describe("scheduled changes", () => {
  beforeEach(() => {
    patch.mockReset();
    remove.mockReset();
  });

  it("refuses to reschedule to a time that has passed", async () => {
    const past = new Date(Date.now() - 60_000).toISOString();
    const response = await reschedule_email("s1", past);

    expect(response.error).toBe(en.mail_rules.snooze_needs_future);
    expect(patch).not.toHaveBeenCalled();
  });

  it("reschedules to a future time", async () => {
    patch.mockResolvedValue({ data: { id: "s1", status: "pending" } });

    const response = await reschedule_email("s1", SOON);

    expect(response.data?.success).toBe(true);
    expect(patch).toHaveBeenCalledTimes(1);
  });

  it("does not report a cancel when the server no longer has the email", async () => {
    remove.mockResolvedValue({
      error: "Not found",
      code: "NOT_FOUND",
    });

    const response = await cancel_scheduled_email("s1");

    expect(response.data).toBeUndefined();
    expect(response.error).toBe(en.errors.scheduled_may_have_sent);
    expect(response.code).toBe("NOT_FOUND");
  });

  it("leaves the search index alone when a message is canceled", async () => {
    note_purged_mail.mockClear();
    remove.mockResolvedValue({ data: { success: true } });

    const response = await cancel_scheduled_email("s7");

    expect(response.data?.success).toBe(true);
    expect(note_purged_mail).not.toHaveBeenCalled();
  });
});

describe("scheduled read with a one-time key", () => {
  beforeEach(() => {
    get.mockReset();
    context_fallback.mockReset();
    plain_fallback.mockReset();
  });

  it("never offers the scheduled context key to a one-time key message", async () => {
    get.mockResolvedValue({ data: await stored_with_ephemeral_key("Later") });
    plain_fallback.mockImplementation(
      (key: CryptoKey, sealed: Uint8Array, iv: Uint8Array) =>
        crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, sealed),
    );

    const response = await get_scheduled_email("s1", {
      identity_key: "identity",
    } as never);

    expect(get).toHaveBeenCalledWith("/mail/v1/scheduled/s1");
    expect(plain_fallback).toHaveBeenCalledTimes(1);
    expect(context_fallback).not.toHaveBeenCalled();
    expect(response.error).toBeUndefined();
    expect(response.data?.content.subject).toBe("Later");
    expect(response.data?.content.scheduled_at).toBe(SOON);
  });

  it("reports a load error when no key opens the message", async () => {
    get.mockResolvedValue({ data: await stored_with_ephemeral_key("Later") });
    plain_fallback.mockRejectedValue(new Error("no key"));

    const response = await get_scheduled_email("s1", {
      identity_key: "identity",
    } as never);

    expect(context_fallback).not.toHaveBeenCalled();
    expect(response.data).toBeNull();
    expect(response.error).toBe(en.errors.load_failed);
  });
});

describe("scheduled read without a one-time key", () => {
  beforeEach(() => {
    get.mockReset();
    context_fallback.mockReset();
    plain_fallback.mockReset();
  });

  it("opens the message through the scheduled context", async () => {
    const stored = await stored_with_ephemeral_key("Older");

    get.mockResolvedValue({ data: { ...stored, ephemeral_key: null } });
    plain_fallback.mockResolvedValue(
      new TextEncoder().encode(JSON.stringify(content({ subject: "Older" })))
        .buffer,
    );

    const response = await get_scheduled_email("s1", {
      identity_key: "identity",
    } as never);

    expect(plain_fallback).toHaveBeenCalledTimes(1);
    expect(plain_fallback.mock.calls[0][0]).toBeInstanceOf(CryptoKey);
    expect(context_fallback).not.toHaveBeenCalled();
    expect(response.error).toBeUndefined();
    expect(response.data?.content.subject).toBe("Older");
  });

  it.each([undefined, "", "undefined", "null"])(
    "derives no scheduled key from an absent identity (%s)",
    async (identity_key) => {
      const stored = await stored_with_ephemeral_key("Legacy");

      get.mockResolvedValue({ data: { ...stored, ephemeral_key: null } });
      plain_fallback.mockResolvedValue(
        new TextEncoder().encode(JSON.stringify(content({ subject: "Legacy" })))
          .buffer,
      );

      const response = await get_scheduled_email("s1", {
        identity_key,
      } as never);

      expect(plain_fallback).toHaveBeenCalledTimes(1);
      expect(plain_fallback.mock.calls[0][0]).toBeNull();
      expect(context_fallback).not.toHaveBeenCalled();
      expect(response.data?.content.subject).toBe("Legacy");
    },
  );
});

describe("server_readable_content", () => {
  const base = {
    to_recipients: ["friend@example.com"],
    cc_recipients: [],
    bcc_recipients: [],
    subject: "Hi",
    body: "line one\nline two",
    scheduled_at: SOON,
  };

  it("sends plain text as html and keeps the typed text", () => {
    expect(server_readable_content({ ...base, is_plain_text: true })).toEqual(
      expect.objectContaining({
        body: "line one<br>line two",
        plain_body: "line one\nline two",
      }),
    );
  });

  it("leaves rich text untouched", () => {
    expect(server_readable_content(base)).toBe(base);
  });
});
