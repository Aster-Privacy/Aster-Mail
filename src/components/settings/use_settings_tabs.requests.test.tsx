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
import { createRoot, type Root } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import {
  consume_settings_tab,
  request_settings_tab,
} from "./settings_content_helpers";
import { use_settings_tabs } from "./use_settings_tabs";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

type Tab = "billing" | "storage" | "family";

const WITHOUT_FAMILY: readonly Tab[] = ["billing", "storage"];
const WITH_FAMILY: readonly Tab[] = ["billing", "storage", "family"];

let root: Root;
let shown: Tab;
let pick: (tab: Tab) => void;

function Probe({ tabs }: { tabs: readonly Tab[] }) {
  const { active_tab, handle_tab_change } = use_settings_tabs<Tab>(
    tabs,
    "billing",
  );

  shown = active_tab;
  pick = handle_tab_change;

  return null;
}

async function show(tabs: readonly Tab[]) {
  await act(async () =>
    root.render(
      <BrowserRouter>
        <Probe tabs={tabs} />
      </BrowserRouter>,
    ),
  );
}

describe("settings tab requests", () => {
  beforeEach(() => {
    consume_settings_tab();
    window.history.replaceState(null, "", "/settings/billing");
    root = createRoot(document.createElement("div"));
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    consume_settings_tab();
    window.history.replaceState(null, "", "/");
  });

  it("opens a requested tab once the page has it", async () => {
    request_settings_tab("family");
    await show(WITHOUT_FAMILY);
    expect(shown).toBe("billing");

    await show(WITH_FAMILY);
    expect(shown).toBe("family");
    expect(window.location.search).toBe("?tab=family");
  });

  it("opens a tab from the address once the page has it", async () => {
    window.history.replaceState(null, "", "/settings/billing?tab=family");
    await show(WITHOUT_FAMILY);
    expect(shown).toBe("billing");

    await show(WITH_FAMILY);
    expect(shown).toBe("family");
  });

  it("opens a tab requested on the open page once the page has it", async () => {
    await show(WITHOUT_FAMILY);
    await act(async () => request_settings_tab("family"));
    expect(shown).toBe("billing");

    await show(WITH_FAMILY);
    expect(shown).toBe("family");
  });

  it("stays on the tab the person picked while waiting", async () => {
    request_settings_tab("family");
    await show(WITHOUT_FAMILY);
    await act(async () => pick("storage"));
    await show(WITH_FAMILY);

    expect(shown).toBe("storage");
  });

  it("keeps the first requested tab in the address without a history entry", async () => {
    const entries = window.history.length;

    request_settings_tab("storage");
    await show(WITH_FAMILY);

    expect(shown).toBe("storage");
    expect(window.location.pathname).toBe("/settings/billing");
    expect(window.location.search).toBe("?tab=storage");
    expect(window.history.length).toBe(entries);
  });
});
