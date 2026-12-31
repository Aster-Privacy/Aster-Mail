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
const { set_scheduled_discard_handler } =
  await import("./scheduled_discard_prompt");
const { scheduled_to_draft } =
  await import("@/components/scheduled/scheduled_to_draft");
const { cancel_scheduled_keeping_draft } =
  await import("./scheduled_draft_copy");

function loaded() {
  return {
    data: {
      id: "sched-1",
      content_verified: true,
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
  get_scheduled_email.mockResolvedValue(loaded());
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

  it("never cancels readable mail by itself when the draft is not saved", async () => {
    create_draft.mockResolvedValue({ error: "quota" });

    const result = await cancel_scheduled_keeping_draft("sched-1");

    expect(result.error).toBeTruthy();
    expect(api_patch).not.toHaveBeenCalled();
  });

  it("asks before canceling without a draft", async () => {
    create_draft.mockResolvedValue({ error: "quota" });
    const declined = vi.fn(async () => false);
    const remove = set_scheduled_discard_handler(declined);

    await cancel_scheduled_keeping_draft("sched-1");

    expect(declined).toHaveBeenCalledTimes(1);
    expect(api_patch).not.toHaveBeenCalled();

    remove();
    const remove_accepted = set_scheduled_discard_handler(async () => true);
    const result = await cancel_scheduled_keeping_draft("sched-1");

    expect(result.data).toEqual({ success: true });
    expect(api_patch).toHaveBeenCalledTimes(1);
    remove_accepted();
  });

  it.each([
    ["unverified", { data: { ...loaded().data, content_verified: false } }],
    ["unreadable", { data: null, unreadable: true }],
  ])("warns before canceling %s mail", async (_name, response) => {
    get_scheduled_email.mockResolvedValue(response);
    const declined = vi.fn(async () => false);
    const remove = set_scheduled_discard_handler(declined);

    await cancel_scheduled_keeping_draft("sched-1");

    expect(declined).toHaveBeenCalledTimes(1);
    expect(create_draft).not.toHaveBeenCalled();
    expect(api_patch).not.toHaveBeenCalled();
    remove();
  });

  it("asks about each email and keeps the ones you keep", async () => {
    create_draft.mockResolvedValue({ error: "quota" });
    const answers = [true, false];
    const asked = vi.fn(async () => answers.shift() ?? false);
    const remove = set_scheduled_discard_handler(asked);

    const results = await Promise.all([
      cancel_scheduled_keeping_draft("sched-1"),
      cancel_scheduled_keeping_draft("sched-2"),
    ]);

    expect(asked).toHaveBeenCalledTimes(2);
    expect(asked).toHaveBeenCalledWith("Hello");
    expect(api_patch).toHaveBeenCalledTimes(1);
    expect(results.filter((r) => r.code === "KEPT_SCHEDULED")).toHaveLength(1);
    remove();
  });

  it("asks again after a lost response and keeps the draft", async () => {
    api_patch
      .mockResolvedValueOnce({ error: "timeout", code: "TIMEOUT" })
      .mockResolvedValueOnce({ data: { id: "sched-1", status: "cancelled" } });

    const result = await cancel_scheduled_keeping_draft("sched-1");

    expect(result.data).toEqual({ success: true });
    expect(api_patch).toHaveBeenCalledTimes(2);
    expect(delete_draft).not.toHaveBeenCalled();
  });

  it("keeps the draft when the outcome is unknown", async () => {
    api_patch.mockResolvedValue({ error: "server", code: "SERVER_ERROR" });

    const result = await cancel_scheduled_keeping_draft("sched-1");

    expect(result.error).toBeTruthy();
    expect(delete_draft).not.toHaveBeenCalled();
  });

  it("keeps the draft when editing and the outcome is unknown", async () => {
    api_patch.mockResolvedValue({ error: "offline", code: "NETWORK_ERROR" });

    const result = await scheduled_to_draft(
      loaded().data as never,
      { identity_key: "identity" } as never,
      "account-1",
    );

    expect("error" in result).toBe(true);
    expect(delete_draft).not.toHaveBeenCalled();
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
