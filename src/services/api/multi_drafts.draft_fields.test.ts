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

const { post_mock, put_mock, get_mock } = vi.hoisted(() => ({
  post_mock: vi.fn(),
  put_mock: vi.fn(),
  get_mock: vi.fn(),
}));

vi.mock("./client", () => ({
  api_client: {
    get: get_mock,
    post: post_mock,
    put: put_mock,
    delete: vi.fn(),
  },
}));

vi.mock("@/services/draft_options_record", () => ({
  note_draft_options_saved: vi.fn(),
  forget_draft_options: vi.fn(),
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

import examples from "./__fixtures__/draft_content_example.json";
import {
  create_draft,
  list_drafts_with_content,
  normalize_draft_content,
  update_draft,
  type DraftContent,
} from "./multi_drafts";

import { forward_source_to_load } from "@/components/compose/compose_draft_helpers";
import { forward_files_source, with_draft_kind } from "@/services/draft_kind";
import { unresolved_draft_options } from "@/services/draft_send_options";

const vault = { identity_key: "draft-fields-identity" } as never;

const plain = {
  to_recipients: ["alice@example.com"],
  cc_recipients: [],
  bcc_recipients: [],
  subject: "Notes",
  message: "<p>Hello</p>",
};

function base64_to_bytes(value: string): Uint8Array {
  return Uint8Array.from(atob(value), (c) => c.charCodeAt(0));
}

async function open_request(request: {
  encrypted_content: string;
  content_nonce: string;
}): Promise<Record<string, unknown>> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode("draft-fields-identity" + "astermail-draft-v2"),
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

async function save(content: DraftContent): Promise<Record<string, unknown>> {
  await create_draft(content, vault);

  return open_request(post_mock.mock.calls.at(-1)![1]);
}

const save_again = (stored: unknown) => save(normalize_draft_content(stored));

const unresolved_in = (stored: unknown) =>
  unresolved_draft_options(normalize_draft_content(stored));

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
});

async function reopen(
  row: { draft_type: string; reply_to_id?: string; forward_from_id?: string },
  fields: Record<string, unknown> = {},
) {
  await create_draft(normalize_draft_content({ ...plain, ...fields }), vault);
  const request = post_mock.mock.calls.at(-1)![1];

  get_mock.mockResolvedValueOnce({
    data: {
      items: [
        {
          id: "d1",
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
          ...row,
        },
      ],
      has_more: false,
    },
  });

  return (await list_drafts_with_content(20, vault)).data!.drafts[0];
}

describe("the kind saved with a draft", () => {
  it("opens a reply row saved as a forward as a forward with its files", async () => {
    const draft = await reopen(
      { draft_type: "reply", reply_to_id: "mail-1" },
      { draft_kind: "forward" },
    );

    expect(draft.draft_type).toBe("forward");
    expect(draft.forward_from_id).toBe("mail-1");
    expect(forward_files_source(draft)).toBe("mail-1");
    expect(forward_source_to_load({ ...draft, id: "" })).toBe("mail-1");
  });

  it("checks a forward that only has the message it answers", async () => {
    const draft = await reopen({
      draft_type: "forward",
      reply_to_id: "mail-1",
    });

    expect(draft.draft_type).toBe("forward");
    expect(forward_files_source(draft)).toBe("mail-1");
  });

  it("prefers the forwarded message over the answered one", async () => {
    const draft = await reopen({
      draft_type: "forward",
      reply_to_id: "mail-1",
      forward_from_id: "mail-2",
    });

    expect(forward_files_source(draft)).toBe("mail-2");
  });

  it("checks the files of a forward row saved as a reply", async () => {
    const draft = await reopen(
      { draft_type: "forward", reply_to_id: "mail-1" },
      { draft_kind: "reply" },
    );

    expect(draft.draft_type).toBe("reply");
    expect(forward_files_source(draft)).toBe("mail-1");
  });

  it.each([[{}], [{ draft_kind: "reply" }]])(
    "does not check a plain reply with %j",
    async (fields) => {
      const draft = await reopen(
        { draft_type: "reply", reply_to_id: "mail-1" },
        fields,
      );

      expect(draft.draft_type).toBe("reply");
      expect(forward_files_source(draft)).toBeUndefined();
    },
  );

  it.each([[null], [7], [{}], [""], ["newer_kind"]])(
    "uses the row for the kind %j",
    async (draft_kind) => {
      const draft = await reopen(
        { draft_type: "reply", reply_to_id: "mail-1" },
        { draft_kind },
      );

      expect(draft.draft_type).toBe("reply");
      expect(forward_files_source(draft)).toBeUndefined();
    },
  );

  it("keeps an unknown kind on save", async () => {
    const { content, draft_type } = await reopen(
      { draft_type: "reply" },
      { draft_kind: "newer_kind" },
    );
    const saved = await save({
      ...content,
      ...with_draft_kind(content, "reply", draft_type),
    });

    expect(saved.draft_kind).toBe("newer_kind");
  });

  it("writes the kind only when it changes", async () => {
    const { content, draft_type } = await reopen({ draft_type: "forward" });

    expect(with_draft_kind(content, "forward", draft_type)).toBe(content);

    const saved = await save({
      ...content,
      ...with_draft_kind(content, "reply", draft_type),
    });

    expect(saved.draft_kind).toBe("reply");
  });
});

describe("the shared draft examples", () => {
  it.each(["all_fields", "with_unresolved"] as const)(
    "saves %s again without a change",
    async (name) => {
      expect(await save_again(examples[name])).toEqual(examples[name]);
    },
  );

  it("comes back from a listed draft and through an update", async () => {
    await create_draft(normalize_draft_content(examples.all_fields), vault);
    const request = post_mock.mock.calls[0][1];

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
    const listed = await list_drafts_with_content(20, vault);
    const content = listed.data!.drafts[0].content;

    await update_draft("d1", { ...content, subject: "Edited" }, 1, vault);

    expect(await open_request(put_mock.mock.calls[0][1])).toEqual({
      ...examples.all_fields,
      subject: "Edited",
    });
  });

  it("keeps the entry for missing files through another save", async () => {
    const stored = {
      ...plain,
      draft_options: { unresolved: ["attachments_missing", "newer_entry"] },
    };
    const saved = await save_again(stored);

    expect(saved).toEqual(stored);
    expect(unresolved_in(saved)).toEqual([
      "attachments_missing",
      "newer_entry",
    ]);
  });

  it("reads the options of the full example", () => {
    const content = normalize_draft_content(examples.all_fields);

    expect(content.message_expires_at).toBe("2030-03-01T10:00:00.000Z");
    expect(content.message_password).toBe("example-password-not-real");
    expect(content.draft_options?.force_pgp).toBe(true);
    expect(content.draft_options?.scheduled_at).toBe(
      "2030-02-01T08:30:00.000Z",
    );
    expect(unresolved_draft_options(content)).toEqual([]);
  });

  it("holds a draft whose options are not an object", async () => {
    const saved = await save_again(
      examples.malformed_draft_options_not_an_object,
    );

    expect(saved.draft_options).toEqual({
      unresolved: ["options_unavailable"],
    });
    expect(unresolved_in(saved)).toEqual(["options_unavailable"]);
  });

  it("holds a draft whose padlock is not a boolean and leaves it off", async () => {
    const saved = await save_again(examples.malformed_force_pgp_not_a_boolean);

    expect(saved.draft_options).toEqual({
      example_unknown_option: 1,
      unresolved: ["options_unavailable"],
    });
    expect(unresolved_in(saved)).toEqual(["options_unavailable"]);
  });
});

describe("values that cannot be used", () => {
  it.each([[12], [true], [{}], [[]], [""], ["not a date"]])(
    "keeps the expiry %j as an unresolved entry",
    async (message_expires_at) => {
      const saved = await save_again({ ...plain, message_expires_at });

      expect(saved).toEqual({
        ...plain,
        draft_options: { unresolved: ["expiry_unusable"] },
      });
    },
  );

  it.each([[12], [true], [{}], [[]], [""]])(
    "keeps the password %j as an unresolved entry",
    async (message_password) => {
      const saved = await save_again({ ...plain, message_password });

      expect(saved).toEqual({
        ...plain,
        draft_options: { unresolved: ["password_missing"] },
      });
    },
  );

  it.each([["text"], [""], [7], [0], [true], [false], [[]], [["a"]]])(
    "holds the draft options %j",
    (draft_options) => {
      expect(unresolved_in({ ...plain, draft_options })).toEqual([
        "options_unavailable",
      ]);
    },
  );

  it.each([["true"], [""], [1], [0], [{}], [[]]])(
    "holds the padlock value %j and never turns it on",
    (force_pgp) => {
      const content = normalize_draft_content({
        ...plain,
        draft_options: { force_pgp },
      });

      expect(content.draft_options).toEqual({
        unresolved: ["options_unavailable"],
      });
    },
  );

  it.each([[12], [true], [{}], [[]], [""], ["not a date"]])(
    "holds the scheduled time %j",
    (scheduled_at) => {
      const content = normalize_draft_content({
        ...plain,
        draft_options: { scheduled_at },
      });

      expect(content.draft_options).toEqual({
        unresolved: ["options_unavailable"],
      });
    },
  );

  it("treats an empty scheduled time as unset and keeps a past one", () => {
    const past = "2020-01-01T09:00:00.000Z";

    expect(
      unresolved_in({ ...plain, draft_options: { scheduled_at: null } }),
    ).toEqual([]);
    expect(
      normalize_draft_content({
        ...plain,
        draft_options: { scheduled_at: past },
      }).draft_options,
    ).toEqual({ scheduled_at: past });
  });

  it.each([["expiry_unusable"], [{}], [3], [true]])(
    "holds the unresolved value %j that is not an array",
    (unresolved) => {
      expect(
        unresolved_in({ ...plain, draft_options: { unresolved } }),
      ).toEqual(["options_unavailable"]);
    },
  );

  it("adds an entry once", () => {
    expect(
      unresolved_in({
        ...plain,
        message_password: 5,
        draft_options: { unresolved: ["password_missing", "other"] },
      }),
    ).toEqual(["password_missing", "other"]);
  });
});

describe("drafts with nothing unresolved", () => {
  it("saves a draft without the new fields in the same form", async () => {
    const content = normalize_draft_content(plain);

    expect(content).not.toHaveProperty("draft_options");
    expect(content).not.toHaveProperty("unknown_fields");
    expect(await save(content)).toEqual(plain);
  });

  it.each([
    ["null options", { draft_options: null }],
    ["empty options", { draft_options: {} }],
    ["a null padlock", { draft_options: { force_pgp: null } }],
    ["a false padlock", { draft_options: { force_pgp: false } }],
    ["an empty unresolved list", { draft_options: { unresolved: [] } }],
    [
      "null expiry and password",
      { message_expires_at: null, message_password: null },
    ],
  ])("does not hold a draft with %s", async (_label, fields) => {
    expect(unresolved_in({ ...plain, ...fields })).toEqual([]);
    expect(await save_again({ ...plain, ...fields })).toEqual(plain);
  });
});
