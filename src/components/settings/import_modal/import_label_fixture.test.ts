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
import { describe, expect, it } from "vitest";

import { build_import_collection } from "@/services/import/import_collection";

import {
  classify_import_email,
  extract_source_folders,
  extract_source_tags,
  folder_for_email,
  import_placement_flags,
  tag_tokens_for_email,
} from "./helpers";

interface Case {
  name: string;
  labels: string | null;
}

const CASES: Case[] = [
  { name: "inbox_plain", labels: "Inbox,Category Personal" },
  { name: "inbox_unread_starred", labels: "Inbox,Starred,Important,Unread" },
  { name: "sent", labels: "Sent" },
  { name: "sent_opened", labels: "Sent,Opened" },
  { name: "drafts", labels: "Drafts" },
  { name: "spam", labels: "Spam,Unread" },
  { name: "trash", labels: "Trash" },
  { name: "archived_only", labels: "Archived" },
  { name: "custom_archived", labels: "Archived,Work" },
  { name: "custom_inbox", labels: "Inbox,Work" },
  { name: "nested", labels: "Archived,Clients/Acme/2025" },
  { name: "quoted_comma", labels: 'Archived,"Taxes, 2025"' },
  { name: "multiple", labels: "Archived,Work,Travel,Opened" },
  { name: "encoded", labels: "Archived,=?UTF-8?Q?Caf=C3=A9_Orders?=" },
  {
    name: "encoded_comma",
    labels: 'Archived,"=?UTF-8?B?w4l0w6ksIDIwMjU=?=",Work',
  },
  { name: "french", labels: "Bo\u00eete de r\u00e9ception,Non lu" },
  { name: "french_sent", labels: "Messages envoy\u00e9s" },
  { name: "german_trash", labels: "Papierkorb" },
  { name: "bracketed_sent", labels: "[Gmail]/Sent Mail" },
  { name: "sent_with_custom", labels: "Sent,Work" },
  { name: "spam_with_custom", labels: "Spam,Work" },
  { name: "no_label", labels: null },
];

function mbox_text(): string {
  return CASES.map((c, i) => {
    const label_line =
      c.labels === null ? "" : `X-Gmail-Labels: ${c.labels}\r\n`;

    return (
      `From ${1000 + i}@xxx Mon Dec 01 10:00:00 +0000 2025\r\n` +
      `X-GM-THRID: ${5000 + i}\r\n` +
      label_line +
      `Message-ID: <${c.name}@example.com>\r\n` +
      `From: Sender <sender@example.com>\r\n` +
      `To: me@example.com\r\n` +
      `Subject: ${c.name}\r\n` +
      `Date: Mon, 01 Dec 2025 10:00:00 +0000\r\n\r\n` +
      `body of ${c.name}\r\n\r\n`
    );
  }).join("");
}

async function load_summaries() {
  const file = new File(
    [mbox_text()],
    "All mail Including Spam and Trash.mbox",
  );
  const collection = await build_import_collection([file]);

  return collection.summaries;
}

function by_name(
  summaries: Awaited<ReturnType<typeof load_summaries>>,
  name: string,
) {
  const email = summaries.find((s) => s.subject === name);

  if (!email) throw new Error(`missing ${name}`);

  return email;
}

describe("mbox with label headers", () => {
  it("scans every message of the file", async () => {
    expect(await load_summaries()).toHaveLength(CASES.length);
  });

  it("places system labels in system folders and keeps flags", async () => {
    const s = await load_summaries();

    expect(classify_import_email(by_name(s, "inbox_plain"))).toMatchObject({
      in_inbox: true,
      is_archived: false,
      sent: false,
      custom_labels: [],
      tag_names: [],
    });
    expect(
      classify_import_email(by_name(s, "inbox_unread_starred")),
    ).toMatchObject({ is_read: false, is_starred: true, is_archived: false });
    expect(classify_import_email(by_name(s, "sent")).sent).toBe(true);
    expect(classify_import_email(by_name(s, "sent_opened"))).toMatchObject({
      sent: true,
      is_read: true,
    });
    expect(classify_import_email(by_name(s, "drafts")).skip).toBe(true);
    expect(classify_import_email(by_name(s, "spam"))).toMatchObject({
      is_spam: true,
      is_read: false,
    });
    expect(classify_import_email(by_name(s, "trash")).is_trashed).toBe(true);
    expect(classify_import_email(by_name(s, "archived_only"))).toMatchObject({
      is_archived: true,
      custom_labels: [],
    });
    expect(classify_import_email(by_name(s, "no_label"))).toMatchObject({
      skip: false,
      is_archived: false,
      custom_labels: [],
      tag_names: [],
    });
  });

  it("files mail that is not in the inbox into its first label folder", async () => {
    const s = await load_summaries();

    expect(classify_import_email(by_name(s, "custom_archived"))).toMatchObject({
      is_archived: false,
      custom_labels: ["Work"],
      tag_names: ["Work"],
    });
    expect(classify_import_email(by_name(s, "nested")).custom_labels).toEqual([
      "Clients/Acme/2025",
    ]);
    expect(
      classify_import_email(by_name(s, "quoted_comma")).custom_labels,
    ).toEqual(["Taxes, 2025"]);
    expect(classify_import_email(by_name(s, "encoded")).custom_labels).toEqual([
      "Caf\u00e9 Orders",
    ]);
    expect(
      classify_import_email(by_name(s, "encoded_comma")).custom_labels,
    ).toEqual(["\u00c9t\u00e9, 2025"]);
    expect(
      classify_import_email(by_name(s, "encoded_comma")).tag_names,
    ).toEqual(["Été, 2025", "Work"]);
  });

  it("keeps extra labels as Aster labels", async () => {
    const d = classify_import_email(
      by_name(await load_summaries(), "multiple"),
    );

    expect(d.custom_labels).toEqual(["Work"]);
    expect(d.tag_names).toEqual(["Work", "Travel"]);
    expect(d.is_read).toBe(true);
  });

  it("leaves inbox mail in the inbox and labels it", async () => {
    const d = classify_import_email(
      by_name(await load_summaries(), "custom_inbox"),
    );

    expect(d.custom_labels).toEqual([]);
    expect(d.tag_names).toEqual(["Work"]);
    expect(d.is_archived).toBe(false);
  });

  it("does not move sent or spam mail into a custom folder", async () => {
    const s = await load_summaries();
    const sent = classify_import_email(by_name(s, "sent_with_custom"));
    const spam = classify_import_email(by_name(s, "spam_with_custom"));

    expect(sent).toMatchObject({
      sent: true,
      custom_labels: [],
      tag_names: ["Work"],
    });
    expect(spam).toMatchObject({
      is_spam: true,
      custom_labels: [],
      tag_names: ["Work"],
    });
  });

  it("reads localized and bracketed system labels", async () => {
    const s = await load_summaries();

    expect(classify_import_email(by_name(s, "french"))).toMatchObject({
      in_inbox: true,
      is_read: false,
      custom_labels: [],
      tag_names: [],
    });
    expect(classify_import_email(by_name(s, "french_sent")).sent).toBe(true);
    expect(classify_import_email(by_name(s, "german_trash")).is_trashed).toBe(
      true,
    );
    expect(classify_import_email(by_name(s, "bracketed_sent")).sent).toBe(true);
  });

  it("creates folders and labels on demand and resolves tokens", async () => {
    const s = await load_summaries();

    expect(extract_source_folders(s)).toEqual([
      "Work",
      "Clients/Acme/2025",
      "Taxes, 2025",
      "Caf\u00e9 Orders",
      "\u00c9t\u00e9, 2025",
    ]);
    expect(extract_source_tags(s)).toEqual([
      "Work",
      "Clients/Acme/2025",
      "Taxes, 2025",
      "Travel",
      "Café Orders",
      "Été, 2025",
    ]);

    const folders = new Map([
      ["work", "tok_work"],
      ["clients/acme/2025", "tok_acme"],
    ]);
    const tags = new Map([
      ["work", "tag_work"],
      ["travel", "tag_travel"],
    ]);
    const multiple = by_name(s, "multiple");

    expect(folder_for_email(multiple, folders)).toBe("tok_work");
    expect(tag_tokens_for_email(multiple, tags)).toEqual([
      "tag_work",
      "tag_travel",
    ]);
    expect(
      import_placement_flags(classify_import_email(multiple), true, "archive"),
    ).toEqual({});
    expect(
      import_placement_flags(
        classify_import_email(by_name(s, "archived_only")),
        false,
        "archive",
      ),
    ).toEqual({ is_archived: true });
  });
});
