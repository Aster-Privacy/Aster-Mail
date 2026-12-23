//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/components/settings/encryption/encryption_flow_banner", () => ({
  EncryptionFlowBanner: () => null,
}));

vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  Tooltip: ({
    tip,
    children,
  }: {
    tip: React.ReactNode;
    children: React.ReactNode;
  }) => <div data-tip={String(tip)}>{children}</div>,
}));

import { KeyRotationPanel } from "./key_rotation_panel";
import { element_with_text } from "@/tests/text_selection";

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("KeyRotationPanel status", () => {
  it("explains the status on its text without a separate icon", () => {
    const props = {
      pgp_key: {
        algorithm: "rsa",
        key_size: 4096,
        created_at: "2026-10-07T00:00:00Z",
        fingerprint: "ABCD",
      },
      export_password: "",
      export_totp_code: "",
      format_date: () => "",
      format_fingerprint: (value: string) => value,
    } as unknown as React.ComponentProps<typeof KeyRotationPanel>;

    act(() => root.render(<KeyRotationPanel {...props} />));
    const row = element_with_text(
      container,
      "settings.your_encryption_key",
    ).closest(".aster_island_row")!;
    const tip = row.querySelector("[data-tip]");

    expect(row.textContent).toContain("common.active");
    expect(row.querySelectorAll("button")).toHaveLength(0);
    expect(row.querySelectorAll("svg")).toHaveLength(1);
    expect(tip?.textContent).toBe("common.active");
    expect(tip?.getAttribute("data-tip")).toBe(
      "settings.info_active_key_description",
    );
  });
});
