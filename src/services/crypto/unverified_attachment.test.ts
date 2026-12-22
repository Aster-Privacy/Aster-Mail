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
import { afterEach, describe, expect, it } from "vitest";

import { array_to_base64 } from "./envelope";
import {
  clear_attachment_keys,
  register_sealed_attachment_manifest,
} from "./inbound_attachment_keys";
import { is_unverified_attachment } from "./unverified_attachment";

const MAIL_ITEM_ID = "7c4f0a55-0000-4000-8000-00000000a772";
const ZERO_NONCE = array_to_base64(new Uint8Array(12));
const KEYED_NONCE = array_to_base64(new Uint8Array(12).fill(7));

function plain_meta(session_key: string): string {
  return array_to_base64(
    new TextEncoder().encode(
      JSON.stringify({
        filename: "report.pdf",
        content_type: "application/pdf",
        session_key,
      }),
    ),
  );
}

afterEach(() => clear_attachment_keys());

describe("is_unverified_attachment", () => {
  it.each([
    ["keyed details", { data_nonce: ZERO_NONCE, meta_nonce: KEYED_NONCE }],
    [
      "plain details",
      {
        data_nonce: ZERO_NONCE,
        encrypted_meta: plain_meta(""),
        meta_nonce: ZERO_NONCE,
      },
    ],
    [
      "details only, with no file key",
      { encrypted_meta: plain_meta(""), meta_nonce: ZERO_NONCE },
    ],
    [
      "its own key in plain details",
      {
        data_nonce: KEYED_NONCE,
        encrypted_meta: plain_meta("c2Vzc2lvbg=="),
        meta_nonce: ZERO_NONCE,
      },
    ],
    [
      "plain details only, naming a file key",
      {
        encrypted_meta: plain_meta("c2Vzc2lvbg=="),
        meta_nonce: ZERO_NONCE,
      },
    ],
  ])("is true for a file with %s", (_name, stored) => {
    expect(
      is_unverified_attachment({ mail_item_id: MAIL_ITEM_ID, ...stored }),
    ).toBe(true);
  });

  it.each([
    ["a keyed file", { data_nonce: KEYED_NONCE, meta_nonce: KEYED_NONCE }],
    ["nonces that are not loaded", { data_nonce: "", meta_nonce: "" }],
    ["unreadable details", { encrypted_meta: "", meta_nonce: ZERO_NONCE }],
  ])("is false for %s", (_name, stored) => {
    expect(
      is_unverified_attachment({ mail_item_id: MAIL_ITEM_ID, ...stored }),
    ).toBe(false);
  });

  it("is false when the message has a sealed file list", () => {
    register_sealed_attachment_manifest(MAIL_ITEM_ID, []);

    expect(
      is_unverified_attachment({
        mail_item_id: MAIL_ITEM_ID,
        data_nonce: KEYED_NONCE,
        encrypted_meta: plain_meta("c2Vzc2lvbg=="),
        meta_nonce: ZERO_NONCE,
      }),
    ).toBe(false);

    expect(
      is_unverified_attachment({
        mail_item_id: MAIL_ITEM_ID,
        data_nonce: ZERO_NONCE,
        meta_nonce: ZERO_NONCE,
      }),
    ).toBe(false);
  });
});
