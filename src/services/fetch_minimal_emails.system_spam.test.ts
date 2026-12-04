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
import { describe, expect, it, vi } from "vitest";

import { fetch_minimal_emails } from "./fetch_minimal_emails";

import { is_spam_reportable } from "@/lib/utils";

const list_mail_items = vi.hoisted(() => vi.fn());

vi.mock("@/services/api/mail", () => ({ list_mail_items }));
vi.mock("@/services/crypto/mail_metadata", () => ({
  decrypt_mail_metadata: vi.fn(),
}));

describe("fetch_minimal_emails", () => {
  it("keeps the origin flags that bulk actions depend on", async () => {
    list_mail_items.mockResolvedValue({
      data: {
        items: [
          { id: "s1", system_origin: true, is_external: false },
          { id: "x1", system_origin: false, is_external: true },
        ],
      },
    });

    const { emails } = await fetch_minimal_emails(["s1", "x1"]);

    expect(emails.map(is_spam_reportable)).toEqual([false, true]);
  });
});
