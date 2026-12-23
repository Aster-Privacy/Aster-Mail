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
import { describe, expect, it } from "vitest";

import { classify_import_email, source_labels } from "./helpers";

import { build_import_collection } from "@/services/import/import_collection";
import { parse_eml } from "@/services/import/eml_parser";
import { parse_mbox_header_summary } from "@/services/import/mbox_parser";

const ENCODED_NAMES = "Archived,=?UTF-8?B?w4l0w6ksIDIwMjU=?=,Work";

function message(...label_lines: string[]): string {
  return [
    ...label_lines,
    "Message-ID: <labels@example.com>",
    "From: Sender <sender@example.com>",
    "To: me@example.com",
    "Subject: labels",
    "Date: Mon, 01 Dec 2025 10:00:00 +0000",
    "",
    "body",
    "",
  ].join("\r\n");
}

const PARSERS = [
  { format: "mbox", parse: parse_mbox_header_summary },
  { format: "eml", parse: (raw: string) => parse_eml(raw) },
];

describe.each(PARSERS)("$format label headers", ({ parse }) => {
  it("keeps the mailbox labels when a similar header follows them", () => {
    const email = parse(
      message("X-Gmail-Labels: Spam,Unread", "X-Gmail-Labels-Raw: Inbox"),
    );

    expect(source_labels(email)).toEqual(["Spam", "Unread"]);
    expect(classify_import_email(email)).toMatchObject({
      is_spam: true,
      in_inbox: false,
    });
  });

  it("keeps received mail out of sent when a similar header follows", () => {
    const email = parse(
      message("X-Gmail-Labels: Inbox", "X-Gmail-Labels-Raw: Sent"),
    );

    expect(classify_import_email(email)).toMatchObject({
      sent: false,
      in_inbox: true,
    });
  });

  it("keeps the mailbox labels when a similar header precedes them", () => {
    const email = parse(
      message("X-Gmail-Labels-Raw: Inbox", "X-Gmail-Labels: Spam,Unread"),
    );

    expect(source_labels(email)).toEqual(["Spam", "Unread"]);
    expect(classify_import_email(email).is_spam).toBe(true);
  });

  it("reads no labels from a similar header on its own", () => {
    const email = parse(message("X-Gmail-Labels-Raw: Sent,Work"));

    expect(source_labels(email)).toEqual([]);
    expect(classify_import_email(email)).toMatchObject({
      sent: false,
      custom_labels: [],
      tag_names: [],
    });
  });

  it("uses the source folder when only a similar header is present", () => {
    const email = parse(message("X-Gmail-Labels-Raw: Inbox"));

    email.source_folder = "Spam";

    expect(source_labels(email)).toEqual(["Spam"]);
    expect(classify_import_email(email).is_spam).toBe(true);
  });

  it("keeps the first label header when it is repeated", () => {
    const email = parse(
      message("X-Gmail-Labels: Spam", "X-Gmail-Labels: Inbox"),
    );

    expect(source_labels(email)).toEqual(["Spam"]);
  });

  it("keeps encoded label names that contain a comma whole", () => {
    const email = parse(
      message(`X-Gmail-Labels: ${ENCODED_NAMES}`, "X-Gmail-Labels-Raw: Inbox"),
    );

    expect(source_labels(email)).toEqual([
      "Archived",
      "\u00c9t\u00e9, 2025",
      "Work",
    ]);
  });
});

describe("label headers through the import collection", () => {
  const raw = message("X-Gmail-Labels: Spam", "X-Gmail-Labels-Raw: Inbox");

  it.each([
    ["mail.mbox", `From 1@xxx Mon Dec 01 10:00:00 +0000 2025\r\n${raw}`],
    ["mail.eml", raw],
  ])("keeps the placement of %s", async (name, text) => {
    const collection = await build_import_collection([new File([text], name)]);

    expect(collection.summaries).toHaveLength(1);
    expect(classify_import_email(collection.summaries[0])).toMatchObject({
      is_spam: true,
      in_inbox: false,
    });
  });
});
