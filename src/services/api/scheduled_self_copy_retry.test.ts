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

const post = vi.fn();
const learn = vi.fn();
const seal = vi.fn();

vi.mock("./client", () => ({
  api_client: {
    post: (...args: unknown[]) => post(...args),
    get: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn(),
  },
}));

vi.mock("./keys", () => ({ is_internal_email: () => true }));
vi.mock("@/services/api/keys", () => ({ is_internal_email: () => true }));
vi.mock("@/services/recipient_classification", () => ({
  classify_recipients: vi.fn(async () => new Map()),
  is_internal_recipient: () => true,
}));
vi.mock("@/hooks/use_mail_stats", () => ({ invalidate_mail_stats: vi.fn() }));
vi.mock("@/services/crypto/legacy_keks", () => ({
  decrypt_aes_gcm_with_fallback: vi.fn(),
  decrypt_account_context_with_fallback: vi.fn(),
}));
vi.mock("@/services/crypto/account_data_writer", () => ({
  account_data_write_key: vi.fn(async () => null),
}));
vi.mock("@/services/send_private_bcc", () => ({
  encrypt_with_private_bcc: (...args: unknown[]) => seal(...args),
  learn_own_addresses: (...args: unknown[]) => learn(...args),
  SELF_COPY_REQUIRED_CODE: "SELF_COPY_REQUIRED",
}));
vi.mock("@/utils/email_crypto", () => ({
  build_subject_bundle: (subject: string, body: string) =>
    JSON.stringify({ subject, body }),
}));
vi.mock("@/services/search/index_removals", () => ({
  note_purged_mail: vi.fn(),
}));
vi.mock("@/services/send_queue_recipients", () => ({
  plain_text_to_html: (text: string) => text,
}));

const { create_scheduled_email } = await import("./scheduled");

const SOON = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString();
const ALIAS = "windy.other@realiased.me";

function content() {
  return {
    to_recipients: [ALIAS],
    cc_recipients: [],
    bcc_recipients: [],
    subject: "later",
    body: "see you at noon",
    scheduled_at: SOON,
  };
}

const refusal = {
  error: "own address needs a sealed copy",
  code: "VALIDATION_ERROR",
  server_code: "SELF_COPY_REQUIRED",
  details: { self_addresses: [ALIAS] },
};

beforeEach(() => {
  post.mockReset();
  learn.mockReset();
  seal.mockReset();
  seal.mockResolvedValue({
    is_encrypted: true,
    encrypted_body: "sealed",
    recipient_bodies: {},
  });
});

describe("scheduled create with an own address the client did not know", () => {
  it("learns the reported address and posts a rebuilt delivery once", async () => {
    learn.mockResolvedValue(1);
    post
      .mockResolvedValueOnce(refusal)
      .mockResolvedValueOnce({
        data: { id: "s1", scheduled_at: SOON, success: true },
      });

    const response = await create_scheduled_email(
      { identity_key: "identity-current" } as never,
      content(),
      { sender_email: "windy@astermail.org" },
    );

    expect(learn).toHaveBeenCalledWith([ALIAS], "windy@astermail.org");
    expect(post).toHaveBeenCalledTimes(2);
    expect(seal).toHaveBeenCalledTimes(2);
    expect(response.data?.scheduled_email_id).toBe("s1");
  });

  it("does not retry when the reported address cannot be verified as own", async () => {
    learn.mockResolvedValue(0);
    post.mockResolvedValue(refusal);

    const response = await create_scheduled_email(
      { identity_key: "identity-current" } as never,
      content(),
      { sender_email: "windy@astermail.org" },
    );

    expect(post).toHaveBeenCalledTimes(1);
    expect(response.data).toBeUndefined();
    expect(response.server_code).toBe("SELF_COPY_REQUIRED");
  });

  it("stops after a single retry when the server keeps refusing", async () => {
    learn.mockResolvedValue(1);
    post.mockResolvedValue(refusal);

    const response = await create_scheduled_email(
      { identity_key: "identity-current" } as never,
      content(),
      { sender_email: "windy@astermail.org" },
    );

    expect(post).toHaveBeenCalledTimes(2);
    expect(response.data).toBeUndefined();
  });
});
