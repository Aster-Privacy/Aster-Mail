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
import { describe, it, expect, vi } from "vitest";

vi.mock("@/services/api/multi_drafts", () => ({
  list_all_drafts_with_content: vi.fn(),
  delete_draft: vi.fn(),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => null,
}));

vi.mock("@/contexts/auth_context", () => ({ use_auth: vi.fn() }));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: vi.fn(),
}));
vi.mock("@/lib/i18n/context", () => ({ use_i18n: vi.fn() }));
vi.mock("./use_mail_stats", () => ({
  invalidate_mail_stats: vi.fn(),
  adjust_stats_drafts: vi.fn(),
}));
vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: vi.fn(),
}));

const { transform_draft_isolated } = await import("./use_drafts_list");

const options = {
  date_format: "MM/DD/YYYY",
  time_format: "12h",
  relative_dates: true,
} as never;

function build(content: unknown, updated_at: string) {
  return {
    id: "d1",
    version: 1,
    draft_type: "new",
    updated_at,
    content,
  } as never;
}

describe("transform_draft_isolated", () => {
  it("keeps a draft whose content is malformed as an unreadable row", () => {
    const row = transform_draft_isolated(
      build({ to_recipients: null }, "2026-11-10T10:00:00.000Z"),
      options,
      "none",
      "no subject",
      "draft",
      "cannot open",
    );

    expect(row.id).toBe("d1");
    expect(row.is_undecryptable).toBe(true);
    expect(row.subject).toBe("cannot open");
  });

  it("keeps a draft with an unparseable timestamp", () => {
    const row = transform_draft_isolated(
      build(
        {
          to_recipients: ["a@b.com"],
          cc_recipients: [],
          bcc_recipients: [],
          subject: "Hi",
          message: "body",
        },
        "not a date",
      ),
      options,
      "none",
      "no subject",
      "draft",
      "cannot open",
    );

    expect(row.id).toBe("d1");
    expect(row.subject).toBe("Hi");
  });

  it("lists every recipient in full so a row can name each one", () => {
    const row = transform_draft_isolated(
      build(
        {
          to_recipients: ["hello@astermail.org", "someone.long@example.com"],
          cc_recipients: [],
          bcc_recipients: [],
          subject: "Hi",
          message: "body",
        },
        "2026-11-10T10:00:00.000Z",
      ),
      options,
      "none",
      "no subject",
      "draft",
      "cannot open",
    );

    expect(row.recipient_names).toEqual([
      "hello@astermail.org",
      "someone.long@example.com",
    ]);
    expect(row.recipient_addresses).toEqual(row.recipient_names);
  });
});
