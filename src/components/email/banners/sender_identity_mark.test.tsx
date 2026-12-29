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
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SenderIdentityMark } from "./sender_identity_notice";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;

const TITLE = "mail.sender_identity_first_contact_title";

afterEach(() => {
  document.body.innerHTML = "";
});

async function open_mark(sender_identity: "first_contact" | "unverified") {
  const host = document.body.appendChild(document.createElement("div"));
  const root = createRoot(host);

  await act(async () => {
    root.render(<SenderIdentityMark message={{ id: "m", sender_identity }} />);
  });
  await act(async () => {
    host.querySelector("button")!.click();
  });

  return root;
}

describe("sender identity mark", () => {
  it("names first contact in its explanation", async () => {
    const root = await open_mark("first_contact");

    expect(document.body.textContent).toContain(TITLE);
    await act(async () => root.unmount());
  });

  it("does not call an unverified sender a first contact", async () => {
    const root = await open_mark("unverified");

    expect(document.body.textContent).not.toContain(TITLE);
    await act(async () => root.unmount());
  });
});
