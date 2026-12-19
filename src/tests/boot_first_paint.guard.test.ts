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

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  boot_loader_state,
  dismiss_boot_loader,
  hold_boot_loader,
  localize_boot_loader,
  reveal_boot_fallback,
  when_boot_root_has_content,
} from "@/lib/boot_loader";

const root_dir = process.cwd();
const shell_html = readFileSync(join(root_dir, "index.html"), "utf8");
const boot_script = readFileSync(
  join(root_dir, "public", "boot_screen.js"),
  "utf8",
);
const shell = new DOMParser().parseFromString(shell_html, "text/html");
const head_css = shell_html.slice(0, shell_html.indexOf("</head>"));

function css_block(selector: string): string {
  const start = head_css.search(
    new RegExp(`(^|\\s)${selector.replace(/[-#.]/g, "\\$&")}\\s*\\{`),
  );

  if (start < 0) return "";

  return head_css.slice(
    head_css.indexOf("{", start) + 1,
    head_css.indexOf("}", start),
  );
}

function mount_shell(): void {
  document.body.innerHTML = shell.body.innerHTML.replace(
    /<script[\s\S]*?<\/script>/gi,
    "",
  );
}

function start_boot_screen(): void {
  mount_shell();
  new Function(boot_script)();
}

function fail_to_load(tag: "script" | "link" | "img"): void {
  const el = document.createElement(tag);

  if (tag === "link") el.setAttribute("rel", "modulepreload");
  document.body.appendChild(el);
  el.dispatchEvent(new Event("error"));
}

function retry_button(): HTMLButtonElement {
  return document.querySelector<HTMLButtonElement>(".boot_retry")!;
}

async function unmount_shell(): Promise<void> {
  document.body.innerHTML = "";
  await Promise.resolve();
}

describe("first paint of the boot screen", () => {
  it("shows the product lockup above one spinner", () => {
    expect(shell.querySelector("#initial-loader .boot_wordmark")).toBe(null);
    expect(shell_html).not.toContain("text_logo_84");
    expect(
      shell
        .querySelector("#initial-loader .boot_lockup use")
        ?.getAttribute("href"),
    ).toBe("#boot_lockup");
    expect(shell.querySelector("body > .boot_sprite #boot_lockup")).not.toBe(
      null,
    );
    expect(
      shell.querySelectorAll("#initial-loader .boot_spinner circle"),
    ).toHaveLength(1);
  });

  it("waits 300 ms before it shows the spinner and the footer", () => {
    expect(css_block(".boot_center")).toMatch(
      /animation: boot_in 200ms ease-out 300ms both/,
    );
    expect(css_block(".boot_footer")).toMatch(
      /animation: boot_in 200ms ease-out 300ms both/,
    );
  });

  it("draws one accent arc with round caps and no track", () => {
    const arc = css_block(".boot_spinner circle");

    expect(arc).toMatch(/fill: none;/);
    expect(arc).toMatch(/stroke: url\(#boot_arc_fill\) var\(--boot-accent\);/);
    expect(arc).toMatch(/stroke-linecap: round;/);
    expect(arc).toContain("animation: boot_rotate 2000ms linear infinite;");
    expect(arc).toContain("stroke-dasharray: 68 32;");
    expect(head_css).toMatch(
      /boot_sweep 1333ms [^;]+,\s*boot_rotate 2000ms linear infinite;\s*animation-composition: replace, add;/,
    );
    expect(arc).toContain("stroke-width: 3;");
    expect(arc).not.toMatch(/filter:|scale\(/);
    expect(head_css).toContain("stroke-dashoffset: -100;");
    expect(head_css.match(/stroke-dasharray: 12 88;/g)).toHaveLength(2);
    expect(head_css).toContain("stroke-dasharray: 76 24;");
    const circle = shell.querySelector(".boot_spinner circle");

    expect(circle?.getAttribute("pathLength")).toBe("100");
    expect(circle?.getAttribute("cx")).toBe("18");
    expect(circle?.getAttribute("cy")).toBe("18");
    expect(css_block(".boot_spinner")).not.toMatch(/animation:|transform:/);
    expect(head_css).toMatch(
      /@keyframes boot_rotate\s*\{\s*0%\s*\{\s*stroke-dashoffset: 0;\s*\}\s*100%\s*\{\s*stroke-dashoffset: -100;/,
    );
    expect(css_block(".boot_spinner")).toMatch(/width: 36px;/);
    expect(head_css).toMatch(/--boot-accent: var\(--accent-color, #4f84ff\);/);
    expect(head_css).toMatch(/--boot-accent: var\(--accent-color, #1b5cfc\);/);
    expect(shell_html).not.toMatch(/boot_track|--boot-track|boot_bar/);
  });

  it("fills the boot arc with a blue gradient that ends on the accent", () => {
    const stops = Array.from(
      shell.querySelectorAll(
        "#initial-loader .boot_spinner #boot_arc_fill stop",
      ),
    ).map((stop) => stop.getAttribute("class"));

    expect(stops).toEqual(["boot_arc_stop_soft", "boot_arc_stop"]);
    expect(css_block(".boot_arc_stop")).toMatch(
      /stop-color: var\(--boot-accent\);/,
    );
    expect(css_block(".boot_arc_stop_soft")).toMatch(
      /stop-color: color-mix\(in srgb, var\(--boot-accent\) 92%, #b4ccff\);/,
    );
    expect(
      readFileSync(join(root_dir, "src/styles/spinner.css"), "utf8"),
    ).not.toMatch(/gradient|boot_arc_fill/);
  });

  it("uses the arc blue for the retry button and focus rings", () => {
    expect(css_block(".boot_retry")).toMatch(
      /--aster-primary-bottom: var\(--boot-accent\);/,
    );
    expect(head_css).not.toMatch(/#3b82f6/);
    expect(css_block(".boot_spinner svg")).toMatch(/overflow: visible;/);
  });

  it("slows the arc to a plain turn when motion is reduced", () => {
    const reduced = head_css.slice(
      head_css.indexOf("@media (prefers-reduced-motion: reduce)"),
    );

    expect(reduced).toMatch(
      /\.boot_spinner circle \{\s*animation: boot_rotate 3000ms linear infinite !important;/,
    );
    expect(head_css).toMatch(
      /\.reduce-motion \.boot_spinner circle \{\s*animation: boot_rotate 3000ms linear infinite !important;/,
    );
  });

  it("pauses the arc while the tab is hidden", () => {
    expect(head_css).toMatch(
      /\[data-boot-hidden\] \.boot_spinner circle \{\s*animation-play-state: paused !important;/,
    );
  });

  it("links terms and privacy with real addresses", () => {
    const hrefs = [...shell.querySelectorAll(".boot_footer a")].map((a) =>
      a.getAttribute("href"),
    );

    expect(hrefs).toEqual([
      "https://astermail.org/terms",
      "https://astermail.org/privacy",
    ]);
  });

  it("hides the footer inside the native app", () => {
    expect(head_css).toMatch(
      /\[data-boot-shell="native"\] \.boot_footer \{\s*display: none;/,
    );
  });
});

describe("boot screen timers", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    start_boot_screen();
  });

  afterEach(async () => {
    vi.useRealTimers();
    await unmount_shell();
  });

  it("stays calm for the first 8 seconds", () => {
    vi.advanceTimersByTime(7999);

    expect(boot_loader_state()).toBe("");
  });

  it("shows the slow line at 8 seconds", () => {
    vi.advanceTimersByTime(8000);

    expect(boot_loader_state()).toBe("slow");
  });

  it("offers Try again at 20 seconds", () => {
    vi.advanceTimersByTime(20000);

    expect(boot_loader_state()).toBe("stalled");
  });

  it("keeps the failed state when the slow timers fire later", () => {
    reveal_boot_fallback();
    vi.advanceTimersByTime(20000);

    expect(boot_loader_state()).toBe("failed");
  });

  it("stops its timers once the loader is gone", async () => {
    const loader = document.getElementById("initial-loader")!;

    loader.remove();
    await Promise.resolve();
    vi.advanceTimersByTime(20000);

    expect(loader.getAttribute("data-boot-state")).toBe("");
  });
});

describe("boot screen failures", () => {
  beforeEach(() => {
    start_boot_screen();
  });

  afterEach(async () => {
    await unmount_shell();
  });

  it("fails right away when the app script fails to load", () => {
    fail_to_load("script");

    expect(boot_loader_state()).toBe("failed");
  });

  it("fails right away when a module chunk fails to load", () => {
    fail_to_load("link");

    expect(boot_loader_state()).toBe("failed");
  });

  it("fails when the app crashes before it draws anything", () => {
    window.dispatchEvent(
      new ErrorEvent("error", { error: new Error("boot crash") }),
    );

    expect(boot_loader_state()).toBe("failed");
  });

  it("ignores a broken image", () => {
    fail_to_load("img");

    expect(boot_loader_state()).toBe("");
  });

  it("can fail from the app", () => {
    expect(reveal_boot_fallback()).toBe(true);
    expect(boot_loader_state()).toBe("failed");
    expect(
      document.getElementById("initial-loader")!.getAttribute("aria-busy"),
    ).toBe("false");
  });
});

describe("boot screen Try again", () => {
  const original_location = window.location;
  let reload: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    reload = vi.fn();
    Object.defineProperty(window, "location", {
      configurable: true,
      value: { ...original_location, reload },
    });
    window.sessionStorage.clear();
    start_boot_screen();
  });

  afterEach(async () => {
    Object.defineProperty(window, "location", {
      configurable: true,
      value: original_location,
    });
    vi.unstubAllGlobals();
    await unmount_shell();
  });

  it("reloads the page", () => {
    retry_button().click();

    expect(reload).toHaveBeenCalledTimes(1);
    expect(window.sessionStorage.getItem("aster_reload_click_count")).toBe("1");
  });

  it("clears cached files on the third try", async () => {
    const remove = vi.fn(() => Promise.resolve(true));

    vi.stubGlobal("caches", {
      keys: () => Promise.resolve(["app"]),
      delete: remove,
    });
    window.sessionStorage.setItem("aster_reload_click_count", "2");

    retry_button().click();
    await vi.waitFor(() => expect(reload).toHaveBeenCalledTimes(1));

    expect(remove).toHaveBeenCalledWith("app");
    expect(window.sessionStorage.getItem("aster_reload_click_count")).toBe(
      null,
    );
  });
});

describe("boot screen language", () => {
  afterEach(async () => {
    window.localStorage.removeItem("astermail_language");
    await unmount_shell();
  });

  it("uses the saved app language before the app loads", () => {
    window.localStorage.setItem("astermail_language", "de");
    start_boot_screen();

    expect(document.querySelector(".boot_retry")!.textContent).toBe(
      "Erneut versuchen",
    );
    expect(
      document.querySelector(".boot_spinner")!.getAttribute("aria-label"),
    ).toBe("Laden");
    expect(
      document.querySelector(".boot_legal")!.getAttribute("aria-label"),
    ).toBe("Rechtliches");
  });

  it("lays out right to left for Arabic", () => {
    window.localStorage.setItem("astermail_language", "ar");
    start_boot_screen();

    expect(document.getElementById("initial-loader")!.getAttribute("dir")).toBe(
      "rtl",
    );
  });

  it("takes the app's own strings once it loads", () => {
    mount_shell();
    localize_boot_loader({
      loading: "Chargement",
      stuck: "Cela prend plus de temps",
      failed_title: "Impossible de charger Aster Mail",
      failed_text: "Vérifiez votre connexion, puis réessayez.",
      try_again: "Réessayer",
      clear_cache: "Vider le cache",
      privacy: "Confidentialité",
      terms: "Conditions",
      legal: "Mentions légales",
    });

    expect(document.querySelector(".boot_slow")!.textContent).toBe(
      "Cela prend plus de temps",
    );
    expect(document.querySelector(".boot_retry")!.textContent).toBe(
      "Réessayer",
    );
    expect(
      document.querySelector(".boot_legal")!.getAttribute("aria-label"),
    ).toBe("Mentions légales");
  });
});

describe("boot loader dismissal", () => {
  afterEach(async () => {
    await unmount_shell();
  });

  it("keeps one logo through overlapping and remounted loaders", () => {
    vi.useFakeTimers();
    try {
      mount_shell();
      const loader = document.getElementById("initial-loader")!;

      document
        .getElementById("root")!
        .appendChild(document.createElement("div"));
      const first = hold_boot_loader();
      const second = hold_boot_loader();

      dismiss_boot_loader();
      first();
      vi.advanceTimersByTime(250);
      expect(loader.style.opacity).toBe("");
      second();
      vi.advanceTimersByTime(40);
      expect(loader.style.opacity).toBe("0");
      const resume = hold_boot_loader();

      vi.advanceTimersByTime(250);
      expect(loader.isConnected).toBe(true);
      expect(loader.style.opacity).toBe("");
      expect(loader.style.pointerEvents).toBe("");
      resume();
      vi.advanceTimersByTime(250);
      expect(loader.isConnected).toBe(false);
    } finally {
      vi.useRealTimers();
    }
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
    expect(boot_loader_state()).toBe(null);
  });
});
