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

import { parse_csv_file } from "./csv_parser";

async function parse_row(headers: string[], values: string[]) {
  const content = [headers, values]
    .map((record) => record.map((field) => `"${field}"`).join(","))
    .join("\r\n");
  const result = await parse_csv_file(new File([content], "export.csv"));

  expect(result.emails).toHaveLength(1);

  return result.emails[0];
}

const OUTLOOK_HEADERS = [
  "Subject",
  "Body",
  "From: (Name)",
  "From: (Address)",
  "From: (Type)",
  "To: (Name)",
  "To: (Address)",
  "To: (Type)",
  "CC: (Name)",
  "CC: (Address)",
  "CC: (Type)",
  "BCC: (Name)",
  "BCC: (Address)",
  "BCC: (Type)",
  "Categories",
  "Sensitivity",
];

function outlook_row(overrides: Record<string, string>): string[] {
  return OUTLOOK_HEADERS.map((header) => overrides[header] ?? "");
}

describe("parse_csv_file Outlook columns", () => {
  it("keeps addresses and display names", async () => {
    const email = await parse_row(
      OUTLOOK_HEADERS,
      outlook_row({
        Subject: "Hi",
        Body: "Hello",
        "From: (Name)": "Jane Doe",
        "From: (Address)": "jane@x.com",
        "From: (Type)": "SMTP",
        "To: (Name)": "Roe, Bob;Ann Poe",
        "To: (Address)": "bob@y.com;ann@y.com",
        "To: (Type)": "SMTP;SMTP",
        "CC: (Name)": "Cal Coe",
        "CC: (Address)": "cal@y.com",
        "CC: (Type)": "SMTP",
        "BCC: (Name)": "Dee Loe",
        "BCC: (Address)": "dee@y.com",
        "BCC: (Type)": "SMTP",
      }),
    );

    expect(email.from).toBe("Jane Doe <jane@x.com>");
    expect(email.to).toEqual(["Roe, Bob <bob@y.com>", "Ann Poe <ann@y.com>"]);
    expect(email.cc).toEqual(["Cal Coe <cal@y.com>"]);
    expect(email.bcc).toEqual(["Dee Loe <dee@y.com>"]);
    expect(email.subject).toBe("Hi");
    expect(email.text_body).toBe("Hello");
  });

  it("leaves empty Cc and Bcc columns empty", async () => {
    const email = await parse_row(
      OUTLOOK_HEADERS,
      outlook_row({
        Body: "Hello",
        "From: (Address)": "jane@x.com",
        "To: (Address)": "bob@y.com",
        "BCC: (Address)": "dee@y.com",
      }),
    );

    expect(email.cc).toEqual([]);
    expect(email.bcc).toEqual(["dee@y.com"]);
  });

  it("does not repeat an address used as the display name", async () => {
    const email = await parse_row(
      OUTLOOK_HEADERS,
      outlook_row({
        Body: "Hello",
        "From: (Name)": "jane@x.com",
        "From: (Address)": "jane@x.com",
        "To: (Name)": "'bob@y.com'",
        "To: (Address)": "bob@y.com",
      }),
    );

    expect(email.from).toBe("jane@x.com");
    expect(email.to).toEqual(["bob@y.com"]);
  });

  it("keeps the name when there is no usable address", async () => {
    const email = await parse_row(
      OUTLOOK_HEADERS,
      outlook_row({
        Body: "Hello",
        "From: (Name)": "Jane Doe",
        "From: (Address)": "/O=EXCHANGELABS/OU=GROUP/CN=RECIPIENTS/CN=JANE",
        "To: (Name)": "Bob Roe;Ann Poe",
      }),
    );

    expect(email.from).toBe("Jane Doe");
    expect(email.to).toEqual(["Bob Roe", "Ann Poe"]);
  });

  it("drops names that do not line up with the addresses", async () => {
    const email = await parse_row(
      OUTLOOK_HEADERS,
      outlook_row({
        Body: "Hello",
        "From: (Address)": "jane@x.com",
        "To: (Name)": "Bob Roe",
        "To: (Address)": "bob@y.com;ann@y.com",
      }),
    );

    expect(email.to).toEqual(["bob@y.com", "ann@y.com"]);
  });
});

describe("parse_csv_file column collisions", () => {
  it.each(["Bcc", "Account"])("does not read %s as Cc", async (header) => {
    const email = await parse_row(
      ["From", "To", header, "Cc", "Body"],
      ["jane@x.com", "bob@y.com", "other@y.com", "cal@y.com", "Hello"],
    );

    expect(email.cc).toEqual(["cal@y.com"]);
  });

  it.each(["Bcc", "Account", "Blind Carbon Copy"])(
    "leaves Cc empty when only %s exists",
    async (header) => {
      const email = await parse_row(
        ["From", "To", header, "Body"],
        ["jane@x.com", "bob@y.com", "other@y.com", "Hello"],
      );

      expect(email.cc).toEqual([]);
    },
  );

  it("does not read Message-ID as the body", async () => {
    const email = await parse_row(
      ["Message-ID", "Content-Type", "From", "To", "Message"],
      ["<1@x.com>", "text/plain", "jane@x.com", "bob@y.com", "Hello"],
    );

    expect(email.text_body).toBe("Hello");
  });

  it("does not read Reply-To or Custom as To", async () => {
    const email = await parse_row(
      ["Custom", "Reply-To", "In-Reply-To", "From", "To", "Body"],
      ["x", "list@x.com", "<1@x.com>", "jane@x.com", "bob@y.com", "Hello"],
    );

    expect(email.to).toEqual(["bob@y.com"]);
  });

  it("does not read Updated as the date", async () => {
    const email = await parse_row(
      ["Updated", "Date", "From", "Body"],
      ["2025-01-01", "2024-03-05T14:30:00Z", "jane@x.com", "Hello"],
    );

    expect(email.date.toISOString()).toBe("2024-03-05T14:30:00.000Z");
  });

  it("does not read Cc or Bcc recipients as To", async () => {
    const email = await parse_row(
      ["ccRecipients", "bccRecipients", "toRecipients", "From", "Body"],
      ["cal@y.com", "dee@y.com", "bob@y.com", "jane@x.com", "Hello"],
    );

    expect(email.to).toEqual(["bob@y.com"]);
    expect(email.cc).toEqual(["cal@y.com"]);
    expect(email.bcc).toEqual(["dee@y.com"]);
  });
});

describe("parse_csv_file generic columns", () => {
  it.each([
    ["from", "to", "cc", "bcc", "subject", "body", "date"],
    [
      "from_email",
      "to_email",
      "cc",
      "bcc",
      "email_subject",
      "email_body",
      "sent_at",
    ],
    ["Sender", "Recipients", "CC", "BCC", "Title", "Content", "Received"],
    [
      "FromAddress",
      "ToAddress",
      "CcAddress",
      "BccAddress",
      "MessageSubject",
      "MessageBody",
      "DateReceived",
    ],
    [
      "senderemail",
      "toaddress",
      "ccaddress",
      "bccaddress",
      "subject",
      "messagebody",
      "datetime",
    ],
    [
      "fromaddress",
      "toaddress",
      "cc",
      "bcc",
      "emailsubject",
      "bodyplain",
      "sentdate",
    ],
    [
      "email_from",
      "email_to",
      "carbon_copy",
      "blind_carbon_copy",
      "Subject",
      "plain_text",
      "timestamp",
    ],
  ])("reads %s, %s, %s, %s, %s, %s, %s", async (...headers) => {
    const email = await parse_row(headers, [
      "jane@x.com",
      "bob@y.com,ann@y.com",
      "cal@y.com",
      "dee@y.com",
      "Hi",
      "Hello",
      "2024-03-05T14:30:00Z",
    ]);

    expect(email.from).toBe("jane@x.com");
    expect(email.to).toEqual(["bob@y.com", "ann@y.com"]);
    expect(email.cc).toEqual(["cal@y.com"]);
    expect(email.bcc).toEqual(["dee@y.com"]);
    expect(email.subject).toBe("Hi");
    expect(email.text_body).toBe("Hello");
    expect(email.date.toISOString()).toBe("2024-03-05T14:30:00.000Z");
  });

  it("joins from_name and to_name with their addresses", async () => {
    const email = await parse_row(
      ["from_name", "from_email", "to_name", "to_email", "body"],
      ["Jane Doe", "jane@x.com", "Bob Roe", "bob@y.com", "Hello"],
    );

    expect(email.from).toBe("Jane Doe <jane@x.com>");
    expect(email.to).toEqual(["Bob Roe <bob@y.com>"]);
  });

  it.each([
    ["Body (HTML)", "Body (Plain Text)"],
    ["Body (Plain Text)", "Body (HTML)"],
  ])("reads the filled body from %s and %s", async (...headers) => {
    const email = await parse_row(
      ["From", ...headers],
      [
        "jane@x.com",
        ...headers.map((header) => (header.includes("Plain") ? "Hello" : "")),
      ],
    );

    expect(email.text_body).toBe("Hello");
  });

  it("does not read Message Status as an empty body", async () => {
    const email = await parse_row(
      ["From", "Body", "Message Status"],
      ["jane@x.com", "", "Read"],
    );

    expect(email.text_body).toBe("");
  });

  it("prefers Sent Date over Received", async () => {
    const email = await parse_row(
      ["From", "Sent Date", "Received", "Body"],
      ["jane@x.com", "2024-03-05T14:30:00Z", "2024-03-06T09:00:00Z", "Hello"],
    );

    expect(email.date.toISOString()).toBe("2024-03-05T14:30:00.000Z");
  });

  it("falls back to the HTML column when the body is empty", async () => {
    const email = await parse_row(
      ["From", "Body", "HTML"],
      ["jane@x.com", "", "<p>Hello</p>"],
    );

    expect(email.html_body).toBe("<p>Hello</p>");
  });

  it("reads headers written as one lowercase word", async () => {
    const email = await parse_row(
      ["fromemailaddress", "toemailaddress", "subjectline", "maildate", "body"],
      ["jane@x.com", "sam@x.com", "Plans", "2024-03-05T14:30:00Z", "Hello"],
    );

    expect(email.from).toBe("jane@x.com");
    expect(email.to).toEqual(["sam@x.com"]);
    expect(email.subject).toBe("Plans");
    expect(email.date.toISOString()).toBe("2024-03-05T14:30:00.000Z");
  });

  it("keeps angle brackets in a name out of the address", async () => {
    const email = await parse_row(
      ["From Name", "From Address", "Body"],
      ["Jane <Ops>", "jane@x.com", "Hello"],
    );

    expect(email.from).toBe("Jane Ops <jane@x.com>");
  });

  it("matches the columns once for a large file", async () => {
    const headers = Array.from({ length: 16 }, (_, i) => `Extra ${i}`);
    const row = headers.map(() => "x").join(",");
    const content = [
      ["From", "Body", ...headers].join(","),
      ...Array.from({ length: 20_000 }, () => `jane@x.com,Hello,${row}`),
    ].join("\n");
    const started = performance.now();
    const result = await parse_csv_file(new File([content], "export.csv"));

    expect(result.emails).toHaveLength(20_000);
    expect(performance.now() - started).toBeLessThan(4_000);
  });
});
