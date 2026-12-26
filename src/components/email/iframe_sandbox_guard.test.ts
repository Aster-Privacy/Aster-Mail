import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

import { describe, it, expect } from "vitest";

const here = dirname(fileURLToPath(import.meta.url));
const renderer_source = readFileSync(
  resolve(here, "sandboxed_email_renderer/renderer.tsx"),
  "utf8",
);
const secure_view_source = readFileSync(
  resolve(here, "../../pages/secure_view.tsx"),
  "utf8",
);

function sandbox_values(source: string): string[] {
  return source.match(/sandbox="([^"]*)"/g) ?? [];
}

describe("email iframe sandbox safety invariants", () => {
  it("main renderer never combines allow-scripts with allow-same-origin", () => {
    const values = sandbox_values(renderer_source);

    expect(values.length).toBeGreaterThan(0);
    for (const value of values) {
      const has_scripts = value.includes("allow-scripts");
      const has_same_origin = value.includes("allow-same-origin");

      expect(has_scripts && has_same_origin).toBe(false);
    }
  });

  it("main renderer disables scripts in the email frame via CSP", () => {
    expect(renderer_source.includes("script-src 'none'")).toBe(true);
  });

  it("secure view cannot open windows or move the page from the frame", () => {
    const values = sandbox_values(secure_view_source);

    expect(values.length).toBeGreaterThan(0);
    for (const value of values) {
      expect(value.includes("allow-popups")).toBe(false);
      expect(value.includes("allow-top-navigation")).toBe(false);
      expect(value.includes("allow-forms")).toBe(false);
    }
  });

  it("secure view disables scripts in the email frame via CSP", () => {
    const script_directives =
      secure_view_source.match(/script-src[^;"`]*/g) ?? [];

    expect(script_directives).toEqual(["script-src 'none'"]);
    expect(secure_view_source.includes("<script")).toBe(false);
  });

  it("main renderer disables DNS prefetch of anchor hosts in the email frame", () => {
    expect(
      /http-equiv="x-dns-prefetch-control"\s+content="off"/i.test(
        renderer_source,
      ),
    ).toBe(true);
  });

  it("secure view disables DNS prefetch of anchor hosts in the email frame", () => {
    expect(
      /http-equiv="x-dns-prefetch-control"\s+content="off"/i.test(
        secure_view_source,
      ),
    ).toBe(true);
  });

  it("app document disables DNS prefetch for shadow-root previews and print", () => {
    const index_source = readFileSync(
      resolve(here, "../../../index.html"),
      "utf8",
    );

    expect(
      /http-equiv="x-dns-prefetch-control"\s+content="off"/i.test(index_source),
    ).toBe(true);
  });
});
