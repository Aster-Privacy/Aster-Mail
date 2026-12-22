// SPDX-FileCopyrightText: 2026 Aster Communications Inc.
// SPDX-License-Identifier: AGPL-3.0-or-later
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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { zlibSync } from "fflate";

import {
  build_icc_profile,
  DISPLAY_P3_COLORANTS,
  SRGB_COLORANTS,
} from "@/lib/__fixtures__/icc_profile";
import { standard_icc_profile } from "@/lib/icc_profile";
import { strip_metadata } from "@/lib/strip_image_metadata";

const readback = vi.hoisted(() => ({ trusted: true }));

vi.mock("@/lib/canvas_readback", () => ({
  canvas_readback_trusted: () => readback.trusted,
}));

function ascii_bytes(text: string): number[] {
  return Array.from(text).map((c) => c.charCodeAt(0));
}

function jpeg_segment(marker: number, payload: number[]): number[] {
  const length = payload.length + 2;

  return [0xff, marker, (length >> 8) & 0xff, length & 0xff, ...payload];
}

function build_jpeg(options: {
  exif?: boolean;
  icc?: boolean;
  comment?: boolean;
}) {
  const scan_data = [0x11, 0x22, 0x33, 0x44, 0x55, 0x66];

  return new Uint8Array([
    0xff,
    0xd8,
    ...jpeg_segment(0xe0, [
      ...ascii_bytes("JFIF\0"),
      0x01,
      0x01,
      0x00,
      0x00,
      0x01,
      0x00,
      0x01,
      0x00,
      0x00,
    ]),
    ...(options.exif
      ? jpeg_segment(0xe1, [
          ...ascii_bytes("Exif\0\0"),
          0x49,
          0x49,
          0x2a,
          0x00,
          0xde,
          0xad,
        ])
      : []),
    ...(options.icc
      ? jpeg_segment(0xe2, [...ascii_bytes("ICC_PROFILE\0"), 0x01, 0x02, 0x03])
      : []),
    ...(options.comment
      ? jpeg_segment(0xfe, ascii_bytes("secret camera note"))
      : []),
    ...jpeg_segment(0xdb, [0x00, 0x01, 0x02, 0x03]),
    ...jpeg_segment(0xda, [0x01, 0x01, 0x00]),
    ...scan_data,
    0xff,
    0xd9,
  ]);
}

function png_chunk(type: string, payload: number[]): number[] {
  const length = payload.length;

  return [
    (length >>> 24) & 0xff,
    (length >>> 16) & 0xff,
    (length >>> 8) & 0xff,
    length & 0xff,
    ...ascii_bytes(type),
    ...payload,
    0x00,
    0x00,
    0x00,
    0x00,
  ];
}

function build_png(options: { text?: boolean; exif?: boolean }) {
  return new Uint8Array([
    0x89,
    0x50,
    0x4e,
    0x47,
    0x0d,
    0x0a,
    0x1a,
    0x0a,
    ...png_chunk(
      "IHDR",
      [0, 0, 0, 1, 0, 0, 0, 1, 0x08, 0x06, 0x00, 0x00, 0x00],
    ),
    ...(options.text ? png_chunk("tEXt", ascii_bytes("Author\0Jane Doe")) : []),
    ...(options.exif
      ? png_chunk("eXIf", [0x49, 0x49, 0x2a, 0x00, 0xbe, 0xef])
      : []),
    ...png_chunk("gAMA", [0x00, 0x00, 0xb1, 0x8f]),
    ...png_chunk(
      "IDAT",
      [0x78, 0x9c, 0x62, 0x00, 0x00, 0x00, 0x02, 0x00, 0x01],
    ),
    ...png_chunk("IEND", []),
  ]);
}

function riff_chunk(fourcc: string, payload: number[]): number[] {
  const size = payload.length;
  const padded = size % 2 === 1 ? [...payload, 0x00] : payload;

  return [
    ...ascii_bytes(fourcc),
    size & 0xff,
    (size >>> 8) & 0xff,
    (size >>> 16) & 0xff,
    (size >>> 24) & 0xff,
    ...padded,
  ];
}

function build_webp(options: { exif?: boolean; xmp?: boolean }) {
  const body = [
    ...riff_chunk(
      "VP8X",
      [0x1c, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00],
    ),
    ...riff_chunk("VP8 ", [0x01, 0x02, 0x03, 0x04]),
    ...(options.exif
      ? riff_chunk("EXIF", [0x49, 0x49, 0x2a, 0x00, 0xaa, 0xbb])
      : []),
    ...(options.xmp ? riff_chunk("XMP ", ascii_bytes("<x:xmpmeta/>")) : []),
  ];
  const riff_size = 4 + body.length;

  return new Uint8Array([
    ...ascii_bytes("RIFF"),
    riff_size & 0xff,
    (riff_size >>> 8) & 0xff,
    (riff_size >>> 16) & 0xff,
    (riff_size >>> 24) & 0xff,
    ...ascii_bytes("WEBP"),
    ...body,
  ]);
}

function to_buffer(bytes: Uint8Array): ArrayBuffer {
  return bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength,
  ) as ArrayBuffer;
}

function contains_ascii(bytes: Uint8Array, needle: string): boolean {
  const target = ascii_bytes(needle);

  for (let i = 0; i + target.length <= bytes.length; i++) {
    let matched = true;

    for (let j = 0; j < target.length; j++) {
      if (bytes[i + j] !== target[j]) {
        matched = false;
        break;
      }
    }

    if (matched) return true;
  }

  return false;
}

describe("jpeg", () => {
  it("removes exif and comment segments", async () => {
    const source = build_jpeg({ exif: true, comment: true });
    const result = await strip_metadata(to_buffer(source), "image/jpeg");
    const out = new Uint8Array(result.data);

    expect(result.status).toBe("stripped");
    expect(contains_ascii(source, "Exif")).toBe(true);
    expect(contains_ascii(out, "Exif")).toBe(false);
    expect(contains_ascii(out, "secret camera note")).toBe(false);
  });

  it("keeps the jfif header and drops an unreadable icc profile", async () => {
    const source = build_jpeg({ exif: true, icc: true });
    const result = await strip_metadata(to_buffer(source), "image/jpeg");
    const out = new Uint8Array(result.data);

    expect(contains_ascii(out, "ICC_PROFILE")).toBe(false);
    expect(contains_ascii(out, "JFIF")).toBe(true);
    expect(contains_ascii(out, "Exif")).toBe(false);
  });

  it("keeps scan data byte identical", async () => {
    const source = build_jpeg({ exif: true, comment: true });
    const result = await strip_metadata(to_buffer(source), "image/jpeg");
    const out = new Uint8Array(result.data);
    const scan_marker = [0xff, 0xda];

    const find_sos = (bytes: Uint8Array) => {
      for (let i = 0; i + 1 < bytes.length; i++) {
        if (bytes[i] === scan_marker[0] && bytes[i + 1] === scan_marker[1])
          return i;
      }

      return -1;
    };

    const source_tail = source.subarray(find_sos(source));
    const out_tail = out.subarray(find_sos(out));

    expect(find_sos(out)).toBeGreaterThan(-1);
    expect(Array.from(out_tail)).toEqual(Array.from(source_tail));
  });

  it("is a no-op on a clean file", async () => {
    const source = build_jpeg({});
    const result = await strip_metadata(to_buffer(source), "image/jpeg");

    expect(result.status).toBe("stripped");
    expect(Array.from(new Uint8Array(result.data))).toEqual(Array.from(source));
  });
});

describe("png", () => {
  it("removes text and exif chunks while keeping image data", async () => {
    const source = build_png({ text: true, exif: true });
    const result = await strip_metadata(to_buffer(source), "image/png");
    const out = new Uint8Array(result.data);

    expect(result.status).toBe("stripped");
    expect(contains_ascii(out, "tEXt")).toBe(false);
    expect(contains_ascii(out, "Jane Doe")).toBe(false);
    expect(contains_ascii(out, "eXIf")).toBe(false);
    expect(contains_ascii(out, "IHDR")).toBe(true);
    expect(contains_ascii(out, "IDAT")).toBe(true);
    expect(contains_ascii(out, "IEND")).toBe(true);
    expect(contains_ascii(out, "gAMA")).toBe(true);
  });

  it("is a no-op on a clean file", async () => {
    const source = build_png({});
    const result = await strip_metadata(to_buffer(source), "image/png");

    expect(Array.from(new Uint8Array(result.data))).toEqual(Array.from(source));
  });
});

describe("webp", () => {
  it("removes exif and xmp chunks and clears the vp8x flags", async () => {
    const source = build_webp({ exif: true, xmp: true });
    const result = await strip_metadata(to_buffer(source), "image/webp");
    const out = new Uint8Array(result.data);

    expect(result.status).toBe("stripped");
    expect(contains_ascii(out, "EXIF")).toBe(false);
    expect(contains_ascii(out, "XMP ")).toBe(false);
    expect(contains_ascii(out, "VP8X")).toBe(true);

    const vp8x_flags = out[20];

    expect(vp8x_flags & 0x0c).toBe(0);
    expect(vp8x_flags & 0x10).toBe(0x10);
  });

  it("rewrites the riff size to match the new body", async () => {
    const source = build_webp({ exif: true, xmp: true });
    const result = await strip_metadata(to_buffer(source), "image/webp");
    const out = new Uint8Array(result.data);
    const declared =
      out[4] | (out[5] << 8) | (out[6] << 16) | ((out[7] << 24) >>> 0);

    expect(declared).toBe(out.length - 8);
  });
});

describe("failure handling", () => {
  beforeEach(() => {
    class undecodable_image {
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      naturalWidth = 0;
      naturalHeight = 0;

      set src(_value: string) {
        queueMicrotask(() => this.onerror?.());
      }
    }

    vi.stubGlobal("Image", undecodable_image);
    vi.stubGlobal("URL", {
      ...URL,
      createObjectURL: () => "blob:stub",
      revokeObjectURL: () => undefined,
    });
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("reports unsupported for a non image payload", async () => {
    const pdf = new Uint8Array(ascii_bytes("%PDF-1.7\nnot an image"));
    const result = await strip_metadata(to_buffer(pdf), "application/pdf");

    expect(result.status).toBe("unsupported");
    expect(Array.from(new Uint8Array(result.data))).toEqual(Array.from(pdf));
  });

  it("reports failed for a truncated jpeg instead of throwing", async () => {
    const source = build_jpeg({ exif: true }).subarray(0, 12);
    const result = await strip_metadata(to_buffer(source), "image/jpeg");

    expect(result.status).toBe("failed");
    expect(Array.from(new Uint8Array(result.data))).toEqual(Array.from(source));
  });

  it("reports failed for a png with a bogus chunk length", async () => {
    const source = build_png({ text: true });

    source[8] = 0x7f;
    source[9] = 0xff;

    const result = await strip_metadata(to_buffer(source), "image/png");

    expect(result.status).toBe("failed");
  });

  it("never returns more data than it was given for valid input", async () => {
    for (const source of [
      build_jpeg({ exif: true, icc: true, comment: true }),
      build_png({ text: true, exif: true }),
      build_webp({ exif: true, xmp: true }),
    ]) {
      const result = await strip_metadata(to_buffer(source), "image/jpeg");

      expect(result.data.byteLength).toBeLessThanOrEqual(source.length);
    }
  });
});

describe("altered canvas reads", () => {
  let constructed = 0;

  beforeEach(() => {
    constructed = 0;
    readback.trusted = false;

    class counting_image {
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      naturalWidth = 4;
      naturalHeight = 4;

      constructor() {
        constructed += 1;
      }

      set src(_value: string) {
        queueMicrotask(() => this.onload?.());
      }
    }

    vi.stubGlobal("Image", counting_image);
  });

  afterEach(() => {
    readback.trusted = true;
    vi.unstubAllGlobals();
  });

  it("keeps the original bytes instead of redrawing a jpeg it cannot parse", async () => {
    const source = build_jpeg({ exif: true }).subarray(0, 12);
    const result = await strip_metadata(to_buffer(source), "image/jpeg");

    expect(result.status).toBe("failed");
    expect(Array.from(new Uint8Array(result.data))).toEqual(Array.from(source));
    expect(constructed).toBe(0);
  });

  it("keeps the original bytes for an unrecognized image payload", async () => {
    const source = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]);
    const result = await strip_metadata(to_buffer(source), "image/png");

    expect(result.status).not.toBe("stripped");
    expect(Array.from(new Uint8Array(result.data))).toEqual(Array.from(source));
    expect(constructed).toBe(0);
  });

  it("still strips metadata losslessly", async () => {
    const source = build_jpeg({ exif: true });
    const result = await strip_metadata(to_buffer(source), "image/jpeg");

    expect(result.status).toBe("stripped");
    expect(result.data.byteLength).toBeLessThan(source.length);
    expect(constructed).toBe(0);
  });
});

describe("details carried in color profiles and headers", () => {
  const OWNER = "Jane Doe display";
  const P3_PROFILE = build_icc_profile(DISPLAY_P3_COLORANTS, OWNER);
  const SRGB_PROFILE = build_icc_profile(SRGB_COLORANTS, OWNER);

  function jpeg_with(...segments: number[][]): Uint8Array {
    const base = build_jpeg({});

    return new Uint8Array([0xff, 0xd8, ...segments.flat(), ...base.slice(2)]);
  }

  function icc_segment(profile: Uint8Array): number[] {
    return jpeg_segment(0xe2, [
      ...ascii_bytes("ICC_PROFILE\0"),
      1,
      1,
      ...profile,
    ]);
  }

  function png_with(...chunks: number[][]): Uint8Array {
    const base = build_png({});

    return new Uint8Array([
      ...base.slice(0, 33),
      ...chunks.flat(),
      ...base.slice(33),
    ]);
  }

  async function strip(source: Uint8Array) {
    const result = await strip_metadata(to_buffer(source), "");

    return { status: result.status, out: new Uint8Array(result.data) };
  }

  it("builds the same standard profile every time", async () => {
    const profile = standard_icc_profile(P3_PROFILE)!;
    const digest = new Uint8Array(
      await crypto.subtle.digest("SHA-256", new Uint8Array(profile)),
    );

    expect(standard_icc_profile(profile)).toEqual(profile);
    expect(Array.from(digest, (b) => b.toString(16).padStart(2, "0")).join(""))
      .toBe("e94d40b03b4ea4565fb9425e3f16f9174aacd81b08b431022ac794c33934bb8c");
  });

  it("replaces a jpeg profile with the standard one for its colors", async () => {
    const { status, out } = await strip(jpeg_with(icc_segment(P3_PROFILE)));

    expect(status).toBe("stripped");
    expect(contains_ascii(out, OWNER)).toBe(false);
    expect(contains_ascii(out, "ICC_PROFILE")).toBe(true);
  });

  it("drops a profile that matches the default colors", async () => {
    const { out } = await strip(jpeg_with(icc_segment(SRGB_PROFILE)));

    expect(contains_ascii(out, OWNER)).toBe(false);
    expect(contains_ascii(out, "ICC_PROFILE")).toBe(false);
  });

  it("removes the thumbnail from the jfif header", async () => {
    const { out } = await strip(
      new Uint8Array([
        0xff,
        0xd8,
        ...jpeg_segment(0xe0, [
          ...ascii_bytes("JFIF\0"),
          ...[1, 2, 1, 0, 72, 0, 72, 2, 1],
          ...ascii_bytes("thumb!"),
        ]),
        ...jpeg_segment(0xe0, ascii_bytes("JFXX\0thumbnail")),
        ...build_jpeg({}).slice(20),
      ]),
    );

    expect(contains_ascii(out, "thumb")).toBe(false);
    expect(Array.from(out.slice(2, 20))).toEqual(
      jpeg_segment(0xe0, [
        ...ascii_bytes("JFIF\0"),
        ...[1, 2, 1, 0, 72, 0, 72, 0, 0],
      ]),
    );
  });

  it("keeps only the color transform from the adobe segment", async () => {
    const { out } = await strip(
      jpeg_with(
        jpeg_segment(0xee, [
          ...ascii_bytes("Adobe"),
          ...[0, 101, 9, 9, 9, 9, 2],
          ...ascii_bytes("serial"),
        ]),
      ),
    );

    expect(contains_ascii(out, "serial")).toBe(false);
    expect(Array.from(out.slice(2, 18))).toEqual(
      jpeg_segment(0xee, [...ascii_bytes("Adobe"), 0, 100, 0, 0, 0, 0, 2]),
    );
  });

  it("replaces a png profile and drops suggested palettes", async () => {
    const { status, out } = await strip(
      png_with(
        png_chunk("iCCP", [
          ...ascii_bytes(`${OWNER}\0\0`),
          ...zlibSync(P3_PROFILE),
        ]),
        png_chunk("sPLT", ascii_bytes(`${OWNER}\0`)),
      ),
    );

    expect(status).toBe("stripped");
    expect(contains_ascii(out, OWNER)).toBe(false);
    expect(contains_ascii(out, "sPLT")).toBe(false);
    expect(contains_ascii(out, "iCCPicc")).toBe(true);
  });

  it("drops a png profile it cannot read", async () => {
    const { status, out } = await strip(
      png_with(png_chunk("iCCP", ascii_bytes(`${OWNER}\0\0broken`))),
    );

    expect(status).toBe("stripped");
    expect(contains_ascii(out, "iCCP")).toBe(false);
  });

  it("drops a png profile that inflates past the size limit", async () => {
    const oversized = new Uint8Array(5 * 1024 * 1024);

    oversized.set(P3_PROFILE);

    const { status, out } = await strip(
      png_with(
        png_chunk("iCCP", [
          ...ascii_bytes(`${OWNER}\0\0`),
          ...zlibSync(oversized),
        ]),
      ),
    );

    expect(status).toBe("stripped");
    expect(contains_ascii(out, "iCCP")).toBe(false);
  });

  it("does not call a png with an unknown critical chunk cleaned", async () => {
    readback.trusted = false;

    const { status } = await strip(
      png_with(png_chunk("JANE", ascii_bytes(OWNER))),
    );

    readback.trusted = true;

    expect(status).toBe("failed");
  });

  it("keeps only known webp chunks, inside frames too", async () => {
    const frame = [
      ...new Array(16).fill(0),
      ...riff_chunk("VP8 ", [1, 2, 3, 4]),
      ...riff_chunk("NOTE", ascii_bytes(OWNER)),
    ];
    const body = [
      ...riff_chunk("VP8X", [0x3e, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
      ...riff_chunk("ICCP", Array.from(P3_PROFILE)),
      ...riff_chunk("ANIM", [0, 0, 0, 0, 0, 0]),
      ...riff_chunk("ANMF", frame),
      ...riff_chunk("NOTE", ascii_bytes(OWNER)),
    ];
    const { status, out } = await strip(
      new Uint8Array([...riff_chunk("RIFF", [...ascii_bytes("WEBP"), ...body])]),
    );

    expect(status).toBe("stripped");
    expect(contains_ascii(out, OWNER)).toBe(false);
    expect(contains_ascii(out, "NOTE")).toBe(false);
    expect(contains_ascii(out, "ANMF")).toBe(true);
    expect(out[20]).toBe(0x32);
  });

  it("clears the webp profile flag when the profile goes", async () => {
    const body = [
      ...riff_chunk("VP8X", [0x20, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
      ...riff_chunk("ICCP", Array.from(SRGB_PROFILE)),
      ...riff_chunk("VP8 ", [1, 2, 3, 4]),
    ];
    const { out } = await strip(
      new Uint8Array([...riff_chunk("RIFF", [...ascii_bytes("WEBP"), ...body])]),
    );

    expect(contains_ascii(out, "ICCP")).toBe(false);
    expect(out[20]).toBe(0);
  });
});
