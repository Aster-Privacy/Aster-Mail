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

const { get_mock } = vi.hoisted(() => ({
  get_mock: vi.fn(),
}));

vi.mock("./client", () => ({
  api_client: {
    get: get_mock,
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
}));

vi.mock("@/services/crypto/legacy_keks", () => ({
  get_account_data_crypto_keys: () => [],
}));

vi.mock("@/services/crypto/account_data_writer", () => ({
  account_data_write_key: async () => null,
  retry_after_account_key_load: (call: () => unknown) => call(),
}));

vi.mock("@/hooks/use_mail_stats", () => ({
  invalidate_mail_stats: vi.fn(),
}));

import { list_all_drafts_with_content } from "./multi_drafts";

const vault = { identity_key: "test-identity" } as never;

function api_item(id: string) {
  return {
    id,
    draft_type: "new",
    encrypted_content: "AAAA",
    content_nonce: "AAAA",
    version: 1,
    content_hash: "",
    size_bytes: 0,
    has_attachments: false,
    attachment_count: 0,
    created_at: "",
    updated_at: "",
    expires_at: "",
  };
}

function page(ids: string[], next_cursor?: string) {
  return {
    data: {
      items: ids.map(api_item),
      next_cursor,
      has_more: Boolean(next_cursor),
    },
  };
}

describe("list_all_drafts_with_content", () => {
  beforeEach(() => {
    get_mock.mockReset();
  });

  it("follows the cursor until every draft is listed", async () => {
    get_mock
      .mockResolvedValueOnce(page(["d1", "d2"], "c1"))
      .mockResolvedValueOnce(page(["d3"], "c2"))
      .mockResolvedValueOnce(page(["d4"]));

    const res = await list_all_drafts_with_content(vault);

    expect(res.data?.drafts.map((d) => d.id)).toEqual(["d1", "d2", "d3", "d4"]);
    expect(res.data?.has_more).toBe(false);
    expect(String(get_mock.mock.calls[1][0])).toContain("cursor=c1");
    expect(String(get_mock.mock.calls[2][0])).toContain("cursor=c2");
  });

  it("keeps the drafts already loaded when a later page fails", async () => {
    get_mock
      .mockResolvedValueOnce(page(["d1"], "c1"))
      .mockResolvedValueOnce({ error: "boom", code: "SERVER_ERROR" });

    const res = await list_all_drafts_with_content(vault);

    expect(res.data?.drafts.map((d) => d.id)).toEqual(["d1"]);
    expect(res.data?.has_more).toBe(true);
  });

  it("stops when the server repeats a cursor", async () => {
    get_mock.mockResolvedValue(page(["d1"], "same"));

    const res = await list_all_drafts_with_content(vault);

    expect(get_mock.mock.calls.length).toBeLessThanOrEqual(3);
    expect(res.data?.drafts.map((d) => d.id)).toEqual(["d1"]);
  });

  it("lists ninety-eight drafts in a single folder load", async () => {
    const ids = Array.from({ length: 98 }, (_, i) => `d${i}`);

    get_mock.mockResolvedValueOnce(page(ids.slice(0, 50), "c1"));
    get_mock.mockResolvedValueOnce(page(ids.slice(50)));

    const res = await list_all_drafts_with_content(vault);

    expect(res.data?.drafts).toHaveLength(98);
    expect(res.data?.drafts.every((d) => d.is_undecryptable)).toBe(true);
  });
});
