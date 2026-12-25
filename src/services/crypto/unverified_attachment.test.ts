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
  get_attachment_key,
  has_sealed_attachment_manifest,
  is_attachment_list_kept,
  register_sealed_attachment_manifest,
  settle_attachment_manifest,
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

  describe("with a kept file list", () => {
    const manifest = [
      {
        seq: 0,
        key: "key_one",
        filename: "report.pdf",
        content_type: "application/pdf",
        size: 10,
        sha256: "a".repeat(64),
      },
    ];
    const zero_row = {
      mail_item_id: MAIL_ITEM_ID,
      data_nonce: ZERO_NONCE,
      meta_nonce: ZERO_NONCE,
    };
    const keyed_row = {
      mail_item_id: MAIL_ITEM_ID,
      data_nonce: KEYED_NONCE,
      meta_nonce: KEYED_NONCE,
    };
    const states = () => [
      is_unverified_attachment(zero_row),
      is_unverified_attachment(keyed_row),
    ];

    it("stays false when the same envelope opens again without a list", () => {
      settle_attachment_manifest(MAIL_ITEM_ID, manifest, true, "envelope_a");
      expect(states()).toEqual([false, false]);

      settle_attachment_manifest(MAIL_ITEM_ID, undefined, true, "envelope_a");
      expect(get_attachment_key(MAIL_ITEM_ID, 0)).toBe("key_one");
      expect(is_attachment_list_kept(MAIL_ITEM_ID)).toBe(false);
      expect(states()).toEqual([false, false]);
    });

    it("is true for every file when another envelope opens without a list", () => {
      settle_attachment_manifest(MAIL_ITEM_ID, manifest, true, "envelope_a");
      settle_attachment_manifest(MAIL_ITEM_ID, undefined, true, "envelope_b");

      expect(get_attachment_key(MAIL_ITEM_ID, 0)).toBe("key_one");
      expect(states()).toEqual([true, true]);
    });

    it.each([
      ["the list", undefined, "envelope_a"],
      ["the later copy", "envelope_a", undefined],
      ["both copies", undefined, undefined],
    ])(
      "is true for every file when the envelope of %s is not known",
      (_name, first, later) => {
        settle_attachment_manifest(MAIL_ITEM_ID, manifest, true, first);
        settle_attachment_manifest(MAIL_ITEM_ID, undefined, true, later);

        expect(get_attachment_key(MAIL_ITEM_ID, 0)).toBe("key_one");
        expect(states()).toEqual([true, true]);
      },
    );

    it("does not change for a later copy that is not opened", () => {
      settle_attachment_manifest(MAIL_ITEM_ID, manifest, true, "envelope_a");
      settle_attachment_manifest(MAIL_ITEM_ID, undefined, false, "envelope_b");
      expect(states()).toEqual([false, false]);

      settle_attachment_manifest(MAIL_ITEM_ID, undefined, true, "envelope_b");
      settle_attachment_manifest(MAIL_ITEM_ID, undefined, false, "envelope_a");
      expect(states()).toEqual([true, true]);
    });

    it("is false again when the envelope of the list reopens", () => {
      settle_attachment_manifest(MAIL_ITEM_ID, manifest, true, "envelope_a");
      settle_attachment_manifest(MAIL_ITEM_ID, undefined, true, "envelope_b");
      settle_attachment_manifest(MAIL_ITEM_ID, undefined, true, "envelope_a");

      expect(states()).toEqual([false, false]);
    });

    it("uses the list of a later copy that has its own", () => {
      settle_attachment_manifest(MAIL_ITEM_ID, manifest, true, "envelope_a");
      settle_attachment_manifest(MAIL_ITEM_ID, undefined, true, "envelope_b");
      settle_attachment_manifest(
        MAIL_ITEM_ID,
        [{ ...manifest[0], key: "key_two" }],
        true,
        "envelope_b",
      );

      expect(get_attachment_key(MAIL_ITEM_ID, 0)).toBe("key_two");
      expect(states()).toEqual([false, false]);

      settle_attachment_manifest(MAIL_ITEM_ID, undefined, true, "envelope_b");
      expect(states()).toEqual([false, false]);

      settle_attachment_manifest(MAIL_ITEM_ID, undefined, true, "envelope_a");
      expect(states()).toEqual([true, true]);
    });

    it("forgets the envelope when the keys are cleared", () => {
      settle_attachment_manifest(MAIL_ITEM_ID, manifest, true, "envelope_a");
      settle_attachment_manifest(MAIL_ITEM_ID, undefined, true, "envelope_b");
      clear_attachment_keys();
      expect(is_attachment_list_kept(MAIL_ITEM_ID)).toBe(false);

      register_sealed_attachment_manifest(MAIL_ITEM_ID, manifest);
      expect(states()).toEqual([false, false]);

      settle_attachment_manifest(MAIL_ITEM_ID, undefined, true, "envelope_a");
      expect(states()).toEqual([true, true]);
    });

    it("forgets the envelope when the message leaves the registry", () => {
      settle_attachment_manifest(MAIL_ITEM_ID, manifest, true, "envelope_a");
      settle_attachment_manifest(MAIL_ITEM_ID, undefined, true, "envelope_b");

      for (let index = 0; index < 10000; index += 1) {
        register_sealed_attachment_manifest(`other-${index}`, []);
      }

      expect(has_sealed_attachment_manifest(MAIL_ITEM_ID)).toBe(false);
      expect(is_attachment_list_kept(MAIL_ITEM_ID)).toBe(false);

      register_sealed_attachment_manifest(MAIL_ITEM_ID, manifest);
      settle_attachment_manifest(MAIL_ITEM_ID, undefined, true, "envelope_a");
      expect(states()).toEqual([true, true]);
    });
  });
});
