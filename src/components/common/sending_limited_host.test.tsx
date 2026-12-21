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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  user: { id: "u1" } as { id: string } | null,
  toast: vi.fn(),
  get: vi.fn(),
  resume: vi.fn(),
}));

vi.mock("@aster/ui", async (load_original) => ({
  ...(await load_original<Record<string, unknown>>()),
  show_toast: mocks.toast,
}));
vi.mock("@/contexts/auth/use_auth_hook", () => ({
  use_auth: () => ({ user: mocks.user }),
}));
vi.mock("@/services/api/client", () => ({ api_client: { get: mocks.get } }));
vi.mock("@/native/offline_queue", () => ({ resume_held_sends: mocks.resume }));

import { SendingLimitedHost } from "./sending_limited_host";

import { show_toast } from "@/components/toast/simple_toast";
import { I18nProvider } from "@/lib/i18n/context";
import { notify_billing_updated } from "@/lib/payment_action";
import {
  block_if_sending_limited,
  is_sending_limited,
  note_sending_limited,
  reset_sending_state,
} from "@/services/sending_state";
import {
  close_upgrade_modal,
  get_upgrade_snapshot,
  show_upgrade_plans,
} from "@/stores/upgrade_store";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const shared_body =
  "We've limited sending on this account while we review some unusual activity. You can still read, search and export all of your mail.";
const verify_sentence =
  "Upgrading to a paid plan verifies your account and turns sending back on.";

let root: Root;
let container: HTMLDivElement;

function set_status(limited: boolean, can_verify = true) {
  mocks.get.mockResolvedValue({
    data: {
      sending_limited: limited,
      sending_limit_can_verify_by_upgrade: can_verify,
    },
  });
}

async function settle(duration_ms = 20) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(duration_ms);
  });
}

async function open_dialog() {
  await act(async () => {
    mocks.toast.mock.calls.at(-1)![3].on_click();
  });
  await settle();
}

function button(label: string): HTMLButtonElement | undefined {
  return Array.from(document.body.querySelectorAll("button")).find(
    (item) => item.textContent?.trim() === label,
  );
}

beforeEach(async () => {
  vi.useFakeTimers();
  reset_sending_state();
  close_upgrade_modal();
  mocks.user = { id: "u1" };
  mocks.toast.mockReset();
  mocks.resume.mockReset();
  mocks.get.mockReset();
  set_status(true);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root.render(
      <I18nProvider default_language="en">
        <SendingLimitedHost />
      </I18nProvider>,
    );
  });
  await settle();
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  close_upgrade_modal();
  reset_sending_state();
  vi.useRealTimers();
});

describe("SendingLimitedHost", () => {
  it("loads the state at start without showing anything", () => {
    expect(mocks.get).toHaveBeenCalledTimes(1);
    expect(is_sending_limited()).toBe(true);
    expect(mocks.toast).not.toHaveBeenCalled();
  });

  it("shows one toast for a blocked send, whichever caller reports it", async () => {
    await act(async () => {
      block_if_sending_limited();
      show_toast("Sending is limited", "error");
    });

    expect(mocks.toast).toHaveBeenCalledTimes(1);
    expect(mocks.toast).toHaveBeenCalledWith(
      "Sending is limited",
      "warning",
      8000,
      expect.objectContaining({ label: "Upgrade" }),
    );
  });

  it("leads from the toast to the upgrade plans", async () => {
    await act(async () => {
      block_if_sending_limited();
    });
    await open_dialog();

    expect(document.body.textContent).toContain(
      `${shared_body} ${verify_sentence}`,
    );
    expect(button("Not now")).toBeDefined();

    await act(async () => button("Upgrade to verify")!.click());
    await settle(200);

    expect(get_upgrade_snapshot().is_open).toBe(true);
  });

  it("never suggests upgrading when it does not apply", async () => {
    set_status(true, false);
    await act(async () => {
      note_sending_limited({ can_verify_by_upgrade: false });
    });
    await settle();

    expect(mocks.toast.mock.calls[0][3].label).toBe("Learn more");
    await open_dialog();

    expect(document.body.textContent).toContain(shared_body);
    expect(document.body.textContent).not.toContain(verify_sentence);
    expect(button("Upgrade to verify")).toBeUndefined();
    expect(button("Not now")).toBeUndefined();

    await act(async () => button("Close")!.click());
    await settle(200);

    expect(get_upgrade_snapshot().is_open).toBe(false);
  });

  it("turns sending back on after a purchase", async () => {
    await act(async () => notify_billing_updated());
    await settle();
    expect(is_sending_limited()).toBe(true);

    set_status(false);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(3100);
    });

    expect(is_sending_limited()).toBe(false);
    expect(mocks.resume).toHaveBeenCalledTimes(1);
  });

  it.each(["aster:plan-changed", "focus"])(
    "checks again on %s",
    async (name) => {
      set_status(false);
      await act(async () => {
        window.dispatchEvent(new Event(name));
      });
      await settle();

      expect(is_sending_limited()).toBe(false);
    },
  );

  it("checks again when the upgrade plans close", async () => {
    await act(async () => show_upgrade_plans());
    set_status(false);
    expect(is_sending_limited()).toBe(true);
    await act(async () => close_upgrade_modal());
    await settle();

    expect(is_sending_limited()).toBe(false);
  });
});
