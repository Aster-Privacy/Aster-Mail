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
import type { PreloadedEmail } from "./preload_cache";

import { describe, it, expect, beforeEach } from "vitest";

import { get_preload_cache } from "./preload_cache";
import {
  clear_preload_cache,
  get_preload_account_epoch,
  peek_preloaded_email,
} from "./preload_cache_store";

import {
  clear_decrypted_mime_attachments,
  get_decrypted_mime_attachments,
  retain_decrypted_mime_attachments,
  set_decrypted_mime_attachments,
} from "@/services/decrypted_mime_attachments";

function file(name: string) {
  return {
    filename: name,
    content_type: "application/pdf",
    is_inline: false,
    data: new Uint8Array([1, 2, 3]),
  };
}

function decrypt_many_others(): void {
  for (let i = 0; i < 60; i += 1) {
    set_decrypted_mime_attachments(`other-${i}`, [file("x.pdf")], `tag-${i}`);
  }
}

function seed_entry(): void {
  get_preload_cache().set("email_1", {
    mail_item: { id: "email_1" },
    email: { id: "email_1" },
    thread_messages: [{ id: "email_1", decrypted_content_tag: "tag" }],
    thread_cid_resolved: new Map(),
    time: Date.now(),
    is_stale: false,
    conversation_grouping: true,
    vault_account_epoch: get_preload_account_epoch(),
  } as unknown as PreloadedEmail);
}

describe("decrypted attachments that outlive the store limits", () => {
  beforeEach(() => {
    clear_preload_cache();
    clear_decrypted_mime_attachments();
  });

  it("serves a preloaded message while its attachments are still held", () => {
    set_decrypted_mime_attachments("email_1", [file("a.pdf")], "tag");
    seed_entry();

    expect(peek_preloaded_email("email_1")).not.toBeNull();
  });

  it("drops a preloaded message whose attachments left the store", () => {
    set_decrypted_mime_attachments("email_1", [file("a.pdf")], "tag");
    seed_entry();
    decrypt_many_others();

    expect(peek_preloaded_email("email_1")).toBeNull();
  });

  it("keeps the attachments of a message that is on screen", () => {
    set_decrypted_mime_attachments("email_1", [file("a.pdf")], "tag");

    const release = retain_decrypted_mime_attachments("email_1");

    decrypt_many_others();

    expect(get_decrypted_mime_attachments("email_1")).toHaveLength(1);

    release();
    set_decrypted_mime_attachments("later", [file("y.pdf")], "tag-later");
    decrypt_many_others();

    expect(get_decrypted_mime_attachments("email_1")).toEqual([]);
  });
});
