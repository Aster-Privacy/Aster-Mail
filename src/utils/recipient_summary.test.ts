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

import { build_recipient_summary_labels } from "./recipient_summary";

const own = new Set(["me@astermail.org", "alias@aster.cx"]);
const is_own = (email: string): boolean => own.has(email.toLowerCase());

describe("build_recipient_summary_labels", () => {
  it("lists every To and Cc recipient", () => {
    const labels = build_recipient_summary_labels(
      [
        { name: "", email: "me@astermail.org" },
        { name: "Bea", email: "bea@example.com" },
      ],
      [
        { name: "Cal", email: "cal@example.com" },
        { name: "", email: "dee@example.net" },
      ],
      is_own,
      "me",
    );

    expect(labels).toEqual(["me", "Bea", "Cal", "dee"]);
  });

  it("keeps Cc recipients when you are the only To recipient", () => {
    const labels = build_recipient_summary_labels(
      [{ name: "", email: "me@astermail.org" }],
      [
        { name: "Bea", email: "bea@example.com" },
        { name: "Cal", email: "cal@example.com" },
      ],
      is_own,
      "me",
    );

    expect(labels).toEqual(["me", "Bea", "Cal"]);
  });

  it("collapses duplicates and own aliases", () => {
    const labels = build_recipient_summary_labels(
      [
        { name: "", email: "ME@astermail.org" },
        { name: "Bea", email: "bea@example.com" },
      ],
      [
        { name: "", email: "alias@aster.cx" },
        { name: "Bea again", email: "BEA@example.com" },
        { name: "Cal", email: "cal@example.com" },
      ],
      is_own,
      "me",
    );

    expect(labels).toEqual(["me", "Bea", "Cal"]);
  });

  it("returns an empty list without recipients", () => {
    expect(build_recipient_summary_labels(undefined, [], is_own, "me")).toEqual(
      [],
    );
  });
});
