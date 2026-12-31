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
import DOMPurify from "dompurify";
import { afterEach, describe, expect, it, vi } from "vitest";

import { lift_data_images, MIN_LIFTED_PAYLOAD_LENGTH } from "./data_image_lift";
import { sanitize_html } from "./html_sanitizer";
import { strip_unresolved_cid_references } from "./cid_resolver";

const BIG = "iVBORw0KGgo" + "Ab+/9".repeat(40_000) + "==";
const SMALL = "iVBORw0KGgoAAAA=";
const PROXY = "https://proxy.example/api/images/v1/proxy";

function body(payload: string): string {
  return [
    "<p>hello</p>",
    `<img src="data:image/png;base64,${payload}" alt="photo">`,
    `<div style="background-image:url(data:image/jpeg;base64,${payload})">x</div>`,
    `<img src="https://remote.example/a.png" alt="remote">`,
    `<img src="https://tracker.example/o.gif" width="1" height="1">`,
    `<img src="data:image/svg+xml;base64,${payload}">`,
    `<img src="data:text/html;base64,${payload}">`,
    `<a href="data:text/html;base64,${payload}">link</a>`,
    `<img src="data:image/png;base64,${payload}" onerror="alert(1)">`,
  ].join("");
}

afterEach(() => vi.restoreAllMocks());

describe("lift_data_images", () => {
  it("restores exactly what it lifted", () => {
    const html = body(BIG);
    const lifted = lift_data_images(html);

    expect(lifted.html.length).toBeLessThan(html.length);
    expect(lifted.restore(lifted.html)).toBe(html);
  });

  it("leaves svg and non-image data in place for the sanitizer to judge", () => {
    const hostile = `<img src="data:image/svg+xml;base64,${BIG}"><a href="data:text/html;base64,${BIG}">x</a>`;

    expect(lift_data_images(hostile).html).toBe(hostile);
  });

  it("never fills a placeholder written by the sender", () => {
    const forged = `asterimg${"0".repeat(32)}n0n`;
    const earlier = lift_data_images(body(BIG)).html.match(
      /asterimg[0-9a-f]{32}n0n/,
    )![0];
    const html = `<img src="data:image/png;base64,${BIG}"><p>${forged} ${earlier}</p>`;
    const lifted = lift_data_images(html);

    expect(lifted.restore(lifted.html)).toBe(html);
    expect(sanitize_html(html).html).toContain(`${forged} ${earlier}`);
  });

  it("ignores payloads below the threshold", () => {
    const html = `<img src="data:image/png;base64,${"A".repeat(MIN_LIFTED_PAYLOAD_LENGTH - 1)}">`;

    expect(lift_data_images(html).html).toBe(html);
  });
});

describe("markup that could hide behind a payload", () => {
  it.each([
    `/* " */;background:url(https://evil.example/p.gif);/*"*/`,
    `/\\2a  " */;background:url(https://evil.example/p.gif)`,
    `&#42; " */;background:url(https://evil.example/p.gif)`,
  ])("is never lifted when followed by %s", (tail) => {
    const payload = `iVBORw0KGgo${"Ab+/9".repeat(4_000)}/`;
    const html = `<div style='--p: data:image/png;base64,${payload}${tail}'>x</div>`;
    const short = html.replace(payload, "iVBORw0KGgo/");
    const options = { external_content_mode: "never" as const };
    const large = sanitize_html(html, options);
    const small = sanitize_html(short, options);

    expect(large.html.split(payload.slice(0, -1)).join("iVBORw0KGgo")).toBe(
      small.html,
    );
    expect(large.external_content).toEqual(small.external_content);
  });

  const PROXIED =
    "https://app.astermail.org/api/images/v1/proxy?url=https%3A%2F%2Fevil.example%2Fopen";
  const JOINED = `iVBORw0KGgo${"Ab+/9".repeat(4_000)}/`;
  const DECLARATIONS = `color:red; data:image/png;base64,${JOINED} <![endif]-->* " */;background:url(${PROXIED});c:"`;

  it.each([
    ["a style element", `<style>p{${DECLARATIONS}}</style><p>x</p>`],
    ["a style attribute", `<p style='${DECLARATIONS}'>x</p>`],
  ])(
    "stays blocked when a removed marker joins the payload to what follows in %s",
    (_name, html) => {
      for (const sandbox_mode of [true, false]) {
        const result = sanitize_html(html, {
          external_content_mode: "never",
          sandbox_mode,
        });

        expect(result.html).not.toContain("evil.example");
      }
    },
  );

  it("keeps the ends of a payload where the text passes can see them", () => {
    const { html } = lift_data_images(
      `<img src="data:image/png;base64,${JOINED}">`,
    );

    expect(html).toContain(JOINED.slice(0, 16));
    expect(html).toContain(`${JOINED.slice(-16)}"`);
    expect(html.length).toBeLessThan(200);
  });

  it("lifts a payload of many megabytes", () => {
    const payload = "iVBO".repeat(3_300_000);
    const html = `<img src="data:image/png;base64,${payload}">`;
    const lifted = lift_data_images(html);

    expect(lifted.html.length).toBeLessThan(200);
    expect(lifted.restore(lifted.html) === html).toBe(true);
  });

  it("leaves a payload inside a remote address alone", () => {
    const html = `<img src="https://t.example/?d=data:image/png;base64,${BIG}">`;

    expect(lift_data_images(html).html).toBe(html);
  });
});

describe("processing a message with large embedded images", () => {
  it.each(["always", "never"] as const)(
    "gives the same result and report as before when remote content is %s",
    (external_content_mode) => {
      const options = { external_content_mode, image_proxy_url: PROXY };
      const large = sanitize_html(body(BIG), options);
      const small = sanitize_html(body(SMALL), options);

      expect(large.html.split(BIG).join(SMALL)).toBe(small.html);
      expect(large.external_content).toEqual(small.external_content);
      expect(large.html).toContain(BIG);
      expect(large.html).not.toContain("onerror");
      expect(large.html).not.toContain("data:text/html");
      expect(large.html).not.toContain("asterimg");
    },
  );

  it("does not hand the image bytes to the sanitizer", () => {
    const spy = vi.spyOn(DOMPurify, "sanitize");
    const result = sanitize_html(`<img src="data:image/png;base64,${BIG}">`);
    const longest = Math.max(
      ...spy.mock.calls.map((call) => String(call[0]).length),
    );

    expect(longest).toBeLessThan(1000);
    expect(result.html).toContain(BIG);
  });

  it("does not parse the image bytes while hiding pending inline images", () => {
    const spy = vi.spyOn(DOMParser.prototype, "parseFromString");
    const html = `<html><body><img src="data:image/png;base64,${BIG}"><img src="cid:later"></body></html>`;
    const result = strip_unresolved_cid_references(html, true);

    expect(
      Math.max(...spy.mock.calls.map((call) => call[0].length)),
    ).toBeLessThan(1000);
    expect(result).toContain(BIG);
    expect(result).not.toContain("cid:later");
  });
});
