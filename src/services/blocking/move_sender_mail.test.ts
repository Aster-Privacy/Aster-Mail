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

import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  items: [] as Record<string, unknown>[],
  senders: new Map<string, string>(),
  scan_args: [] as unknown[][],
  patched: [] as { id: string; is_trashed: boolean }[],
  reached_cap: false,
}));

vi.mock("@/services/bulk_mail_scan", () => ({
  DECRYPT_YIELD_CHUNK: 25,
  FULL_MAILBOX_ITEM_CAP: 50000,
  decrypt_items_metadata_for_action: vi.fn(async () => undefined),
  scan_items_outside_trash: vi.fn(async (...args: unknown[]) => {
    h.scan_args.push(args);

    return { items: h.items, reached_cap: h.reached_cap, failed: false };
  }),
}));

vi.mock("@/components/email/shared/decrypt_envelope", () => ({
  decrypt_mail_envelope: vi.fn(
    async (_envelope: string, _nonce: string, id: string) => {
      const sender = h.senders.get(id);

      return sender ? { from: { email: sender } } : null;
    },
  ),
}));

vi.mock("@/services/crypto/envelope", () => ({
  normalize_envelope_from: (from: { email: string }) => from,
}));

vi.mock("@/services/crypto/mail_metadata", () => ({
  encrypt_mail_metadata: vi.fn(async (metadata: { is_trashed: boolean }) => ({
    encrypted_metadata: JSON.stringify(metadata),
    metadata_nonce: "n",
  })),
  metadata_flag_patch: (metadata: { is_trashed: boolean }) => ({
    is_trashed: metadata.is_trashed,
  }),
}));

vi.mock("@/services/api/mail", () => ({
  bulk_patch_metadata: vi.fn(
    async (request: { items: { id: string; is_trashed: boolean }[] }) => {
      h.patched.push(
        ...request.items.map((item) => ({
          id: item.id,
          is_trashed: item.is_trashed,
        })),
      );

      return { data: { success: true, updated_count: request.items.length } };
    },
  ),
}));

vi.mock("@/hooks/use_folders", () => ({
  has_protected_folder_label: (labels?: string[]) =>
    Boolean(labels?.includes("locked")),
}));

import {
  find_sender_mail,
  move_sender_mail_to_trash,
} from "@/services/blocking/move_sender_mail";
import { normalize_block_target } from "@/services/blocking/block_target";

function add(
  id: string,
  sender: string | null,
  extra: Record<string, unknown> = {},
): void {
  h.items.push({
    id,
    item_type: "received",
    encrypted_envelope: "e",
    envelope_nonce: "n",
    metadata: { is_trashed: false, is_spam: false },
    ...extra,
  });
  if (sender) h.senders.set(id, sender);
}

beforeEach(() => {
  h.items = [];
  h.senders.clear();
  h.scan_args.length = 0;
  h.patched.length = 0;
  h.reached_cap = false;
});

describe("find_sender_mail", () => {
  it("finds mail from the address in every folder outside Trash", async () => {
    add("inbox", "News@Shop.Example");
    add("spam", "news@shop.example", {
      metadata: { is_trashed: false, is_spam: true },
    });
    add("archived", "news+42@shop.example", {
      metadata: { is_trashed: false, is_archived: true },
    });
    add("trashed", "news@shop.example", { is_trashed: true });
    add("trashed_meta", "news@shop.example", {
      metadata: { is_trashed: true },
    });
    add("sent", "news@shop.example", { item_type: "sent" });
    add("locked", "news@shop.example", { labels: ["locked"] });
    add("other", "someone@shop.example");
    add("unreadable", null);

    const result = await find_sender_mail(
      normalize_block_target("news@shop.example")!,
    );

    expect(result.items.map((item) => item.id)).toEqual([
      "inbox",
      "spam",
      "archived",
    ]);
    expect(result.complete).toBe(true);
    expect(result.skipped_unreadable).toBe(1);
  });

  it("matches a domain and its subdomains only", async () => {
    add("root", "a@shop.example");
    add("sub", "b@mail.shop.example");
    add("lookalike", "c@myshop.example");

    const result = await find_sender_mail(
      normalize_block_target("@shop.example")!,
    );

    expect(result.items.map((item) => item.id)).toEqual(["root", "sub"]);
  });

  it("reports an incomplete search when the scan hits its cap", async () => {
    h.reached_cap = true;
    add("inbox", "news@shop.example");

    const result = await find_sender_mail(
      normalize_block_target("news@shop.example")!,
      { item_cap: 10 },
    );

    expect(result.complete).toBe(false);
    expect(h.scan_args[0][2]).toBe(10);
  });
});

describe("move_sender_mail_to_trash", () => {
  it("moves matches to Trash and skips mail already there", async () => {
    add("inbox", "news@shop.example");
    add("trashed", "news@shop.example", { is_trashed: true });

    const moved = await move_sender_mail_to_trash(h.items as never);

    expect(moved).toEqual({ moved_ids: ["inbox"], failed: 0 });
    expect(h.patched).toEqual([{ id: "inbox", is_trashed: true }]);
  });
});
