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

import {
  clear_locked_attachments,
  note_attachment_opened,
  note_locked_attachment,
  read_locked_attachments,
} from "./locked_attachment_store";
import { LOCKED_DATA_CHANGED_EVENT } from "./locked_sent_mail_store";

describe("locked attachment store", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("reads zero when nothing was seen", () => {
    expect(read_locked_attachments("account-1")).toBe(0);
  });

  it("records each locked attachment once per account", () => {
    note_locked_attachment("account-1", "att-1");
    note_locked_attachment("account-1", "att-1");
    note_locked_attachment("account-1", "att-2");

    expect(read_locked_attachments("account-1")).toBe(2);
    expect(read_locked_attachments("account-2")).toBe(0);
  });

  it("announces a new sighting so recovery entry points refresh", () => {
    const listener = vi.fn();

    window.addEventListener(LOCKED_DATA_CHANGED_EVENT, listener);
    note_locked_attachment("account-1", "att-1");
    note_locked_attachment("account-1", "att-1");
    window.removeEventListener(LOCKED_DATA_CHANGED_EVENT, listener);

    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("forgets an attachment once it opens", () => {
    note_locked_attachment("account-1", "att-1");
    note_locked_attachment("account-1", "att-2");
    note_attachment_opened("account-1", "att-1");

    expect(read_locked_attachments("account-1")).toBe(1);

    note_attachment_opened("account-1", "att-2");

    expect(read_locked_attachments("account-1")).toBe(0);
    expect(
      localStorage.getItem("aster_locked_attachments_v1_account-1"),
    ).toBeNull();
  });

  it("drops sightings older than thirty days", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T00:00:00Z"));
    note_locked_attachment("account-1", "att-1");
    vi.setSystemTime(new Date("2026-02-15T00:00:00Z"));

    expect(read_locked_attachments("account-1")).toBe(0);
  });

  it("keeps at most two hundred sightings", () => {
    for (let index = 0; index < 205; index += 1) {
      note_locked_attachment("account-1", `att-${index}`);
    }

    expect(read_locked_attachments("account-1")).toBe(200);
  });

  it("clears every sighting for an account", () => {
    note_locked_attachment("account-1", "att-1");
    note_locked_attachment("account-2", "att-1");
    clear_locked_attachments("account-1");

    expect(read_locked_attachments("account-1")).toBe(0);
    expect(read_locked_attachments("account-2")).toBe(1);
  });

  it("ignores stored data it cannot read", () => {
    localStorage.setItem("aster_locked_attachments_v1_account-1", "garbage");

    expect(read_locked_attachments("account-1")).toBe(0);

    localStorage.setItem(
      "aster_locked_attachments_v1_account-1",
      JSON.stringify({ "att-1": "soon", "": 1 }),
    );

    expect(read_locked_attachments("account-1")).toBe(0);
  });

  it("ignores a missing account or attachment", () => {
    note_locked_attachment(null, "att-1");
    note_locked_attachment("account-1", "");

    expect(localStorage.length).toBe(0);
  });
});
