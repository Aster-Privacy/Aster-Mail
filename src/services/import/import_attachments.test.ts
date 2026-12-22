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
import type { ImportLoadItem } from "./import_collection";
import type { ParsedEmail } from "./types";

import { describe, it, expect, vi, beforeEach } from "vitest";

const encrypt_mock = vi.hoisted(() => vi.fn());

vi.mock("@/services/crypto/attachment_crypto", () => ({
  encrypt_attachments_for_send: encrypt_mock,
}));

import { parse_eml } from "./eml_parser";
import { build_import_collection } from "./import_collection";
import {
  count_attachment_messages,
  import_attachment_notice,
  plan_import_fills,
  should_flush_import_batch,
  should_review_attachments,
} from "./import_fill";
import {
  encrypt_import_attachments,
  encrypted_attachment_bytes,
} from "./attachments";
import { parse_mbox_header_summary } from "./mbox_parser";
import { extract_part_filename, may_carry_attachments } from "./mime_utils";

const PDF_BYTES = new TextEncoder().encode(
  "%PDF-1.4\n1 0 obj << /Type /Catalog >> endobj\ntrailer << >>\n%%EOF\n",
);
const PNG_BYTES = new Uint8Array([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d, 0x49,
  0x48, 0x44, 0x52, 0xff, 0x00, 0x80, 0x7f,
]);

function to_base64(bytes: Uint8Array): string {
  let binary = "";

  for (const byte of bytes) binary += String.fromCharCode(byte);

  return btoa(binary).replace(/(.{60})/g, "$1\r\n");
}

function make_eml(message_id: string): string {
  return [
    "From: Sender <sender@example.com>",
    "To: user@example.com",
    "Subject: Quarterly report",
    `Message-ID: <${message_id}>`,
    "Date: Mon, 05 Jan 2026 10:00:00 +0000",
    "MIME-Version: 1.0",
    'Content-Type: multipart/mixed; boundary="outer"',
    "",
    "--outer",
    'Content-Type: multipart/related; boundary="inner"',
    "",
    "--inner",
    "Content-Type: text/html; charset=utf-8",
    "",
    '<p>See the chart <img src="cid:chart@example.com"></p>',
    "--inner",
    "Content-Type: image/png",
    "Content-Transfer-Encoding: base64",
    "Content-ID: <chart@example.com>",
    "Content-Disposition: inline",
    "",
    to_base64(PNG_BYTES),
    "--inner--",
    "",
    "--outer",
    "Content-Type: application/pdf",
    "Content-Transfer-Encoding: base64",
    "Content-Disposition: attachment; filename*=UTF-8''R%C3%A9sum%C3%A9%20Q1.pdf",
    "",
    to_base64(PDF_BYTES),
    "--outer",
    "Content-Type: message/rfc822",
    "",
    "From: other@example.com",
    "Subject: Forwarded",
    "",
    "forwarded body",
    "--outer--",
    "",
  ].join("\r\n");
}

function make_mbox(): string {
  const first = make_eml("first@example.com");
  const second = [
    "From: Plain <plain@example.com>",
    "To: user@example.com",
    "Subject: No files",
    "Message-ID: <second@example.com>",
    "Date: Tue, 06 Jan 2026 10:00:00 +0000",
    "",
    "just text",
    "",
  ].join("\r\n");

  return (
    "From sender@example.com Mon Jan 05 10:00:00 2026\r\n" +
    first +
    "\r\nFrom plain@example.com Tue Jan 06 10:00:00 2026\r\n" +
    second
  );
}

function as_file(text: string, name: string): File {
  return new File([new TextEncoder().encode(text)], name);
}

async function collect(
  generator: AsyncGenerator<ImportLoadItem>,
): Promise<ImportLoadItem[]> {
  const items: ImportLoadItem[] = [];

  for await (const item of generator) items.push(item);

  return items;
}

function by_name(email: ParsedEmail, name: string) {
  return email.attachments.find((attachment) => attachment.filename === name);
}

describe("EML attachments", () => {
  it("keeps only metadata when content is not requested", () => {
    const email = parse_eml(make_eml("meta@example.com"));

    expect(email.attachments.map((a) => a.filename)).toEqual([
      "attachment",
      "Résumé Q1.pdf",
      "message.eml",
    ]);
    expect(email.attachments.every((a) => a.content.length === 0)).toBe(true);
  });

  it("decodes attachment bytes, inline images, and attached messages", () => {
    const email = parse_eml(make_eml("full@example.com"), {
      attachment_content: true,
    });
    const pdf = by_name(email, "Résumé Q1.pdf");
    const image = email.attachments.find((a) => a.content_type === "image/png");
    const forwarded = by_name(email, "message.eml");

    expect(pdf?.content).toEqual(PDF_BYTES);
    expect(pdf?.content_type).toBe("application/pdf");
    expect(pdf?.is_inline).toBeUndefined();
    expect(image?.content).toEqual(PNG_BYTES);
    expect(image?.content_id).toBe("chart@example.com");
    expect(image?.is_inline).toBe(true);
    expect(new TextDecoder().decode(forwarded?.content)).toContain(
      "Subject: Forwarded",
    );
    expect(email.html_body).toContain("cid:chart@example.com");
  });

  it("loads attachment bytes from an EML file in the collection", async () => {
    const collection = await build_import_collection([
      as_file(make_eml("file@example.com"), "report.eml"),
    ]);
    const [without] = await collect(collection.load(new Set([0])));
    const [with_content] = await collect(
      collection.load(new Set([0]), { attachment_content: true }),
    );

    expect(
      without.email?.attachments.every((a) => a.content.length === 0),
    ).toBe(true);
    expect(by_name(with_content.email!, "Résumé Q1.pdf")?.content).toEqual(
      PDF_BYTES,
    );
  });

  it("keeps text/calendar invites without Content-Disposition as .ics attachments", () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "METHOD:REQUEST",
      "BEGIN:VEVENT",
      "UID:standup-1@example.com",
      "SUMMARY:Weekly Standup",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const raw = [
      "From: Organizer <org@example.com>",
      "To: user@example.com",
      "Subject: Weekly Standup",
      "Message-ID: <invite@example.com>",
      "Date: Mon, 05 Jan 2026 10:00:00 +0000",
      "MIME-Version: 1.0",
      'Content-Type: multipart/mixed; boundary="outer"',
      "",
      "--outer",
      'Content-Type: multipart/alternative; boundary="alt"',
      "",
      "--alt",
      "Content-Type: text/plain; charset=utf-8",
      "",
      "Join the standup.",
      "--alt",
      "Content-Type: text/html; charset=utf-8",
      "",
      "<p>Join the standup.</p>",
      "--alt",
      "Content-Type: text/calendar; charset=utf-8; method=REQUEST",
      "",
      ics,
      "--alt--",
      "--outer--",
      "",
    ].join("\r\n");

    const email = parse_eml(raw, { attachment_content: true });

    expect(email.text_body?.trim()).toBe("Join the standup.");
    expect(email.html_body?.trim()).toBe("<p>Join the standup.</p>");
    expect(email.attachments).toHaveLength(1);
    expect(email.attachments[0].filename).toBe("invite.ics");
    expect(email.attachments[0].content_type).toBe("text/calendar");
    expect(new TextDecoder().decode(email.attachments[0].content)).toBe(ics);
  });

  it("keeps text/calendar invites in top-level multipart/alternative messages", () => {
    const ics = "BEGIN:VCALENDAR\r\nMETHOD:REQUEST\r\nEND:VCALENDAR";
    const raw = [
      "From: Organizer <org@example.com>",
      "To: user@example.com",
      "Subject: Sync",
      "Message-ID: <alt-invite@example.com>",
      "Date: Mon, 05 Jan 2026 10:00:00 +0000",
      "MIME-Version: 1.0",
      'Content-Type: multipart/alternative; boundary="alt"',
      "",
      "--alt",
      "Content-Type: text/plain; charset=utf-8",
      "",
      "Sync details",
      "--alt",
      'Content-Type: text/calendar; method=REQUEST; name="sync.ics"',
      "",
      ics,
      "--alt--",
      "",
    ].join("\r\n");

    const email = parse_eml(raw, { attachment_content: true });

    expect(email.text_body?.trim()).toBe("Sync details");
    expect(email.attachments).toHaveLength(1);
    expect(email.attachments[0].filename).toBe("sync.ics");
    expect(email.attachments[0].content_type).toBe("text/calendar");
    expect(new TextDecoder().decode(email.attachments[0].content)).toBe(ics);
  });

  it("keeps named text attachments without Content-Disposition", () => {
    const csv = "item,amount\r\nhosting,42";
    const vcard = "BEGIN:VCARD\r\nFN:Alice\r\nEND:VCARD";
    const notes = "Remember to review line 2.";
    const raw = [
      "From: Sender <sender@example.com>",
      "To: user@example.com",
      "Subject: Files attached",
      "Message-ID: <named-text@example.com>",
      "Date: Mon, 05 Jan 2026 10:00:00 +0000",
      "MIME-Version: 1.0",
      'Content-Type: multipart/mixed; boundary="mix"',
      "",
      "--mix",
      "Content-Type: text/plain; charset=utf-8",
      "",
      "See attached.",
      "--mix",
      'Content-Type: text/csv; name="budget.csv"',
      "",
      csv,
      "--mix",
      'Content-Type: text/vcard; name="alice.vcf"',
      "",
      vcard,
      "--mix",
      'Content-Type: text/plain; name="notes.txt"',
      "",
      notes,
      "--mix--",
      "",
    ].join("\r\n");

    const email = parse_eml(raw, { attachment_content: true });

    expect(email.text_body?.trim()).toBe("See attached.");
    expect(email.attachments.map((a) => [a.filename, a.content_type])).toEqual([
      ["budget.csv", "text/csv"],
      ["alice.vcf", "text/vcard"],
      ["notes.txt", "text/plain"],
    ]);
    expect(
      new TextDecoder().decode(by_name(email, "budget.csv")?.content),
    ).toBe(csv);
    expect(new TextDecoder().decode(by_name(email, "alice.vcf")?.content)).toBe(
      vcard,
    );
    expect(new TextDecoder().decode(by_name(email, "notes.txt")?.content)).toBe(
      notes,
    );
  });

  it("does not turn ordinary text/plain and text/html body parts into attachments", () => {
    const raw = [
      "From: Sender <sender@example.com>",
      "To: user@example.com",
      "Subject: Plain and HTML",
      "Message-ID: <ordinary@example.com>",
      "Date: Mon, 05 Jan 2026 10:00:00 +0000",
      "MIME-Version: 1.0",
      'Content-Type: multipart/alternative; boundary="alt"',
      "",
      "--alt",
      "Content-Type: text/plain; charset=utf-8",
      "",
      "Hello plain",
      "--alt",
      "Content-Type: text/html; charset=utf-8",
      "",
      "<p>Hello html</p>",
      "--alt--",
      "",
    ].join("\r\n");

    const email = parse_eml(raw, { attachment_content: true });

    expect(email.text_body?.trim()).toBe("Hello plain");
    expect(email.html_body?.trim()).toBe("<p>Hello html</p>");
    expect(email.attachments).toEqual([]);
  });
});

describe("body parts and attachments", () => {
  function message(type: string, parts: [string, string][]): string {
    return [
      "From: sender@example.com",
      "To: user@example.com",
      "Subject: Parts",
      "Message-ID: <parts@example.com>",
      "Date: Mon, 05 Jan 2026 10:00:00 +0000",
      `Content-Type: ${type}; boundary="b1"`,
      "",
      ...parts.flatMap(([part_type, content]) => [
        "--b1",
        `Content-Type: ${part_type}`,
        "",
        content,
      ]),
      "--b1--",
      "",
    ].join("\r\n");
  }

  it("keeps named body parts of an alternative message as the body", () => {
    const email = parse_eml(
      message("multipart/alternative", [
        ['text/plain; name="body.txt"', "Hello plain"],
        ['text/html; name="body.html"', "<p>Hello html</p>"],
      ]),
      { attachment_content: true },
    );

    expect(email.text_body?.trim()).toBe("Hello plain");
    expect(email.html_body?.trim()).toBe("<p>Hello html</p>");
    expect(email.attachments).toEqual([]);
  });

  it("keeps a named first part as the body and later named text as files", () => {
    const email = parse_eml(
      message("multipart/mixed", [
        ['text/html; name="mail.html"', "<p>Invoice attached</p>"],
        ['text/plain; name="notes.txt"', "Notes"],
      ]),
      { attachment_content: true },
    );

    expect(email.html_body?.trim()).toBe("<p>Invoice attached</p>");
    expect(email.text_body).toBeNull();
    expect(email.attachments.map((a) => a.filename)).toEqual(["notes.txt"]);
  });

  it("ignores unnamed alternative body formats", () => {
    const email = parse_eml(
      message("multipart/alternative", [
        ["text/plain", "News"],
        ["text/x-amp-html", "<html amp4email></html>"],
        ["text/watch-html", "<b>News</b>"],
        ["text/html", "<p>News</p>"],
      ]),
      { attachment_content: true },
    );

    expect(email.html_body?.trim()).toBe("<p>News</p>");
    expect(email.attachments).toEqual([]);
  });

  it("ignores the text before the first boundary", () => {
    const email = parse_eml(
      message("multipart/mixed", [
        ['text/plain; name="mail.txt"', "Real body"],
      ]).replace(
        "\r\n\r\n--b1",
        "\r\n\r\nThis is a multi-part message.\r\n--b1",
      ),
      { attachment_content: true },
    );

    expect(email.text_body?.trim()).toBe("Real body");
    expect(email.attachments).toEqual([]);
  });

  it("keeps the text of a message whose boundary never appears", () => {
    const raw = message("multipart/mixed", [["text/plain", "Lost?"]])
      .split("--b1")
      .join("--other");

    expect(parse_eml(raw).text_body).toContain("Lost?");
  });

  it("flags mbox invitations but not ordinary alternative messages", () => {
    const invite = message("multipart/alternative", [
      ["text/plain", "Sync"],
      ["text/calendar; method=REQUEST", "BEGIN:VCALENDAR\r\nEND:VCALENDAR"],
    ]);
    const newsletter = message("multipart/alternative", [
      ["text/plain", "News about text/calendar"],
      ["text/html", "<p>News</p>"],
    ]);

    expect(parse_mbox_header_summary(invite).attachment_hint).toBe(true);
    expect(parse_mbox_header_summary(newsletter).attachment_hint).toBe(false);
  });
});

describe("filename encodings", () => {
  it("reads RFC 2231 continuations and encoded words", () => {
    expect(
      extract_part_filename(
        "attachment; filename*0*=UTF-8''%E6%97%A5; filename*1*=%E6%9C%AC.pdf",
        "application/pdf",
      ),
    ).toBe("日本.pdf");
    expect(
      extract_part_filename(
        'attachment; filename*0="long name "; filename*1="part.txt"',
        "text/plain",
      ),
    ).toBe("long name part.txt");
    expect(
      extract_part_filename("", 'image/png; name="=?UTF-8?B?w6l0w6kucG5n?="'),
    ).toBe("été.png");
  });
});

describe("MBOX attachments", () => {
  it("streams attachment bytes for each message when requested", async () => {
    const collection = await build_import_collection([
      as_file(make_mbox(), "Inbox.mbox"),
    ]);

    expect(collection.summaries).toHaveLength(2);
    expect(collection.summaries[0].attachment_hint).toBe(true);
    expect(collection.summaries[1].attachment_hint).toBe(false);

    const [first, second] = await collect(
      collection.load(new Set([0, 1]), { attachment_content: true }),
    );

    expect(by_name(first.email!, "Résumé Q1.pdf")?.content).toEqual(PDF_BYTES);
    expect(second.email?.attachments).toEqual([]);

    const [summary_only] = await collect(collection.load(new Set([0])));

    expect(
      summary_only.email?.attachments.every((a) => a.content.length === 0),
    ).toBe(true);
  });

  it("flags only content types that can carry files", () => {
    expect(may_carry_attachments("multipart/mixed; boundary=x")).toBe(true);
    expect(may_carry_attachments("application/pdf")).toBe(true);
    expect(may_carry_attachments("multipart/alternative; boundary=x")).toBe(
      false,
    );
    expect(may_carry_attachments("text/plain")).toBe(false);
    expect(may_carry_attachments(undefined)).toBe(false);
  });
});

describe("re-import fill planning", () => {
  const emails = [
    parse_eml(make_eml("a@example.com")),
    parse_eml(
      "From: x@example.com\r\nMessage-ID: <b@example.com>\r\n\r\nhi\r\n",
    ),
    parse_eml(make_eml("c@example.com")),
  ];
  const hashes = new Map([
    ["a@example.com", "hash-a"],
    ["b@example.com", "hash-b"],
    ["c@example.com", "hash-c"],
  ]);

  it("fills nothing on the free plan", () => {
    expect(
      plan_import_fills(emails, hashes, new Set(["hash-a", "hash-b"]), false),
    ).toEqual(new Set());
  });

  it("fills duplicates that are missing attachments on paid plans", () => {
    expect(
      plan_import_fills(emails, hashes, new Set(["hash-a", "hash-b"]), true),
    ).toEqual(new Set([0]));
  });

  it("splits batches before they pass the byte limit", () => {
    expect(should_flush_import_batch(0, 0, 500, 100)).toBe(false);
    expect(should_flush_import_batch(2, 60, 30, 100)).toBe(false);
    expect(should_flush_import_batch(2, 60, 50, 100)).toBe(true);
  });
});

describe("attachment notices", () => {
  const with_files = parse_eml(make_eml("notice@example.com"));
  const plain = parse_eml(
    "From: x@example.com\r\nMessage-ID: <plain@example.com>\r\n\r\nhi\r\n",
  );
  const hinted = { ...plain, attachment_hint: true };

  it("counts messages that carry files or an attachment hint", () => {
    expect(count_attachment_messages([with_files, plain, hinted])).toBe(2);
    expect(count_attachment_messages([plain])).toBe(0);
  });

  it("asks free users to upgrade before importing files with attachments", () => {
    expect(should_review_attachments(3, "free")).toBe(true);
    expect(should_review_attachments(0, "free")).toBe(false);
    expect(should_review_attachments(3, "nova")).toBe(false);
    expect(should_review_attachments(3, null)).toBe(false);
  });

  it("explains skipped attachments after the import", () => {
    expect(import_attachment_notice(0, false, "free")).toBe("none");
    expect(import_attachment_notice(4, true, "free")).toBe("none");
    expect(import_attachment_notice(4, true, "nova")).toBe("none");
    expect(import_attachment_notice(4, false, "free")).toBe("upgrade");
    expect(import_attachment_notice(4, false, null)).toBe("upgrade");
    expect(import_attachment_notice(4, false, "nova")).toBe("import_again");
  });
});

describe("encrypt_import_attachments", () => {
  beforeEach(() => {
    encrypt_mock.mockReset();
    encrypt_mock.mockImplementation(async (attachments: unknown[]) =>
      attachments.map((_, index) => ({
        encrypted_data: `data-${index}`,
        data_nonce: `nonce-${index}`,
        sender_encrypted_meta: `meta-${index}`,
        sender_meta_nonce: `meta-nonce-${index}`,
        recipient_encrypted_meta: "plain",
        size_bytes: 1,
      })),
    );
  });

  it("encrypts decoded parts with zero-based sequence numbers", async () => {
    const email = parse_eml(make_eml("enc@example.com"), {
      attachment_content: true,
    });
    const encrypted = await encrypt_import_attachments(email);

    expect(encrypt_mock).toHaveBeenCalledTimes(1);

    const [attachments, recipient_keys] = encrypt_mock.mock.calls[0];

    expect(recipient_keys).toBeUndefined();
    expect(
      attachments.map((a: { name: string; is_inline?: boolean }) => [
        a.name,
        a.is_inline === true,
      ]),
    ).toEqual([
      ["attachment", true],
      ["Résumé Q1.pdf", false],
      ["message.eml", false],
    ]);
    expect(encrypted.map((a) => a.seq_num)).toEqual([0, 1, 2]);
    expect(encrypted[1]).toEqual({
      encrypted_data: "data-1",
      data_nonce: "nonce-1",
      encrypted_meta: "meta-1",
      meta_nonce: "meta-nonce-1",
      seq_num: 1,
    });
    expect(encrypted_attachment_bytes(encrypted)).toBeGreaterThan(0);
  });

  it("skips the encryptor when no attachment bytes were loaded", async () => {
    const email = parse_eml(make_eml("none@example.com"));

    expect(await encrypt_import_attachments(email)).toEqual([]);
    expect(encrypt_mock).not.toHaveBeenCalled();
  });
});
