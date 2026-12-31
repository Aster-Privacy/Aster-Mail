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
import { describe, expect, it } from "vitest";

import {
  apply_cid_image_patch,
  mark_cid_slots,
  plan_cid_image_patch,
} from "./cid_image_patch";

const SLOT = "data-aster-slot-0123456789abcdef";
const SHOWN = '<p>hi <a href="https://a.example/">a</a></p><img src="cid:one">';

describe("plan_cid_image_patch", () => {
  it("swaps only the inline image address", () => {
    const resolved = SHOWN.replace("cid:one", "blob:one");
    const plan = plan_cid_image_patch(SHOWN, resolved, SLOT)!;
    const doc = new DOMParser().parseFromString(
      mark_cid_slots(SHOWN, SLOT),
      "text/html",
    );

    apply_cid_image_patch(doc, plan, () => {});

    expect(doc.querySelector("img")!.getAttribute("src")).toBe("blob:one");
  });

  it.each([
    ["changed text", SHOWN.replace("hi", "bye")],
    ["a changed link", SHOWN.replace("a.example", "b.example")],
    ["an added handler", SHOWN.replace("<img ", '<img onerror="x()" ')],
    ["an added element", `${SHOWN}<img src="https://t.example/p.gif">`],
  ])("reloads the document for %s", (_name, resolved) => {
    expect(
      plan_cid_image_patch(
        SHOWN,
        resolved.replace("cid:one", "blob:one"),
        SLOT,
      ),
    ).toBeNull();
  });

  it.each([
    "https://t.example/p.gif",
    "javascript:alert(1)",
    "data:text/html,x",
  ])("never writes %s into an image slot", (address) => {
    expect(
      plan_cid_image_patch(SHOWN, SHOWN.replace("cid:one", address), SLOT),
    ).toBeNull();
  });

  it.each([
    [
      "a style address",
      '<div style="background-image:url(cid:bg)">x</div>',
      "cid:bg",
      "blob:bg",
    ],
    [
      "a srcset that also names a remote image",
      '<img srcset="cid:a 1x, https://r.example/b.png 2x">',
      "cid:a",
      "blob:a",
    ],
  ])("reloads the document for %s", (_name, shown, from, to) => {
    expect(
      plan_cid_image_patch(shown, shown.replace(from, to), SLOT),
    ).toBeNull();
  });

  it("reloads when an embedded image changes beside an inline one", () => {
    const image = (fill: string) =>
      `<img src="data:image/png;base64,${fill.repeat(9000)}"><img src="cid:one">`;

    expect(
      plan_cid_image_patch(
        image("A"),
        image("B").replace("cid:one", "blob:one"),
        SLOT,
      ),
    ).toBeNull();
  });

  it("ignores a slot marker written by the sender", () => {
    const forged = `<img ${SLOT}="0" src="https://t.example/x.png">`;
    const shown = `${forged}<img src="cid:one">`;
    const plan = plan_cid_image_patch(
      shown,
      shown.replace("cid:one", "blob:one"),
      "data-aster-slot-fedcba9876543210",
    )!;
    const doc = new DOMParser().parseFromString(
      mark_cid_slots(shown, "data-aster-slot-fedcba9876543210"),
      "text/html",
    );

    apply_cid_image_patch(doc, plan, () => {});

    const sources = [...doc.querySelectorAll("img")].map((image) =>
      image.getAttribute("src"),
    );

    expect(sources).toEqual(["https://t.example/x.png", "blob:one"]);
  });
});
