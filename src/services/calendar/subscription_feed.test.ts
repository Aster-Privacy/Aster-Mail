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
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({ post: vi.fn() }));

vi.mock("@/services/api/client", () => ({
  api_client: { post: h.post },
}));

import {
  FEED_MAX_BYTES,
  FEED_RELAY_PATH,
  accept_feed,
  feed_request_url,
  fetch_subscription_feed,
} from "@/services/calendar/subscription_feed";

const FEED = "BEGIN:VCALENDAR\r\nEND:VCALENDAR";

describe("feed_request_url", () => {
  it("rewrites webcal links and accepts only https", () => {
    expect(feed_request_url(" webcal://example.org/a.ics ")).toBe(
      "https://example.org/a.ics",
    );
    expect(feed_request_url("webcals://example.org/a.ics")).toBe(
      "https://example.org/a.ics",
    );
    expect(feed_request_url("http://example.org/a.ics")).toBeNull();
    expect(feed_request_url("javascript:alert(1)")).toBeNull();
    expect(feed_request_url("not a url")).toBeNull();
  });
});

describe("accept_feed", () => {
  it("accepts calendar documents under the size cap", () => {
    expect(accept_feed(FEED)).toBe(FEED);
    expect(accept_feed(`﻿${FEED}`)).toBe(`﻿${FEED}`);
    expect(accept_feed("<html></html>")).toBeNull();
    expect(accept_feed(42)).toBeNull();
    expect(
      accept_feed(`BEGIN:VCALENDAR${"x".repeat(FEED_MAX_BYTES)}`),
    ).toBeNull();
  });
});

describe("fetch_subscription_feed", () => {
  beforeEach(() => {
    h.post.mockReset();
  });

  it("fetches through the backend relay", async () => {
    h.post.mockResolvedValue({ data: { ics: FEED } });

    await expect(
      fetch_subscription_feed("webcal://example.org/a.ics"),
    ).resolves.toBe(FEED);
    expect(h.post).toHaveBeenCalledWith(
      FEED_RELAY_PATH,
      { url: "https://example.org/a.ics" },
      { silent_statuses: [502] },
    );
  });

  it("returns null on a relay error without throwing", async () => {
    h.post.mockResolvedValueOnce({ error: "rate_limited" });
    h.post.mockRejectedValueOnce(new Error("offline"));

    await expect(
      fetch_subscription_feed("https://example.org/a.ics"),
    ).resolves.toBeNull();
    await expect(
      fetch_subscription_feed("https://example.org/a.ics"),
    ).resolves.toBeNull();
  });

  it("never calls the relay for an unsafe URL", async () => {
    await expect(
      fetch_subscription_feed("http://example.org/a.ics"),
    ).resolves.toBeNull();
    expect(h.post).not.toHaveBeenCalled();
  });
});
