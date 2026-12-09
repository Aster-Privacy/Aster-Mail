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
  close_push_notifications,
  in_quiet_hours,
  mail_notification_tag,
  push_notification_tag,
  sign_in_session_of,
} from "@/lib/push_notify_policy";

const ITEM_ID = "0b6f1d1e-8c1a-4b7e-9f3a-2d4c5e6f7a8b";

describe("push notification policy", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("tags a new mail push the same way the open page tags it", () => {
    expect(mail_notification_tag("new_mail", ITEM_ID)).toBe(`email-${ITEM_ID}`);
  });

  it("gives a sign-in alert and its notice mail one shared tag", () => {
    const session_id = "5d1c2b3a-4e5f-4a6b-8c7d-9e0f1a2b3c4d";
    const alert = { type: "login_alert", session_id, device: "desktop" };
    const notice_mail = {
      type: "new_mail",
      item_id: ITEM_ID,
      sign_in_notice: { session_id },
    };

    expect(push_notification_tag(alert)).toBe(`sign_in-${session_id}`);
    expect(push_notification_tag(notice_mail)).toBe(
      push_notification_tag(alert),
    );
    expect(sign_in_session_of(notice_mail)).toBe(session_id);
  });

  it("tags ordinary pushes by item", () => {
    expect(push_notification_tag({ type: "new_mail", item_id: ITEM_ID })).toBe(
      `email-${ITEM_ID}`,
    );
    expect(sign_in_session_of({ type: "new_mail", item_id: ITEM_ID })).toBe(
      null,
    );
    expect(
      sign_in_session_of({ type: "login_alert", session_id: "not an id" }),
    ).toBe(null);
    expect(push_notification_tag(null)).toBe("default");
  });

  it("keeps the reaction and fallback tags", () => {
    expect(mail_notification_tag("reaction", ITEM_ID)).toBe(
      `reaction_${ITEM_ID}`,
    );
    expect(mail_notification_tag("new_mail", "not an id")).toBe("new_mail");
    expect(mail_notification_tag(undefined, undefined)).toBe("default");
  });

  it("stays quiet inside an overnight window", () => {
    const quiet = { enabled: true, start: "22:00", end: "7:30" };

    expect(in_quiet_hours(quiet, new Date(2026, 0, 1, 23, 15))).toBe(true);
    expect(in_quiet_hours(quiet, new Date(2026, 0, 1, 6, 59))).toBe(true);
    expect(in_quiet_hours(quiet, new Date(2026, 0, 1, 7, 30))).toBe(false);
    expect(in_quiet_hours(quiet, new Date(2026, 0, 1, 12, 0))).toBe(false);
    expect(
      in_quiet_hours(
        { ...quiet, enabled: false },
        new Date(2026, 0, 1, 23, 15),
      ),
    ).toBe(false);
    expect(in_quiet_hours(null, new Date(2026, 0, 1, 23, 15))).toBe(false);
  });

  it("closes only the push notifications a burst replaces", async () => {
    const replaced = { tag: `email-${ITEM_ID}`, close: vi.fn() };
    const unrelated = { tag: "guard_1", close: vi.fn() };
    const registration = {
      getNotifications: vi.fn().mockResolvedValue([replaced, unrelated]),
    };

    vi.stubGlobal("navigator", {
      serviceWorker: {
        getRegistration: vi.fn().mockResolvedValue(registration),
      },
    });

    await close_push_notifications([
      mail_notification_tag("new_mail", ITEM_ID),
    ]);

    expect(replaced.close).toHaveBeenCalledTimes(1);
    expect(unrelated.close).not.toHaveBeenCalled();
  });
});
