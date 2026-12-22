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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const { get_status } = vi.hoisted(() => ({ get_status: vi.fn() }));

vi.mock("@/services/crypto/recipient_identity_check", () => ({
  get_recipient_identity_status: get_status,
}));

import { use_sender_key_standing } from "./use_sender_key_standing";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let container: HTMLDivElement;

function Probe() {
  return <span>{use_sender_key_standing("ana@astermail.org", true)}</span>;
}

async function standing(): Promise<string | null> {
  await act(async () => root.render(<Probe />));

  return container.textContent;
}

describe("use_sender_key_standing", () => {
  beforeEach(() => {
    get_status.mockReset();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("does not offer a key when its standing cannot be checked", async () => {
    get_status.mockRejectedValue(new Error("offline"));

    expect(await standing()).toBe("checking");
  });

  it("offers a key that was not replaced", async () => {
    get_status.mockResolvedValue("untrusted");

    expect(await standing()).toBe("current");
  });

  it("reports a key that was replaced", async () => {
    get_status.mockResolvedValue("retired");

    expect(await standing()).toBe("retired");
  });
});
