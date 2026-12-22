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
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  route: vi.fn(),
  wait: vi.fn(async (_timeout_ms: number) => {}),
}));

vi.mock("./api/keys", () => ({
  is_internal_email: () => false,
  get_recipient_public_key: async () => ({
    data: { username: "someone", public_key: "key", internal: false },
  }),
}));

vi.mock("./crypto/hosted_contact_route", () => ({
  forget_external_route: async () => {},
  is_external_route_blocked: (address: string) => h.route(address),
}));

vi.mock("./crypto/memory_key_store", async (original) => ({
  ...(await original<typeof import("./crypto/memory_key_store")>()),
  wait_for_account_key_load: (timeout_ms: number) => h.wait(timeout_ms),
}));

import { StorageNamesUnavailableError } from "./crypto/storage_key_names";
import {
  classify_recipients,
  clear_recipient_classification_cache,
  get_cached_recipient_classification,
  RecipientLookupError,
} from "./recipient_classification";
import { RecipientClassificationUnavailableError } from "./send_queue_types";

import { get_active_translations } from "@/lib/i18n/translations";

const OUTSIDE = "someone@example.com";

beforeEach(() => {
  clear_recipient_classification_cache();
  h.route.mockReset();
  h.wait.mockReset();
  h.wait.mockResolvedValue(undefined);
});

describe("saved contact keys during a send", () => {
  it("waits for the account keys and then classifies the recipient", async () => {
    let is_loaded = false;

    h.wait.mockImplementation(async () => {
      is_loaded = true;
    });
    h.route.mockImplementation(async () => {
      if (!is_loaded) throw new StorageNamesUnavailableError();

      return false;
    });

    const results = await classify_recipients([OUTSIDE], {
      require_resolved: true,
    });

    expect(results.get(OUTSIDE)).toBe("external");
    expect(h.wait).toHaveBeenCalledTimes(1);
  });

  it("refuses the send and names the saved keys when they stay unreadable", async () => {
    h.route.mockRejectedValue(new StorageNamesUnavailableError());

    const caught = await classify_recipients([OUTSIDE], {
      require_resolved: true,
    }).catch((error: unknown) => error);

    expect(caught).toBeInstanceOf(RecipientClassificationUnavailableError);
    expect((caught as RecipientClassificationUnavailableError).message).toBe(
      get_active_translations().common.saved_contact_keys_title,
    );
    expect(
      (caught as RecipientClassificationUnavailableError).recipients,
    ).toEqual([OUTSIDE]);
    expect(get_cached_recipient_classification(OUTSIDE)).toBeUndefined();
  });

  it("names the saved keys when a review cannot read them", async () => {
    h.route.mockRejectedValue(new StorageNamesUnavailableError());

    const caught = await classify_recipients([OUTSIDE]).catch(
      (error: unknown) => error,
    );

    expect(caught).toBeInstanceOf(RecipientLookupError);
    expect((caught as RecipientLookupError).message).toBe(
      get_active_translations().common.saved_contact_keys_title,
    );
  });

  it("does not wait or change the message for another storage failure", async () => {
    h.route.mockRejectedValue(new Error("store unavailable"));

    const caught = await classify_recipients([OUTSIDE], {
      require_resolved: true,
    }).catch((error: unknown) => error);

    expect(h.wait).not.toHaveBeenCalled();
    expect((caught as Error).message).toContain(OUTSIDE);
  });
});
