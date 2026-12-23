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
import { afterEach, beforeEach, expect, it, vi } from "vitest";

const refresh = vi.hoisted(() => {
  const listeners = new Set<() => void>();
  const state = { active: false };

  return {
    state,
    set(active: boolean) {
      state.active = active;
      listeners.forEach((listener) => listener());
    },
    subscribe(listener: () => void) {
      listeners.add(listener);

      return () => listeners.delete(listener);
    },
  };
});

vi.mock("@/lib/i18n/context", () => {
  const i18n = { t: (key: string) => key };

  return { use_i18n: () => i18n };
});
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => false }));
vi.mock("@/services/inbox_refresh", () => ({
  subscribe_refreshing: refresh.subscribe,
  is_refreshing_mail: () => refresh.state.active,
}));

import { LoadingToastHost } from "@/components/common/loading_toast_host";
import { PageLoadingNotice } from "@/components/common/page_loading_notice";
import { RefreshLoadingNotice } from "@/components/common/refresh_loading_notice";
import { ListLoadingIndicator } from "@/components/email/inbox/list_loading_indicator";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

interface Sources {
  list: boolean;
  scope: string;
  panel: boolean;
  sidebar: boolean;
}

const idle: Sources = {
  list: false,
  scope: "boot",
  panel: false,
  sidebar: false,
};

let root: Root;
let host: HTMLDivElement;

function render(sources: Sources): void {
  act(() => {
    root.render(
      <>
        <LoadingToastHost />
        <RefreshLoadingNotice />
        <ListLoadingIndicator
          failed={false}
          is_online={true}
          on_go_back={null}
          on_retry={() => undefined}
          pending={sources.list}
          scope_key={sources.scope}
        />
        {sources.panel && <PageLoadingNotice />}
        {sources.sidebar && <PageLoadingNotice />}
      </>,
    );
  });
}

function shown_pills(): HTMLElement[] {
  return Array.from(
    document.querySelectorAll<HTMLElement>(".app_loading_toast"),
  ).filter((pill) => {
    for (let node: HTMLElement | null = pill; node; node = node.parentElement) {
      if (node.style.display === "none") return false;
    }

    return true;
  });
}

function replay(steps: [number, () => void][], until: number) {
  const nodes = new Set<HTMLElement>();
  const phases: string[] = [];
  let most_at_once = 0;
  let without_spinner = 0;

  for (let now = 0; now <= until; now += 10) {
    for (const [at, run] of steps) if (at === now) run();
    act(() => {
      vi.advanceTimersByTime(10);
    });

    const pills = shown_pills();

    most_at_once = Math.max(most_at_once, pills.length);
    for (const pill of pills) {
      nodes.add(pill);
      if (!pill.querySelector("svg")) without_spinner++;
    }

    const phase = pills[0]?.getAttribute("data-state") ?? "none";

    if (phase !== (phases.at(-1) ?? "none")) phases.push(phase);
  }

  return { mounts: nodes.size, most_at_once, without_spinner, phases };
}

beforeEach(() => {
  vi.useFakeTimers();
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
  refresh.state.active = false;
  vi.useRealTimers();
});

it("enters once and leaves once across a staggered reload", () => {
  const boot: Sources = { ...idle, list: true, panel: true };
  const result = replay(
    [
      [0, () => render(boot)],
      [300, () => render({ ...boot, list: false })],
      [360, () => render({ ...boot, scope: "folders" })],
      [1000, () => refresh.set(true)],
      [1100, () => render({ ...idle, list: true, scope: "folders" })],
      [1300, () => render({ ...idle, scope: "folders" })],
      [1700, () => refresh.set(false)],
      [1850, () => render({ ...idle, scope: "folders", sidebar: true })],
      [2900, () => render({ ...idle, scope: "folders" })],
    ],
    4500,
  );

  expect(result).toEqual({
    mounts: 1,
    most_at_once: 1,
    without_spinner: 0,
    phases: ["open", "closed", "none"],
  });
});

it("shows nothing when the reload finishes quickly", () => {
  const result = replay(
    [
      [0, () => render({ ...idle, list: true, panel: true })],
      [100, () => render(idle)],
    ],
    2000,
  );

  expect(result.mounts).toBe(0);
});
