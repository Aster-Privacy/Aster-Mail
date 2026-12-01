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
import { describe, it, expect, beforeEach } from "vitest";

import {
  begin_bulk_mutation_hold,
  clear_own_mail_mutations,
  defer_during_bulk_mutation,
} from "@/services/own_mail_mutations";

describe("bulk mutation hold", () => {
  beforeEach(() => {
    clear_own_mail_mutations();
  });

  it("does not defer when no hold is active", () => {
    expect(defer_during_bulk_mutation()).toBe(false);
  });

  it("defers echoes while held and asks for one refresh on release", () => {
    const release = begin_bulk_mutation_hold();

    expect(defer_during_bulk_mutation()).toBe(true);
    expect(defer_during_bulk_mutation()).toBe(true);
    expect(release()).toBe(true);
    expect(defer_during_bulk_mutation()).toBe(false);
  });

  it("requests no refresh when nothing was deferred", () => {
    const release = begin_bulk_mutation_hold();

    expect(release()).toBe(false);
  });

  it("waits for the last overlapping hold before refreshing", () => {
    const first = begin_bulk_mutation_hold();
    const second = begin_bulk_mutation_hold();

    defer_during_bulk_mutation();

    expect(first()).toBe(false);
    expect(second()).toBe(true);
  });

  it("ignores a repeated release", () => {
    const release = begin_bulk_mutation_hold();

    defer_during_bulk_mutation();
    expect(release()).toBe(true);
    expect(release()).toBe(false);
  });
});
