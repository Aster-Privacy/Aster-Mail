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
import type { ThreadMessageItem } from "./api/mail_threads";

import { describe, it, expect, beforeEach } from "vitest";

import {
  clear_thread_decrypt_cache,
  decrypt_thread_content_cached,
  recall_thread_content,
} from "./thread_decrypt_cache";
import {
  clear_attachment_keys,
  is_attachment_row_listed,
  register_sealed_attachment_manifest,
} from "./crypto/inbound_attachment_keys";

const USER = "me@example.test";
const LISTED_KEY = "a2V5LWZvci10aGUtbGlzdGVkLWZpbGUtb25seS0xMjM=";

function listed_entry(seq: number) {
  return {
    seq,
    key: LISTED_KEY,
    filename: `file-${seq}.pdf`,
    content_type: "application/pdf",
    size: 3,
  };
}

function message(id: string): ThreadMessageItem {
  return {
    id,
    encrypted_envelope: `envelope-${id}`,
    envelope_nonce: `nonce-${id}`,
  } as unknown as ThreadMessageItem;
}

function decrypt_with_list(
  counter: { calls: number },
  fields: Record<string, unknown>,
) {
  return async () => {
    counter.calls += 1;

    return {
      value: {
        body_text: "Body",
        sealed_attachment_manifest: [listed_entry(0)],
        ...fields,
      } as never,
      cacheable: true,
    };
  };
}

async function open_twice(id: string, fields: Record<string, unknown>) {
  const counter = { calls: 0 };

  for (let i = 0; i < 2; i += 1) {
    await decrypt_thread_content_cached(
      message(id),
      `thread-${id}`,
      USER,
      decrypt_with_list(counter, fields),
    );
  }

  expect(counter.calls).toBe(1);
}

describe("sealed attachment list kept in the thread cache", () => {
  beforeEach(() => {
    clear_thread_decrypt_cache();
    clear_attachment_keys();
  });

  it("reuses a list from a sender that is not confirmed as not confirmed", async () => {
    await open_twice("unconfirmed", { sealed_attachment_trusted: false });

    register_sealed_attachment_manifest(
      "unconfirmed",
      [listed_entry(0), listed_entry(7)],
      false,
    );

    expect(is_attachment_row_listed("unconfirmed", 7)).toBe(true);
  });

  it("recalls a list from a sender that is not confirmed as not confirmed", async () => {
    await open_twice("recalled", { sealed_attachment_trusted: false });
    clear_attachment_keys();

    expect(
      recall_thread_content("recalled", "thread-recalled", USER),
    ).not.toBeNull();
    register_sealed_attachment_manifest(
      "recalled",
      [listed_entry(0), listed_entry(7)],
      false,
    );

    expect(is_attachment_row_listed("recalled", 7)).toBe(true);
  });

  it("keeps a confirmed list confirmed when it is reused", async () => {
    await open_twice("confirmed", { sealed_attachment_trusted: true });

    register_sealed_attachment_manifest(
      "confirmed",
      [listed_entry(0), listed_entry(7)],
      false,
    );

    expect(is_attachment_row_listed("confirmed", 0)).toBe(true);
    expect(is_attachment_row_listed("confirmed", 7)).toBe(false);
  });

  it("keeps the reused list bound to the body it came from", async () => {
    await open_twice("bound", {
      sealed_attachment_trusted: false,
      sealed_attachment_source: "digest-of-the-first-body",
    });

    register_sealed_attachment_manifest(
      "bound",
      [listed_entry(7)],
      false,
      "digest-of-another-body",
    );

    expect(is_attachment_row_listed("bound", 0)).toBe(false);
    expect(is_attachment_row_listed("bound", 7)).toBe(false);
  });
});
