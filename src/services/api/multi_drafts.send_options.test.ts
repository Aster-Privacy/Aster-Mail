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
import { describe, it, expect, vi, beforeEach } from "vitest";

const {
  post_mock,
  put_mock,
  get_mock,
  delete_mock,
  note_saved_mock,
  forget_mock,
} = vi.hoisted(() => ({
  post_mock: vi.fn(),
  put_mock: vi.fn(),
  get_mock: vi.fn(),
  delete_mock: vi.fn(),
  note_saved_mock: vi.fn(),
  forget_mock: vi.fn(),
}));

vi.mock("./client", () => ({
  api_client: {
    get: get_mock,
    post: post_mock,
    put: put_mock,
    delete: delete_mock,
  },
}));

vi.mock("@/services/draft_options_record", () => ({
  note_draft_options_saved: note_saved_mock,
  forget_draft_options: forget_mock,
  settle_saved_draft_options: vi.fn(),
}));

vi.mock("./session_recovery", () => ({
  with_session_recovery: (call: () => unknown) => call(),
  is_session_failure: () => false,
}));

vi.mock("@/services/crypto/account_data_writer", () => ({
  account_data_write_key: async () => null,
  retry_after_account_key_load: (call: () => unknown) => call(),
}));

vi.mock("@/services/crypto/legacy_keks", () => {
  const decrypt_aes_gcm_with_fallback = (
    key: CryptoKey,
    ciphertext: Uint8Array,
    nonce: Uint8Array,
  ) => crypto.subtle.decrypt({ name: "AES-GCM", iv: nonce }, key, ciphertext);

  return {
    decrypt_aes_gcm_with_fallback,
    get_account_data_crypto_keys: () => [],
    decrypt_account_context_with_fallback: (
      _context: string,
      ...rest: unknown[]
    ) =>
      (decrypt_aes_gcm_with_fallback as (...args: unknown[]) => unknown)(
        ...rest,
      ),
  };
});

vi.mock("@/hooks/use_mail_stats", () => ({
  invalidate_mail_stats: vi.fn(),
}));

vi.mock("@/hooks/mail_events", () => ({
  emit_drafts_changed: vi.fn(),
  emit_draft_updated: vi.fn(),
  emit_thread_draft_changed: vi.fn(),
}));

import {
  create_draft,
  delete_draft,
  list_drafts_with_content,
  normalize_draft_content,
} from "./multi_drafts";

import {
  draft_manager,
  type DraftData,
} from "@/services/crypto/encrypted_drafts";

const vault = { identity_key: "options-draft-identity" } as never;

const message_expires_at = "2027-03-01T10:00:00.000Z";
const message_password = "swordfish-4821";

interface SavedRequest extends Record<string, unknown> {
  encrypted_content: string;
  content_nonce: string;
}

function draft(overrides: Partial<DraftData> = {}): DraftData {
  return {
    to_recipients: ["alice@example.com"],
    cc_recipients: [],
    bcc_recipients: [],
    subject: "Notes",
    message: "<p>Hello</p>",
    ...overrides,
  };
}

function base64_to_bytes(value: string): Uint8Array {
  return Uint8Array.from(atob(value), (c) => c.charCodeAt(0));
}

async function open_request(request: {
  encrypted_content: string;
  content_nonce: string;
}): Promise<Record<string, unknown>> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode("options-draft-identity" + "astermail-draft-v2"),
  );
  const key = await crypto.subtle.importKey(
    "raw",
    digest,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );
  const plaintext = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: base64_to_bytes(request.content_nonce) },
    key,
    base64_to_bytes(request.encrypted_content),
  );

  return JSON.parse(new TextDecoder().decode(plaintext));
}

async function save_all(...versions: DraftData[]) {
  const context_id = draft_manager.create_context();

  for (const data of versions) {
    await draft_manager.save_draft(context_id, data, vault);
  }
  draft_manager.clear_context(context_id);
}

async function save(data: DraftData): Promise<SavedRequest> {
  await save_all(data);

  return post_mock.mock.calls[0][1];
}

function list_with(request: {
  encrypted_content: string;
  content_nonce: string;
}) {
  get_mock.mockResolvedValueOnce({
    data: {
      items: [
        {
          id: "d1",
          draft_type: "new",
          encrypted_content: request.encrypted_content,
          content_nonce: request.content_nonce,
          version: 1,
          content_hash: "",
          size_bytes: 0,
          has_attachments: false,
          attachment_count: 0,
          created_at: "",
          updated_at: "",
          expires_at: "",
        },
      ],
      has_more: false,
    },
  });

  return list_drafts_with_content(20, vault);
}

beforeEach(() => {
  post_mock.mockReset();
  post_mock.mockResolvedValue({
    data: { id: "d1", version: 1, success: true },
  });
  put_mock.mockReset();
  put_mock.mockResolvedValue({
    data: { id: "d1", version: 2, success: true },
  });
  get_mock.mockReset();
  delete_mock.mockReset();
  note_saved_mock.mockReset();
  forget_mock.mockReset();
  draft_manager.clear_all_contexts();
});

describe("message expiry and password in the encrypted draft content", () => {
  it("stores both only inside the encrypted content", async () => {
    const request = await save(draft({ message_expires_at, message_password }));
    const sent = JSON.stringify(post_mock.mock.calls);

    expect(sent).not.toContain(message_password);
    expect(sent).not.toContain(message_expires_at);
    expect(sent).not.toContain("message_password");
    expect(sent).not.toContain("message_expires_at");

    expect(await open_request(request)).toMatchObject({
      message_expires_at,
      message_password,
    });
  });

  it("brings both back when the draft is listed again", async () => {
    const request = await save(draft({ message_expires_at, message_password }));
    const listed = await list_with(request);

    expect(listed.data!.drafts[0].content).toMatchObject({
      message_expires_at,
      message_password,
    });
  });

  it.each([
    ["expiry", { message_expires_at }],
    ["password", { message_password }],
  ])("saves again when only the %s changes", async (_label, change) => {
    await save_all(draft(), draft(change));

    expect(put_mock).toHaveBeenCalledTimes(1);
    expect(await open_request(put_mock.mock.calls[0][1])).toMatchObject(change);
  });

  it("does not save again when nothing changed", async () => {
    const data = draft({ message_expires_at, message_password });

    await save_all(data, { ...data });

    expect(post_mock).toHaveBeenCalledTimes(1);
    expect(put_mock).not.toHaveBeenCalled();
  });

  it("saves the removal of both", async () => {
    await save_all(draft({ message_expires_at, message_password }), draft());

    expect(put_mock).toHaveBeenCalledTimes(1);
    const content = await open_request(put_mock.mock.calls[0][1]);

    expect(content).not.toHaveProperty("message_expires_at");
    expect(content).not.toHaveProperty("message_password");
  });

  it("keeps the format of a draft without them", async () => {
    const content = await open_request(await save(draft()));

    expect(Object.keys(content).sort()).toEqual([
      "bcc_recipients",
      "cc_recipients",
      "message",
      "subject",
      "to_recipients",
    ]);
  });
});

describe("the record of saved options", () => {
  it("follows each successful save", async () => {
    await save_all(draft({ message_expires_at, message_password }), draft());

    expect(note_saved_mock).toHaveBeenCalledTimes(2);
    expect(note_saved_mock.mock.calls[0][0]).toBe("d1");
    expect(note_saved_mock.mock.calls[0][1]).toMatchObject({
      message_expires_at,
      message_password,
    });
    expect(note_saved_mock.mock.calls[1][0]).toBe("d1");
    expect(note_saved_mock.mock.calls[1][1].message_expires_at).toBeUndefined();
    expect(note_saved_mock.mock.calls[1][1].message_password).toBeUndefined();
  });

  it("stays as it was when a save fails", async () => {
    post_mock.mockResolvedValue({ error: "offline" });
    await create_draft(draft({ message_password }) as never, vault);

    expect(post_mock).toHaveBeenCalled();
    expect(note_saved_mock).not.toHaveBeenCalled();
  });

  it("drops a draft once it is deleted", async () => {
    delete_mock.mockResolvedValueOnce({ error: "offline" });
    await delete_draft("d1");
    expect(forget_mock).not.toHaveBeenCalled();

    delete_mock.mockResolvedValueOnce({ data: { success: true } });
    await delete_draft("d1");
    expect(forget_mock).toHaveBeenCalledWith("d1");
  });
});

describe("normalize_draft_content", () => {
  it("reads a draft saved before the fields existed", () => {
    const content = normalize_draft_content({
      to_recipients: ["alice@example.com"],
      subject: "Old",
      message: "Hello",
    });

    expect(content).not.toHaveProperty("message_expires_at");
    expect(content).not.toHaveProperty("message_password");
    expect(content.message).toBe("Hello");
  });

  it.each([[12], [true], [null], [{}], [""]])(
    "ignores the malformed value %j and keeps the rest of the draft",
    (value) => {
      const content = normalize_draft_content({
        subject: "Notes",
        message: "Hello",
        message_expires_at: value,
        message_password: value,
      });

      expect(content).not.toHaveProperty("message_expires_at");
      expect(content).not.toHaveProperty("message_password");
      expect(content).toMatchObject({ subject: "Notes", message: "Hello" });
    },
  );
});
