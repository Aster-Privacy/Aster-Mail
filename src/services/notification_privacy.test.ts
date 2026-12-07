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
import { describe, expect, it } from "vitest";

import {
  apply_notification_privacy,
  GENERIC_NOTIFICATION_ICON,
} from "@/services/notification_privacy";
import {
  DEFAULT_PREFERENCES,
  sanitize_notification_content,
} from "@/services/api/preferences";

const generic = { title: "Aster Mail", body: "You have a new email" };

function full_input() {
  return {
    title: "Ada Lovelace",
    body: "Quarterly numbers",
    icon: "/api/images/v1/favicon/analytical.engine",
    tag: "email-4f0c2a8e",
    data: { email_id: "4f0c2a8e" },
  };
}

describe("apply_notification_privacy", () => {
  it("keeps sender, subject and sender icon in full mode", () => {
    expect(apply_notification_privacy(full_input(), "full", generic)).toEqual(
      full_input(),
    );
  });

  it("keeps the sender and drops subject and icon in sender only mode", () => {
    const result = apply_notification_privacy(
      full_input(),
      "sender_only",
      generic,
    );

    expect(result.title).toBe("Ada Lovelace");
    expect(result.body).toBe("You have a new email");
    expect(result.icon).toBe(GENERIC_NOTIFICATION_ICON);
    expect(JSON.stringify(result)).not.toContain("Quarterly");
    expect(JSON.stringify(result)).not.toContain("analytical");
  });

  it("drops sender, subject and icon in hidden mode", () => {
    const result = apply_notification_privacy(full_input(), "hidden", generic);

    expect(result.title).toBe("Aster Mail");
    expect(result.body).toBe("You have a new email");
    expect(result.icon).toBe(GENERIC_NOTIFICATION_ICON);
    expect(JSON.stringify(result)).not.toContain("Ada");
    expect(JSON.stringify(result)).not.toContain("Quarterly");
    expect(JSON.stringify(result)).not.toContain("analytical");
  });

  it("uses the batch text for several emails in hidden mode", () => {
    const result = apply_notification_privacy(
      { ...full_input(), tag: "email-burst" },
      "hidden",
      { title: "Aster Mail", body: "You have 3 new emails" },
    );

    expect(result.body).toBe("You have 3 new emails");
    expect(result.tag).toBe("email-burst");
  });

  it("does not mutate its input", () => {
    const input = full_input();

    apply_notification_privacy(input, "hidden", generic);

    expect(input).toEqual(full_input());
  });
});

describe("notification content preference", () => {
  it("defaults to full so existing users see no change", () => {
    expect(DEFAULT_PREFERENCES.notification_content).toBe("full");
  });

  it("accepts only known values", () => {
    expect(sanitize_notification_content("sender_only")).toBe("sender_only");
    expect(sanitize_notification_content("hidden")).toBe("hidden");
    expect(sanitize_notification_content("full")).toBe("full");
    expect(sanitize_notification_content("everything")).toBe("full");
    expect(sanitize_notification_content(undefined)).toBe("full");
    expect(sanitize_notification_content(null)).toBe("full");
  });
});
