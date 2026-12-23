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
import { readFileSync } from "node:fs";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, string>) =>
      params ? `${key}:${params.address}` : key,
  }),
}));

import { AliasDeliveryTag } from "@/components/email/alias_delivery_tag";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("AliasDeliveryTag", () => {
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

  function tag(): HTMLElement {
    return container.querySelector(
      '[data-testid="alias-delivery-tag"]',
    ) as HTMLElement;
  }

  it("shows the alias name as the visible label", () => {
    act(() =>
      root.render(
        <AliasDeliveryTag
          delivery={{ address: "shopping@aster.cx", label: "shopping" }}
        />,
      ),
    );

    expect(tag().textContent).toBe("shopping");
    expect(tag().querySelector("svg")).not.toBeNull();
  });

  it("exposes the full address as title and accessible label", () => {
    act(() =>
      root.render(
        <AliasDeliveryTag
          delivery={{ address: "shopping@aster.cx", label: "shopping" }}
        />,
      ),
    );

    expect(tag().getAttribute("title")).toBe(
      "mail.received_via_alias:shopping@aster.cx",
    );
    expect(tag().getAttribute("aria-label")).toBe(
      "mail.received_via_alias:shopping@aster.cx",
    );
    expect(tag().getAttribute("role")).toBe("img");
  });

  it("truncates a long label and keeps the full value in the title", () => {
    const label = "a".repeat(80);

    act(() =>
      root.render(
        <AliasDeliveryTag
          delivery={{ address: `${label}@my.example`, label }}
        />,
      ),
    );

    const text = tag().querySelector("span") as HTMLElement;

    expect(text.className).toContain("truncate");
    expect(tag().className).toContain("max-w-[10rem]");
    expect(tag().getAttribute("title")).toContain(`${label}@my.example`);
  });

  it("uses the same chip style as labels", () => {
    act(() =>
      root.render(
        <AliasDeliveryTag
          delivery={{ address: "box@aster.cx", label: "box" }}
        />,
      ),
    );

    expect(tag().className).toContain("mail_label_chip");
    expect(tag().className).toContain("bg-blue-100");
    expect(tag().className).not.toContain("border-edge-secondary");
  });

  it("keeps the chip smaller than the sender name line", () => {
    const styles = readFileSync("src/styles/globals.css", "utf8");
    const rule = styles.match(/\n\.mail_label_chip \{([^}]*)\}/)?.[1] ?? "";

    expect(rule).toMatch(/height: 20px;/);
    expect(rule).toMatch(/font-size: 12px;/);
  });

  it("lets the caller narrow the tag", () => {
    act(() =>
      root.render(
        <AliasDeliveryTag
          className="max-w-[7rem]"
          delivery={{ address: "box@aster.cx", label: "box" }}
        />,
      ),
    );

    expect(tag().className).toContain("max-w-[7rem]");
  });

  it("renders several tags side by side", () => {
    act(() =>
      root.render(
        <div>
          <AliasDeliveryTag delivery={{ address: "a@aster.cx", label: "a" }} />
          <AliasDeliveryTag delivery={{ address: "b@aster.cx", label: "b" }} />
        </div>,
      ),
    );

    expect(
      container.querySelectorAll('[data-testid="alias-delivery-tag"]').length,
    ).toBe(2);
  });
});
