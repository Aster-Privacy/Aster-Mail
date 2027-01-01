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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { UserPreferences } from "@/services/api/preferences";

const invoke_mock = vi.fn();

vi.mock("@tauri-apps/api/core", () => ({
  invoke: (...args: unknown[]) => invoke_mock(...args),
}));

vi.mock("@tauri-apps/plugin-notification", () => ({
  isPermissionGranted: async () => true,
  requestPermission: async () => "granted",
}));

vi.mock("@/components/toast/toast_action_router", () => ({
  open_message_in_view_mode: vi.fn(),
}));

vi.mock("@/services/iconic_sounds", () => ({
  play_iconic_sound: vi.fn(),
}));

import { DEFAULT_PREFERENCES } from "@/services/api/preferences";
import { show_notification } from "@/services/notification_service";

const created: { title: string; options: Record<string, unknown> }[] = [];

class FakeNotification {
  static permission = "granted";
  onclick: (() => void) | null = null;

  constructor(title: string, options: Record<string, unknown>) {
    created.push({ title, options });
  }

  close(): void {}
}

function preferences(
  mode: UserPreferences["notification_content"],
): UserPreferences {
  return {
    ...DEFAULT_PREFERENCES,
    desktop_notifications: true,
    notify_new_email: true,
    notify_replies: true,
    quiet_hours_enabled: false,
    sound: false,
    notification_content: mode,
  };
}

function arrival(count_text?: string) {
  return {
    title: "Ada Lovelace",
    body: "Quarterly numbers",
    icon: "/api/images/v2/favicon/analytical.engine",
    tag: "email-4f0c2a8e",
    data: { email_id: "4f0c2a8e" },
    generic: {
      title: "Aster Mail",
      body: count_text ?? "You have a new email",
    },
  };
}

describe("show_notification content modes on the web", () => {
  beforeEach(() => {
    created.length = 0;
    vi.stubGlobal("Notification", FakeNotification);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows sender, subject and sender icon in full mode", async () => {
    await show_notification("new_email", arrival(), preferences("full"));

    expect(created).toHaveLength(1);
    expect(created[0].title).toBe("Ada Lovelace");
    expect(created[0].options.body).toBe("Quarterly numbers");
    expect(created[0].options.icon).toBe(
      "/api/images/v2/favicon/analytical.engine",
    );
  });

  it("shows only the sender in sender only mode", async () => {
    await show_notification("new_email", arrival(), preferences("sender_only"));

    expect(created[0].title).toBe("Ada Lovelace");
    expect(created[0].options.body).toBe("You have a new email");
    expect(created[0].options.icon).toBe("/pwa-192x192.png");
    expect(JSON.stringify(created[0].options)).not.toContain("Quarterly");
  });

  it("shows neither sender nor subject in hidden mode", async () => {
    await show_notification("new_email", arrival(), preferences("hidden"));

    expect(created[0].title).toBe("Aster Mail");
    expect(created[0].options.body).toBe("You have a new email");
    expect(created[0].options.icon).toBe("/pwa-192x192.png");
    expect(JSON.stringify(created[0])).not.toContain("Ada");
    expect(JSON.stringify(created[0])).not.toContain("Quarterly");
    expect(JSON.stringify(created[0])).not.toContain("analytical");
  });

  it("uses the batch text in hidden mode", async () => {
    await show_notification(
      "new_email",
      { ...arrival("You have 4 new emails"), tag: "email-burst" },
      preferences("hidden"),
    );

    expect(created[0].options.body).toBe("You have 4 new emails");
  });

  it("redacts replies the same way", async () => {
    await show_notification("reply", arrival(), preferences("hidden"));

    expect(created[0].title).toBe("Aster Mail");
    expect(JSON.stringify(created[0])).not.toContain("Ada");
  });

  it("falls back to the generic text when a caller passes none", async () => {
    await show_notification(
      "new_email",
      { ...arrival(), generic: undefined },
      preferences("hidden"),
    );

    expect(created[0].title).toBe("Aster Mail");
    expect(created[0].options.body).toBe("You have a new email");
  });

  it("treats a missing preference as full", async () => {
    const prefs = preferences("full") as Partial<UserPreferences>;

    delete prefs.notification_content;
    await show_notification("new_email", arrival(), prefs as UserPreferences);

    expect(created[0].title).toBe("Ada Lovelace");
  });

  it("leaves reaction notifications unchanged", async () => {
    await show_notification(
      "reaction",
      {
        title: "Aster Mail",
        body: "You have a new reaction",
        tag: "reaction-4f0c2a8e",
        data: { email_id: "4f0c2a8e" },
      },
      preferences("hidden"),
    );

    expect(created[0].title).toBe("Aster Mail");
    expect(created[0].options.body).toBe("You have a new reaction");
  });
});

describe("show_notification where only the service worker may notify", () => {
  const show_from_worker = vi.fn();
  const get_registration = vi.fn();

  class ThrowingNotification {
    static permission = "granted";

    constructor() {
      throw new TypeError("Illegal constructor");
    }
  }

  beforeEach(() => {
    show_from_worker.mockReset();
    show_from_worker.mockResolvedValue(undefined);
    get_registration.mockReset();
    get_registration.mockResolvedValue({ showNotification: show_from_worker });
    vi.stubGlobal("Notification", ThrowingNotification);
    Object.defineProperty(navigator, "serviceWorker", {
      value: { getRegistration: () => get_registration() },
      configurable: true,
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    delete (navigator as unknown as Record<string, unknown>).serviceWorker;
  });

  it("shows the message through the service worker", async () => {
    await expect(
      show_notification("new_email", arrival(), preferences("sender_only")),
    ).resolves.toBe("shown");

    expect(show_from_worker).toHaveBeenCalledTimes(1);
    expect(show_from_worker).toHaveBeenCalledWith("Ada Lovelace", {
      body: "You have a new email",
      icon: "/pwa-192x192.png",
      tag: "email-4f0c2a8e",
      data: { url: "/email/4f0c2a8e" },
    });
  });

  it("reports that nothing was shown when both ways fail", async () => {
    show_from_worker.mockRejectedValue(new TypeError("no active worker"));

    await expect(
      show_notification("new_email", arrival(), preferences("full")),
    ).resolves.toBe("not_shown");

    get_registration.mockResolvedValue(undefined);

    await expect(
      show_notification("new_email", arrival(), preferences("full")),
    ).resolves.toBe("not_shown");
  });
});

describe("show_notification content modes on the desktop app", () => {
  beforeEach(() => {
    invoke_mock.mockReset();
    invoke_mock.mockResolvedValue(undefined);
    Object.defineProperty(window, "__TAURI_INTERNALS__", {
      value: {},
      configurable: true,
    });
  });

  afterEach(() => {
    delete (window as unknown as Record<string, unknown>).__TAURI_INTERNALS__;
  });

  function shown(): Record<string, unknown> {
    const call = invoke_mock.mock.calls.find(
      ([command]) => command === "show_mail_notification",
    );

    return call?.[1] as Record<string, unknown>;
  }

  it("sends sender and subject to the native layer in full mode", async () => {
    await show_notification("new_email", arrival(), preferences("full"));

    expect(shown()).toEqual({
      title: "Ada Lovelace",
      body: "Quarterly numbers",
      emailId: "4f0c2a8e",
    });
  });

  it("sends only the sender in sender only mode", async () => {
    await show_notification("new_email", arrival(), preferences("sender_only"));

    expect(shown()).toEqual({
      title: "Ada Lovelace",
      body: "You have a new email",
      emailId: "4f0c2a8e",
    });
  });

  it("sends generic text to the native layer in hidden mode", async () => {
    await show_notification("new_email", arrival(), preferences("hidden"));

    expect(shown()).toEqual({
      title: "Aster Mail",
      body: "You have a new email",
      emailId: "4f0c2a8e",
    });
  });
});
