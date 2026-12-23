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

const { get, post } = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn() }));

vi.mock("./client", () => ({ api_client: { get, post } }));

vi.mock("./folder_unlock_retry", () => ({
  with_folder_unlock: (
    token: string | undefined,
    run: (token: string | undefined) => unknown,
  ) => run(token),
}));

vi.mock("@/services/folder_context", () => ({
  resolve_item_unlock_token: () => undefined,
  resolve_items_unlock_token: () => undefined,
}));

const { batch_attachment_meta, list_attachments } =
  await import("./attachments");

const row = (id: string, mail_item_id: string) => ({ id, mail_item_id });
const ROWS = [row("own", "MAIL-a"), row("other", "mail-b")];

beforeEach(() => {
  get.mockReset();
  post.mockReset();
});

describe("attachment rows returned for a message", () => {
  it("lists only the rows of the requested message", async () => {
    get.mockResolvedValue({ data: { attachments: ROWS, total: 2 } });

    const response = await list_attachments("mail-A");

    expect(response.data?.attachments.map(({ id }) => id)).toEqual(["own"]);
  });

  it("keeps only the rows filed under their own message", async () => {
    post.mockResolvedValue({
      data: { items: { "mail-a": ROWS, "mail-b": ROWS } },
    });

    const response = await batch_attachment_meta(["mail-a", "mail-b"]);
    const ids = Object.entries(response.data?.items ?? {}).map(
      ([mail_id, rows]) => [mail_id, rows.map(({ id }) => id)],
    );

    expect(ids).toEqual([
      ["mail-a", ["own"]],
      ["mail-b", ["other"]],
    ]);
  });

  it("passes a failed request through", async () => {
    get.mockResolvedValue({ error: "failed", status: 500 });

    expect(await list_attachments("mail-a")).toEqual({
      error: "failed",
      status: 500,
    });
  });
});
