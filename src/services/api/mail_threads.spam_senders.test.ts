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
import { afterEach, describe, expect, it, vi } from "vitest";

const { post_mock, delete_mock } = vi.hoisted(() => ({
  post_mock: vi.fn(),
  delete_mock: vi.fn(),
}));

vi.mock("./client", () => ({
  api_client: { post: post_mock, delete: delete_mock },
}));

vi.mock("./folder_unlock_retry", () => ({
  with_folder_unlock: vi.fn(),
}));

vi.mock("@/services/folder_context", () => ({
  resolve_thread_unlock_token: vi.fn(),
  remember_thread_message_ids: vi.fn(),
}));

import { remove_spam_sender } from "./mail_threads";

afterEach(() => {
  post_mock.mockReset();
  delete_mock.mockReset();
});

describe("remove_spam_sender", () => {
  it("sends the hashes in the request body, not the address bar", async () => {
    post_mock.mockResolvedValue({ data: { success: true }, status: 200 });

    await remove_spam_sender("Person@Example.com");

    expect(delete_mock).not.toHaveBeenCalled();
    expect(post_mock).toHaveBeenCalledTimes(1);
    const [path, body] = post_mock.mock.calls[0];

    expect(path).toBe("/mail/v1/spam_senders/remove");
    expect(path).not.toContain("?");
    expect(body.sender_hash).toMatch(/^[0-9a-f]{64}$/);
    expect(body.sender_domain_hash).toMatch(/^[0-9a-f]{64}$/);
  });

  it("falls back to the older route when the server lacks the new one", async () => {
    post_mock.mockResolvedValue({ error: "not found", status: 404 });
    delete_mock.mockResolvedValue({ data: { success: true }, status: 200 });

    const response = await remove_spam_sender("person@example.com");

    expect(delete_mock).toHaveBeenCalledTimes(1);
    expect(delete_mock.mock.calls[0][0]).toMatch(
      /^\/mail\/v1\/spam_senders\?sender_hash=[0-9a-f]{64}&sender_domain_hash=[0-9a-f]{64}$/,
    );
    expect(response.data).toEqual({ success: true });
  });

  it("does not retry on other failures", async () => {
    post_mock.mockResolvedValue({ error: "server", status: 500 });

    const response = await remove_spam_sender("person@example.com");

    expect(delete_mock).not.toHaveBeenCalled();
    expect(response.status).toBe(500);
  });
});
