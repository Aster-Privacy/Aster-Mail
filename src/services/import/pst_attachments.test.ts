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
import type { FixtureFolder, FixtureMessage } from "./__fixtures__/pst_builder";

import { describe, expect, it } from "vitest";

import { build_pst } from "./__fixtures__/pst_builder";
import { build_import_collection } from "./import_collection";
import { MAX_IMPORT_ATTACHMENT_BYTES } from "./mime_utils";
import { parse_pst_file } from "./pst_parser";

function pst_file(root: FixtureFolder): File {
  return new File([new Uint8Array(build_pst(root))], "archive.pst");
}

function inbox(...messages: FixtureMessage[]): FixtureFolder {
  return {
    name: "",
    folders: [
      {
        name: "Top of Personal Folders",
        folders: [{ name: "Inbox", messages }],
      },
    ],
  };
}

async function load_all(root: FixtureFolder, attachment_content = true) {
  const collection = await build_import_collection([pst_file(root)]);
  const emails = [];
  const indices = new Set(collection.summaries.map((_, i) => i));

  for await (const item of collection.load(indices, { attachment_content })) {
    if (item.email) emails.push(item.email);
  }

  return { collection, emails };
}

const text = (bytes: Uint8Array) => new TextDecoder().decode(bytes);

describe("pst attachments", () => {
  it("reads attachment bytes, names and types", async () => {
    const large = Buffer.alloc(20_000, "abcdefgh");
    const { collection, emails } = await load_all(
      inbox({
        subject: "Trip plan",
        attachments: [
          {
            long_name: "Itinerary.pdf",
            short_name: "ITINER~1.PDF",
            mime_type: "application/pdf",
            content: Buffer.from("sample itinerary"),
          },
          { long_name: "Photos.bin", content: large },
        ],
      }),
    );

    expect(collection.summaries[0].attachments.map((a) => a.filename)).toEqual([
      "Itinerary.pdf",
      "Photos.bin",
    ]);
    expect(
      collection.summaries[0].attachments.every((a) => a.content.length === 0),
    ).toBe(true);
    expect(collection.summaries[0].attachments[1].size).toBe(20_000);

    const [pdf, photos] = emails[0].attachments;

    expect(pdf.content_type).toBe("application/pdf");
    expect(text(pdf.content)).toBe("sample itinerary");
    expect(photos.content_type).toBe("application/octet-stream");
    expect(Buffer.from(photos.content).equals(large)).toBe(true);
    expect(photos.size).toBe(20_000);
  });

  it("does not read content when it is not requested", async () => {
    const { emails } = await load_all(
      inbox({
        subject: "Trip plan",
        attachments: [{ long_name: "a.txt", content: Buffer.from("text") }],
      }),
      false,
    );

    expect(emails[0].attachments).toHaveLength(1);
    expect(emails[0].attachments[0].content).toHaveLength(0);
  });

  it("keeps inline images of messages without the attachment flag", async () => {
    const { emails } = await load_all(
      inbox({
        subject: "Logo",
        has_attachments_flag: false,
        attachments: [
          {
            long_name: "logo.png",
            mime_type: "image/png",
            content_id: "<logo@example.com>",
            content: Buffer.from("png"),
          },
        ],
      }),
    );

    expect(emails[0].attachments[0]).toMatchObject({
      filename: "logo.png",
      content_id: "logo@example.com",
      is_inline: true,
    });
  });

  it("cleans untrusted names and types", async () => {
    const { emails } = await load_all(
      inbox({
        subject: "Names",
        attachments: [
          { long_name: "..\\..\\system\\run.txt", content: Buffer.from("1") },
          { long_name: "/etc/list.txt", content: Buffer.from("2") },
          { long_name: "bill\u202etxt.exe", content: Buffer.from("3") },
          { long_name: "..", content: Buffer.from("4") },
          { content: Buffer.from("5"), mime_type: "text/html\r\nX-Extra: 1" },
          { long_name: `${"n".repeat(400)}.pdf`, content: Buffer.from("6") },
        ],
      }),
    );
    const names = emails[0].attachments.map((a) => a.filename);

    expect(names.slice(0, 5)).toEqual([
      "run.txt",
      "list.txt",
      "billtxt.exe",
      "attachment",
      "attachment",
    ]);
    expect(names[5]).toHaveLength(255);
    expect(names[5].endsWith(".pdf")).toBe(true);
    expect(emails[0].attachments[4].content_type).toBe(
      "application/octet-stream",
    );
  });

  it("turns an attached message into an eml file with its attachments", async () => {
    const { emails } = await load_all(
      inbox({
        subject: "Forwarded",
        attachments: [
          {
            display_name: "Lunch on Friday",
            embedded: {
              subject: "Lunch on Friday",
              body: "Noon works for me",
              message_id: "<lunch@example.com>",
              attachments: [
                {
                  long_name: "menu.txt",
                  content: Buffer.from("soup of the day"),
                },
              ],
            },
          },
        ],
      }),
    );
    const [attached] = emails[0].attachments;
    const source = text(attached.content);

    expect(attached.filename).toBe("Lunch on Friday.eml");
    expect(attached.content_type).toBe("message/rfc822");
    expect(source).toContain("Subject: Lunch on Friday");
    expect(source).toContain("Message-ID: <lunch@example.com>");
    expect(source).toContain("maya@example.com");
    expect(source).toContain("Noon works for me");
    expect(source).toContain("menu.txt");
    expect(source).toContain(Buffer.from("soup of the day").toString("base64"));
  });

  it("stops at the nesting limit", async () => {
    let nested: FixtureMessage = { subject: "Level 6" };

    for (let level = 5; level >= 0; level--) {
      nested = {
        subject: `Level ${level}`,
        attachments: [{ display_name: `Level ${level + 1}`, embedded: nested }],
      };
    }

    const { emails } = await load_all(inbox(nested));

    expect(emails).toHaveLength(1);
    expect(emails[0].attachments[0].content.length).toBeGreaterThan(0);
  });

  it("keeps the message when an attachment or the table is damaged", async () => {
    const { emails } = await load_all(
      inbox(
        {
          subject: "One damaged",
          attachments: [
            { long_name: "lost.txt", damaged: true },
            { long_name: "kept.txt", content: Buffer.from("kept") },
          ],
        },
        {
          subject: "Damaged table",
          damaged_attachment_table: true,
          attachments: [{ long_name: "x.txt", content: Buffer.from("x") }],
        },
      ),
    );

    expect(emails.map((e) => e.subject)).toEqual([
      "One damaged",
      "Damaged table",
    ]);
    expect(emails[0].attachments.map((a) => text(a.content))).toContain("kept");
    expect(emails[1].attachments).toEqual([]);
  });

  it("limits the size, total and number of attachments", async () => {
    const block = Buffer.alloc(22 * 1024 * 1024, 7);
    const { emails } = await load_all(
      inbox(
        {
          subject: "Too large",
          attachments: [
            {
              long_name: "large.bin",
              content: Buffer.alloc(MAX_IMPORT_ATTACHMENT_BYTES + 1),
            },
            { long_name: "small.txt", content: Buffer.from("small") },
          ],
        },
        {
          subject: "Total",
          attachments: [1, 2, 3].map((n) => ({
            long_name: `${n}.bin`,
            content: block,
          })),
        },
        {
          subject: "Count",
          attachments: Array.from({ length: 60 }, (_, i) => ({
            long_name: `${i}.txt`,
            content: Buffer.from(`file ${i}`),
          })),
        },
      ),
    );
    const sizes = emails.map((e) => e.attachments.map((a) => a.content.length));

    expect(sizes[0]).toEqual([0, 5]);
    expect(sizes[1]).toEqual([block.length, block.length, 0]);
    expect(sizes[2]).toHaveLength(60);
    expect(sizes[2].filter((size) => size > 0)).toHaveLength(50);
  });
});

describe("pst folders", () => {
  it("keeps readable mail when a message or folder is damaged", async () => {
    const result = await parse_pst_file(
      pst_file({
        name: "",
        folders: [
          { name: "Broken", damaged: true },
          {
            name: "Inbox",
            messages: [
              { subject: "First" },
              { subject: "Lost", damaged: true },
              { subject: "Last" },
            ],
          },
        ],
      }),
    );

    expect(result.errors).toEqual([]);
    expect(result.emails.map((e) => e.subject)).toEqual(["First", "Last"]);
    expect(result.emails[0].source_folder).toBe("Inbox");
    expect(result.skipped).toHaveLength(2);
    expect(result.skipped?.every((s) => s.reason === "parse_failed")).toBe(
      true,
    );
    expect(result.warnings.length).toBeGreaterThan(0);
  });

  it("visits a repeated folder once", async () => {
    const result = await parse_pst_file(
      pst_file({
        name: "",
        messages: [{ subject: "Once" }],
        folders: [{ name: "Loop", repeats_root: true }],
      }),
    );

    expect(result.emails.map((e) => e.subject)).toEqual(["Once"]);
  });

  it("leaves out calendar, contact and task items", async () => {
    const result = await parse_pst_file(
      pst_file(
        inbox(
          { subject: "Mail" },
          { subject: "Event", message_class: "IPM.Appointment" },
          { subject: "Person", message_class: "IPM.Contact" },
          { subject: "Invite", message_class: "IPM.Schedule.Meeting.Request" },
        ),
      ),
    );

    expect(result.emails.map((e) => e.subject)).toEqual(["Mail", "Invite"]);
  });

  it("reports a file that is not an archive", async () => {
    const result = await parse_pst_file(
      new File([new Uint8Array(2048)], "archive.pst"),
    );

    expect(result.emails).toEqual([]);
    expect(result.errors).toHaveLength(1);
  });
});
