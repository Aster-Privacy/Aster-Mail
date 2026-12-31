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

import { stored_attachment_encryption } from "./encryption_state";

import {
  clear_attachment_keys,
  settle_attachment_manifest,
} from "@/services/crypto/inbound_attachment_keys";
import {
  clear_sent_file_lists,
  note_row_file_key,
  record_sent_file_list,
} from "@/services/crypto/sent_file_list";

const MAIL_ITEM_ID = "message_one";

const MANIFEST = [
  {
    seq: 0,
    key: "key_one",
    filename: "report.pdf",
    content_type: "application/pdf",
    size: 10,
    sha256: "a".repeat(64),
  },
];

const RECEIVED = {
  mail_item_id: MAIL_ITEM_ID,
  row_seqs: [0],
  is_external: false,
  is_received: true,
  e2e_verified: true,
};

const OUTSIDE_CONTACT = { ...RECEIVED, is_external: true };

afterEach(() => clear_attachment_keys());

describe.each([
  ["a received sealed message", RECEIVED, "in_transit"],
  ["signed mail from an outside contact", OUTSIDE_CONTACT, "outside"],
])("stored_attachment_encryption for %s", (_name, options, plain_label) => {
  it("shows end to end while the list belongs to the shown envelope", () => {
    settle_attachment_manifest(MAIL_ITEM_ID, MANIFEST, "envelope_a");
    settle_attachment_manifest(MAIL_ITEM_ID, undefined, "envelope_a");

    expect(
      stored_attachment_encryption({
        ...options,
        envelope_source: "envelope_a",
      }),
    ).toEqual({
      files_e2e_verified: true,
      files_outside_encrypted: false,
      label: "end_to_end",
    });
  });

  it.each([
    ["another envelope", "envelope_a", "envelope_b"],
    ["an envelope that is not known", "envelope_a", undefined],
    ["a list whose envelope is not known", undefined, "envelope_a"],
  ])("does not show end to end for %s", (_case, listed, shown) => {
    settle_attachment_manifest(MAIL_ITEM_ID, MANIFEST, listed);
    settle_attachment_manifest(MAIL_ITEM_ID, undefined, shown);

    const state = stored_attachment_encryption({
      ...options,
      envelope_source: shown,
    });

    expect(state.files_e2e_verified).toBe(false);
    expect(state.label).toBe(plain_label);
  });

  it("does not show end to end when the list of another envelope arrives later", () => {
    settle_attachment_manifest(MAIL_ITEM_ID, undefined, "envelope_b");
    settle_attachment_manifest(MAIL_ITEM_ID, MANIFEST, "envelope_a");

    const state = stored_attachment_encryption({
      ...options,
      envelope_source: "envelope_b",
    });

    expect(state.files_e2e_verified).toBe(false);
    expect(state.label).toBe(plain_label);
  });
});

describe("stored_attachment_encryption for a message you sent", () => {
  const sent = {
    ...RECEIVED,
    is_received: false,
    sent_encryption_scope: "internal" as const,
  };
  const evidence = { outside: 0, outside_pgp: 0, internal_readable: 0 };

  const open_copy = (seqs: number[]) =>
    record_sent_file_list(MAIL_ITEM_ID, {
      sent_encryption: evidence,
      attachment_manifest: seqs.map((seq) => ({ seq, key: `key_${seq}` })),
    });

  afterEach(() => clear_sent_file_lists());

  it("shows end to end for rows on the list of the sent copy", () => {
    open_copy([0, 1]);
    note_row_file_key(MAIL_ITEM_ID, 0, "key_0");
    note_row_file_key(MAIL_ITEM_ID, 1, "key_1");

    expect(
      stored_attachment_encryption({
        ...sent,
        row_seqs: [0, 1],
        envelope_source: "envelope_a",
      }).label,
    ).toBe("end_to_end");
  });

  it.each([
    ["has another key", [[0, "other"]], [0]],
    [
      "was added",
      [
        [0, "key_0"],
        [1, "key_1"],
      ],
      [0, 1],
    ],
    ["has not been opened", [], [0]],
  ] as const)("shows no label when a row %s", (_case, rows, row_seqs) => {
    open_copy([0]);
    for (const [seq, key] of rows) note_row_file_key(MAIL_ITEM_ID, seq, key);

    expect(
      stored_attachment_encryption({
        ...sent,
        row_seqs: [...row_seqs],
        envelope_source: "envelope_a",
      }),
    ).toEqual({
      files_e2e_verified: false,
      files_outside_encrypted: false,
      label: "none",
    });
  });

  it.each([
    ["a copy without a list", undefined],
    ["a list of another message", "message_two"],
  ])("shows no label for %s", (_case, listed_id) => {
    record_sent_file_list(listed_id ?? MAIL_ITEM_ID, {
      sent_encryption: evidence,
      ...(listed_id ? { attachment_manifest: [{ seq: 0, key: "key_0" }] } : {}),
    });
    note_row_file_key(MAIL_ITEM_ID, 0, "key_0");

    expect(
      stored_attachment_encryption({ ...sent, envelope_source: "envelope_a" })
        .label,
    ).toBe("none");
  });

  it("ignores a list on a copy without send details", () => {
    record_sent_file_list(MAIL_ITEM_ID, {
      attachment_manifest: [{ seq: 0, key: "key_0" }],
    });
    note_row_file_key(MAIL_ITEM_ID, 0, "key_0");

    expect(
      stored_attachment_encryption({ ...sent, envelope_source: "envelope_a" })
        .label,
    ).toBe("none");
  });

  it.each([
    ["envelope_a", "end_to_end"],
    ["envelope_b", "none"],
    [undefined, "none"],
  ])("compares envelope %s with the sealed list", (envelope_source, label) => {
    settle_attachment_manifest(MAIL_ITEM_ID, MANIFEST, "envelope_a");

    expect(
      stored_attachment_encryption({ ...sent, envelope_source }).label,
    ).toBe(label);
  });
});
