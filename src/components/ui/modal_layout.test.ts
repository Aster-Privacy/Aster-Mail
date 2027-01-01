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

const SOURCES = import.meta.glob(["../**/*.tsx", "!../**/*.test.tsx"], {
  eager: true,
  import: "default",
  query: "?raw",
}) as Record<string, string>;

const FORM_HEADERS = new Set(["../contacts/contact_form.tsx"]);

const PICTURE_HEADERS = new Set([
  "../upgrade/offer_modal.tsx",
  "../upgrade/special_offer_modal.tsx",
]);

describe("pop-up layout", () => {
  it("keeps every pop-up title and text aligned to the start", () => {
    const centered = Object.entries(SOURCES).flatMap(([path, source]) =>
      FORM_HEADERS.has(path)
        ? []
        : [
            ...source.matchAll(
              /<Modal(?:Header|Title|Description)\b[^>]*(?:text-center|items-center)/g,
            ),
          ].map((match) => `${path}: ${match[0].replace(/\s+/g, " ")}`),
    );

    expect(centered).toEqual([]);
  });

  it("gives every pop-up the shared header", () => {
    const without_header = Object.entries(SOURCES)
      .filter(
        ([path, source]) =>
          !PICTURE_HEADERS.has(path) &&
          /<Modal\s/.test(source) &&
          /from "@\/components\/ui\/modal"/.test(source) &&
          !/<ModalHeader\b/.test(source),
      )
      .map(([path]) => path);

    expect(without_header).toEqual([]);
  });
});
