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
import { describe, it, expect, vi } from "vitest";

import {
  ascii_bytes,
  build_photo,
  contains_text,
  exif_segment,
  jpeg_segment,
  to_base64,
} from "@/lib/__fixtures__/jpeg_photo";
import {
  strip_image_metadata_data_url,
  strip_metadata,
} from "@/lib/strip_image_metadata";

vi.mock("@/lib/canvas_readback", () => ({
  canvas_readback_trusted: () => false,
}));

const ORIENTATION_TAG = [0x01, 0x12, 0x00, 0x03, 0x00, 0x00, 0x00, 0x01, 0x00];

function kept_orientation(bytes: Uint8Array): number | null {
  for (let i = 0; i + ORIENTATION_TAG.length < bytes.length; i++) {
    if (ORIENTATION_TAG.every((b, j) => bytes[i + j] === b)) {
      return bytes[i + ORIENTATION_TAG.length];
    }
  }

  return null;
}

async function strip(source: Uint8Array) {
  const result = await strip_metadata(source.slice().buffer, "image/jpeg");

  return { status: result.status, out: new Uint8Array(result.data) };
}

describe("jpeg data around the scan", () => {
  it("drops everything after the end of the image", async () => {
    const clean = build_photo({});
    const { status, out } = await strip(
      build_photo({
        after_end: [
          ...build_photo({ before_scan: exif_segment(1) }),
          ...ascii_bytes("trailing video"),
        ],
      }),
    );

    expect(status).toBe("stripped");
    expect(Array.from(out)).toEqual(Array.from(clean));
  });

  it("drops metadata between scans and keeps every scan", async () => {
    const { status, out } = await strip(
      build_photo({
        between_scans: [
          ...jpeg_segment(0xfe, ascii_bytes("late note")),
          ...exif_segment(6),
        ],
      }),
    );

    expect(status).toBe("stripped");
    expect(Array.from(out)).toEqual(
      Array.from(build_photo({ between_scans: [] })),
    );
  });

  it("keeps stuffed bytes and restart markers inside a scan", async () => {
    const source = build_photo({});
    const { out } = await strip(source);

    expect(Array.from(out)).toEqual(Array.from(source));
  });

  it("keeps a scan that stops early", async () => {
    const source = build_photo({ before_scan: exif_segment(1) });
    const { status, out } = await strip(source.slice(0, source.length - 4));

    expect(status).toBe("stripped");
    expect(contains_text(out, "GPS-LOCATION")).toBe(false);
  });

  it("reports a file without a scan as failed", async () => {
    const { status } = await strip(
      build_photo({ before_scan: exif_segment(1), scan: false }),
    );

    expect(status).toBe("failed");
  });

  it("reports a second image start before the end as failed", async () => {
    const { status } = await strip(
      build_photo({ between_scans: [0xff, 0xd8] }),
    );

    expect(status).toBe("failed");
  });
});

describe("jpeg orientation", () => {
  it.each(["II", "MM"] as const)(
    "keeps only the orientation from %s exif",
    async (order) => {
      const { status, out } = await strip(
        build_photo({ before_scan: exif_segment(6, order) }),
      );

      expect(status).toBe("stripped");
      expect(kept_orientation(out)).toBe(6);
      expect(contains_text(out, "Cam")).toBe(false);
      expect(contains_text(out, "GPS-LOCATION")).toBe(false);
      expect(out.length).toBe(build_photo({}).length + 36);
    },
  );

  it.each([0, 1, 9])("writes no exif for orientation %i", async (value) => {
    const { out } = await strip(
      build_photo({ before_scan: exif_segment(value) }),
    );

    expect(Array.from(out)).toEqual(Array.from(build_photo({})));
  });

  it("gives the same result when run twice", async () => {
    const first = await strip(build_photo({ before_scan: exif_segment(8) }));
    const second = await strip(first.out as Uint8Array);

    expect(kept_orientation(first.out)).toBe(8);
    expect(Array.from(second.out)).toEqual(Array.from(first.out));
  });
});

describe("inline data urls", () => {
  it("returns the cleaned image", async () => {
    const source = build_photo({ before_scan: exif_segment(1) });
    const result = await strip_image_metadata_data_url(
      `data:image/jpeg;base64,${to_base64(source)}`,
    );

    expect(result).toEqual({
      data_url: `data:image/jpeg;base64,${to_base64(build_photo({}))}`,
      stripped: true,
    });
  });

  it("says when the image could not be cleaned", async () => {
    const data_url = `data:image/jpeg;base64,${to_base64(build_photo({ scan: false }))}`;

    expect(await strip_image_metadata_data_url(data_url)).toEqual({
      data_url,
      stripped: false,
    });
  });
});
