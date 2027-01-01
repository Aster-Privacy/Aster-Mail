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
import { beforeEach, describe, expect, it } from "vitest";

import type { UpdateProgress } from "@/services/updates/updater";

import {
  reset_update_installer,
  use_update_installer,
} from "./use_update_installer";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

type Installer = ReturnType<typeof use_update_installer>;
type Report = (p: UpdateProgress) => void;

function mount(install: (on_progress: Report) => Promise<void>) {
  const seen: { current: Installer | null } = { current: null };
  const root = createRoot(document.createElement("div"));

  function Probe() {
    seen.current = use_update_installer(install);

    return null;
  }

  act(() => root.render(<Probe />));

  return { seen, unmount: () => act(() => root.unmount()) };
}

describe("use_update_installer", () => {
  beforeEach(reset_update_installer);

  it("keeps the progress after the page that started it closes", () => {
    let report: Report = () => undefined;
    const install = (on_progress: Report) => {
      report = on_progress;

      return new Promise<void>(() => undefined);
    };
    const settings = mount(install);

    act(() => {
      void settings.seen.current?.start();
    });
    settings.unmount();
    act(() => report({ phase: "downloading", downloaded: 50, total: 100 }));

    const banner = mount(install);

    expect(banner.seen.current?.state.phase).toBe("downloading");
    expect(banner.seen.current?.state.percent).toBe(50);
    banner.unmount();
  });
});
