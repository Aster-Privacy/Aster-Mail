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
  it("shows end to end while the list belongs to the opened envelope", () => {
    settle_attachment_manifest(MAIL_ITEM_ID, MANIFEST, true, "envelope_a");
    settle_attachment_manifest(MAIL_ITEM_ID, undefined, true, "envelope_a");

    expect(stored_attachment_encryption(options)).toEqual({
      files_e2e_verified: true,
      files_outside_encrypted: false,
      label: "end_to_end",
    });
  });

  it.each([
    ["another envelope", "envelope_a", "envelope_b"],
    ["an envelope that is not known", "envelope_a", undefined],
    ["a list whose envelope is not known", undefined, "envelope_a"],
  ])("does not show end to end for %s", (_case, first, later) => {
    settle_attachment_manifest(MAIL_ITEM_ID, MANIFEST, true, first);
    settle_attachment_manifest(MAIL_ITEM_ID, undefined, true, later);

    const state = stored_attachment_encryption(options);

    expect(state.files_e2e_verified).toBe(false);
    expect(state.label).toBe(plain_label);
  });

  it("does not change for a later copy that is not opened", () => {
    settle_attachment_manifest(MAIL_ITEM_ID, MANIFEST, true, "envelope_a");
    settle_attachment_manifest(MAIL_ITEM_ID, undefined, false, "envelope_b");

    expect(stored_attachment_encryption(options).label).toBe("end_to_end");
  });
});
