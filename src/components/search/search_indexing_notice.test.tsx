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
import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const progress_state = vi.hoisted(() => ({
  building: false,
  current: 0,
  total: 0,
  paused: false,
  done: 0,
  download_total: 0,
}));
const resume_mock = vi.hoisted(() => vi.fn());
const pause_mock = vi.hoisted(() => vi.fn());

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { email: "reader@example.org" } }),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, unknown>) =>
      params ? `${key} ${JSON.stringify(params)}` : key,
    language: "en",
  }),
}));

vi.mock("@/hooks/use_search/progress", () => ({
  use_indexing_progress: () => ({
    building: progress_state.building,
    current: progress_state.current,
    total: progress_state.total,
    session: 1,
  }),
  use_index_download_state: () => ({
    paused: progress_state.paused,
    done: progress_state.done,
    total: progress_state.download_total,
  }),
  pause_index_download: pause_mock,
  resume_index_download: resume_mock,
}));

const {
  SearchEmptyState,
  SearchIndexingRow,
  SearchIndexingState,
  resolve_index_status,
  use_search_index_status,
} = await import("./search_indexing_notice");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function Harness({ pending, row }: { pending: boolean; row: boolean }) {
  const status = use_search_index_status(pending, 0);

  if (!status.is_active) return null;

  return row ? (
    <SearchIndexingRow search_content={false} status={status} />
  ) : (
    <SearchIndexingState search_content={false} status={status} />
  );
}

function ContentHarness() {
  const status = use_search_index_status(true, 0);

  if (!status.is_active) return null;

  return <SearchIndexingState search_content={true} status={status} />;
}

function render(pending: boolean, row = false) {
  act(() => {
    root!.render(<Harness pending={pending} row={row} />);
  });
}

beforeEach(() => {
  Object.assign(progress_state, {
    building: false,
    current: 0,
    total: 0,
    paused: false,
    done: 0,
    download_total: 0,
  });
  resume_mock.mockReset();
  pause_mock.mockReset();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
});

const idle = { building: false, current: 0, total: 0 };
const not_paused = { paused: false, done: 0, total: 0 };

describe("resolve_index_status", () => {
  it("is inactive once the index covers the mailbox", () => {
    const status = resolve_index_status(
      false,
      900,
      { building: true, current: 900, total: 900 },
      not_paused,
    );

    expect(status.is_active).toBe(false);
    expect(status.is_paused).toBe(false);
  });

  it("is inactive when nothing is building and nothing is paused", () => {
    expect(resolve_index_status(true, 40, idle, not_paused).is_active).toBe(
      false,
    );
  });

  it("reports one pair of counts while building", () => {
    const status = resolve_index_status(
      true,
      4000,
      { building: true, current: 4800, total: 13922 },
      { paused: false, done: 100, total: 200 },
    );

    expect(status.is_active).toBe(true);
    expect(status.done).toBe(4800);
    expect(status.total).toBe(13922);
    expect(status.percent).toBeGreaterThan(0);
    expect(status.percent).toBeLessThan(100);
  });

  it("uses the saved checkpoint while paused", () => {
    const status = resolve_index_status(true, 0, idle, {
      paused: true,
      done: 4800,
      total: 13922,
    });

    expect(status.is_active).toBe(true);
    expect(status.is_paused).toBe(true);
    expect(status.done).toBe(4800);
    expect(status.total).toBe(13922);
  });

  it("is active while a first search waits on a running index build", () => {
    const building = { building: true, current: 0, total: 0 };

    expect(
      resolve_index_status(false, 0, building, not_paused, true).is_active,
    ).toBe(true);
    expect(
      resolve_index_status(false, 0, idle, not_paused, true).is_active,
    ).toBe(false);
  });

  it("never reports more indexed messages than the total", () => {
    const status = resolve_index_status(
      true,
      120,
      { building: true, current: 50, total: 100 },
      not_paused,
    );

    expect(status.done).toBe(100);
    expect(status.total).toBe(100);
  });

  it("never grows the total past the mailbox size once indexing finishes", () => {
    const status = resolve_index_status(
      true,
      15130,
      { building: true, current: 14921, total: 14921 },
      not_paused,
    );

    expect(status.done).toBe(14921);
    expect(status.total).toBe(14921);
    expect(status.percent).toBe(100);
  });

  it("clears at N of N while a background pass keeps the build open", () => {
    const status = resolve_index_status(
      true,
      246,
      { building: true, current: 246, total: 246 },
      not_paused,
      true,
    );

    expect(status.is_active).toBe(false);
    expect(status.done).toBe(246);
    expect(status.total).toBe(246);
  });

  it("clears at N of N when the indexed count reaches the total first", () => {
    const status = resolve_index_status(
      true,
      246,
      { building: true, current: 120, total: 246 },
      not_paused,
    );

    expect(status.is_active).toBe(false);
  });

  it("clears a paused checkpoint that already covers the mailbox", () => {
    const status = resolve_index_status(true, 0, idle, {
      paused: true,
      done: 246,
      total: 246,
    });

    expect(status.is_active).toBe(false);
  });

  it("keeps the total unknown until the mailbox size is reported", () => {
    const status = resolve_index_status(
      true,
      30,
      { building: true, current: 30, total: 0 },
      not_paused,
    );

    expect(status.total).toBe(0);
  });
});

function by_testid<T extends HTMLElement = HTMLElement>(id: string): T | null {
  return document.querySelector<T>(`[data-testid="${id}"]`);
}

function click(id: string) {
  act(() => {
    by_testid<HTMLButtonElement>(id)!.click();
  });
}

function open_why(id: string): HTMLElement | null {
  act(() => {
    const trigger = by_testid<HTMLButtonElement>(id)!;

    trigger.dispatchEvent(
      new PointerEvent("pointerdown", { bubbles: true, button: 0 }),
    );
    trigger.click();
  });

  return by_testid(`${id}-popover`);
}

describe("search indexing state", () => {
  it("renders nothing once indexing reaches N of N with a build still open", () => {
    Object.assign(progress_state, {
      building: true,
      current: 246,
      total: 246,
    });
    render(true);

    expect(container!.textContent).toBe("");
  });

  it("renders nothing once the index is complete", () => {
    render(false);

    expect(container!.childElementCount).toBe(0);
  });

  it("shows a centered progress dial and says search is still running", () => {
    Object.assign(progress_state, {
      building: true,
      current: 4800,
      total: 13922,
    });
    render(true);

    const state = by_testid("search-indexing-state")!;

    expect(
      state
        .querySelector("[data-dial-percent]")
        ?.getAttribute("data-dial-percent"),
    ).toBe("34");
    expect(state.querySelector(".aster_search_lens_sweep")).not.toBeNull();
    expect(state.querySelector('[role="status"]')?.textContent).toBe(
      "mail.search_searching_title",
    );
    expect(state.textContent).toContain(
      'mail.search_index_progress {"done":"4,800","total":"13,922"}',
    );
    expect(state.textContent).not.toContain("mail.no_results_found");
    expect(document.body.textContent).not.toContain("mail.search_index_why");

    click("search-indexing-state-pause");

    expect(pause_mock).toHaveBeenCalled();
  });

  it("keeps the lens loop mounted and composited while progress changes", () => {
    Object.assign(progress_state, {
      building: true,
      current: 96,
      total: 27972,
    });
    render(true);

    const state = by_testid("search-indexing-state")!;
    const loop = state.querySelector("[data-lens-loop]");
    const sweep = state.querySelector(".aster_search_lens_sweep");
    const glint = state.querySelector(".aster_search_glint_b");

    for (const current of [400, 1200, 5000, 9000]) {
      progress_state.current = current;
      render(true);
    }

    const fill = state.querySelector<HTMLElement>(".aster_search_bar_fill")!;

    expect(state.querySelector("[data-lens-loop]")).toBe(loop);
    expect(state.querySelector(".aster_search_lens_sweep")).toBe(sweep);
    expect(state.querySelector(".aster_search_glint_b")).toBe(glint);
    expect(sweep?.closest("svg")).toBeNull();
    expect(fill.style.transform).toBe("scaleX(0.32)");
    expect(fill.style.width).toBe("");
    expect(
      state
        .querySelector("[data-dial-percent]")
        ?.getAttribute("data-dial-percent"),
    ).toBe("32");
  });

  it("splits the status line into wrapping segments with tabular digits", () => {
    Object.assign(progress_state, {
      building: true,
      current: 96,
      total: 27972,
    });
    render(true);

    const detail = by_testid("search-indexing-state-detail")!;

    expect(detail.className).toContain("flex-wrap");
    expect(detail.className).toContain("tabular-nums");
    expect(detail.className).not.toContain("truncate");
    expect(detail.textContent).toContain(
      'mail.search_index_progress {"done":"96","total":"27,972"}',
    );
    expect(detail.textContent).not.toContain("estimated_time_remaining");
    expect(detail.textContent).not.toContain("search_index_eta");
  });

  it("slides the progress line while the mailbox size is unknown", () => {
    Object.assign(progress_state, { building: true, current: 120, total: 0 });
    render(true);

    const state = by_testid("search-indexing-state")!;

    expect(state.querySelector("[data-dial-percent]")).toBeNull();
    expect(state.querySelector(".aster_search_bar_slide")).not.toBeNull();
    expect(state.textContent).toContain(
      'mail.search_index_progress_unknown {"done":"120"}',
    );
  });

  it("leaves out the count before any mail is indexed", () => {
    Object.assign(progress_state, { building: true, current: 0, total: 0 });
    render(true);

    const state = by_testid("search-indexing-state")!;

    expect(state.textContent).not.toContain("search_index_progress");
    expect(state.textContent).toContain("mail.search_index_preparing");
    expect(by_testid("search-indexing-state-hint")?.textContent).toBe(
      "mail.search_index_live_hint",
    );
  });

  it("rests the lens when indexing is paused", () => {
    Object.assign(progress_state, {
      paused: true,
      done: 4800,
      download_total: 13922,
    });
    render(true);

    const state = by_testid("search-indexing-state")!;

    expect(
      state.querySelector("[data-lens-state]")?.getAttribute("data-lens-state"),
    ).toBe("paused");
    expect(state.querySelector(".aster_search_lens_sweep")).toBeNull();
    expect(by_testid("search-indexing-state-hint")).toBeNull();
    expect(state.textContent).not.toContain("mail.search_index_preparing");
  });

  it("explains indexing from the information button", () => {
    Object.assign(progress_state, {
      building: true,
      current: 4800,
      total: 13922,
    });
    render(true);

    const popover = open_why("search-indexing-state-why");

    expect(popover?.textContent).toBe("mail.search_index_why");
    expect(by_testid("search-indexing-state-why-popover-content")).toBeNull();
  });

  it("adds the content search note when message text is indexed", () => {
    Object.assign(progress_state, {
      building: true,
      current: 4800,
      total: 13922,
    });
    act(() => {
      root!.render(<ContentHarness />);
    });

    const popover = open_why("search-indexing-state-why");

    expect(popover?.textContent).toBe(
      "mail.search_index_whymail.search_index_why_content",
    );
  });

  it("offers Resume when indexing is paused", () => {
    Object.assign(progress_state, {
      paused: true,
      done: 4800,
      download_total: 13922,
    });
    render(true);

    expect(
      by_testid("search-indexing-state")!.querySelector('[role="status"]')
        ?.textContent,
    ).toBe("mail.search_index_paused_title");

    click("search-indexing-state-resume");

    expect(resume_mock).toHaveBeenCalledWith("reader@example.org", false);
  });
});

describe("search indexing row", () => {
  it("says more mail is still being searched above the results", () => {
    Object.assign(progress_state, {
      building: true,
      current: 4800,
      total: 13922,
    });
    render(true, true);

    expect(
      by_testid("search-indexing-row")!.querySelector('[role="status"]')
        ?.textContent,
    ).toBe("mail.search_searching_more · 34%");
    expect(by_testid("search-indexing-row-resume")).toBeNull();
  });

  it("offers Resume inline when indexing is paused", () => {
    Object.assign(progress_state, {
      paused: true,
      done: 4800,
      download_total: 13922,
    });
    render(true, true);

    click("search-indexing-row-resume");

    expect(resume_mock).toHaveBeenCalledWith("reader@example.org", false);
  });
});

describe("search empty state", () => {
  it("renders a title, one line, and action chips", () => {
    const on_click = vi.fn();

    act(() => {
      root!.render(
        <SearchEmptyState
          actions={[{ label: "Clear filters", on_click, testid: "clear" }]}
          body="Filters are active."
          icon={() => <svg />}
          title="No results found"
        />,
      );
    });

    const state = document.querySelector('[data-testid="search-empty-state"]');

    expect(state?.getAttribute("role")).toBe("status");
    expect(state?.textContent).toBe(
      "No results foundFilters are active.Clear filters",
    );

    act(() => {
      document
        .querySelector<HTMLButtonElement>('[data-testid="clear"]')!
        .click();
    });

    expect(on_click).toHaveBeenCalled();
  });
});
