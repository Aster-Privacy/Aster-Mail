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

const api_delete = vi.fn();
const api_patch = vi.fn();
const create_draft = vi.fn();
const delete_draft = vi.fn();
const get_scheduled_email = vi.fn();

vi.mock("@/services/api/client", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/client")>()),
  api_client: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    patch: (...args: unknown[]) => api_patch(...args),
    delete: (...args: unknown[]) => api_delete(...args),
  },
}));

vi.mock("@/services/api/scheduled", () => ({
  get_scheduled_email: (...args: unknown[]) => get_scheduled_email(...args),
  cancel_scheduled_email: async (email_id: string) =>
    (
      await vi.importActual<typeof import("@/services/api/scheduled")>(
        "@/services/api/scheduled",
      )
    ).cancel_scheduled_email(email_id),
}));

vi.mock("@/services/api/multi_drafts", () => ({
  create_draft: (...args: unknown[]) => create_draft(...args),
  delete_draft: (...args: unknown[]) => delete_draft(...args),
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  get_vault_from_memory: () => ({ identity_key: "identity" }),
}));

vi.mock("@/services/compose_owner", async (import_original) => ({
  ...(await import_original<typeof import("@/services/compose_owner")>()),
  live_account_id: () => "account-1",
}));

vi.mock("@/hooks/use_mail_stats", () => ({
  invalidate_mail_stats: vi.fn(),
}));

const { cancel_scheduled_email } = await import("@/services/api/scheduled");
const { cancel_scheduled_keeping_draft } =
  await import("./scheduled_draft_copy");

function loaded(server_keyed: boolean) {
  return {
    data: {
      id: "sched-1",
      content_verified: true,
      server_keyed,
      content: {
        to_recipients: ["a@example.com"],
        cc_recipients: [],
        bcc_recipients: [],
        subject: "Hello",
        body: "<p>Body</p>",
      },
    },
  };
}

beforeEach(() => {
  for (const mock of [
    api_delete,
    api_patch,
    create_draft,
    delete_draft,
    get_scheduled_email,
  ]) {
    mock.mockReset();
  }
  api_patch.mockResolvedValue({
    data: { id: "sched-1", status: "cancelled" },
  });
  get_scheduled_email.mockResolvedValue(loaded(true));
  create_draft.mockResolvedValue({ data: { id: "draft-1", version: 1 } });
  delete_draft.mockResolvedValue({ data: { success: true } });
});

describe("cancel_scheduled_email", () => {
  it("cancels the send without deleting the stored email", async () => {
    await cancel_scheduled_email("sched-1");

    expect(api_delete).not.toHaveBeenCalled();
    expect(api_patch).toHaveBeenCalledWith("/mail/v1/scheduled/sched-1", {
      cancel: true,
    });
  });
});

describe("cancel_scheduled_keeping_draft", () => {
  it("saves the text as a draft before canceling", async () => {
    const result = await cancel_scheduled_keeping_draft("sched-1");

    expect(result.data).toEqual({ success: true });
    expect(create_draft.mock.calls[0][0]).toMatchObject({
      subject: "Hello",
      message: "<p>Body</p>",
      to_recipients: ["a@example.com"],
    });
    expect(create_draft.mock.invocationCallOrder[0]).toBeLessThan(
      api_patch.mock.invocationCallOrder[0],
    );
  });

  it("stays scheduled when the only readable copy cannot be saved", async () => {
    create_draft.mockResolvedValue({ error: "offline" });

    const result = await cancel_scheduled_keeping_draft("sched-1");

    expect(result.error).toBeTruthy();
    expect(api_patch).not.toHaveBeenCalled();
  });

  it("cancels when the stored email stays readable without a draft", async () => {
    get_scheduled_email.mockResolvedValue(loaded(false));
    create_draft.mockResolvedValue({ error: "offline" });

    const result = await cancel_scheduled_keeping_draft("sched-1");

    expect(result.data).toEqual({ success: true });
    expect(api_patch).toHaveBeenCalledTimes(1);
  });

  it("stays scheduled when the email cannot be fetched", async () => {
    get_scheduled_email.mockResolvedValue({ data: null, error: "offline" });

    const result = await cancel_scheduled_keeping_draft("sched-1");

    expect(result.error).toBeTruthy();
    expect(api_patch).not.toHaveBeenCalled();
  });

  it("removes the draft when the cancel is refused", async () => {
    api_patch.mockResolvedValue({ error: "sending", code: "CONFLICT" });

    const result = await cancel_scheduled_keeping_draft("sched-1");

    expect(result.error).toBeTruthy();
    expect(delete_draft).toHaveBeenCalledWith("draft-1");
  });
});
