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
import type { EncryptedVault } from "@/services/crypto/key_manager";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

const post = vi.fn();
const put = vi.fn();
const expected_user = vi.fn();
const recover_session = vi.fn();

vi.mock("./client", () => ({
  api_client: {
    post: (...args: unknown[]) => post(...args),
    put: (...args: unknown[]) => put(...args),
    delete: vi.fn(),
    get: vi.fn(),
    get_expected_user_id: () => expected_user(),
    recover_session: () => recover_session(),
  },
}));

vi.mock("@/hooks/use_mail_stats", () => ({
  invalidate_mail_stats: vi.fn(),
}));

const { register_account_count_source, begin_account_transition } =
  await import("@/services/compose_owner");
const { create_draft, update_draft } = await import("./multi_drafts");

const vault = { identity_key: "identity" } as unknown as EncryptedVault;

const content = {
  to_recipients: ["someone@astermail.org"],
  cc_recipients: [],
  bcc_recipients: [],
  subject: "Re: hello",
  message: "typed reply",
};

describe("draft saves stay with their account", () => {
  let end_transition: (() => void) | null = null;

  beforeEach(() => {
    post.mockReset();
    put.mockReset();
    expected_user.mockReset();
    recover_session.mockReset();
    recover_session.mockResolvedValue(true);
    expected_user.mockReturnValue("account-a");
    post.mockResolvedValue({ data: { id: "draft_1", version: 1 } });
    put.mockResolvedValue({ data: { success: true, version: 2 } });
    register_account_count_source(() => 2);
  });

  afterEach(() => {
    end_transition?.();
    end_transition = null;
    register_account_count_source(() => 0);
  });

  it("refuses to create a draft for an account that is not live", async () => {
    expected_user.mockReturnValue("account-b");

    const result = await create_draft(
      content,
      vault,
      "reply",
      "email_1",
      undefined,
      "thread_1",
      "account-a",
    );

    expect(result.owner_refused).toBe(true);
    expect(post).not.toHaveBeenCalled();
  });

  it("refuses to update a draft while the account is switching", async () => {
    end_transition = begin_account_transition();

    const result = await update_draft(
      "draft_1",
      content,
      1,
      vault,
      "reply",
      "email_1",
      undefined,
      "thread_1",
      "account-a",
    );

    expect(result.owner_refused).toBe(true);
    expect(put).not.toHaveBeenCalled();
  });

  it("drops a create when the account changes during encryption", async () => {
    expected_user.mockReturnValueOnce("account-a");
    expected_user.mockReturnValue("account-b");

    const result = await create_draft(
      content,
      vault,
      "reply",
      "email_1",
      undefined,
      "thread_1",
      "account-a",
    );

    expect(result.owner_refused).toBe(true);
    expect(post).not.toHaveBeenCalled();
  });

  it("drops an update when the account changes during encryption", async () => {
    expected_user.mockReturnValueOnce("account-a");
    expected_user.mockReturnValue("account-b");

    const result = await update_draft(
      "draft_1",
      content,
      1,
      vault,
      "reply",
      "email_1",
      undefined,
      "thread_1",
      "account-a",
    );

    expect(result.owner_refused).toBe(true);
    expect(put).not.toHaveBeenCalled();
  });

  it("saves a draft for the live owner", async () => {
    const result = await create_draft(
      content,
      vault,
      "reply",
      "email_1",
      undefined,
      "thread_1",
      "account-a",
    );

    expect(result.data?.id).toBe("draft_1");
    expect(post).toHaveBeenCalledTimes(1);
  });

  it("does not retry a create in another account after the session recovers", async () => {
    post.mockResolvedValueOnce({ error: "expired", status: 401 });
    recover_session.mockImplementation(async () => {
      expected_user.mockReturnValue("account-b");

      return true;
    });

    const result = await create_draft(
      content,
      vault,
      "reply",
      "email_1",
      undefined,
      "thread_1",
      "account-a",
    );

    expect(result.owner_refused).toBe(true);
    expect(post).toHaveBeenCalledTimes(1);
  });

  it("does not retry an update in another account after the session recovers", async () => {
    put.mockResolvedValueOnce({ error: "expired", status: 401 });
    recover_session.mockImplementation(async () => {
      expected_user.mockReturnValue("account-b");

      return true;
    });

    const result = await update_draft(
      "draft_1",
      content,
      1,
      vault,
      "reply",
      "email_1",
      undefined,
      "thread_1",
      "account-a",
    );

    expect(result.owner_refused).toBe(true);
    expect(put).toHaveBeenCalledTimes(1);
  });

  it("retries a save for the same owner after the session recovers", async () => {
    post.mockResolvedValueOnce({ error: "expired", status: 401 });

    const result = await create_draft(
      content,
      vault,
      "reply",
      "email_1",
      undefined,
      "thread_1",
      "account-a",
    );

    expect(result.data?.id).toBe("draft_1");
    expect(post).toHaveBeenCalledTimes(2);
  });
});
