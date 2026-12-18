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

import {
  replace_cid_reference,
  strip_unresolved_cid_references,
} from "@/lib/cid_resolver";
import { purify_quoted_editor_html } from "@/lib/html_sanitizer_compose";

const CRAFTED = `<img alt="src='cid:x' onerror=alert(1) z='" src="cid:y">`;

function parse_images(html: string): HTMLImageElement[] {
  const template = document.createElement("template");

  template.innerHTML = html;

  return Array.from(template.content.querySelectorAll("img"));
}

function has_event_handler(html: string): boolean {
  const template = document.createElement("template");

  template.innerHTML = html;

  return Array.from(template.content.querySelectorAll("*")).some((element) =>
    element.getAttributeNames().some((name) => name.startsWith("on")),
  );
}

describe("cid rewrite keeps attribute boundaries", () => {
  it("does not turn text inside another attribute into new attributes when stripping", () => {
    for (const pending of [false, true]) {
      const output = strip_unresolved_cid_references(CRAFTED, pending);
      const [image] = parse_images(output);

      expect(has_event_handler(output)).toBe(false);
      expect(image.getAttribute("alt")).toBe(
        "src='cid:x' onerror=alert(1) z='",
      );
      expect(image.getAttribute("src")).toMatch(/^data:image\/gif;base64,/);
      expect(image.hasAttribute("data-cid-pending")).toBe(pending);
    }
  });

  it("does not rewrite cid text inside other attributes when resolving", () => {
    const output = replace_cid_reference(
      CRAFTED,
      "x",
      "data:image/png;base64,AAAA",
    );
    const [image] = parse_images(output);

    expect(has_event_handler(output)).toBe(false);
    expect(image.getAttribute("alt")).toBe("src='cid:x' onerror=alert(1) z='");
    expect(image.getAttribute("src")).toBe("cid:y");
  });

  it("still resolves and strips real image references", () => {
    const html = `<p style="background:url('cid:bg')"><img src="cid:a" srcset="cid:a 1x, cid:b 2x"></p>`;
    const resolved = replace_cid_reference(html, "a", "data:image/png;base64,QQ==");
    const [image] = parse_images(resolved);

    expect(image.getAttribute("src")).toBe("data:image/png;base64,QQ==");
    expect(image.getAttribute("srcset")).toBe(
      "data:image/png;base64,QQ== 1x, cid:b 2x",
    );

    const stripped = strip_unresolved_cid_references(resolved);

    expect(stripped).not.toContain("cid:");
  });

  it("removes event handlers from quoted html before it reaches the editor", () => {
    const cleaned = purify_quoted_editor_html(
      `<style>p{color:red}</style><p data-cid-pending="1">hi</p><img src="data:image/png;base64,QQ==" onerror="alert(1)">`,
    );

    expect(has_event_handler(cleaned)).toBe(false);
    expect(cleaned).toContain("<style>");
    expect(cleaned).toContain('data-cid-pending="1"');
    expect(cleaned).toContain("data:image/png;base64,QQ==");
  });

  it("keeps the body element of a full document", () => {
    const html = `<html><head><style>p{background:url(cid:bg)}</style></head><body background="cid:bg"><p>hi</p></body></html>`;
    const output = strip_unresolved_cid_references(html, true);

    expect(output).toContain("<body");
    expect(output).toContain('data-cid-pending="1"');
    expect(output).not.toContain("cid:");
  });
});
