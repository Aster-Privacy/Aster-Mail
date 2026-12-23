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

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_cleared: vi.fn(),
}));

const payload_sizes = new Map<string, number>();
const with_other_row = new Set<string>();
const in_capitals = new Set<string>();

function own_rows(mail_item_id: string) {
  return [0, 1, 2].map((seq_num) => ({
    id: `att-${mail_item_id}-${seq_num}`,
    mail_item_id: in_capitals.has(mail_item_id)
      ? mail_item_id.toUpperCase()
      : mail_item_id,
    seq_num,
    size_bytes: 10,
    encrypted_meta: `meta-${seq_num}`,
    meta_nonce: "n",
    encrypted_data:
      seq_num === 0 && payload_sizes.has(mail_item_id)
        ? "x".repeat(payload_sizes.get(mail_item_id)!)
        : `data-${seq_num}`,
    data_nonce: "dn",
  }));
}

function stored_rows(mail_item_id: string) {
  const rows = own_rows(mail_item_id);

  return with_other_row.has(mail_item_id)
    ? [
        {
          ...rows[0],
          id: "att-other",
          mail_item_id: "m-other",
          encrypted_meta: "meta-other",
          encrypted_data: "data-other",
        },
        ...rows,
      ]
    : rows;
}

vi.mock("@/services/api/attachments", () => ({
  batch_attachment_meta: async (ids: string[]) => ({
    data: {
      items: Object.fromEntries(ids.map((id) => [id, stored_rows(id)])),
    },
  }),
  list_attachments: async (id: string) => ({
    data: { attachments: stored_rows(id), total: 3 },
  }),
}));

vi.mock("@/services/crypto/attachment_crypto", () => ({
  DEFAULT_ATTACHMENT_CONTENT_TYPE: "application/octet-stream",
  decrypt_attachment_meta: vi.fn(),
  decrypt_attachment_data: vi.fn(),
  resolve_attachment_meta: async ({
    encrypted_meta,
    size_bytes,
  }: {
    encrypted_meta: string;
    size_bytes: number;
  }) => ({
    filename: `${encrypted_meta}.pdf`,
    content_type: "application/pdf",
    session_key: "",
    size_bytes,
    is_placeholder: false,
  }),
}));

const {
  prefetch_attachment_meta,
  get_cached_attachment_meta,
  clear_attachment_meta_cache,
} = await import("@/services/attachment_meta_cache");
const {
  prefetch_attachment_previews,
  fetch_attachment_records,
  fetch_attachment_bytes,
  get_cached_attachment_bytes,
  clear_attachment_preview_cache,
} = await import("@/services/attachment_preview_cache");
const { register_envelope_attachment_keys, clear_attachment_keys } =
  await import("@/services/crypto/inbound_attachment_keys");

const listed_key = btoa(String.fromCharCode(...new Uint8Array(32).fill(1)));

function list_keys(mail_item_id: string, seqs: number[]): void {
  register_envelope_attachment_keys(mail_item_id, {
    attachment_keys: seqs.map((seq) => ({ seq, key: listed_key })),
  });
}

describe("attachment rows of mail whose envelope lists keys", () => {
  beforeEach(() => {
    payload_sizes.clear();
    with_other_row.clear();
    in_capitals.clear();
    clear_attachment_keys();
    clear_attachment_meta_cache();
    clear_attachment_preview_cache();
  });

  it("caches metadata only for the listed rows", async () => {
    list_keys("m1", [0, 2]);

    await prefetch_attachment_meta(["m1"]);

    expect(
      get_cached_attachment_meta("m1")?.map((meta) => meta.filename),
    ).toEqual(["meta-0.pdf", "meta-2.pdf"]);
  });

  it("caches metadata for every row when the envelope lists no keys", async () => {
    list_keys("m1", [0]);

    await prefetch_attachment_meta(["m2"]);

    expect(get_cached_attachment_meta("m2")).toHaveLength(3);
  });

  it("hands out records and bytes only for the listed rows", async () => {
    list_keys("m1", [1]);

    const records = await fetch_attachment_records("m1");

    expect(records.map((record) => record.seq_num)).toEqual([1]);
    expect([...(get_cached_attachment_bytes("m1")?.keys() ?? [])]).toEqual([
      "1:att-m1-1",
    ]);
  });

  it("hands out every record when the envelope lists no keys", async () => {
    list_keys("m1", [1]);

    const records = await fetch_attachment_records("m2");

    expect(records.map((record) => record.seq_num)).toEqual([0, 1, 2]);
  });

  it("keeps a pending response out of the next session", async () => {
    const old = fetch_attachment_records("m1");

    clear_attachment_preview_cache();
    expect(await old).toEqual([]);
    expect(get_cached_attachment_bytes("m1")).toBeUndefined();
  });

  it("stops preview work when the session changes during metadata loading", async () => {
    const crypto = await import("@/services/crypto/attachment_crypto");

    vi.mocked(crypto.decrypt_attachment_meta).mockImplementation(async () => {
      clear_attachment_preview_cache();

      return {
        filename: "photo.png",
        content_type: "image/png",
        session_key: "key",
        size_bytes: 10,
      };
    });
    await prefetch_attachment_previews("m1");
    expect(crypto.decrypt_attachment_data).not.toHaveBeenCalled();
  });

  it("serves oversized payloads without retaining them", async () => {
    const size = 33 * 1024 * 1024;

    payload_sizes.set("big", size);
    const bytes = await fetch_attachment_bytes("big");

    expect(bytes.get("0:att-big-0")?.encrypted_data.length).toBe(size);
    expect(get_cached_attachment_bytes("big") === undefined).toBe(true);
  });

  it("evicts records and bytes together in order of last use", async () => {
    for (const id of ["first", "second", "third"])
      payload_sizes.set(id, 12 * 1024 * 1024);
    await fetch_attachment_records("first");
    await fetch_attachment_records("second");
    expect(get_cached_attachment_bytes("first")).toBeDefined();
    await fetch_attachment_records("third");
    expect(get_cached_attachment_bytes("second") === undefined).toBe(true);
    expect(get_cached_attachment_bytes("first")).toBeDefined();
    payload_sizes.delete("second");
    const fresh = await fetch_attachment_records("second");

    expect(fresh[0]?.encrypted_data.length).toBe(6);
  });

  it("drops cached bytes when the list of allowed rows changes", async () => {
    await fetch_attachment_records("m1");
    list_keys("m1", [1]);
    expect(get_cached_attachment_bytes("m1") === undefined).toBe(true);
    expect([...(await fetch_attachment_bytes("m1")).keys()]).toEqual([
      "1:att-m1-1",
    ]);
  });

  it("hands out records under the ID that was asked for", async () => {
    in_capitals.add("m1");
    list_keys("m1", [0, 2]);

    const records = await fetch_attachment_records("m1");

    expect(
      records.map(({ mail_item_id, seq_num }) => [mail_item_id, seq_num]),
    ).toEqual([
      ["m1", 0],
      ["m1", 2],
    ]);
  });

  it.each([
    ["lists keys", [0, 2], [0, 2]],
    ["lists no keys", null, [0, 1, 2]],
  ])(
    "leaves out a row of another message when the envelope %s",
    async (_label, listed_seqs, expected_seqs) => {
      const expected_ids = expected_seqs.map((seq) => `att-m1-${seq}`);
      const expected_keys = expected_seqs.map((seq) => `${seq}:att-m1-${seq}`);

      with_other_row.add("m1");
      if (listed_seqs) list_keys("m1", listed_seqs);

      await prefetch_attachment_meta(["m1", "m2"]);

      expect(get_cached_attachment_meta("m1")?.map((meta) => meta.id)).toEqual(
        expected_ids,
      );
      expect(get_cached_attachment_meta("m2")).toHaveLength(3);

      const bytes = await fetch_attachment_bytes("m1");
      const records = await fetch_attachment_records("m1");

      expect([...bytes.keys()]).toEqual(expected_keys);
      expect(records.map((record) => record.id)).toEqual(expected_ids);
      expect([...(get_cached_attachment_bytes("m1")?.keys() ?? [])]).toEqual(
        expected_keys,
      );
    },
  );
});
