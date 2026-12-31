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

import { parse_eml } from "./eml_parser";
import { decode_part_bytes } from "./mime_utils";

const FIRST_TEXT = ["Content-Type: text/plain; charset=utf-8", "", "Before."];
const LAST_TEXT = ["Content-Type: text/plain; charset=utf-8", "", "After."];
const HTML = ["Content-Type: text/html; charset=utf-8", "", "<p>Styled.</p>"];
const PDF = [
  'Content-Type: application/pdf; name="report.pdf"',
  'Content-Disposition: attachment; filename="report.pdf"',
  "Content-Transfer-Encoding: base64",
  "",
  btoa("hello pdf"),
];
const IMAGE = [
  "Content-Type: image/png",
  "Content-Disposition: inline",
  "Content-ID: <pic@example.com>",
  "Content-Transfer-Encoding: base64",
  "",
  btoa("png"),
];

function parse(content_type: string, body: string[], headers: string[] = []) {
  return parse_eml(
    [
      "From: sender@example.com",
      "Date: Mon, 05 Jan 2026 10:00:00 +0000",
      `Content-Type: ${content_type}`,
      ...headers,
      "",
      ...body,
    ].join("\r\n"),
    { attachment_content: true },
  );
}

function parse_parts(subtype: string, ...parts: string[][]) {
  return parse(`multipart/${subtype}; boundary="b1"`, [
    ...parts.flatMap((part) => ["--b1", ...part]),
    "--b1--",
    "",
  ]);
}

function text_of(content: Uint8Array): string {
  return new TextDecoder().decode(content);
}

describe("content type case", () => {
  it("splits an uppercase multipart message", () => {
    const email = parse('MULTIPART/MIXED; BOUNDARY="b1"', [
      "--b1",
      "Content-Type: TEXT/PLAIN; CHARSET=UTF-8",
      "",
      "Hello",
      "--b1",
      "Content-Type: APPLICATION/PDF",
      "Content-Transfer-Encoding: BASE64",
      "",
      btoa("hello pdf"),
      "--b1--",
    ]);

    expect(email.text_body).toBe("Hello");
    expect(email.html_body).toBeNull();
    expect(email.attachments).toHaveLength(1);
    expect(email.attachments[0].content_type).toBe("application/pdf");
    expect(text_of(email.attachments[0].content)).toBe("hello pdf");
  });

  it("reads uppercase single-part text types", () => {
    const html = parse("TEXT/HTML; CHARSET=UTF-8", ["<p>Hello</p>"]);
    const text = parse("TEXT/PLAIN; CHARSET=UTF-8", ["Hello"]);

    expect(html.html_body).toBe("<p>Hello</p>");
    expect(html.text_body).toBeNull();
    expect(text.text_body).toBe("Hello");
    expect(text.html_body).toBeNull();
  });

  it.each(["APPLICATION/PDF", "application/pdf"])(
    "keeps a single-part %s message as an attachment",
    (content_type) => {
      const email = parse(
        content_type,
        [btoa("hello pdf")],
        [
          "Content-Transfer-Encoding: BASE64",
          'Content-Disposition: ATTACHMENT; FILENAME="scan.pdf"',
        ],
      );

      expect(email.text_body).toBeNull();
      expect(email.html_body).toBeNull();
      expect(email.attachments).toHaveLength(1);
      expect(email.attachments[0].filename).toBe("scan.pdf");
      expect(email.attachments[0].content_type).toBe("application/pdf");
      expect(text_of(email.attachments[0].content)).toBe("hello pdf");
    },
  );

  it("reads a content type without a subtype as text", () => {
    const email = parse("text", ["Hello"]);

    expect(email.text_body).toBe("Hello");
    expect(email.attachments).toEqual([]);
  });
});

describe("text around attachments", () => {
  it.each([
    ["attachment", PDF, "application/pdf"],
    ["inline image", IMAGE, "image/png"],
  ])("joins the text on both sides of an %s", (_, part, content_type) => {
    const email = parse_parts("mixed", FIRST_TEXT, part, LAST_TEXT);

    expect(email.text_body).toBe("Before.\r\nAfter.");
    expect(email.html_body).toBeNull();
    expect(email.attachments.map((a) => a.content_type)).toEqual([
      content_type,
    ]);
  });

  it("joins HTML parts in order", () => {
    const email = parse_parts("mixed", HTML, IMAGE, [
      "Content-Type: text/html",
      "",
      "<p>More.</p>",
    ]);

    expect(email.html_body).toBe("<p>Styled.</p><br><p>More.</p>");
    expect(email.text_body).toBeNull();
    expect(email.attachments).toHaveLength(1);
  });

  it("keeps plain text next to HTML in both bodies", () => {
    const email = parse_parts("mixed", FIRST_TEXT, PDF, HTML, [
      "Content-Type: text/plain",
      "",
      "1 < 2",
    ]);

    expect(email.html_body).toBe(
      '<p dir="auto">Before.</p><br><p>Styled.</p><br><p dir="auto">1 &lt; 2</p>',
    );
    expect(email.text_body).toBe("Before.\r\nStyled.\r\n1 < 2");
  });

  it("joins text after a nested alternative body", () => {
    const email = parse_parts(
      "mixed",
      [
        'Content-Type: multipart/alternative; boundary="b1-alt"',
        "",
        "--b1-alt",
        ...FIRST_TEXT,
        "--b1-alt",
        ...HTML,
        "--b1-alt--",
      ],
      PDF,
      LAST_TEXT,
    );

    expect(email.text_body).toBe("Before.\r\nAfter.");
    expect(email.html_body).toBe('<p>Styled.</p><br><p dir="auto">After.</p>');
  });

  it("leaves named text files and blank parts out of the body", () => {
    const email = parse_parts(
      "mixed",
      FIRST_TEXT,
      ['Content-Type: text/plain; name="notes.txt"', "", "Notes"],
      ["Content-Type: text/plain", "", " "],
      [
        "Content-Type: text/plain",
        "Content-Disposition: attachment",
        "",
        "Unnamed file",
      ],
    );

    expect(email.text_body).toBe("Before.");
    expect(email.attachments.map((a) => a.filename)).toEqual([
      "notes.txt",
      "attachment",
    ]);
    expect(text_of(email.attachments[0].content)).toBe("Notes");
  });

  it("keeps one body of each type in an alternative message", () => {
    const email = parse_parts("alternative", FIRST_TEXT, HTML, LAST_TEXT);

    expect(email.text_body).toBe("Before.");
    expect(email.html_body).toBe("<p>Styled.</p>");
  });
});

describe("boundary lines", () => {
  it("ignores boundary text inside a line or with a longer name", () => {
    const body = "Use --b1 here\r\n--b1-other\r\n> --b1\r\nDone";
    const email = parse_parts(
      "mixed",
      ["Content-Type: text/plain", "", body],
      PDF,
    );

    expect(email.text_body).toBe(body);
    expect(email.attachments).toHaveLength(1);
  });

  it("accepts trailing blanks and bare line feeds", () => {
    const email = parse_eml(
      'Content-Type: multipart/mixed; boundary="b1"\n\n--b1 \t\nContent-Type: text/plain\n\nHello\n--b1-- \n',
    );

    expect(email.text_body).toBe("Hello");
  });

  it("ignores the text after the closing boundary", () => {
    const email = parse('multipart/mixed; boundary="b1"', [
      "--b1",
      ...FIRST_TEXT,
      "--b1--",
      "",
      "Epilogue",
    ]);

    expect(email.text_body).toBe("Before.");
  });
});

describe("attachment bytes", () => {
  it.each([
    ["decodes escaped bytes", "=00=FF=89PNG=0D=0A", "\x00\xff\x89PNG\r\n"],
    ["joins padded soft breaks", "ab= \t\r\ncd=\r\nef", "abcdef"],
    ["drops a final soft break", "abc=\r\n", "abc"],
    ["keeps the last encoded line break", "abc\r\n", "abc\r\n"],
  ])("%s in quoted-printable files", (_, encoded, expected) => {
    const email = parse_parts("mixed", FIRST_TEXT, [
      "Content-Type: application/octet-stream",
      "Content-Disposition: attachment; filename=data.bin",
      "Content-Transfer-Encoding: quoted-printable",
      "",
      encoded,
    ]);

    expect(Array.from(email.attachments[0].content)).toEqual(
      Array.from(expected, (char) => char.charCodeAt(0)),
    );
  });

  it("drops a final soft break in quoted-printable text", () => {
    const email = parse_parts("mixed", [
      "Content-Type: text/plain",
      "Content-Transfer-Encoding: quoted-printable",
      "",
      "Caf=C3=A9=",
    ]);

    expect(email.text_body).toBe("Café");
  });

  it("reads a boundary that contains an apostrophe", () => {
    const email = parse(`multipart/mixed; boundary="a'b"`, [
      "--a'b",
      ...FIRST_TEXT,
      "--a'b",
      ...PDF,
      "--a'b--",
    ]);

    expect(email.text_body).toBe("Before.");
    expect(email.attachments).toHaveLength(1);
  });

  it("keeps the text when its styled copy is blank", () => {
    const email = parse('multipart/mixed; boundary="outer"', [
      "--outer",
      'Content-Type: multipart/alternative; boundary="inner"',
      "",
      "--inner",
      ...FIRST_TEXT,
      "--inner",
      "Content-Type: text/html; charset=utf-8",
      "",
      "  ",
      "--inner--",
      "--outer",
      ...LAST_TEXT,
      "--outer--",
    ]);

    expect(email.text_body).toContain("Before.");
    expect(email.text_body).toContain("After.");
  });

  it("reads thousands of blank parts quickly", () => {
    const blank = ["--many", "Content-Type: text/html; name=a.html", "", " "];
    const lines = Array.from({ length: 20_000 }, () => blank).flat();
    const started = performance.now();

    parse('multipart/alternative; boundary="many"', [...lines, "--many--"]);

    expect(performance.now() - started).toBeLessThan(5_000);
  });

  it("keeps the last line break of an unencoded file", () => {
    const email = parse_parts("mixed", FIRST_TEXT, [
      "Content-Type: text/csv; name=data.csv",
      "",
      "a,b\r\n",
    ]);

    expect(text_of(email.attachments[0].content)).toBe("a,b\r\n");
    expect(text_of(decode_part_bytes("a,b\r\n", "7bit"))).toBe("a,b\r\n");
  });
});
