// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.

import { describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  list: [] as Record<string, unknown>[],
  block_calls: [] as unknown[][],
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async () => ({
      data: { blocked_senders: h.list, total: h.list.length },
    })),
  },
}));

vi.mock("@/services/api/blocked_senders", async (import_original) => {
  const actual =
    await import_original<typeof import("@/services/api/blocked_senders")>();

  return {
    ...actual,
    bulk_unblock_senders_by_tokens: vi.fn(async () => ({
      data: { success: true },
    })),
    block_sender: vi.fn(async (...args: unknown[]) => {
      h.block_calls.push(args);

      return { data: {} };
    }),
  };
});

import { re_encrypt_blocked_senders } from "./settings";

function to_base64(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes));
}

async function seal(key: CryptoKey, value: unknown) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    new TextEncoder().encode(JSON.stringify(value)),
  );

  return {
    encrypted_sender_data: to_base64(new Uint8Array(ct)),
    sender_data_nonce: to_base64(iv),
  };
}

describe("re_encrypt_blocked_senders", () => {
  it("keeps the mode of every entry", async () => {
    const old_aes = await crypto.subtle.generateKey(
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"],
    );

    h.list = [
      {
        sender_token: "t1",
        ...(await seal(old_aes, { email: "a@shop.example" })),
        is_domain: false,
        action: "delete",
      },
      {
        sender_token: "t2",
        ...(await seal(old_aes, { email: "shop.example" })),
        is_domain: true,
        action: "spam",
        mode: "spam",
      },
      {
        sender_token: "t3",
        ...(await seal(old_aes, { email: "b@shop.example", name: "B" })),
        is_domain: false,
        action: "spam",
        mode: "block",
      },
    ];

    expect(await re_encrypt_blocked_senders(old_aes)).toBe(true);
    expect(h.block_calls).toEqual([
      ["a@shop.example", undefined, "block", false],
      ["shop.example", undefined, "spam", true],
      ["b@shop.example", "B", "block", false],
    ]);
  });
});
