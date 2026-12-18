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
import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";
import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";

import {
  CONTINUOUS_LOAD_TIMEOUT_MS,
  use_continuous_list,
  type ContinuousList,
  type ContinuousListOptions,
} from "./use_continuous_list";
import { more_rows_available, request_more_rows } from "./use_pending_next";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let latest: ContinuousList;
let props: ProbeProps;

type ProbeProps = Omit<
  ContinuousListOptions,
  "window_batches" | "set_window_batches"
>;

function Probe(options: ProbeProps) {
  const [window_batches, set_window_batches] = useState(1);

  latest = use_continuous_list({
    ...options,
    window_batches,
    set_window_batches,
  });

  return null;
}

function render(next: Partial<ProbeProps> = {}) {
  props = { ...props, ...next };
  act(() => {
    root!.render(<Probe {...props} />);
  });
}

beforeEach(() => {
  vi.useFakeTimers();
  root = createRoot(document.createElement("div"));
  props = {
    enabled: true,
    reset_key: "inbox",
    categories_enabled: false,
    has_more: true,
    is_loading_more: false,
    has_load_error: false,
    loaded_count: 50,
    last_id: "m50",
    load_more: vi.fn(),
  };
  render();
});

afterEach(() => {
  act(() => root?.unmount());
  root = null;
  vi.useRealTimers();
});

describe("use_continuous_list", () => {
  it("tells the viewer whether more mail can be loaded", () => {
    render({ has_more: true });
    expect(more_rows_available()).toBe(true);

    render({ has_more: false });
    expect(more_rows_available()).toBe(false);

    render({ has_more: true, enabled: false });
    expect(more_rows_available()).toBe(false);

    render({ has_more: true, enabled: true });
    act(() => root?.unmount());
    root = null;
    expect(more_rows_available()).toBe(false);
  });

  it("loads more when keyboard navigation asks for rows", () => {
    let accepted = false;

    act(() => {
      accepted = request_more_rows();
    });
    expect(accepted).toBe(true);
    expect(props.load_more).toHaveBeenCalledTimes(1);

    render({ enabled: false, is_loading_more: false, loaded_count: 100 });
    act(() => {
      accepted = request_more_rows();
    });
    expect(accepted).toBe(false);
    expect(props.load_more).toHaveBeenCalledTimes(1);
  });

  it("turns the request down at the true end", () => {
    render({ has_more: false });
    let accepted = true;

    act(() => {
      accepted = request_more_rows();
    });

    expect(accepted).toBe(false);
  });

  it("is inactive when the setting is off", () => {
    render({ enabled: false });
    act(() => latest.request_more());

    expect(latest.active).toBe(false);
    expect(props.load_more).not.toHaveBeenCalled();
  });

  it("loads the next batch once and settles when rows arrive", () => {
    act(() => latest.request_more());
    act(() => latest.request_more());

    expect(props.load_more).toHaveBeenCalledTimes(1);
    expect(latest.status).toBe("loading");

    render({ is_loading_more: true });
    render({ is_loading_more: false, loaded_count: 100 });

    expect(latest.status).toBe("idle");
  });

  it("grows the window for category tabs instead of calling load_more", () => {
    render({ categories_enabled: true });

    expect(latest.window_batches).toBe(1);
    act(() => latest.request_more());

    expect(latest.window_batches).toBe(2);
    expect(props.load_more).not.toHaveBeenCalled();
    render({ loaded_count: 100 });
    expect(latest.status).toBe("idle");
  });

  it("reports the end and asks for nothing more", () => {
    render({ has_more: false });
    act(() => latest.request_more());

    expect(latest.status).toBe("end");
    expect(props.load_more).not.toHaveBeenCalled();
  });

  it("settles on what load_more reports, even when no new row showed", async () => {
    let finish: (ok: boolean) => void = () => {};

    props.load_more = vi.fn(
      () => new Promise<boolean>((resolve) => (finish = resolve)),
    );
    render({});
    act(() => latest.request_more());
    render({ is_loading_more: true });
    render({ is_loading_more: false });
    expect(latest.status).toBe("loading");

    await act(async () => finish(true));
    expect(latest.status).toBe("idle");

    act(() => latest.request_more());
    await act(async () => finish(false));
    expect(latest.status).toBe("failed");
  });

  it("ignores a category load error left over from before the request", () => {
    render({ categories_enabled: true, has_load_error: true });
    act(() => latest.request_more());

    expect(latest.status).toBe("loading");
    render({ loaded_count: 100 });
    expect(latest.status).toBe("idle");
  });

  it("reaches the end when the last page loads", async () => {
    let finish: (ok: boolean) => void = () => {};

    props.load_more = vi.fn(
      () => new Promise<boolean>((resolve) => (finish = resolve)),
    );
    render({});
    act(() => latest.request_more());
    render({ is_loading_more: true });
    await act(async () => {
      render({ is_loading_more: false, has_more: false });
      finish(true);
    });

    expect(latest.status).toBe("end");
  });

  it("waits for a load already running instead of failing", async () => {
    props.load_more = vi.fn(async () => null);
    render({ is_loading_more: true });
    await act(async () => latest.request_more());

    expect(latest.status).toBe("loading");
    render({ is_loading_more: false, loaded_count: 100 });
    expect(latest.status).toBe("idle");
  });

  it("stops offering more once the retry is spent", async () => {
    props.load_more = vi.fn(async () => false);
    render({});
    let started = false;

    await act(async () => {
      started = latest.request_more();
    });
    expect(started).toBe(true);
    expect(latest.status).toBe("failed");
    expect(more_rows_available()).toBe(true);

    await act(async () => {
      started = latest.request_more();
    });
    expect(started).toBe(true);
    expect(more_rows_available()).toBe(false);

    await act(async () => {
      started = latest.request_more();
    });
    expect(started).toBe(false);
    expect(request_more_rows()).toBe(false);
    expect(more_rows_available()).toBe(false);
  });

  it("leaves the end once more mail turns up", () => {
    render({ has_more: false });
    act(() => latest.request_more());
    expect(latest.status).toBe("end");

    render({ has_more: true });
    expect(latest.status).toBe("idle");
    act(() => latest.request_more());
    expect(props.load_more).toHaveBeenCalledTimes(1);
  });

  it("starts over when the folder, sort or filter changes", () => {
    render({ categories_enabled: true });
    act(() => latest.request_more());
    act(() => latest.request_more());
    render({ loaded_count: 100 });
    act(() => latest.request_more());

    render({ reset_key: "inbox|unread", loaded_count: 50 });

    expect(latest.window_batches).toBe(1);
    expect(latest.status).toBe("idle");
  });

  it("ignores a batch that lands after the list was reset", () => {
    act(() => latest.request_more());
    render({ reset_key: "archive", loaded_count: 20 });
    render({ loaded_count: 70 });

    expect(latest.status).toBe("idle");
    act(() => latest.request_more());
    expect(props.load_more).toHaveBeenCalledTimes(2);
  });

  it("fails when a load reports no batch, retries once by itself, then waits", async () => {
    props.load_more = vi.fn(async () => false);
    render({});
    await act(async () => latest.request_more());

    expect(latest.status).toBe("failed");

    await act(async () => latest.request_more());
    expect(props.load_more).toHaveBeenCalledTimes(2);
    expect(latest.status).toBe("failed");

    await act(async () => latest.request_more());
    expect(props.load_more).toHaveBeenCalledTimes(2);

    props.load_more = vi.fn(async () => true);
    render({});
    await act(async () => latest.retry());
    expect(props.load_more).toHaveBeenCalledTimes(1);
    expect(latest.status).toBe("idle");
  });

  it("counts a batch as loaded even when rows were removed meanwhile", () => {
    act(() => latest.request_more());
    render({ is_loading_more: true, loaded_count: 40, last_id: "m40" });
    render({ is_loading_more: false, loaded_count: 50, last_id: "m60" });

    expect(latest.status).toBe("idle");
  });

  it("fails on a load error and on a load that never settles", () => {
    render({ categories_enabled: true });
    act(() => latest.request_more());
    render({ has_load_error: true });
    expect(latest.status).toBe("failed");

    render({ has_load_error: false, reset_key: "other" });
    act(() => latest.request_more());
    act(() => {
      vi.advanceTimersByTime(CONTINUOUS_LOAD_TIMEOUT_MS + 1);
    });
    expect(latest.status).toBe("failed");
  });
});
