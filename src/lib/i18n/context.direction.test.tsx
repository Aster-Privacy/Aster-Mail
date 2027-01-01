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
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { useDirection } from "@radix-ui/react-direction";

import { I18nProvider } from "@/lib/i18n/context";

function DirectionProbe() {
  return <span data-testid="direction">{useDirection(undefined)}</span>;
}

async function rendered_direction(language: "ar" | "en"): Promise<string> {
  const container = document.createElement("div");
  const root = createRoot(container);

  await act(async () => {
    root.render(
      <I18nProvider default_language={language}>
        <DirectionProbe />
      </I18nProvider>,
    );
  });

  for (let turn = 0; turn < 50 && !container.textContent; turn += 1) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 20));
    });
  }

  const direction = container.textContent ?? "";

  await act(async () => root.unmount());

  return direction;
}

describe("menu reading direction", () => {
  beforeEach(() => {
    (
      globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
  });

  afterEach(() => {
    localStorage.clear();
  });

  it("follows the language", async () => {
    expect(await rendered_direction("ar")).toBe("rtl");
    expect(await rendered_direction("en")).toBe("ltr");
  });
});
