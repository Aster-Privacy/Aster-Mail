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
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  secret_key: "",
  rows: [] as Record<string, unknown>[],
}));

const PASSPHRASE = "correct horse battery staple";

vi.mock("@/services/crypto/memory_key_store", async (original) => ({
  ...(await original<object>()),
  get_passphrase_from_memory: () => PASSPHRASE,
  get_passphrase_bytes: () => new TextEncoder().encode(PASSPHRASE),
  get_vault_from_memory: () => ({ identity_key: h.secret_key }),
}));

vi.mock("@/services/api/attachments", () => ({
  batch_attachment_meta: async (ids: string[]) => ({
    data: { items: Object.fromEntries(ids.map((id) => [id, h.rows])) },
  }),
  list_attachments: async () => ({ data: { attachments: h.rows } }),
}));

vi.mock("@/services/api/mail", () => ({
  get_mail_item: async () => ({ data: null }),
}));

import { generate_identity_keypair } from "@/services/crypto/key_manager_pgp";
import {
  decrypt_attachment_data,
  decrypt_attachment_meta,
  encrypt_attachments_for_send,
  plan_sealed_attachments,
} from "@/services/crypto/attachment_crypto";
import {
  clear_attachment_keys,
  register_sealed_attachment_manifest,
} from "@/services/crypto/inbound_attachment_keys";
import {
  clear_attachment_meta_cache,
  get_cached_attachment_meta,
  prefetch_attachment_meta,
} from "@/services/attachment_meta_cache";
import { clear_attachment_preview_cache } from "@/services/attachment_preview_cache";
import { build_attachments } from "@/services/export/message_source";
import { load_forward_attachments } from "@/services/forward_attachments";
import { list_original_attachment_names } from "@/services/original_attachment_names";
import {
  build_subject_bundle,
  extract_subject_bundle,
} from "@/utils/email_crypto";

import type { Attachment } from "@/components/compose/compose_shared";

const ITEM = "item-1";
const CONTACT = "contact@astermail.org";
const files = [
  {
    id: "one",
    name: "plan.pdf",
    mime_type: "application/pdf",
    size_bytes: 3,
    data: new Uint8Array([1, 2, 3]).buffer,
  },
  {
    id: "two",
    name: "inline.png",
    mime_type: "image/png",
    content_id: "picture",
    is_inline: true,
    size_bytes: 2,
    data: new Uint8Array([4, 5]).buffer,
  },
] as unknown as Attachment[];

let own_key = "";
let body = "";

function open_message(): void {
  register_sealed_attachment_manifest(
    ITEM,
    extract_subject_bundle(body).attachment_manifest,
  );
}

async function read_row(index: number) {
  const row = h.rows[index] as Record<string, string>;
  const meta = await decrypt_attachment_meta(
    row.encrypted_meta,
    row.meta_nonce,
    ITEM,
    index,
  );
  const data = await decrypt_attachment_data(
    row.encrypted_data,
    row.data_nonce,
    meta.session_key,
    ITEM,
    index,
    meta.data_version,
  );

  return { meta, bytes: Array.from(new Uint8Array(data)) };
}

describe("files whose keys are only listed in the message", () => {
  beforeAll(async () => {
    const [contact, self] = [
      await generate_identity_keypair("Contact", CONTACT, PASSPHRASE),
      await generate_identity_keypair("Me", "me@astermail.org", PASSPHRASE),
    ];

    h.secret_key = contact.secret_key;
    own_key = self.public_key;

    const plan = await plan_sealed_attachments(files);
    const sealed = await encrypt_attachments_for_send(
      files,
      [own_key],
      true,
      {},
      null,
      plan.session_keys,
      { [CONTACT]: contact.public_key },
    );

    body = build_subject_bundle("Subject", "Body", plan.manifest);
    h.rows = sealed.map((file, seq) => ({
      id: `att-${seq}`,
      mail_item_id: ITEM,
      seq_num: seq,
      encrypted_data: file.encrypted_data,
      data_nonce: file.data_nonce,
      encrypted_meta: file.recipient_metas![CONTACT],
      meta_nonce: btoa("\0".repeat(12)),
      size_bytes: file.size_bytes,
      created_at: "2026-12-01T00:00:00.000Z",
    }));
  });

  beforeEach(() => {
    clear_attachment_keys();
    clear_attachment_meta_cache();
    clear_attachment_preview_cache();
  });

  it("open after the message opens, and again after a restart", async () => {
    for (let round = 0; round < 2; round += 1) {
      clear_attachment_keys();
      open_message();

      const pdf = await read_row(0);
      const picture = await read_row(1);

      expect(pdf.meta.filename).toBe("plan.pdf");
      expect(pdf.meta.content_type).toBe("application/pdf");
      expect(pdf.bytes).toEqual([1, 2, 3]);
      expect(picture.meta.content_id).toBe("picture");
      expect(picture.meta.is_inline).toBe(true);
      expect(picture.bytes).toEqual([4, 5]);
    }
  });

  it("fill in the list once the message opens", async () => {
    await prefetch_attachment_meta([ITEM]);
    expect(get_cached_attachment_meta(ITEM) ?? []).toEqual([]);
    open_message();
    await prefetch_attachment_meta([ITEM]);
    expect(
      get_cached_attachment_meta(ITEM)?.map((meta) => meta.filename),
    ).toEqual(["plan.pdf", "inline.png"]);
  });

  it("are carried by forward, export and reply names", async () => {
    const dropped = vi.fn();

    open_message();

    const forwarded = await load_forward_attachments(ITEM, {
      on_dropped: dropped,
    });
    const exported = await build_attachments(ITEM, true, dropped);

    expect(forwarded.map(({ name }) => name)).toEqual([
      "plan.pdf",
      "inline.png",
    ]);
    expect(exported.map(({ filename }) => filename)).toEqual([
      "plan.pdf",
      "inline.png",
    ]);
    expect(exported.some((file) => file.off_sent_list)).toBe(false);
    expect(await list_original_attachment_names(ITEM)).toEqual([
      "plan.pdf",
      "inline.png",
    ]);
    expect(dropped).not.toHaveBeenCalled();
  });
});
