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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/lib/i18n/context", () => {
  const i18n = { t: (key: string) => key };

  return { use_i18n: () => i18n };
});
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => false }));

const { ListLoadingIndicator } =
  await import("@/components/email/inbox/list_loading_indicator");
const { LoadingToastHost, LOADING_TOAST_LINGER_MS } =
  await import("@/components/common/loading_toast_host");
const { LIST_LOADING_INDICATOR_DELAY_MS, LIST_LOADING_SLOW_MS } =
  await import("@/components/email/inbox/use_list_load_stage");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

interface Scenario {
  pending: boolean;
  failed?: boolean;
  is_online?: boolean;
  scope_key?: string;
  quiet_loading?: boolean;
  on_go_back?: (() => void) | null;
}

let root: Root;
let host: HTMLDivElement;
const on_retry = vi.fn();
const on_reload = vi.fn();

function render(scenario: Scenario): void {
  act(() => {
    root.render(
      <>
        <LoadingToastHost />
        <ListLoadingIndicator
        failed={scenario.failed ?? false}
        is_online={scenario.is_online ?? true}
        on_go_back={scenario.on_go_back ?? null}
        on_reload={on_reload}
        on_retry={on_retry}
        pending={scenario.pending}
        quiet_loading={scenario.quiet_loading}
        scope_key={scenario.scope_key ?? "sent"}
        />
      </>,
    );
  });
}

function advance(ms: number): void {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

function stage(): string | null {
  return (
    document
      .querySelector("[data-list-loading-indicator]")
      ?.getAttribute("data-list-loading-indicator") ?? "hidden"
  );
}

function status_text(): string {
  return host.querySelector('[role="status"]')?.textContent ?? "";
}

function spinner(): Element | null {
  return document.querySelector("[data-list-loading-spinner]");
}

function alert_text(): string {
  return host.querySelector('[role="alert"]')?.textContent ?? "";
}

function button(label: string): HTMLButtonElement | null {
  return (
    Array.from(document.querySelectorAll("button")).find(
      (node) => node.textContent === label,
    ) ?? null
  );
}

function click(label: string): void {
  act(() => {
    button(label)!.click();
  });
}

beforeEach(() => {
  vi.useFakeTimers();
  on_retry.mockClear();
  on_reload.mockClear();
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
  vi.useRealTimers();
});

const LOCALES = [
  "en",
  "es",
  "fr",
  "de",
  "it",
  "pt",
  "pt-BR",
  "zh-CN",
  "zh-TW",
  "ja",
  "ko",
  "ar",
  "ru",
  "nl",
  "pl",
  "tr",
  "hi",
  "id",
];

async function loading_label(code: string): Promise<string> {
  const module_exports = await import(
    `../../../lib/i18n/translations/${code}.ts`
  );
  const table = Object.values(module_exports)[0] as {
    mail: { list_loading: string };
  };

  return table.mail.list_loading;
}

describe("ListLoadingIndicator spinner", () => {
  it("renders a spinner beside the label while the list loads", () => {
    render({ pending: true });
    advance(LIST_LOADING_INDICATOR_DELAY_MS);

    const pill = document.querySelector("[data-list-loading-indicator]")!;

    expect(spinner()).not.toBeNull();
    expect(spinner()!.tagName.toLowerCase()).toBe("svg");
    expect(spinner()!.classList.contains("aster_spinner")).toBe(true);
    expect(pill.firstElementChild).toBe(spinner());
    expect(pill.textContent).toBe("mail.list_loading");
  });

  it("keeps the spinner while a slow load is still running", () => {
    render({ pending: true });
    advance(LIST_LOADING_SLOW_MS);
    expect(stage()).toBe("slow");
    expect(spinner()).not.toBeNull();
  });

  it("drops the spinner when the load fails or you are offline", () => {
    render({ pending: true });
    advance(LIST_LOADING_INDICATOR_DELAY_MS);
    render({ pending: false, failed: true });
    expect(stage()).toBe("error");
    expect(spinner()).toBeNull();

    render({ pending: false, failed: true, is_online: false });
    expect(stage()).toBe("offline");
    expect(spinner()).toBeNull();
  });

  it.each(LOCALES)(
    "%s labels the indicator without an ellipsis",
    async (code) => {
      const label = await loading_label(code);

      expect(label.trim().length).toBeGreaterThan(0);
      expect(label).not.toMatch(/(\.|\u2026|\u3002)/);
    },
  );
});

describe("ListLoadingIndicator stages", () => {
  it("shows nothing when the data arrives before the delay", () => {
    render({ pending: true });
    advance(LIST_LOADING_INDICATOR_DELAY_MS - 1);
    expect(stage()).toBe("hidden");
    expect(status_text()).toBe("");

    render({ pending: false });
    advance(LIST_LOADING_SLOW_MS * 2);
    expect(stage()).toBe("hidden");
    expect(document.querySelectorAll("button")).toHaveLength(0);
  });

  it("shows the plain indicator after the delay and hides it on resolve", () => {
    render({ pending: true });
    advance(LIST_LOADING_INDICATOR_DELAY_MS);
    expect(stage()).toBe("loading");
    expect(status_text()).toBe("mail.list_loading");
    expect(document.querySelectorAll("button")).toHaveLength(0);

    render({ pending: false });
    expect(status_text()).toBe("");
    advance(LOADING_TOAST_LINGER_MS);
    expect(stage()).toBe("hidden");
  });

  it("offers actions once the load is slow", () => {
    const on_go_back = vi.fn();

    render({ pending: true, on_go_back });
    advance(LIST_LOADING_SLOW_MS - 1);
    expect(stage()).toBe("loading");
    advance(1);
    expect(stage()).toBe("slow");
    expect(status_text()).toBe("common.loading_stuck");
    expect(button("common.try_again_action")).not.toBeNull();
    expect(button("common.reload_page")).toBeNull();

    click("common.go_back");
    expect(on_go_back).toHaveBeenCalledTimes(1);
  });

  it("retries once per click and returns to the plain indicator", () => {
    render({ pending: true });
    advance(LIST_LOADING_SLOW_MS);
    click("common.try_again_action");

    expect(on_retry).toHaveBeenCalledTimes(1);
    expect(stage()).toBe("loading");
    advance(LIST_LOADING_SLOW_MS - 1);
    expect(stage()).toBe("loading");
    advance(1);
    expect(stage()).toBe("slow");
  });

  it("omits Go back when there is no previous list", () => {
    render({ pending: true });
    advance(LIST_LOADING_SLOW_MS);
    expect(button("common.go_back")).toBeNull();
  });

  it("reports a failed load as an alert with every action", () => {
    const on_go_back = vi.fn();

    render({ pending: true, on_go_back });
    advance(LIST_LOADING_INDICATOR_DELAY_MS);
    render({ pending: false, failed: true, on_go_back });

    expect(stage()).toBe("error");
    expect(alert_text()).toBe("mail.list_load_failed_title");
    expect(status_text()).toBe("");

    click("common.reload_page");
    expect(on_reload).toHaveBeenCalledTimes(1);
    click("common.try_again_action");
    expect(on_retry).toHaveBeenCalledTimes(1);
  });

  it("shows a failure at once even when it lands before the delay", () => {
    render({ pending: true });
    advance(10);
    render({ pending: false, failed: true });
    expect(stage()).toBe("error");
  });

  it("says you are offline and clears when the load completes online", () => {
    render({ pending: false, failed: true, is_online: false });
    expect(stage()).toBe("offline");
    expect(status_text()).toBe("mail.list_offline_waiting");
    expect(button("common.try_again_action")).toBeNull();
    expect(button("common.reload_page")).toBeNull();

    render({ pending: true, is_online: true });
    expect(stage()).toBe("loading");

    render({ pending: false, is_online: true });
    advance(LOADING_TOAST_LINGER_MS);
    expect(stage()).toBe("hidden");
  });

  it("keeps one steady indicator through rapid switching", () => {
    render({ pending: true, scope_key: "sent" });
    advance(LIST_LOADING_INDICATOR_DELAY_MS);
    const status = host.querySelector('[role="status"]');

    render({ pending: true, scope_key: "drafts" });
    expect(stage()).toBe("loading");
    advance(LIST_LOADING_SLOW_MS - 1);
    render({ pending: true, scope_key: "archive" });
    expect(stage()).toBe("loading");
    expect(host.querySelector('[role="status"]')).toBe(status);
    expect(status_text()).toBe("mail.list_loading");

    advance(LIST_LOADING_SLOW_MS - 1);
    expect(stage()).toBe("loading");
    advance(1);
    expect(stage()).toBe("slow");
  });

  it("drops a pending timer when the view is abandoned", () => {
    render({ pending: true, scope_key: "sent" });
    advance(LIST_LOADING_INDICATOR_DELAY_MS - 1);
    render({ pending: false, scope_key: "inbox" });
    advance(LIST_LOADING_SLOW_MS * 3);
    expect(stage()).toBe("hidden");
  });

  it("never takes pointer events outside its actions", () => {
    render({ pending: true });
    advance(LIST_LOADING_INDICATOR_DELAY_MS);
    const chip = document.querySelector("[data-list-loading-indicator]")!;

    expect(chip.parentElement!.className).toContain("pointer-events-none");
    expect(chip.className).not.toContain("pointer-events-auto");
  });
});

describe("ListLoadingIndicator on a first load", () => {
  it("keeps the pill hidden while skeleton rows cover the load", () => {
    render({ pending: true, quiet_loading: true });
    advance(LIST_LOADING_INDICATOR_DELAY_MS + 50);

    expect(stage()).toBe("hidden");
    expect(document.querySelector(".app_loading_toast")).toBeNull();
    expect(status_text()).toBe("");
  });

  it("shows the pill on a later load over rows already on screen", () => {
    render({ pending: true, quiet_loading: false });
    advance(LIST_LOADING_INDICATOR_DELAY_MS + 50);

    expect(stage()).toBe("loading");
    expect(spinner()).not.toBeNull();
  });

  it("still offers a retry when a first load turns slow", () => {
    render({ pending: true, quiet_loading: true });
    advance(LIST_LOADING_SLOW_MS + 50);

    expect(stage()).toBe("slow");
    expect(button("common.try_again_action")).not.toBeNull();
  });
});
