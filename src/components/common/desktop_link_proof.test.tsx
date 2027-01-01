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
import { afterEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { DesktopLinkProof } from "./desktop_link_proof";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

const on_submit = vi.fn();

async function render_proof(
  is_rejected: boolean,
  is_link_opened = false,
): Promise<void> {
  if (!root) {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  }
  await act(async () =>
    root!.render(
      <DesktopLinkProof
        is_link_opened={is_link_opened}
        is_rejected={is_rejected}
        on_skip={() => {}}
        on_start_over={() => {}}
        on_submit={on_submit}
      />,
    ),
  );
}

function find(test_id: string): HTMLElement | null {
  return container!.querySelector(`[data-testid="${test_id}"]`);
}

async function type_code(value: string): Promise<void> {
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )?.set;

  await act(async () => {
    setter?.call(find("link_proof_input"), value);
    find("link_proof_input")!.dispatchEvent(
      new Event("input", { bubbles: true }),
    );
  });
}

describe("desktop link proof", () => {
  afterEach(async () => {
    await act(async () => root?.unmount());
    container?.remove();
    root = null;
    container = null;
    on_submit.mockReset();
  });

  it("points to a new code instead of skipping when the link was opened", async () => {
    await render_proof(false, true);

    expect(find("link_proof_skip")).toBeNull();
    expect(find("link_proof_opened_hint")?.textContent).toBe(
      "auth.link_proof_opened_hint",
    );

    await render_proof(false, false);

    expect(find("link_proof_skip")).not.toBeNull();
    expect(find("link_proof_opened_hint")).toBeNull();
  });

  it("shows the mismatch after a rejected code and hides it on the next edit", async () => {
    await render_proof(false);
    await type_code("abcdefghjklmnpqr");
    await act(async () => {
      find("link_proof_input")!.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
      );
    });

    expect(on_submit).toHaveBeenCalledWith("ABCDEFGHJKLMNPQR");

    await render_proof(true);

    expect(find("link_proof_mismatch")?.textContent).toBe(
      "auth.link_proof_mismatch",
    );
    expect(find("link_proof_skip")).toBeNull();

    await type_code("ABCD");

    expect(find("link_proof_mismatch")).toBeNull();
  });
});
