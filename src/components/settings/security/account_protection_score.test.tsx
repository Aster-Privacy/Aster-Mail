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

import { AccountProtectionScore } from "./account_protection_score";

import { build_security_criteria } from "@/lib/security_criteria";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, vars?: Record<string, unknown>) =>
      vars ? `${key}:${JSON.stringify(vars)}` : key,
  }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { account_security_banner_dismissed: false },
    update_preference: () => {},
  }),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const NONE = {
  totp_enabled: false,
  passkey_registered: false,
  recovery_codes_saved: false,
  recovery_email_verified: false,
  login_alerts_enabled: false,
  block_tracking_pixels: false,
  block_remote_images: false,
  strip_exif_on_compose: false,
};

describe("AccountProtectionScore", () => {
  let container: HTMLDivElement;
  let root: Root;

  const render_card = async (props: Record<string, unknown> = {}) => {
    await act(async () => {
      root.render(<AccountProtectionScore {...NONE} {...props} />);
    });
  };

  const score_button = () =>
    container.querySelector<HTMLButtonElement>("button[data-percent]");

  const score_label = () => score_button()?.getAttribute("aria-label") ?? "";

  const breakdown_rows = () =>
    Array.from(
      document.querySelectorAll<HTMLElement>(
        ".protection_score_rows .aster_island_row",
      ),
    );

  const open_breakdown = async () => {
    await act(async () => {
      score_button()?.click();
    });
  };

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
    vi.clearAllMocks();
  });

  it("reports zero percent when nothing is turned on", async () => {
    await render_card();

    expect(score_label()).toContain('"percent":0');
    expect(score_button()?.textContent).toBe("0%");
  });

  it("reports one hundred percent when everything is turned on", async () => {
    await render_card({
      totp_enabled: true,
      passkey_registered: true,
      recovery_codes_saved: true,
      recovery_email_verified: true,
      login_alerts_enabled: true,
      block_tracking_pixels: true,
      block_remote_images: true,
      strip_exif_on_compose: true,
    });

    expect(score_label()).toContain('"percent":100');
    expect(score_button()?.textContent).toBe("100%");
  });

  it("lists the shared criteria in order in the breakdown", async () => {
    await render_card();
    await open_breakdown();

    const labels = breakdown_rows().map(
      (row) => row.querySelector(".aster_island_row_label")?.textContent,
    );

    expect(labels).toEqual(
      build_security_criteria(NONE).map((criterion) => criterion.label_key),
    );
  });

  it("routes a breakdown click to the handler at the same index", async () => {
    const handlers = build_security_criteria(NONE).map(() => vi.fn());

    await render_card({ on_criterion_click: handlers });
    await open_breakdown();

    const buttons = breakdown_rows();

    expect(buttons.every((row) => row.tagName === "BUTTON")).toBe(true);
    await act(async () => {
      buttons[4]?.click();
    });

    expect(handlers[4]).toHaveBeenCalledTimes(1);
    expect(handlers.filter((h) => h.mock.calls.length > 0)).toHaveLength(1);
  });

  it("adds Aster Guard last with the second factor weight", async () => {
    const handlers = build_security_criteria({
      ...NONE,
      guard_enabled: false,
    }).map(() => vi.fn());

    await render_card({ guard_enabled: false, on_criterion_click: handlers });
    await open_breakdown();

    const buttons = breakdown_rows();
    const weight = (row: HTMLElement) =>
      row.querySelector(".aster_island_row_value")?.textContent;

    expect(buttons).toHaveLength(9);
    expect(buttons[8].textContent).toContain("guard.criterion_guard");
    expect(weight(buttons[8])).toBe("+11%");
    expect(weight(buttons[0])).toBe(weight(buttons[8]));
    await act(async () => {
      buttons[8].click();
    });
    expect(handlers[8]).toHaveBeenCalledTimes(1);
  });

  it("raises the score when Aster Guard is on", async () => {
    await render_card({ guard_enabled: true });

    expect(score_label()).toContain('"percent":11');
  });

  it("shows no score until the security status loads", async () => {
    await render_card({ security_loaded: false });

    expect(score_button()).toBeNull();
    expect(container.textContent).not.toContain("%");
  });
});
