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
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  adopt_shared_session,
  begin_shared_sign_in,
  end_shared_sign_in,
  holds_current_shared_session,
  is_signing_in_shared,
  note_shared_sign_in,
  on_shared_session_withdrawn,
  read_shared_session_mark,
  take_shared_sign_in,
  withdraw_shared_session,
} from "./shared_session_withdrawal";

const KEY = "astermail_shared_session_withdrawn_shared-1";
const CHANNEL = "astermail_shared_session_withdrawn";

const stops: Array<() => void> = [];

function listen() {
  const heard = vi.fn();

  stops.push(on_shared_session_withdrawn(heard));

  return heard;
}

afterEach(() => {
  while (stops.length > 0) stops.pop()?.();
});

describe("shared session withdrawal across tabs", () => {
  it("hears another tab close a shared session through storage", () => {
    const heard = listen();

    window.dispatchEvent(
      new StorageEvent("storage", { key: KEY, newValue: "closed" }),
    );
    window.dispatchEvent(
      new StorageEvent("storage", { key: "astermail_other", newValue: "x" }),
    );

    expect(heard).toHaveBeenCalledTimes(1);
    expect(heard).toHaveBeenCalledWith("shared-1");
  });

  it("hears another tab close a shared session through the channel", async () => {
    const heard = listen();
    const other_tab = new BroadcastChannel(CHANNEL);

    try {
      other_tab.postMessage({ account_id: "shared-1", source: "other-tab" });
      await vi.waitFor(() => expect(heard).toHaveBeenCalledWith("shared-1"));
    } finally {
      other_tab.close();
    }
  });

  it("ignores its own close and tells other tabs about it", async () => {
    const heard = listen();
    const other_tab = new BroadcastChannel(CHANNEL);
    const other_heard = vi.fn();

    other_tab.addEventListener("message", (event) => other_heard(event.data));
    try {
      withdraw_shared_session("shared-1");
      await vi.waitFor(() =>
        expect(other_heard).toHaveBeenCalledWith(
          expect.objectContaining({ account_id: "shared-1" }),
        ),
      );
    } finally {
      other_tab.close();
    }

    expect(heard).not.toHaveBeenCalled();
    expect(localStorage.getItem(KEY)).not.toBeNull();
  });

  it("stops holding a session another tab closed until it signs in again", () => {
    adopt_shared_session("shared-1");
    expect(holds_current_shared_session("shared-1")).toBe(true);

    localStorage.setItem(KEY, "closed-elsewhere");
    expect(holds_current_shared_session("shared-1")).toBe(false);

    adopt_shared_session("shared-1");
    expect(holds_current_shared_session("shared-1")).toBe(true);
  });

  it("stops listening once unsubscribed", () => {
    const heard = vi.fn();
    const stop = on_shared_session_withdrawn(heard);

    stop();
    window.dispatchEvent(
      new StorageEvent("storage", { key: KEY, newValue: "closed" }),
    );

    expect(heard).not.toHaveBeenCalled();
  });
});

describe("shared sign-in marks", () => {
  it("keeps one mark for each shared sign-in on the same mailbox", () => {
    const mark = read_shared_session_mark("shared-2");

    note_shared_sign_in("shared-2", mark);
    note_shared_sign_in("shared-2", mark);

    expect(take_shared_sign_in("shared-2")).toEqual({ mark });
    expect(take_shared_sign_in("shared-2")).toEqual({ mark });
    expect(take_shared_sign_in("shared-2")).toBeNull();
  });
});

describe("shared sign-ins in progress", () => {
  it("counts a mailbox as signing in from the mark until the sign-in ends", () => {
    const mark = read_shared_session_mark("shared-3");

    expect(is_signing_in_shared("shared-3")).toBe(false);
    note_shared_sign_in("shared-3", mark);
    expect(is_signing_in_shared("shared-3")).toBe(true);
    take_shared_sign_in("shared-3");
    begin_shared_sign_in("shared-3");
    expect(is_signing_in_shared("shared-3")).toBe(true);
    end_shared_sign_in("shared-3");
    expect(is_signing_in_shared("shared-3")).toBe(false);
  });

  it("stays signing in while any overlapping sign-in is still open", () => {
    begin_shared_sign_in("shared-4");
    begin_shared_sign_in("shared-4");
    end_shared_sign_in("shared-4");
    expect(is_signing_in_shared("shared-4")).toBe(true);
    end_shared_sign_in("shared-4");
    end_shared_sign_in("shared-4");
    expect(is_signing_in_shared("shared-4")).toBe(false);
  });
});
