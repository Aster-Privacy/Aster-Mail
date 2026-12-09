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
import { join } from "node:path";

import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import {
  localize_boot_loader,
  reveal_boot_fallback,
  when_boot_root_has_content,
} from "@/lib/boot_loader";

const root_dir = process.cwd();
const shell_html = readFileSync(join(root_dir, "index.html"), "utf8");
const fallback_script = readFileSync(
  join(root_dir, "public", "initial_loader_fallback.js"),
  "utf8",
);
const shell = new DOMParser().parseFromString(shell_html, "text/html");

function css_block(selector: string): string {
  const head = shell_html.slice(0, shell_html.indexOf("</head>"));
  const start = head.search(
    new RegExp(`(^|\\s)${selector.replace(/[-#.]/g, "\\$&")}\\s*\\{`),
  );

  if (start < 0) return "";

  return head.slice(head.indexOf("{", start) + 1, head.indexOf("}", start));
}

function mount_shell(): void {
  document.body.innerHTML = shell.body.innerHTML.replace(
    /<script[\s\S]*?<\/script>/gi,
    "",
  );
}

function fallback_visible(): boolean {
  return !!document
    .getElementById("initial-loader-fallback")
    ?.classList.contains("visible");
}

function fail_to_load(tag: "script" | "link" | "img"): void {
  const el = document.createElement(tag);

  if (tag === "link") el.setAttribute("rel", "modulepreload");
  document.body.appendChild(el);
  el.dispatchEvent(new Event("error"));
}

describe("first paint of the desktop window", () => {
  it("draws the logo and spinner on the first frame", () => {
    const content = css_block("#initial-loader-content");

    expect(content).toContain("display: flex");
    expect(content).not.toMatch(/animation|opacity/);
  });
});

describe("boot retry screen", () => {
  beforeAll(() => {
    mount_shell();
    new Function(fallback_script)();
  });

  afterEach(() => {
    document
      .getElementById("initial-loader-fallback")
      ?.classList.remove("visible");
    document.getElementById("root")!.innerHTML = "";
  });

  it("offers reload right away when the app script fails to load", () => {
    fail_to_load("script");

    expect(fallback_visible()).toBe(true);
  });

  it("offers reload right away when a module chunk fails to load", () => {
    fail_to_load("link");

    expect(fallback_visible()).toBe(true);
  });

  it("offers reload when the app crashes before it draws anything", () => {
    window.dispatchEvent(
      new ErrorEvent("error", { error: new Error("boot crash") }),
    );

    expect(fallback_visible()).toBe(true);
  });

  it("ignores a broken image", () => {
    fail_to_load("img");

    expect(fallback_visible()).toBe(false);
  });

  it("can show the retry buttons from the app", () => {
    expect(reveal_boot_fallback()).toBe(true);
    expect(fallback_visible()).toBe(true);
  });
});

describe("boot loader dismissal", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("keeps the loader while the app has drawn nothing", async () => {
    mount_shell();
    let dismissed = 0;

    when_boot_root_has_content(() => {
      dismissed += 1;
    });
    await Promise.resolve();

    expect(dismissed).toBe(0);

    document.getElementById("root")!.appendChild(document.createElement("div"));
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(dismissed).toBe(1);
  });

  it("dismisses at once when the app has already drawn", () => {
    mount_shell();
    document.getElementById("root")!.appendChild(document.createElement("div"));
    let dismissed = 0;

    when_boot_root_has_content(() => {
      dismissed += 1;
    });

    expect(dismissed).toBe(1);
  });

  it("shows the loader text in the app language", () => {
    mount_shell();
    localize_boot_loader({
      loading: "Chargement",
      stuck: "Cela prend plus de temps",
      reload: "Recharger",
      clear_cache: "Vider le cache",
    });

    expect(
      document.getElementById("initial-loader-text")!.textContent!.trim(),
    ).toBe("Chargement...");
    expect(
      document.getElementById("initial-loader-fallback-text")!.textContent,
    ).toBe("Cela prend plus de temps");
    expect(document.getElementById("initial-loader-reload")!.textContent).toBe(
      "Recharger",
    );
    expect(
      document.getElementById("initial-loader-hard-reset")!.textContent,
    ).toBe("Vider le cache");
  });
});

describe("boot loader without a document", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("does nothing when the document is gone", () => {
    vi.stubGlobal("document", undefined);
    let dismissed = 0;

    expect(() =>
      when_boot_root_has_content(() => {
        dismissed += 1;
      }),
    ).not.toThrow();
    expect(dismissed).toBe(1);
    expect(reveal_boot_fallback()).toBe(false);
    expect(() =>
      localize_boot_loader({
        loading: "a",
        stuck: "b",
        reload: "c",
        clear_cache: "d",
      }),
    ).not.toThrow();
  });
});
