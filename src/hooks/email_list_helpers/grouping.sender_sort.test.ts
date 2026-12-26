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
import type { InboxEmail } from "@/types/email";

import { describe, expect, it } from "vitest";

import { group_emails_by_thread } from "./grouping";

function message(id: string, sender: string, raw_timestamp: string) {
  return {
    id,
    thread_token: "t1",
    sender_name: sender,
    sender_email: `${sender.toLowerCase()}@example.test`,
    sender_sort_text: sender,
    subject: "Plans",
    preview: "",
    timestamp: raw_timestamp,
    raw_timestamp,
    is_read: true,
  } as unknown as InboxEmail;
}

describe("group_emails_by_thread sender sort text", () => {
  it.each([true, false])(
    "takes the newest message's loading state when the older message is pending: %s",
    (older_pending) => {
      const older = message("a", "Alice", "2026-11-01T10:00:00Z");
      const newer = message("b", "Bob", "2026-11-02T10:00:00Z");
      const pending = older_pending ? older : newer;

      pending.subject = "";
      pending.is_decrypt_pending = true;
      pending.is_encrypted = true;

      const [row] = group_emails_by_thread([older, newer]);

      expect(row.id).toBe(newer.id);
      expect(row.subject).toBe(newer.subject);
      expect(row.is_decrypt_pending).toBe(newer.is_decrypt_pending);
      expect(row.is_encrypted).toBe(newer.is_encrypted);
    },
  );

  it("clears an older message's unavailable payload flag", () => {
    const older = message("a", "Alice", "2026-11-01T10:00:00Z");
    const newer = message("b", "Bob", "2026-11-02T10:00:00Z");

    older.payload_unavailable = true;

    const [row] = group_emails_by_thread([older, newer]);

    expect(row.payload_unavailable).toBeUndefined();
  });

  it("takes the sort text of the message whose sender the row shows", () => {
    const [row] = group_emails_by_thread([
      message("a", "Alice", "2026-11-01T10:00:00Z"),
      message("b", "Bob", "2026-11-02T10:00:00Z"),
    ]);

    expect(row.sender_name).toBe("Bob");
    expect(row.sender_sort_text).toBe("Bob");
  });
});
