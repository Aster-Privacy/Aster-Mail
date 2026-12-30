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

afterEach(() => {
  document.body.innerHTML = "";
});

async function render_mark(
  sender_identity: "first_contact" | "unproven" | "unverified",
) {
  const host = document.body.appendChild(document.createElement("div"));
  const root = createRoot(host);

  await act(async () => {
    root.render(<SenderIdentityMark message={{ id: "m", sender_identity }} />);
  });

  return { host, root };
}

describe("sender identity mark", () => {
  it.each(["first_contact", "unproven"] as const)(
    "shows nothing for %s",
    async (sender_identity) => {
      const { host, root } = await render_mark(sender_identity);

      expect(host.querySelector("button")).toBe(null);
      await act(async () => root.unmount());
    },
  );

  it("shows the mark for an unverified sender", async () => {
    const { host, root } = await render_mark("unverified");

    expect(host.querySelector("button")?.getAttribute("aria-label")).toBe(
      "mail.sender_identity_unverified",
    );
    await act(async () => root.unmount());
  });
});
