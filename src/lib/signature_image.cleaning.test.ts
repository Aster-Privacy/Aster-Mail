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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { strip_gif_metadata } from "./gif_metadata";
import {
  clean_signature_images,
  prepare_signature_image,
} from "./signature_image";

vi.mock("@/lib/canvas_readback", () => ({
  canvas_readback_trusted: () => false,
}));

const NOTE = "Taken at home";

function text_bytes(value: string): number[] {
  return Array.from(value, (char) => char.charCodeAt(0));
}

function png_chunk(type: string, data: number[]): number[] {
  const size = data.length;

  return [
    (size >>> 24) & 0xff,
    (size >>> 16) & 0xff,
    (size >>> 8) & 0xff,
    size & 0xff,
    ...text_bytes(type),
    ...data,
    0,
    0,
    0,
    0,
  ];
}

const PNG = [
  0x89,
  0x50,
  0x4e,
  0x47,
  0x0d,
  0x0a,
  0x1a,
  0x0a,
  ...png_chunk("IHDR", [0, 0, 0, 1, 0, 0, 0, 1, 8, 6, 0, 0, 0]),
  ...png_chunk("acTL", [0, 0, 0, 1, 0, 0, 0, 0]),
  ...png_chunk("tRNS", [0]),
  ...png_chunk("tEXt", text_bytes(NOTE)),
  ...png_chunk("IDAT", [1, 2, 3]),
  ...png_chunk("IEND", []),
];

const GIF_HEAD = [...text_bytes("GIF89a"), 1, 0, 1, 0, 0x80, 0, 0];
const GIF_COLORS = [0, 0, 0, 255, 255, 255];
const GIF_LOOP = [0x21, 0xff, 11, ...text_bytes("NETSCAPE2.0"), 3, 1, 0, 0, 0];
const GIF_FRAME = [
  ...[0x21, 0xf9, 4, 1, 10, 0, 0, 0],
  ...[0x2c, 0, 0, 0, 0, 1, 0, 1, 0, 0, 2, 2, 0x44, 1, 0],
];
const GIF_COMMENT = [0x21, 0xfe, NOTE.length, ...text_bytes(NOTE), 0];
const GIF_XMP = [
  ...[0x21, 0xff, 11],
  ...text_bytes("XMP DataXMP"),
  NOTE.length,
  ...text_bytes(NOTE),
  0,
];
const CLEAN_GIF = [
  ...GIF_HEAD,
  ...GIF_COLORS,
  ...GIF_LOOP,
  ...GIF_FRAME,
  ...GIF_FRAME,
  0x3b,
];
const GIF = [
  ...GIF_HEAD,
  ...GIF_COLORS,
  ...GIF_COMMENT,
  ...GIF_LOOP,
  ...GIF_FRAME,
  ...GIF_XMP,
  ...GIF_FRAME,
  0x3b,
  ...text_bytes(NOTE),
];

function data_url(bytes: number[], type: string): string {
  return `data:${type};base64,${btoa(String.fromCharCode(...bytes))}`;
}

function decoded(url: string): string {
  return atob(url.split(",")[1]);
}

function file_of(bytes: number[], type: string): File {
  return new File([new Uint8Array(bytes)], "image", { type });
}

class SmallImage {
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;
  naturalWidth = 100;
  naturalHeight = 40;

  set src(_value: string) {
    queueMicrotask(() => this.onload?.());
  }
}

beforeEach(() => {
  vi.stubGlobal("Image", SmallImage);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("strip_gif_metadata", () => {
  it("keeps every frame, transparency and looping", () => {
    expect(Array.from(strip_gif_metadata(new Uint8Array(GIF)) ?? [])).toEqual(
      CLEAN_GIF,
    );
  });

  it("returns nothing for an incomplete file", () => {
    expect(strip_gif_metadata(new Uint8Array(GIF.slice(0, 60)))).toBeNull();
  });
});

describe("prepare_signature_image cleaning", () => {
  it("removes the text from a small PNG and keeps its animation and transparency", async () => {
    const result = await prepare_signature_image(
      file_of(PNG, "image/png"),
      60000,
    );

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    const bytes = decoded(result.data_url);

    expect(bytes).not.toContain(NOTE);
    expect(bytes).toContain("acTL");
    expect(bytes).toContain("tRNS");
    expect(bytes).toContain("IDAT");
  });

  it("keeps a small animated GIF animated", async () => {
    expect(
      await prepare_signature_image(file_of(GIF, "image/gif"), 60000),
    ).toEqual({ ok: true, data_url: data_url(CLEAN_GIF, "image/gif") });
  });

  it("refuses an image that can't be cleaned", async () => {
    expect(
      await prepare_signature_image(
        file_of(PNG.slice(0, 60), "image/png"),
        60000,
      ),
    ).toEqual({ ok: false, reason: "failed" });
  });
});

describe("clean_signature_images", () => {
  it("cleans each saved image and leaves the rest of the signature alone", async () => {
    const png = data_url(PNG, "image/png");
    const gif = data_url(GIF, "image/gif");
    const result = await clean_signature_images(
      `<p>Ann</p><img src="${png}"><img src='${gif}'><img src="https://example.com/a.png">`,
    );

    expect(result.all_cleaned).toBe(true);
    expect(result.html).toMatch(/^<p>Ann<\/p><img src="data:image\/png/);
    expect(result.html).toContain(
      `<img src='${data_url(CLEAN_GIF, "image/gif")}'>`,
    );
    expect(result.html).toContain('<img src="https://example.com/a.png">');

    const first = result.html.match(/src="(data:[^"]+)"/)?.[1] ?? "";

    expect(decoded(first)).not.toContain(NOTE);
  });

  it("reports an image it leaves unchanged", async () => {
    const html = `<img src="${data_url(PNG.slice(0, 60), "image/png")}">`;

    expect(await clean_signature_images(html)).toEqual({
      html,
      all_cleaned: false,
    });
  });

  it("returns text signatures as they are", async () => {
    expect(await clean_signature_images("<p>Ann</p>")).toEqual({
      html: "<p>Ann</p>",
      all_cleaned: true,
    });
  });
});
