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

import { extract_mime_attachments } from "./mime_attachment_parts";

import {
  bytes_to_base64_lines,
  multipart,
  pseudo_random_bytes,
  text_part,
} from "@/tests/fixtures/pgp_mime_fixture";

const pdf_bytes = new TextEncoder().encode("%PDF-1.4\n%forwarded fixture\n");
const png_bytes = pseudo_random_bytes(1024, 11);

function bare_part(content_type: string, data: Uint8Array): string {
  return [
    `Content-Type: ${content_type}`,
    "Content-Transfer-Encoding: base64",
    "",
    bytes_to_base64_lines(data),
  ].join("\r\n");
}

describe("extract_mime_attachments with parts that carry no filename", () => {
  it("keeps a binary part that has no name and no disposition", () => {
    const raw = multipart("mixed", "fwd1", [
      text_part("plain", "forwarded"),
      bare_part("application/pdf", pdf_bytes),
    ]);

    const parts = extract_mime_attachments(raw);

    expect(parts).toHaveLength(1);
    expect(parts[0]?.content_type).toBe("application/pdf");
    expect(parts[0]?.filename).toBe("attachment.pdf");
    expect(Array.from(parts[0]?.data ?? [])).toEqual(Array.from(pdf_bytes));
    expect(parts[0]?.is_inline).toBe(false);
  });

  it("keeps an unnamed image part with an inline disposition", () => {
    const raw = multipart("mixed", "fwd2", [
      text_part("plain", "photo"),
      [
        "Content-Type: image/png",
        "Content-Disposition: inline",
        "Content-Transfer-Encoding: base64",
        "",
        bytes_to_base64_lines(png_bytes),
      ].join("\r\n"),
    ]);

    const parts = extract_mime_attachments(raw);

    expect(parts).toHaveLength(1);
    expect(parts[0]?.content_type).toBe("image/png");
    expect(parts[0]?.filename).toBe("attachment.png");
  });

  it("keeps an unnamed forwarded message part as an eml file", () => {
    const inner = text_part("plain", "original body");
    const raw = multipart("mixed", "fwd3", [
      text_part("plain", "see below"),
      `Content-Type: message/rfc822\r\n\r\nFrom: a@example.com\r\nSubject: original\r\n${inner}`,
    ]);

    const parts = extract_mime_attachments(raw);

    expect(parts).toHaveLength(1);
    expect(parts[0]?.content_type).toBe("message/rfc822");
    expect(parts[0]?.filename).toBe("attachment.eml");
  });

  it("keeps an unnamed calendar part but not the text body parts", () => {
    const raw = multipart("mixed", "fwd4", [
      text_part("html", "<p>invite</p>"),
      "Content-Type: text/calendar; method=REQUEST\r\n\r\nBEGIN:VCALENDAR\r\nEND:VCALENDAR",
    ]);

    const parts = extract_mime_attachments(raw);

    expect(parts).toHaveLength(1);
    expect(parts[0]?.content_type).toBe("text/calendar");
  });

  it("still ignores unnamed text bodies and signature parts", () => {
    const raw = multipart("mixed", "fwd5", [
      text_part("plain", "only text"),
      text_part("html", "<p>only text</p>"),
      "Content-Type: application/pgp-signature\r\n\r\n-----BEGIN PGP SIGNATURE-----\r\nabc\r\n-----END PGP SIGNATURE-----",
    ]);

    expect(extract_mime_attachments(raw)).toEqual([]);
  });
});
