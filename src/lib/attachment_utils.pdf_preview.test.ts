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

import { is_previewable_pdf } from "./attachment_utils";

describe("is_previewable_pdf", () => {
  it("accepts the PDF content type", () => {
    expect(is_previewable_pdf("application/pdf", "invoice.pdf")).toBe(true);
    expect(is_previewable_pdf("Application/PDF", "invoice.pdf")).toBe(true);
  });

  it("accepts a generic binary type when the filename ends in .pdf", () => {
    expect(is_previewable_pdf("application/octet-stream", "invoice.pdf")).toBe(
      true,
    );
    expect(is_previewable_pdf("application/octet-stream", "INVOICE.PDF")).toBe(
      true,
    );
    expect(is_previewable_pdf("", "invoice.Pdf")).toBe(true);
  });

  it("rejects a generic binary type without a .pdf filename", () => {
    expect(is_previewable_pdf("application/octet-stream", "archive.bin")).toBe(
      false,
    );
    expect(
      is_previewable_pdf("application/octet-stream", "invoice.pdf.exe"),
    ).toBe(false);
    expect(is_previewable_pdf("application/octet-stream", ".pdf")).toBe(false);
    expect(is_previewable_pdf("application/octet-stream", "")).toBe(false);
  });

  it("does not let the filename override a declared non-PDF type", () => {
    expect(is_previewable_pdf("text/html", "invoice.pdf")).toBe(false);
    expect(is_previewable_pdf("image/svg+xml", "invoice.pdf")).toBe(false);
  });

  it("handles a missing content type or filename", () => {
    expect(is_previewable_pdf(undefined, undefined)).toBe(false);
    expect(is_previewable_pdf(undefined, "invoice.pdf")).toBe(true);
    expect(is_previewable_pdf("application/pdf", undefined)).toBe(true);
  });
});
