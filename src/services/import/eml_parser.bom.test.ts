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
import { describe, it, expect } from "vitest";

import { parse_eml_file } from "./eml_parser";
import { parse_import_file } from "./parser";

const MESSAGE =
  "From: Sender <sender@example.com>\r\n" +
  "To: user@example.com\r\n" +
  "Subject: Hello\r\n" +
  "Message-ID: <bom@example.com>\r\n" +
  "\r\n" +
  "Body text\r\n";

function utf16(text: string, little_endian: boolean, bom: boolean): Uint8Array {
  const out = new Uint8Array(text.length * 2 + (bom ? 2 : 0));
  let offset = 0;

  if (bom) {
    out[0] = little_endian ? 0xff : 0xfe;
    out[1] = little_endian ? 0xfe : 0xff;
    offset = 2;
  }
  for (let i = 0; i < text.length; i++) {
    const unit = text.charCodeAt(i);

    out[offset + i * 2] = little_endian ? unit & 0xff : unit >> 8;
    out[offset + i * 2 + 1] = little_endian ? unit >> 8 : unit & 0xff;
  }

  return out;
}

function utf8_with_bom(text: string): Uint8Array {
  const body = new TextEncoder().encode(text);
  const out = new Uint8Array(body.length + 3);

  out.set([0xef, 0xbb, 0xbf]);
  out.set(body, 3);

  return out;
}

describe("eml byte order marks", () => {
  it("reads the sender of a UTF-8 file that starts with a BOM", async () => {
    const result = await parse_eml_file(
      new File([utf8_with_bom(MESSAGE)], "bom.eml"),
    );

    expect(result.emails[0]?.from).toBe("Sender <sender@example.com>");
    expect(result.emails[0]?.subject).toBe("Hello");
  });

  it("decodes UTF-16 little endian files", async () => {
    const result = await parse_eml_file(
      new File([utf16(MESSAGE, true, true)], "le.eml"),
    );

    expect(result.emails[0]?.from).toBe("Sender <sender@example.com>");
    expect(result.emails[0]?.text_body?.trim()).toBe("Body text");
  });

  it("decodes UTF-16 big endian files", async () => {
    const result = await parse_eml_file(
      new File([utf16(MESSAGE, false, true)], "be.eml"),
    );

    expect(result.emails[0]?.from).toBe("Sender <sender@example.com>");
    expect(result.emails[0]?.subject).toBe("Hello");
  });

  it("recognizes a UTF-16 file without an extension or BOM", async () => {
    const result = await parse_import_file(
      new File([utf16(MESSAGE, true, false)], "message"),
    );

    expect(result.emails).toHaveLength(1);
    expect(result.emails[0].from).toBe("Sender <sender@example.com>");
  });

  it("names the reason when the headers stay unreadable", async () => {
    const garbage = new Uint8Array(64).fill(0);

    garbage.set(new TextEncoder().encode("Subject: x\r\n\r\nbody"), 0);
    const result = await parse_import_file(new File([garbage], "odd.eml"));

    expect(result.emails).toHaveLength(0);
    expect(result.skipped?.[0]?.reason).toBeDefined();
  });
});
