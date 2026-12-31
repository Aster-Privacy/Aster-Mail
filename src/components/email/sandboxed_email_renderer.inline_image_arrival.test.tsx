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
// @vitest-environment jsdom
import { describe, it, expect, vi } from "vitest";
import { act } from "react";
import { createRoot } from "react-dom/client";

vi.mock("@/contexts/theme_context", () => ({
  useTheme: () => ({ theme: "dark" }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: {
      font_size_scale: 14,
      email_font_choice: "match_app",
      font_choice: "default",
      dyslexia_font: false,
      link_underlines: false,
      accent_color: "#2563eb",
      accent_color_hover: "#1d4ed8",
    },
  }),
  FONT_SIZE_DEFAULT: 14,
  normalize_font_size_scale: (value: number) => value,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/services/routing/connection_store", async (import_original) => {
  const actual =
    await import_original<
      typeof import("@/services/routing/connection_store")
    >();

  actual.connection_store.get_method = () => "direct";

  return actual;
});

vi.mock("@/services/lockdown_store", async (import_original) => ({
  ...(await import_original<typeof import("@/services/lockdown_store")>()),
  is_any_lockdown_active: () => false,
}));

const pending: ((value: unknown) => void)[] = [];
const requested: string[] = [];

vi.mock("@/lib/cid_resolver", async (import_original) => ({
  ...(await import_original<typeof import("@/lib/cid_resolver")>()),
  resolve_cid_references: (html: string) => {
    requested.push(html);

    return new Promise((resolve) => pending.push(resolve));
  },
  revoke_cid_blob_urls: vi.fn(),
}));

vi.mock("@/components/email/reveal_on_fonts_ready", () => ({
  reveal_on_fonts_ready: (_doc: unknown, reveal: () => void) => {
    reveal?.();

    return () => {};
  },
}));

const { sanitize_html } = await import("@/lib/html_sanitizer");
const { SandboxedEmailRenderer } =
  await import("@/components/email/sandboxed_email_renderer");

const HTML =
  '<p>TEXT</p><img src="cid:photo@x" width="600" height="400" alt="photo">';

const wait = (ms: number) =>
  act(() => new Promise<void>((resolve) => setTimeout(resolve, ms)));

describe("an inline image that arrives after the text", () => {
  it("fills into the loaded frame without reloading or hiding it", async () => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    const container = document.createElement("div");

    document.body.appendChild(container);
    const root = createRoot(container);

    act(() => {
      root.render(
        <SandboxedEmailRenderer email_id="msg-1" sanitized_html={HTML} />,
      );
    });

    const frame = container.querySelector("iframe")!;
    const source = frame.getAttribute("srcdoc")!;
    const doc = frame.contentDocument!;

    Object.defineProperty(
      (frame.contentWindow as unknown as typeof globalThis).HTMLElement
        .prototype,
      "getBoundingClientRect",
      { value: () => ({ bottom: 400 }) },
    );

    doc.open();
    doc.write(source);
    doc.close();
    act(() => {
      frame.dispatchEvent(new Event("load"));
    });
    await wait(120);

    const image = doc.querySelector("img")!;

    expect(image.getAttribute("src")).toMatch(/^data:image\/gif/);
    expect(doc.body.textContent).toContain("TEXT");
    expect(frame.style.opacity).toBe("1");

    await act(async () => {
      for (const resolve of pending) {
        resolve({
          html: HTML.replace("cid:photo@x", "blob:resolved-photo"),
          blob_urls: ["blob:resolved-photo"],
          unresolved: 0,
        });
      }
    });

    expect(container.querySelector("iframe")).toBe(frame);
    expect(frame.getAttribute("srcdoc")).toBe(source);
    expect(frame.style.opacity).toBe("1");
    expect(image.getAttribute("src")).toBe("blob:resolved-photo");
    expect(image.getAttribute("width")).toBe("600");
    expect(image.hasAttribute("data-cid-pending")).toBe(false);

    act(() => root.unmount());
    container.remove();
  });
});

const PAYLOAD = `iVBORw0KGgo${"Ab+/9".repeat(4_000)}`;
const REMOTE = "https://remote.example";

const HOSTILE = [
  "<p>TEXT</p>",
  `<style>p { background-image: url(${REMOTE}/sheet.png) }</style>`,
  `<img src="${REMOTE}/plain.png">`,
  `<img srcset="${REMOTE}/one.png 1x, ${REMOTE}/two.png 2x">`,
  `<div style="background-image:url(${REMOTE}/css.png)">x</div>`,
  `<table><tbody><tr><td background="${REMOTE}/cell.png">x</td></tr></tbody></table>`,
  `<img src="cid:late@x" width="600" height="400">`,
  `<img src="cid:late@x" srcset="cid:late@x 1x, ${REMOTE}/mixed.png 2x">`,
  `<div style="background:url(cid:late@x), url(${REMOTE}/under.png)">x</div>`,
  `<img src="data:image/png;base64,${PAYLOAD}">`,
  `<div style='--p: data:image/png;base64,${PAYLOAD}/* " */;background:url(${REMOTE}/comment.png);/*"*/'>x</div>`,
].join("");

function remote_requests(root: Document): string[] {
  const found: string[] = [];

  for (const element of Array.from(root.querySelectorAll("*"))) {
    for (const name of ["src", "srcset", "background", "poster", "style"]) {
      const value = element.getAttribute(name);

      if (!value) continue;
      const fetched =
        name === "style"
          ? (value.match(/url\([^)]*\)/gi) ?? []).join(" ")
          : value;

      if (fetched.includes("remote.example")) found.push(`${name}: ${fetched}`);
    }
    if (element.localName === "style") {
      found.push(
        ...((element.textContent ?? "").match(
          /url\([^)]*remote\.example[^)]*\)/gi,
        ) ?? []),
      );
    }
  }

  return found;
}

describe("blocked remote content around a late inline image", () => {
  it.each(["never", "ask"] as const)(
    "never reaches the frame in %s mode, before or after the image arrives",
    async (mode) => {
      pending.length = 0;
      requested.length = 0;
      vi.stubGlobal(
        "ResizeObserver",
        class {
          observe() {}
          unobserve() {}
          disconnect() {}
        },
      );
      const { html } = sanitize_html(HOSTILE, {
        external_content_mode: mode,
        content_blocking: {
          block_remote_images: true,
          block_remote_fonts: true,
          block_remote_css: true,
          block_tracking_pixels: true,
        },
      });
      const container = document.createElement("div");

      document.body.appendChild(container);
      const root = createRoot(container);

      act(() => {
        root.render(
          <SandboxedEmailRenderer email_id="msg-2" sanitized_html={html} />,
        );
      });

      const frame = container.querySelector("iframe")!;
      const doc = frame.contentDocument!;
      const parsed = () =>
        new DOMParser().parseFromString(
          frame.getAttribute("srcdoc")!,
          "text/html",
        );

      doc.open();
      doc.write(frame.getAttribute("srcdoc")!);
      doc.close();
      await wait(120);

      expect(remote_requests(parsed())).toEqual([]);
      expect(remote_requests(doc)).toEqual([]);

      await act(async () => {
        pending.forEach((resolve, index) =>
          resolve({
            html: requested[index].replace(/cid:late@x/g, "blob:late"),
            blob_urls: ["blob:late"],
            unresolved: 0,
          }),
        );
      });
      await wait(120);

      expect(container.innerHTML).toContain("blob:late");
      expect(remote_requests(parsed())).toEqual([]);
      expect(remote_requests(frame.contentDocument!)).toEqual([]);

      act(() => root.unmount());
      container.remove();
    },
  );
});
