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
  attachment_keys_version,
  clear_attachment_keys,
  get_attachment_key,
  has_sealed_attachment_manifest,
  register_sealed_attachment_manifest,
  settle_attachment_manifest,
} from "./inbound_attachment_keys";
import { settle_sealed_fields } from "./sealed_message_fields";
import { is_unverified_attachment } from "./unverified_attachment";

import {
  build_subject_bundle,
  encode_password_protected_body,
  extract_subject_bundle,
} from "@/utils/email_crypto";

const MAIL_ITEM_ID = "7c4f0a55-0000-4000-8000-00000000a772";
const ZERO_NONCE = array_to_base64(new Uint8Array(12));
const KEYED_NONCE = array_to_base64(new Uint8Array(12).fill(7));
const PASSWORD_BODY = encode_password_protected_body("block", "");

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
      is_unverified_attachment(
        { mail_item_id: MAIL_ITEM_ID, ...stored },
        undefined,
      ),
    ).toBe(true);
  });

  it.each([
    ["a keyed file", { data_nonce: KEYED_NONCE, meta_nonce: KEYED_NONCE }],
    ["nonces that are not loaded", { data_nonce: "", meta_nonce: "" }],
    ["unreadable details", { encrypted_meta: "", meta_nonce: ZERO_NONCE }],
  ])("is false for %s", (_name, stored) => {
    expect(
      is_unverified_attachment(
        { mail_item_id: MAIL_ITEM_ID, ...stored },
        undefined,
      ),
    ).toBe(false);
  });

  it.each([
    [
      "a file key in plain details",
      {
        data_nonce: KEYED_NONCE,
        encrypted_meta: plain_meta("c2Vzc2lvbg=="),
        meta_nonce: ZERO_NONCE,
      },
    ],
    ["plain details", { data_nonce: ZERO_NONCE, meta_nonce: ZERO_NONCE }],
  ])(
    "is false for %s when the shown envelope has a sealed file list",
    (_name, stored) => {
      register_sealed_attachment_manifest(MAIL_ITEM_ID, [], "envelope_a");

      expect(
        is_unverified_attachment(
          { mail_item_id: MAIL_ITEM_ID, ...stored },
          "envelope_a",
        ),
      ).toBe(false);
    },
  );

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
    const states = (shown: string | undefined) => [
      is_unverified_attachment(zero_row, shown),
      is_unverified_attachment(keyed_row, shown),
    ];

    it("stays false when the same envelope opens again without a list", () => {
      settle_attachment_manifest(MAIL_ITEM_ID, manifest, "envelope_a");
      expect(states("envelope_a")).toEqual([false, false]);

      settle_attachment_manifest(MAIL_ITEM_ID, undefined, "envelope_a");
      expect(get_attachment_key(MAIL_ITEM_ID, 0)).toBe("key_one");
      expect(states("envelope_a")).toEqual([false, false]);
    });

    it.each([
      ["after", ["list", "shown"]],
      ["before", ["shown", "list"]],
    ])(
      "is true for every file when another envelope is shown and opened %s the list",
      (_name, order) => {
        for (const step of order) {
          if (step === "list") {
            settle_attachment_manifest(MAIL_ITEM_ID, manifest, "envelope_a");
          } else {
            settle_attachment_manifest(MAIL_ITEM_ID, undefined, "envelope_b");
          }
        }

        expect(get_attachment_key(MAIL_ITEM_ID, 0)).toBe("key_one");
        expect(states("envelope_b")).toEqual([true, true]);
        expect(states("envelope_a")).toEqual([false, false]);
      },
    );

    it.each([
      ["the list", undefined, "envelope_a"],
      ["the shown copy", "envelope_a", undefined],
      ["both copies", undefined, undefined],
    ])(
      "is true for every file when the envelope of %s is not known",
      (_name, listed, shown) => {
        settle_attachment_manifest(MAIL_ITEM_ID, manifest, listed);

        expect(get_attachment_key(MAIL_ITEM_ID, 0)).toBe("key_one");
        expect(states(shown)).toEqual([true, true]);
      },
    );

    it("follows the list when a later copy has its own", () => {
      settle_attachment_manifest(MAIL_ITEM_ID, manifest, "envelope_a");
      settle_attachment_manifest(
        MAIL_ITEM_ID,
        [{ ...manifest[0], key: "key_two" }],
        "envelope_b",
      );

      expect(get_attachment_key(MAIL_ITEM_ID, 0)).toBe("key_two");
      expect(states("envelope_b")).toEqual([false, false]);
      expect(states("envelope_a")).toEqual([true, true]);
    });

    it("stays false for both envelopes that carry the same list", () => {
      settle_attachment_manifest(MAIL_ITEM_ID, manifest, "envelope_a");
      settle_attachment_manifest(
        MAIL_ITEM_ID,
        structuredClone(manifest),
        "envelope_b",
      );

      expect(states("envelope_a")).toEqual([false, false]);
      expect(states("envelope_b")).toEqual([false, false]);
      expect(states("envelope_c")).toEqual([true, true]);
    });

    it("tells listeners when a list gains an envelope", () => {
      settle_attachment_manifest(MAIL_ITEM_ID, manifest);
      const version = attachment_keys_version(MAIL_ITEM_ID);

      settle_attachment_manifest(MAIL_ITEM_ID, manifest, "envelope_a");

      expect(attachment_keys_version(MAIL_ITEM_ID)).not.toBe(version);
      expect(states("envelope_a")).toEqual([false, false]);
    });

    it("forgets the envelope when the keys are cleared", () => {
      settle_attachment_manifest(MAIL_ITEM_ID, manifest, "envelope_a");
      clear_attachment_keys();

      register_sealed_attachment_manifest(MAIL_ITEM_ID, manifest);
      expect(states("envelope_a")).toEqual([true, true]);
    });

    it("forgets the envelope when the message leaves the registry", () => {
      settle_attachment_manifest(MAIL_ITEM_ID, manifest, "envelope_a");

      for (let index = 0; index < 10000; index += 1) {
        register_sealed_attachment_manifest(`other-${index}`, []);
      }

      expect(has_sealed_attachment_manifest(MAIL_ITEM_ID)).toBe(false);

      register_sealed_attachment_manifest(MAIL_ITEM_ID, manifest);
      expect(states("envelope_a")).toEqual([true, true]);
    });

    describe.each([
      ["a password", PASSWORD_BODY],
      ["no list", "Hello"],
    ])("when the shown copy has %s", (_name, body) => {
      const open_shown = () =>
        settle_sealed_fields(
          { subject: "" },
          extract_subject_bundle(body),
          false,
          MAIL_ITEM_ID,
          "envelope_b",
        );
      const open_listed = () =>
        settle_sealed_fields(
          { subject: "" },
          extract_subject_bundle(build_subject_bundle("Hi", "Body", manifest)),
          true,
          MAIL_ITEM_ID,
          "envelope_a",
        );

      it.each([
        ["first", () => [open_shown, open_listed]],
        ["last", () => [open_listed, open_shown]],
        ["again", () => [open_shown, open_listed, open_shown]],
      ])("is true for every file when it opens %s", (_order, steps) => {
        for (const step of steps()) step();

        expect(get_attachment_key(MAIL_ITEM_ID, 0)).toBe("key_one");
        expect(states("envelope_b")).toEqual([true, true]);
        expect(states("envelope_a")).toEqual([false, false]);
      });
    });
  });
});
