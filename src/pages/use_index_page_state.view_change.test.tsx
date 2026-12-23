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
import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { act, useLayoutEffect } from "react";
import { createRoot, type Root } from "react-dom/client";
import {
  MemoryRouter,
  useNavigate,
  type NavigateFunction,
} from "react-router-dom";

const h = vi.hoisted(() => ({
  preferences: { email_view_mode: "fullpage" } as Record<string, unknown>,
  auth: { vault: null, current_account_id: "account-1" },
  t: (key: string) => key,
}));

vi.mock("@/components/compose/compose_manager", () => ({
  use_compose_manager: () => ({
    instances: [],
    open_compose: () => {},
    close_compose: () => {},
    toggle_minimize: () => {},
    has_instances: false,
  }),
}));

vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: h.t }) }));

vi.mock("@/contexts/auth_context", () => ({ use_auth: () => h.auth }));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: h.preferences }),
}));

vi.mock("@/hooks/use_metadata_migration", () => ({
  use_metadata_migration: () => {},
}));

vi.mock("@/hooks/use_background_subscription_scan", () => ({
  use_background_subscription_scan: () => {},
}));

vi.mock("@/hooks/use_account_data_conversion", () => ({
  use_account_data_conversion: () => {},
}));

vi.mock("@/hooks/use_mail_rule_local_apply", () => ({
  use_mail_rule_local_apply: () => {},
}));

vi.mock("@/hooks/use_device_recovery", () => ({
  use_device_recovery: () => {},
}));

vi.mock("@/hooks/use_subscriptions", () => ({
  use_subscriptions: () => ({ unsubscribe: () => {} }),
}));

vi.mock("@/hooks/use_document_title", () => ({
  use_document_title: () => {},
}));

vi.mock("@/hooks/use_keyboard_shortcuts", () => ({
  use_keyboard_shortcuts: () => {},
}));

vi.mock("@/hooks/use_key_rotation", () => ({ use_key_rotation: () => ({}) }));

vi.mock("@/hooks/use_platform", async (import_original) => ({
  ...(await import_original<typeof import("@/hooks/use_platform")>()),
  use_show_mobile_ui: () => false,
}));

const { use_index_page_state } = await import("@/pages/use_index_page_state");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

interface Frame {
  view: string;
  open_id: string | null;
}

let frames: Frame[] = [];
let page: ReturnType<typeof use_index_page_state>;
let go: NavigateFunction;
let root: Root | null = null;

function Probe() {
  page = use_index_page_state();
  go = useNavigate();
  const frame = {
    view: page.current_view,
    open_id: page.split_email_id ?? page.popup_email_id,
  };

  useLayoutEffect(() => {
    frames.push(frame);
  });

  return null;
}

async function open_message(id: string): Promise<void> {
  await act(async () => {
    page.set_split_email_id(id);
  });
  frames = [];
}

function mixed_frames(allowed: string): Frame[] {
  return frames.filter((frame) => {
    const pair = `${frame.view}|${frame.open_id ?? "none"}`;

    return pair !== allowed && !pair.endsWith("|none");
  });
}

describe("changing views while a message is open", () => {
  beforeEach(async () => {
    frames = [];
    root = createRoot(document.createElement("div"));
    await act(async () => {
      root!.render(
        <MemoryRouter initialEntries={["/"]}>
          <Probe />
        </MemoryRouter>,
      );
    });
  });

  afterEach(() => {
    act(() => root?.unmount());
    root = null;
  });

  it.each([
    ["a folder", "/folder/work", "folder-work"],
    ["a label", "/tag/bills", "tag-bills"],
    ["an alias", "/alias/shop", "alias-shop"],
    ["a system folder", "/archive", "archive"],
  ])("shows %s without the old message in any frame", async (_, path, view) => {
    await open_message("m1");
    await act(async () => {
      go(path);
    });

    expect(page.current_view).toBe(view);
    expect(page.split_email_id).toBeNull();
    expect(mixed_frames("inbox|m1")).toEqual([]);
  });

  it("never shows the old list on its own while the menu changes view", async () => {
    await open_message("m1");
    await act(async () => {
      page.handle_header_view_change("/sent");
    });

    expect(page.current_view).toBe("sent");
    expect(frames).not.toContainEqual({ view: "inbox", open_id: null });
    expect(mixed_frames("inbox|m1")).toEqual([]);
  });

  it("restores the message with its list when you go back and forward", async () => {
    await act(async () => {
      go("/#m1");
    });
    await act(async () => {
      go("/sent#m2");
    });
    expect(page.split_email_id).toBe("m2");

    frames = [];
    await act(async () => {
      go(-1);
    });
    expect(page.current_view).toBe("inbox");
    expect(page.split_email_id).toBe("m1");
    expect(
      frames.filter((f) => f.view === "inbox" && f.open_id !== "m1"),
    ).toEqual([]);

    frames = [];
    await act(async () => {
      go(1);
    });
    expect(page.split_email_id).toBe("m2");
    expect(
      frames.filter((f) => f.view === "sent" && f.open_id !== "m2"),
    ).toEqual([]);
  });

  it("ends fast repeated switching on the last view with nothing left open", async () => {
    await open_message("m1");
    await act(async () => {
      for (const path of ["/sent", "/folder/work", "/", "/archive"]) {
        page.handle_header_view_change(path);
      }
    });

    expect(page.current_view).toBe("archive");
    expect(page.split_email_id).toBeNull();
    expect(mixed_frames("inbox|m1")).toEqual([]);
  });
});
