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

const calls: string[] = [];

vi.mock("@/hooks/mail_events", () => ({
  emit_mail_item_updated: (detail: { id: string }) =>
    calls.push(`updated:${JSON.stringify(detail)}`),
  emit_mail_soft_refresh: () => calls.push("soft_refresh"),
}));

vi.mock("@/services/removed_items", () => ({
  forget_removed_ids: (ids: string[]) => calls.push(`forget:${ids.join(",")}`),
}));

import { restore_detail_rows } from "@/hooks/restore_detail_rows";

describe("restore_detail_rows", () => {
  beforeEach(() => {
    calls.length = 0;
  });

  it("unhides the rows before reporting them back and refreshing", () => {
    restore_detail_rows(["a", "b"], { is_trashed: false });

    expect(calls).toEqual([
      "forget:a,b",
      `updated:${JSON.stringify({ id: "a", is_trashed: false })}`,
      `updated:${JSON.stringify({ id: "b", is_trashed: false })}`,
      "soft_refresh",
    ]);
  });

  it("carries every reset flag for spam rollbacks", () => {
    restore_detail_rows(["c"], { is_spam: false, is_trashed: true });

    expect(calls[1]).toBe(
      `updated:${JSON.stringify({ id: "c", is_spam: false, is_trashed: true })}`,
    );
  });
});
