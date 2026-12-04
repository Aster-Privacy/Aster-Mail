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

import { sanitize_html } from "./html_sanitizer";
import {
  inline_secure_view_images,
  resolve_secure_view_images,
} from "./secure_view_inline_images";

import {
  decrypt_secure_message,
  encrypt_secure_message,
} from "@/services/crypto/secure_message_crypto";

const PNG = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);

function png_attachment(filename: string, content_type = "image/png") {
  return { filename, content_type, data: PNG };
}

describe("inline_secure_view_images", () => {
  it("inlines an image whose content id matches an attachment filename", () => {
    const result = inline_secure_view_images(
      '<p><img src="cid:logo.png" alt="logo"></p>',
      [png_attachment("logo.png")],
    );

    expect(result).toContain("data:image/png;base64,");
    expect(result).not.toContain("cid:");
  });

  it("matches a content id that drops the file extension", () => {
    const result = inline_secure_view_images('<img src="cid:logo">', [
      png_attachment("logo.png"),
    ]);

    expect(result).toContain("data:image/png;base64,");
  });

  it("decodes a percent encoded content id before matching", () => {
    const result = inline_secure_view_images('<img src="cid:my%20logo.png">', [
      png_attachment("my logo.png"),
    ]);

    expect(result).toContain("data:image/png;base64,");
  });

  it("replaces an unmatched content id with a transparent placeholder", () => {
    const result = inline_secure_view_images('<img src="cid:missing.png">', [
      png_attachment("logo.png"),
    ]);

    expect(result).not.toContain("cid:");
    expect(result).toContain("data:image/gif;base64,");
  });

  it("does not inline an attachment that is not an image", () => {
    const result = inline_secure_view_images('<img src="cid:report.pdf">', [
      { filename: "report.pdf", content_type: "application/pdf", data: PNG },
    ]);

    expect(result).not.toContain("application/pdf");
    expect(result).toContain("data:image/gif;base64,");
  });

  it("resolves a background attribute reference", () => {
    const result = inline_secure_view_images(
      '<td background="cid:tile.png">cell</td>',
      [png_attachment("tile.png")],
    );

    expect(result).toContain('background="data:image/png;base64,');
  });

  it("survives the sanitizer settings the secure view page uses", () => {
    const inlined = inline_secure_view_images('<img src="cid:logo.png">', [
      png_attachment("logo.png"),
    ]);

    const sanitized = sanitize_html(inlined, {
      sandbox_mode: false,
      external_content_mode: "never",
      content_blocking: {
        block_remote_images: true,
        block_remote_fonts: true,
        block_remote_css: true,
        block_tracking_pixels: true,
      },
    }).html;

    expect(sanitized).toContain("data:image/png;base64,");
  });

  it("leaves html without content id references untouched", () => {
    const html = '<p>hello <a href="https://example.com">link</a></p>';

    expect(inline_secure_view_images(html, [])).toBe(html);
  });
});

describe("resolve_secure_view_images", () => {
  const first_cid = "img_11111111-2222-3333-4444-555555555555@astermail.org";
  const second_cid = "img_66666666-7777-8888-9999-aaaaaaaaaaaa@astermail.org";
  const names = (items: { filename: string }[]) =>
    items.map((item) => item.filename);
  const report = {
    filename: "report.pdf",
    content_type: "application/pdf",
    data: PNG,
  };

  it("shows a pasted image in the body only", () => {
    const result = resolve_secure_view_images(`<img src="cid:${first_cid}">`, [
      report,
      { ...png_attachment("inline_1.png"), content_id: first_cid },
    ]);

    expect(result.html).toContain("data:image/png;base64,");
    expect(names(result.listed)).toEqual(["report.pdf"]);
  });

  it("resolves earlier messages that carry no content id", () => {
    const result = resolve_secure_view_images(
      `<img src="cid:${first_cid}"><img src="cid:${second_cid}">`,
      [report, png_attachment("inline_1.png"), png_attachment("inline_2.png")],
    );

    expect(result.html.match(/data:image\/png;base64,/g)).toHaveLength(2);
    expect(names(result.listed)).toEqual(["report.pdf"]);
  });

  it("keeps every file when earlier references cannot be matched one to one", () => {
    const result = resolve_secure_view_images(`<img src="cid:${first_cid}">`, [
      png_attachment("inline_1.png"),
      png_attachment("inline_2.png"),
    ]);

    expect(names(result.listed)).toEqual(["inline_1.png", "inline_2.png"]);
  });

  it("keeps an image that the body does not reference", () => {
    const result = resolve_secure_view_images("<p>Hello</p>", [
      { ...png_attachment("photo.png"), content_id: first_cid },
    ]);

    expect(names(result.listed)).toEqual(["photo.png"]);
  });

  it("keeps the content id through encryption", async () => {
    const encrypted = await encrypt_secure_message(
      "correct horse battery staple",
      { subject: "s", body: "b" },
      [{ ...png_attachment("inline_1.png"), content_id: first_cid }, report],
    );
    const decrypted = await decrypt_secure_message(
      "correct horse battery staple",
      encrypted.kdf_salt,
      {
        encrypted_subject: encrypted.encrypted_subject,
        encrypted_body: encrypted.encrypted_body,
        kem_ciphertext: encrypted.kem_ciphertext,
        encrypted_kem_seed: encrypted.encrypted_kem_seed,
        kem_seed_nonce: encrypted.kem_seed_nonce,
        encrypted_attachments_bundle: encrypted.encrypted_attachments_bundle,
      },
      encrypted.kdf_version,
    );

    expect(decrypted.attachments[0].content_id).toBe(first_cid);
    expect(decrypted.attachments[1].content_id).toBeUndefined();
  });
});
