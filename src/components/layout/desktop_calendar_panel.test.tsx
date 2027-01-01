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
import type { DecryptedCalendarEvent } from "@/types/calendar";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import {
  DesktopCalendarPanel,
  resolve_desktop_calendar_gate,
} from "./desktop_calendar_panel";
import { clear_desktop_subscription_cache } from "./use_desktop_subscriptions";

const h = vi.hoisted(() => ({
  auth: {
    user: { id: "user_a", email: "a@example.org" } as {
      id: string;
      email: string;
    } | null,
    is_loading: false,
    is_authenticated: true,
    has_keys: true,
    current_account_id: "acct_a" as string | null,
    vault: null,
  },
  agenda: {
    events: [] as unknown[],
    up_next_events: [] as unknown[],
    calendars: [] as unknown[],
    calendar_count: 0,
    status: "ready" as string,
    refresh_failed: false,
    retry: vi.fn(),
  },
  agenda_calls: [] as { account_id: string | null }[],
  locked: false,
  has_vault: true,
  preferences: {} as Record<string, unknown>,
  contacts: [] as unknown[],
  load_contacts: vi.fn(),
  open_external: vi.fn(),
  open_calendar_externally: vi.fn(),
  create_event: vi.fn(),
  fetch_feed: vi.fn<(url: string) => Promise<string | null>>(),
}));

vi.mock("@/services/calendar/subscription_feed", () => ({
  fetch_subscription_feed: h.fetch_feed,
}));

vi.mock("@/contexts/auth/use_auth_hook", () => ({
  use_auth: () => h.auth,
}));

vi.mock("@/components/layout/use_desktop_agenda", () => ({
  AGENDA_REFRESH_INTERVAL_MS: 300_000,
  use_desktop_agenda: (options: { account_id: string | null }) => {
    h.agenda_calls.push({ account_id: options.account_id });

    return h.agenda;
  },
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: {
      time_format: "24h",
      calendar_week_starts_on: "monday",
      ...h.preferences,
    },
  }),
}));

vi.mock("@/services/contact_suggestion_pool", () => ({
  get_cached_suggestion_pool: () => null,
  load_suggestion_pool: h.load_contacts,
  subscribe_suggestion_pool: () => () => {},
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: { name?: string }) =>
      params?.name ? `${key}:${params.name}` : key,
    language: "en",
  }),
}));

vi.mock("@/services/app_lock_store", () => ({
  get_app_lock_config: () => ({ enabled: h.locked }),
  is_session_unlocked: () => false,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  has_vault_in_memory_for: () => h.has_vault,
}));

vi.mock("@/utils/open_link", () => ({
  open_external: h.open_external,
}));

vi.mock("@/components/layout/open_calendar_externally", () => ({
  open_calendar_externally: h.open_calendar_externally,
}));

vi.mock("@/services/api/calendar", () => ({
  create_event: h.create_event,
  set_default_calendar_names: vi.fn(),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function make_event(
  overrides: Partial<DecryptedCalendarEvent> = {},
): DecryptedCalendarEvent {
  const start = new Date();

  start.setHours(12, 0, 0, 0);
  const end = new Date(start.getTime() + 30 * 60_000);

  return {
    id: "evt_1",
    calendar_id: "cal_1",
    title: "Design review",
    description: "<p>Bring <b>notes</b></p>",
    location: "Room 4",
    starts_at: start.toISOString(),
    ends_at: end.toISOString(),
    is_all_day: false,
    status: "confirmed",
    attendees: [],
    tags: [],
    reminder_minutes: null,
    color: null,
    availability: "busy",
    visibility: "default",
    event_kind: "default",
    is_completed: false,
    working_location: null,
    conference_url: "",
    guests_can_modify: false,
    guests_can_invite: false,
    guests_can_see_guests: true,
    recurrence: null,
    recurrence_exceptions: [],
    recurrence_master_id: null,
    occurrence_start: null,
    created_at: "2026-01-01T00:00:00.000Z",
    updated_at: "2026-01-01T00:00:00.000Z",
    ...overrides,
  };
}

const ready_calendar = {
  id: "cal_1",
  name: "Personal",
  color: "#3b82f6",
  icon: "calendar",
  is_visible: true,
  is_default: true,
};

describe("resolve_desktop_calendar_gate", () => {
  const base = {
    is_loading: false,
    is_authenticated: true,
    account_id: "acct",
    user_id: "user",
    has_keys: true,
    is_locked: false,
    has_vault: true,
  };

  it("orders loading, signed out, locked, keys, and ready", () => {
    expect(resolve_desktop_calendar_gate({ ...base, is_loading: true })).toBe(
      "loading",
    );
    expect(
      resolve_desktop_calendar_gate({ ...base, is_authenticated: false }),
    ).toBe("signed_out");
    expect(resolve_desktop_calendar_gate({ ...base, account_id: null })).toBe(
      "signed_out",
    );
    expect(
      resolve_desktop_calendar_gate({
        ...base,
        is_locked: true,
        has_keys: false,
      }),
    ).toBe("locked");
    expect(resolve_desktop_calendar_gate({ ...base, has_keys: false })).toBe(
      "keys",
    );
    expect(resolve_desktop_calendar_gate({ ...base, has_vault: false })).toBe(
      "keys",
    );
    expect(resolve_desktop_calendar_gate(base)).toBe("ready");
  });
});

describe("DesktopCalendarPanel", () => {
  let container: HTMLDivElement;
  let root: Root;
  let on_close: ReturnType<typeof vi.fn<() => void>>;

  const render = async (is_open = true) => {
    await act(async () => {
      root.render(
        <DesktopCalendarPanel is_open={is_open} on_close={on_close} />,
      );
    });
  };

  const text = () => container.textContent ?? "";

  const press_escape = async (target: Element | null) => {
    await act(async () => {
      target?.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      );
    });
  };

  const click = async (element: Element | null | undefined) => {
    await act(async () => {
      (element as HTMLElement | null)?.click();
    });
  };

  const find_button = (label: string) =>
    Array.from(container.querySelectorAll("button")).find(
      (button) =>
        button.textContent?.includes(label) ||
        button.getAttribute("aria-label") === label,
    );

  beforeEach(() => {
    h.auth.user = { id: "user_a", email: "a@example.org" };
    h.auth.is_loading = false;
    h.auth.is_authenticated = true;
    h.auth.has_keys = true;
    h.auth.current_account_id = "acct_a";
    h.agenda.events = [];
    h.agenda.up_next_events = [];
    h.agenda.calendars = [ready_calendar];
    h.agenda.calendar_count = 1;
    h.agenda.status = "ready";
    h.agenda.refresh_failed = false;
    h.agenda.retry = vi.fn();
    h.agenda_calls.length = 0;
    h.locked = false;
    h.has_vault = true;
    h.preferences = {};
    h.contacts = [];
    h.load_contacts.mockReset();
    h.load_contacts.mockImplementation(() => Promise.resolve(h.contacts));
    h.open_external.mockReset();
    h.open_calendar_externally.mockReset();
    h.create_event.mockReset();
    h.fetch_feed.mockReset();
    h.fetch_feed.mockResolvedValue(null);
    clear_desktop_subscription_cache();
    localStorage.clear();
    on_close = vi.fn<() => void>();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
  });

  const contact_born_in = (days_ahead: number, name = "Robin") => {
    const day = new Date();

    day.setDate(day.getDate() + days_ahead);
    const month = String(day.getMonth() + 1).padStart(2, "0");
    const date = String(day.getDate()).padStart(2, "0");

    return {
      id: `contact_${name}`,
      first_name: name,
      last_name: "Vale",
      birthday: `--${month}-${date}`,
    };
  };

  const all_day = () =>
    container.querySelector('[data-testid="desktop_calendar_all_day"]');
  const step_days = async (count: number) => {
    for (let index = 0; index < count; index += 1) {
      await click(find_button("calendar.panel_next_day"));
    }
  };

  it("shows a contact birthday that falls today", async () => {
    h.contacts = [contact_born_in(0)];
    await render();

    expect(all_day()?.textContent).toContain(
      "calendar.birthday_title:Robin Vale",
    );
    expect(
      container.querySelector('[data-testid="desktop_calendar_empty_day"]'),
    ).toBeNull();
  });

  it("lists a contact birthday in the coming days", async () => {
    h.contacts = [contact_born_in(3)];
    await render();
    await step_days(3);

    expect(all_day()?.textContent).toContain(
      "calendar.birthday_title:Robin Vale",
    );
  });

  it.each(["calendar_birthdays_hidden", "calendar_birthdays_removed"])(
    "loads no contacts when %s is on",
    async (setting) => {
      h.preferences = { [setting]: true };
      h.contacts = [contact_born_in(0)];
      await render();

      expect(text()).not.toContain("calendar.birthday_title");
      expect(h.load_contacts).not.toHaveBeenCalled();
    },
  );

  it("hides saved birthday events when birthdays are hidden", async () => {
    h.preferences = { calendar_birthdays_hidden: true };
    h.agenda.events = [
      make_event({ title: "Sam turns 30", event_kind: "birthday" }),
    ];
    await render();

    expect(text()).not.toContain("Sam turns 30");
  });

  it("shows birthdays before the account has any calendar", async () => {
    h.agenda.status = "empty";
    h.agenda.calendars = [];
    h.agenda.calendar_count = 0;
    h.contacts = [contact_born_in(1)];
    await render();
    await step_days(1);

    expect(all_day()?.textContent).toContain(
      "calendar.birthday_title:Robin Vale",
    );
  });

  it("opens a birthday and goes back", async () => {
    h.contacts = [contact_born_in(0)];
    await render();
    await click(all_day()?.querySelector("button"));

    expect(text()).toContain("calendar.birthday_title:Robin Vale");
    expect(find_button("common.back")).toBeDefined();
    expect(find_button("calendar.panel_open_event")).toBeUndefined();
  });

  it("does not draw a draft when there is no calendar to hold it", async () => {
    h.agenda.status = "empty";
    h.agenda.calendars = [];
    h.agenda.calendar_count = 0;
    h.contacts = [contact_born_in(1)];
    await render();
    const grid = container.querySelector(
      '[data-testid="desktop_calendar_grid"]',
    );

    await act(async () => {
      grid?.dispatchEvent(
        new MouseEvent("pointerdown", {
          bubbles: true,
          button: 0,
          clientY: 480,
        }),
      );
      grid?.dispatchEvent(
        new MouseEvent("pointerup", { bubbles: true, button: 0, clientY: 480 }),
      );
    });

    expect(grid).not.toBeNull();
    expect(
      container.querySelector('[data-testid="desktop_calendar_draft"]'),
    ).toBeNull();
  });

  it("loads contacts again when the page becomes visible", async () => {
    await render();
    h.contacts = [contact_born_in(0)];

    await act(async () => {
      document.dispatchEvent(new Event("visibilitychange"));
    });

    expect(text()).toContain("calendar.birthday_title:Robin Vale");
  });

  it("does not load anything before the panel first opens", async () => {
    await render(false);

    expect(h.agenda_calls).toHaveLength(0);
    expect(h.load_contacts).not.toHaveBeenCalled();
  });

  it("asks a signed-out user to sign in", async () => {
    h.auth.is_authenticated = false;
    h.auth.user = null;
    h.auth.current_account_id = null;
    await render();

    expect(text()).toContain("calendar.panel_signed_out");
    expect(h.agenda_calls).toHaveLength(0);
  });

  it("asks for an unlock when the app is locked", async () => {
    h.locked = true;
    await render();

    expect(text()).toContain("calendar.panel_locked");
    expect(h.agenda_calls).toHaveLength(0);
  });

  it("waits for keys and lets the user check again", async () => {
    h.has_vault = false;
    await render();

    expect(text()).toContain("calendar.panel_keys_loading");
    expect(h.agenda_calls).toHaveLength(0);

    h.has_vault = true;
    await click(find_button("calendar.panel_try_again"));

    expect(h.agenda_calls.length).toBeGreaterThan(0);
  });

  it("shows the same loading spinner as the other side panels", async () => {
    h.agenda.status = "loading";
    await render();

    const loading = container.querySelector(
      '[data-testid="desktop_calendar_loading"]',
    );

    expect(loading).not.toBeNull();
    expect(loading!.getAttribute("aria-busy")).toBe("true");
    expect(
      container.querySelector('[data-testid="desktop_calendar_now_line"]'),
    ).toBeNull();
    expect(
      container.querySelector('[data-testid="desktop_calendar_day_button"]'),
    ).toBeNull();
  });

  it("shows an error with a working retry when the load fails", async () => {
    h.agenda.status = "failed";
    await render();

    expect(text()).toContain("calendar.panel_load_failed");
    expect(container.querySelector('[role="alert"]')).not.toBeNull();

    await click(find_button("calendar.panel_try_again"));

    expect(h.agenda.retry).toHaveBeenCalledTimes(1);
  });

  it("asks you to sign in instead of offering a retry when the calendar account cannot be confirmed", async () => {
    h.agenda.status = "signed_out";
    await render();

    expect(text()).toContain("calendar.panel_signed_out");
    expect(text()).not.toContain("calendar.panel_load_failed");
    expect(text()).not.toContain("calendar.panel_try_again");
  });

  it("explains when the calendar service is turned off", async () => {
    h.agenda.status = "unavailable";
    await render();

    expect(text()).toContain("calendar.panel_unavailable");
  });

  it("points a new user to Calendar when there are no calendars", async () => {
    h.agenda.status = "empty";
    await render();

    expect(text()).toContain("calendar.panel_no_calendars_title");
    expect(text()).toContain("calendar.panel_no_calendars_hint");
    expect(
      container.querySelector(".contact_empty_state_glyph svg"),
    ).not.toBeNull();
    const open_button = container.querySelector<HTMLButtonElement>(
      ".contact_empty_state_action button",
    );

    expect(open_button?.textContent).toContain("calendar.panel_open_calendar");
    expect(open_button?.className).toContain("aster_pill_filled");

    await click(open_button);

    expect(h.open_calendar_externally).toHaveBeenCalled();
  });

  it("keeps saved events visible when a refresh fails", async () => {
    h.agenda.events = [make_event()];
    h.agenda.refresh_failed = true;
    await render();

    expect(text()).toContain("calendar.panel_refresh_failed");
    expect(text()).toContain("Design review");
  });

  it("opens an event, returns on Escape, then closes on a second Escape", async () => {
    h.agenda.events = [make_event()];
    await render();

    const rows = Array.from(container.querySelectorAll("li button"));

    await click(rows[0]);

    expect(text()).toContain("Room 4");
    expect(text()).toContain("Bring notes");
    expect(container.innerHTML).not.toContain("<b>notes</b>");
    expect(document.activeElement?.getAttribute("aria-label")).toBe(
      "common.back",
    );

    await press_escape(document.activeElement);

    expect(on_close).not.toHaveBeenCalled();
    expect(
      container.querySelector('[data-testid="desktop_calendar_agenda"]'),
    ).not.toBeNull();

    await press_escape(document.body);

    expect(on_close).toHaveBeenCalledTimes(1);
  });

  const stamp = (date: Date) =>
    date
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "");

  const subscription_feed = () => {
    const meeting = new Date();

    meeting.setHours(15, 0, 0, 0);
    const series = new Date(meeting);

    series.setDate(series.getDate() - 14);
    series.setHours(8, 0, 0, 0);
    const later = new Date();

    later.setDate(later.getDate() + 2);
    const all_day_date = `${later.getFullYear()}${String(later.getMonth() + 1).padStart(2, "0")}${String(later.getDate()).padStart(2, "0")}`;

    return [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      "UID:match@example.org",
      `DTSTART:${stamp(meeting)}`,
      `DTEND:${stamp(new Date(meeting.getTime() + 3_600_000))}`,
      "SUMMARY:Club match",
      "LOCATION:North field",
      "END:VEVENT",
      "BEGIN:VEVENT",
      "UID:standup@example.org",
      `DTSTART:${stamp(series)}`,
      `DTEND:${stamp(new Date(series.getTime() + 900_000))}`,
      "RRULE:FREQ=DAILY",
      "SUMMARY:Team standup",
      "END:VEVENT",
      "BEGIN:VEVENT",
      "UID:fair@example.org",
      `DTSTART;VALUE=DATE:${all_day_date}`,
      "SUMMARY:Street fair",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
  };

  const sports = {
    id: "sports",
    url: "webcal://example.org/sports.ics",
    name: "Sports",
    color: "#d81b60",
  };

  it("shows subscribed events next to own events and birthdays", async () => {
    h.preferences = { calendar_ics_subscriptions: [sports] };
    h.agenda.events = [make_event()];
    h.contacts = [contact_born_in(0)];
    h.fetch_feed.mockResolvedValue(subscription_feed());
    await render();
    await act(async () => {});

    expect(text()).toContain("Design review");
    expect(text()).toContain("calendar.birthday_title:Robin Vale");
    expect(text()).toContain("Club match");
    expect(text()).toContain("Team standup");
    expect(h.fetch_feed).toHaveBeenCalledTimes(1);
    expect(h.fetch_feed).toHaveBeenCalledWith(sports.url);

    const match = Array.from(
      container.querySelectorAll<HTMLElement>("[data-event-id]"),
    ).find((element) => element.textContent?.includes("Club match"));

    expect(match?.getAttribute("style")).toContain("#b94a78");

    await step_days(2);

    expect(all_day()?.textContent).toContain("Street fair");
    expect(
      container.querySelector('[data-testid="desktop_calendar_timeline"]')
        ?.textContent,
    ).toContain("Team standup");
  });

  it("does not fetch or show a subscription hidden in Calendar", async () => {
    h.preferences = {
      calendar_ics_subscriptions: [{ ...sports, hidden: true }],
    };
    h.fetch_feed.mockResolvedValue(subscription_feed());
    await render();
    await act(async () => {});

    expect(h.fetch_feed).not.toHaveBeenCalled();
    expect(text()).not.toContain("Club match");
  });

  it("opens a subscribed event read-only with its calendar name", async () => {
    h.preferences = { calendar_ics_subscriptions: [sports] };
    h.fetch_feed.mockResolvedValue(subscription_feed());
    await render();
    await act(async () => {});

    const match = Array.from(
      container.querySelectorAll<HTMLElement>("[data-event-id]"),
    ).find((element) => element.textContent?.includes("Club match"));

    await click(match);

    expect(text()).toContain("Club match");
    expect(text()).toContain("North field");
    expect(text()).toContain("Sports");
    expect(find_button("calendar.panel_open_event")).toBeUndefined();
    await click(find_button("calendar.panel_open_calendar"));
    expect(h.open_calendar_externally).toHaveBeenCalledTimes(1);
    expect(h.open_external).not.toHaveBeenCalled();
  });

  it("keeps own events on screen with no error when a feed fails", async () => {
    h.preferences = { calendar_ics_subscriptions: [sports] };
    h.agenda.events = [make_event()];
    h.fetch_feed.mockResolvedValue(null);
    await render();
    await act(async () => {});

    expect(text()).toContain("Design review");
    expect(container.querySelector('[role="alert"]')).toBeNull();
    expect(
      container.querySelector('[data-testid="desktop_calendar_agenda"]'),
    ).not.toBeNull();
  });

  it("shows own events while a feed is still loading", async () => {
    h.preferences = { calendar_ics_subscriptions: [sports] };
    h.agenda.events = [make_event()];
    h.fetch_feed.mockReturnValue(new Promise(() => {}));
    await render();

    expect(text()).toContain("Design review");
    expect(
      container.querySelector('[data-testid="desktop_calendar_agenda"]'),
    ).not.toBeNull();
  });

  it("shows subscribed events before the account has any calendar", async () => {
    h.agenda.status = "empty";
    h.agenda.calendars = [];
    h.agenda.calendar_count = 0;
    h.preferences = { calendar_ics_subscriptions: [sports] };
    h.fetch_feed.mockResolvedValue(subscription_feed());
    await render();
    await act(async () => {});

    expect(text()).toContain("Club match");
  });

  it("does not fetch feeds when the calendar service is turned off", async () => {
    h.agenda.status = "unavailable";
    h.preferences = { calendar_ics_subscriptions: [sports] };
    await render();

    expect(h.fetch_feed).not.toHaveBeenCalled();
  });

  it("reuses the cached feed when the panel opens again", async () => {
    h.preferences = { calendar_ics_subscriptions: [sports] };
    h.fetch_feed.mockResolvedValue(subscription_feed());
    await render();
    await act(async () => {});
    await act(async () => {
      root.unmount();
    });
    root = createRoot(container);
    await render();
    await act(async () => {});

    expect(text()).toContain("Club match");
    expect(h.fetch_feed).toHaveBeenCalledTimes(1);
  });

  it("opens the event in Calendar through the safe link helper", async () => {
    h.agenda.events = [make_event()];
    await render();
    await click(container.querySelector("li button"));
    await click(find_button("calendar.panel_open_event"));

    const url = new URL(h.open_external.mock.calls[0][0] as string);

    expect(url.origin).toBe("https://calendar.astermail.org");
    expect(url.searchParams.get("event")).toBe("evt_1");
  });

  it("reloads for the new account and leaves the event view on a switch", async () => {
    h.agenda.events = [make_event()];
    await render();
    await click(container.querySelector("li button"));

    h.auth.current_account_id = "acct_b";
    h.auth.user = { id: "user_b", email: "b@example.org" };
    await render();

    expect(h.agenda_calls.at(-1)?.account_id).toBe("acct_b");
    expect(
      container.querySelector('[data-testid="desktop_calendar_agenda"]'),
    ).not.toBeNull();
  });

  it("moves the selected day with the arrow keys", async () => {
    await render();
    await click(
      container.querySelector('[data-testid="desktop_calendar_day_button"]'),
    );

    const selected = () =>
      container.querySelector<HTMLButtonElement>(
        '[role="grid"] button[tabindex="0"]',
      );
    const before = selected()?.getAttribute("aria-label");

    await act(async () => {
      selected()?.dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }),
      );
    });

    expect(selected()?.getAttribute("aria-label")).not.toBe(before);
    expect(document.activeElement).toBe(selected());
  });

  it("starts with the month collapsed and remembers when it is opened", async () => {
    await render();

    const toggle = container.querySelector(
      '[data-testid="desktop_calendar_day_button"]',
    );

    expect(toggle?.getAttribute("aria-expanded")).toBe("false");
    expect(container.querySelector('[role="grid"]')).toBeNull();

    await click(toggle);

    expect(toggle?.getAttribute("aria-expanded")).toBe("true");
    expect(container.querySelector('[role="grid"]')).not.toBeNull();
    expect(localStorage.getItem("aster_calendar_panel_month_open")).toBe("1");
  });

  it("places timed events on the timeline and all-day events above it", async () => {
    h.agenda.events = [
      make_event(),
      make_event({ id: "evt_2", title: "Overlap", location: "" }),
      make_event({
        id: "evt_3",
        title: "Offsite",
        is_all_day: true,
        starts_at: new Date(new Date().setHours(0, 0, 0, 0)).toISOString(),
        ends_at: new Date(
          new Date().setHours(0, 0, 0, 0) + 86_400_000,
        ).toISOString(),
      }),
    ];
    await render();

    const strip = container.querySelector(
      '[data-testid="desktop_calendar_all_day"]',
    );
    const timeline = container.querySelector(
      '[data-testid="desktop_calendar_timeline"]',
    );

    expect(strip?.textContent).toContain("Offsite");
    expect(timeline?.textContent).not.toContain("Offsite");

    const chips = Array.from(
      timeline?.querySelectorAll<HTMLElement>("li") ?? [],
    );

    expect(chips).toHaveLength(2);
    expect(
      chips.every((chip) => chip.getAttribute("style")?.includes("50%")),
    ).toBe(true);
    expect(
      container.querySelector('[data-testid="desktop_calendar_now_line"]'),
    ).not.toBeNull();
  });

  it("tells the user when the selected day is empty", async () => {
    await render();

    expect(
      container.querySelector('[data-testid="desktop_calendar_empty_day"]'),
    ).not.toBeNull();
  });

  it("moves between days and back to today", async () => {
    await render();

    const today_button = find_button("calendar.today");
    const now_line = () =>
      container.querySelector('[data-testid="desktop_calendar_now_line"]');

    expect(today_button?.disabled).toBe(false);
    expect(now_line()).not.toBeNull();

    await click(find_button("calendar.panel_next_day"));

    expect(now_line()).toBeNull();

    await click(today_button);

    expect(now_line()).not.toBeNull();
    expect(today_button?.disabled).toBe(false);
  });

  it("puts Today and the day arrows before the date", async () => {
    await render();

    const today = container.querySelector(
      '[data-testid="desktop_calendar_today"]',
    );
    const date = container.querySelector(
      '[data-testid="desktop_calendar_day_button"]',
    );
    const row = Array.from(
      today?.parentElement?.querySelectorAll("button") ?? [],
    );

    expect(row.indexOf(today as HTMLButtonElement)).toBe(0);
    expect(row[row.length - 1]).toBe(date);
    expect(
      container.querySelector('[data-testid="desktop_calendar_upcoming"]'),
    ).toBeNull();
  });

  it("shows only the weeks that touch the month", async () => {
    await render();
    await click(
      container.querySelector('[data-testid="desktop_calendar_day_button"]'),
    );

    const anchor = new Date();
    const month_prefix = `${anchor.getFullYear()}-${anchor.getMonth()}-`;
    const weeks = Array.from(
      container.querySelectorAll('[role="grid"] [role="row"]'),
    ).slice(1);

    expect(weeks.length).toBeGreaterThanOrEqual(4);
    expect(weeks.length).toBeLessThanOrEqual(6);
    expect(
      weeks.every((week) =>
        Array.from(week.querySelectorAll("[data-mini-day]")).some((day) =>
          day.getAttribute("data-mini-day")?.startsWith(month_prefix),
        ),
      ),
    ).toBe(true);
  });

  it("creates an event from a click on the timeline", async () => {
    h.create_event.mockResolvedValue({ data: make_event({ id: "evt_new" }) });
    await render();

    const grid = container.querySelector(
      '[data-testid="desktop_calendar_grid"]',
    );

    await act(async () => {
      grid?.dispatchEvent(
        new MouseEvent("pointerdown", {
          bubbles: true,
          button: 0,
          clientY: 480,
        }),
      );
      grid?.dispatchEvent(
        new MouseEvent("pointerup", { bubbles: true, button: 0, clientY: 480 }),
      );
    });

    const form = container.querySelector(
      '[data-testid="desktop_calendar_quick_create"]',
    );

    expect(form).not.toBeNull();
    const draft_block = () =>
      container.querySelector('[data-testid="desktop_calendar_draft"]')
        ?.textContent;

    expect(draft_block()).toBe("calendar.untitled_event10:00 - 10:30");

    const input = form?.querySelector("input") as HTMLInputElement;

    expect(document.activeElement).toBe(input);

    await act(async () => {
      const setter = Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value",
      )?.set;

      setter?.call(input, "Planning");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });

    expect(draft_block()).toBe("Planning10:00 - 10:30");
    await act(async () => {
      form?.dispatchEvent(
        new Event("submit", { bubbles: true, cancelable: true }),
      );
    });

    const draft = h.create_event.mock.calls[0][0];
    const starts = new Date(draft.starts_at);

    expect(draft.title).toBe("Planning");
    expect(draft.calendar_id).toBe("cal_1");
    expect(starts.getHours()).toBe(10);
    expect(new Date(draft.ends_at).getTime() - starts.getTime()).toBe(
      30 * 60_000,
    );
    expect(h.agenda.retry).toHaveBeenCalled();
    expect(
      container.querySelector('[data-testid="desktop_calendar_quick_create"]'),
    ).toBeNull();
  });

  it("keeps the form open with an error when saving fails", async () => {
    h.create_event.mockResolvedValue({ data: null });
    await render();
    await click(
      container.querySelector('[data-testid="desktop_calendar_new_event"]'),
    );

    const form = container.querySelector(
      '[data-testid="desktop_calendar_quick_create"]',
    );

    await act(async () => {
      form?.dispatchEvent(
        new Event("submit", { bubbles: true, cancelable: true }),
      );
    });

    expect(text()).toContain("calendar.panel_save_failed");
    expect(
      container.querySelector('[data-testid="desktop_calendar_quick_create"]'),
    ).not.toBeNull();
  });

  it("cancels the new event on Escape without closing the panel", async () => {
    await render();
    await click(
      container.querySelector('[data-testid="desktop_calendar_new_event"]'),
    );

    expect(
      container.querySelector('[data-testid="desktop_calendar_quick_create"]'),
    ).not.toBeNull();

    await press_escape(document.activeElement);

    expect(
      container.querySelector('[data-testid="desktop_calendar_quick_create"]'),
    ).toBeNull();
    expect(on_close).not.toHaveBeenCalled();
  });

  it("closes from the header button", async () => {
    await render();
    await click(find_button("common.close"));

    expect(on_close).toHaveBeenCalledTimes(1);
  });

  it("moves to the new day at midnight only when it showed today", async () => {
    vi.useFakeTimers({ toFake: ["Date", "setInterval", "clearInterval"] });
    try {
      vi.setSystemTime(new Date(2026, 11, 9, 23, 58));
      await render();

      const day_label = () =>
        container.querySelector('[data-testid="desktop_calendar_day_button"]')!
          .textContent;
      const line = () =>
        container.querySelector('[data-testid="desktop_calendar_now_line"]');

      expect(day_label()).toContain("9");
      await act(async () => {
        vi.advanceTimersByTime(5 * 60_000);
      });
      expect(day_label()).toContain("10");
      expect(line()).not.toBeNull();

      await act(async () => {
        container
          .querySelector<HTMLElement>('[aria-label="calendar.panel_next_day"]')!
          .click();
      });
      expect(day_label()).toContain("11");
      await act(async () => {
        vi.setSystemTime(new Date(2026, 11, 12, 0, 1));
        vi.advanceTimersByTime(60_000);
      });
      expect(day_label()).toContain("11");
      expect(line()).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it("drops a half-made event when the panel closes", async () => {
    await render();
    await click(
      container.querySelector('[data-testid="desktop_calendar_new_event"]'),
    );
    await render(false);
    await render();

    expect(
      container.querySelector('[data-testid="desktop_calendar_quick_create"]'),
    ).toBeNull();
    expect(
      container.querySelector('[data-testid="desktop_calendar_draft"]'),
    ).toBeNull();
  });

  it("hides declined events when Calendar is set to hide them", async () => {
    h.agenda.events = [
      make_event({
        title: "Declined sync",
        attendees: [
          { email: "a@example.org", response: "declined" },
        ] as never,
      }),
    ];
    await render();
    expect(text()).toContain("Declined sync");

    h.preferences = { calendar_show_declined_events: false };
    await render();
    expect(text()).not.toContain("Declined sync");
  });

  it("shows the first and last day of an event that spans days", async () => {
    const start = new Date();

    start.setHours(0, 0, 0, 0);
    const end = new Date(start);

    end.setDate(end.getDate() + 3);
    const last = new Date(end.getTime() - 1);
    const format = new Intl.DateTimeFormat("en", { day: "numeric" });

    h.agenda.events = [
      make_event({
        is_all_day: true,
        starts_at: start.toISOString(),
        ends_at: end.toISOString(),
      }),
    ];
    await render();
    await click(all_day()?.querySelector("button"));

    const line = Array.from(container.querySelectorAll("p")).find((element) =>
      element.textContent?.includes(" - "),
    )?.textContent;
    const [first_part, last_part] = (line ?? "").split(" - ");

    expect(first_part).toContain(format.format(start));
    expect(last_part).toContain(format.format(last));
  });
});
