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

import { create_detail_action_gate } from "@/lib/detail_action_gate";

function gate_at(start: number) {
  let now = start;
  const gate = create_detail_action_gate(700, () => now);

  return {
    gate,
    advance: (ms: number) => {
      now += ms;
    },
  };
}

describe("create_detail_action_gate", () => {
  it("runs the first action", () => {
    const { gate } = gate_at(1_000);

    expect(gate.try_begin()).toBe(true);
  });

  it("ignores a repeat press inside the cooldown", () => {
    const { gate, advance } = gate_at(1_000);

    expect(gate.try_begin()).toBe(true);
    advance(80);
    expect(gate.try_begin()).toBe(false);
    advance(500);
    expect(gate.try_begin()).toBe(false);
  });

  it("runs again once the cooldown has passed", () => {
    const { gate, advance } = gate_at(1_000);

    expect(gate.try_begin()).toBe(true);
    advance(700);
    expect(gate.try_begin()).toBe(true);
  });

  it("does not extend the cooldown for ignored presses", () => {
    const { gate, advance } = gate_at(1_000);

    expect(gate.try_begin()).toBe(true);
    advance(650);
    expect(gate.try_begin()).toBe(false);
    advance(50);
    expect(gate.try_begin()).toBe(true);
  });
});
