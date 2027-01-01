//
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown_menu";

const host = document.createElement("div");
const root = createRoot(host);

afterEach(() => act(() => root.render(null)));

describe("long menus", () => {
  it("scrolls inside the frame so all four corners stay round", async () => {
    document.body.append(host);
    await act(async () => {
      root.render(
        <DropdownMenu open>
          <DropdownMenuTrigger>open</DropdownMenuTrigger>
          <DropdownMenuContent className="max-h-60 overflow-y-auto">
            <DropdownMenuItem>first</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>,
      );
    });

    const menu = document.querySelector('[role="menu"]')!;
    const scroll = menu.querySelector("[data-menu-scroll]")!;

    expect(menu.classList.contains("overflow-hidden")).toBe(true);
    expect(menu.classList.contains("overflow-y-auto")).toBe(false);
    expect(menu.classList.contains("max-h-60")).toBe(true);
    expect(scroll.classList.contains("overflow-y-auto")).toBe(true);
    expect(scroll.className).toContain(
      "mx-[calc(var(--aster-floating-pad)*-1)]",
    );
    expect(scroll.className).toContain("px-[var(--aster-floating-pad)]");
    expect(scroll.querySelector('[role="menuitem"]')).not.toBeNull();
  });
});
