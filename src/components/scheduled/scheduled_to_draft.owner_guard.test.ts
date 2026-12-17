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
import type { ScheduledEmailWithContent } from "@/services/api/scheduled";
import type { EncryptedVault } from "@/services/crypto/key_manager";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

const create_draft = vi.fn();
const delete_draft = vi.fn();
const cancel_scheduled_email = vi.fn();
const expected_user = vi.fn();

vi.mock("@/services/api/client", () => ({
  api_client: {
    get_expected_user_id: () => expected_user(),
  },
}));

vi.mock("@/services/api/multi_drafts", () => ({
  create_draft: (...args: unknown[]) => create_draft(...args),
  delete_draft: (...args: unknown[]) => delete_draft(...args),
}));

vi.mock("@/services/api/scheduled", () => ({
  cancel_scheduled_email: (...args: unknown[]) =>
    cancel_scheduled_email(...args),
}));

vi.mock("@/hooks/mail_events", () => ({
  emit_scheduled_cancelled: vi.fn(),
  emit_scheduled_changed: vi.fn(),
}));

vi.mock("@/hooks/use_mail_stats", () => ({
  invalidate_mail_stats: vi.fn(),
}));

const { register_account_count_source, begin_account_transition } =
  await import("@/services/compose_owner");
const { get_translations_async } = await import("@/lib/i18n/translations");
const { scheduled_to_draft } = await import("./scheduled_to_draft");

const vault = {} as EncryptedVault;

const email: ScheduledEmailWithContent = {
  id: "sched-1",
  scheduled_at: "2026-10-20T10:00:00.000Z",
  status: "pending",
  created_at: "2026-10-16T10:00:00.000Z",
  updated_at: "2026-10-16T10:00:00.000Z",
  content: {
    to_recipients: ["a@example.com"],
    cc_recipients: [],
    bcc_recipients: [],
    subject: "Hello",
    body: "<p>Body</p>",
    scheduled_at: "2026-10-20T10:00:00.000Z",
  },
};

async function other_account_error() {
  const strings = await get_translations_async("en");

  return strings.common.scheduled_edit_other_account;
}

describe("editing a scheduled message stays with its account", () => {
  let end_transition: (() => void) | null = null;

  beforeEach(() => {
    create_draft.mockReset();
    delete_draft.mockReset();
    cancel_scheduled_email.mockReset();
    expected_user.mockReset();
    expected_user.mockReturnValue("account-b");
    create_draft.mockResolvedValue({ data: { id: "draft-1", version: 1 } });
    cancel_scheduled_email.mockResolvedValue({ data: { success: true } });
    register_account_count_source(() => 2);
  });

  afterEach(() => {
    end_transition?.();
    end_transition = null;
    register_account_count_source(() => 0);
  });

  it("refuses when the list belongs to an account that is not live", async () => {
    const result = await scheduled_to_draft(email, vault, "account-a");

    expect(result).toEqual({ error: await other_account_error() });
    expect(create_draft).not.toHaveBeenCalled();
    expect(cancel_scheduled_email).not.toHaveBeenCalled();
    expect(delete_draft).not.toHaveBeenCalled();
  });

  it("refuses while the account is switching", async () => {
    end_transition = begin_account_transition();

    const result = await scheduled_to_draft(email, vault, "account-a");

    expect(result).toEqual({ error: await other_account_error() });
    expect(create_draft).not.toHaveBeenCalled();
    expect(cancel_scheduled_email).not.toHaveBeenCalled();
  });

  it("keeps the message scheduled when the draft save is refused", async () => {
    expected_user.mockReturnValue("account-a");
    create_draft.mockResolvedValue({
      error: "kept as draft",
      owner_refused: true,
    });

    const result = await scheduled_to_draft(email, vault, "account-a");

    expect(result).toEqual({ error: await other_account_error() });
    expect(cancel_scheduled_email).not.toHaveBeenCalled();
    expect(delete_draft).not.toHaveBeenCalled();
  });

  it("creates the draft for the account that owns the list", async () => {
    expected_user.mockReturnValue("account-a");

    const result = await scheduled_to_draft(email, vault, "account-a");

    expect("data" in result).toBe(true);
    expect(create_draft.mock.calls[0][6]).toBe("account-a");
    expect(cancel_scheduled_email).toHaveBeenCalledWith("sched-1");
  });
});
