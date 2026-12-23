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
// GNU Affero General Public License for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/components/ui/dropdown_menu", () => {
  const Pass = ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  );

  return {
    DropdownMenu: Pass,
    DropdownMenuTrigger: Pass,
    DropdownMenuContent: Pass,
    DropdownMenuLabel: Pass,
    DropdownMenuSeparator: () => null,
    DropdownMenuItem: ({ children }: { children: React.ReactNode }) => (
      <button data-menu-item="" type="button">
        {children}
      </button>
    ),
  };
});

vi.mock("@/components/ui/popover", () => {
  const Pass = ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  );

  return { Popover: Pass, PopoverTrigger: Pass, PopoverContent: Pass };
});

import { AddConditionChip } from "@/components/mail_rules/add_condition_chip";
import { AddActionChip } from "@/components/mail_rules/add_action_chip";
import { ConditionChip } from "@/components/mail_rules/condition_chip";
import { ChipLayoutContext } from "@/components/mail_rules/chip_pill";

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

function render_rows() {
  act(() => {
    root.render(
      <ChipLayoutContext.Provider value="row">
        <div data-group="conditions">
          <AddConditionChip on_pick={() => {}} />
        </div>
        <div data-group="actions">
          <AddActionChip
            options={[{ type: "star", label_key: "mail_rules.action_star" }]}
            on_pick={() => {}}
          />
        </div>
      </ChipLayoutContext.Provider>,
    );
  });
}

function add_trigger(group: string): HTMLButtonElement | null {
  return container.querySelector<HTMLButtonElement>(
    `[data-group="${group}"] [data-add-row] [data-add-trigger]`,
  );
}

describe("add condition and add action rows", () => {
  it("keeps the hover surface inside an inset slot with a rounded control", () => {
    render_rows();

    for (const group of ["conditions", "actions"]) {
      const trigger = add_trigger(group);

      expect(trigger).not.toBeNull();
      expect(trigger!.className).toContain(
        "rounded-[var(--aster-radius-control)]",
      );
      expect(trigger!.className).toContain("focus-visible:ring-2");
      expect(trigger!.closest("[data-add-row]")!.className).toContain("pt-1");
    }
  });

  it("styles both add rows the same way", () => {
    render_rows();

    const condition_trigger = add_trigger("conditions");
    const action_trigger = add_trigger("actions");

    expect(condition_trigger).not.toBeNull();
    expect(action_trigger).not.toBeNull();
    expect(condition_trigger!.className).toBe(action_trigger!.className);
    expect(condition_trigger!.closest("[data-add-row]")!.className).toBe(
      action_trigger!.closest("[data-add-row]")!.className,
    );
  });
});

describe("condition labels in a row", () => {
  it("shows the field, the operator, and an empty value in full", () => {
    act(() => {
      root.render(
        <ChipLayoutContext.Provider value="row">
          <ConditionChip
            condition={{
              type: "from",
              operator: "does_not_match_domain",
              value: "",
            }}
            on_change={() => {}}
            on_remove={() => {}}
          />
        </ChipLayoutContext.Provider>,
      );
    });
    const segments = Array.from(
      container.querySelectorAll("button[data-chip-segment]"),
    );

    expect(segments).toHaveLength(3);
    for (const segment of segments) {
      expect(segment.querySelector(".truncate")).toBeNull();
    }
  });
});
