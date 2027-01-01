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

import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { keyboard_shortcuts_enabled: true },
    update_preference: vi.fn(),
  }),
}));
vi.mock("@/components/ui/modal", () => {
  const Part = ({ children }: { children: ReactNode }) => <div>{children}</div>;

  return {
    Modal: Part,
    ModalBody: Part,
    ModalFooter: Part,
    ModalHeader: Part,
    ModalTitle: Part,
  };
});

import { KeyboardShortcutsModal } from "@/components/modals/keyboard_shortcuts_modal";

it("fills both columns to about the same height", async () => {
  const host = document.createElement("div");
  const root = createRoot(host);

  await act(async () =>
    root.render(<KeyboardShortcutsModal is_open on_close={() => {}} />),
  );
  const rows = [
    ...host.querySelectorAll('[data-testid="shortcut_column"]'),
  ].map((column) => column.querySelectorAll(".h-11").length);

  expect(rows).toHaveLength(2);
  expect(Math.min(...rows)).toBeGreaterThan(5);
  expect(Math.abs(rows[0] - rows[1])).toBeLessThanOrEqual(3);
  await act(async () => root.unmount());
});
