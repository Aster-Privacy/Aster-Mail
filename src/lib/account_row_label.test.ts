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
import type { StoredAccount } from "@/services/account_manager";

import { beforeEach, describe, expect, it } from "vitest";

import { account_row_label } from "@/lib/account_row_label";
import { record_pending_shared_grant } from "@/services/shared_grant_confirmation";

const t = (key: string, params?: Record<string, string | number>) =>
  params ? `${key}:${JSON.stringify(params)}` : key;

function shared(
  shared_by?: string,
  email = "team@astermail.org",
): StoredAccount {
  return {
    id: "shared-1",
    user: { id: "shared-1", username: "team", email },
    added_at: 0,
    kind: "shared",
    shared_by,
  };
}

describe("account switcher row label", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("shows a personal account's display address when one is set", () => {
    const account: StoredAccount = {
      id: "own-1",
      user: {
        id: "own-1",
        username: "me",
        email: "me@astermail.org",
        display_email: "me@example.com",
      },
      added_at: 0,
    };

    expect(account_row_label(account, "Me", t).subtitle).toBe("me@example.com");
  });

  it("shows a personal account's Aster address without a display address", () => {
    const account: StoredAccount = {
      id: "own-1",
      user: { id: "own-1", username: "me", email: "me@astermail.org" },
      added_at: 0,
    };

    expect(account_row_label(account, "Me", t).subtitle).toBe(
      "me@astermail.org",
    );
  });

  it("ignores a display address on a shared mailbox", () => {
    const account = shared("alice@astermail.org");

    account.user = { ...account.user, display_email: "spoof@example.com" };

    expect(account_row_label(account, "Team", t).title).toBe(
      "team@astermail.org",
    );
  });

  it("shows a shared mailbox's address and who shared it", () => {
    expect(account_row_label(shared("alice@astermail.org"), "Team", t)).toEqual(
      {
        title: "team@astermail.org",
        subtitle: 'shared_mailboxes.shared_by:{"email":"alice@astermail.org"}',
        awaiting_review: false,
        unverified: false,
      },
    );
  });

  it("drops hidden and direction characters from shared mailbox addresses", () => {
    const label = account_row_label(
      shared("ali\u200bce@aster\u202email.org", "te\u2066am@astermail.org"),
      "Team",
      t,
    );

    expect(label.title).toBe("team@astermail.org");
    expect(label.subtitle).toBe(
      'shared_mailboxes.shared_by:{"email":"alice@astermail.org"}',
    );
  });

  it("drops hidden characters from a shared mailbox without a granter", () => {
    const label = account_row_label(
      shared(undefined, "te\u200dam@astermail.org"),
      "Te\u200bam",
      t,
    );

    expect(label.title).toBe("Team");
    expect(label.subtitle).toBe("team@astermail.org");
  });

  it("marks a shared mailbox whose granter still needs review", () => {
    record_pending_shared_grant({
      viewer_id: "bob-1",
      mailbox_user_id: "shared-1",
      mailbox_email: "team@astermail.org",
      granter_email: "alice@astermail.org",
      fingerprint: "ab",
    });

    expect(
      account_row_label(shared("alice@astermail.org"), "Team", t)
        .awaiting_review,
    ).toBe(true);
  });

  it("leaves personal accounts unchanged", () => {
    expect(
      account_row_label(
        {
          id: "bob-1",
          user: { id: "bob-1", username: "bob", email: "bob@astermail.org" },
          added_at: 0,
        },
        "Bob",
        t,
      ),
    ).toEqual({
      title: "Bob",
      subtitle: "bob@astermail.org",
      awaiting_review: false,
      unverified: false,
    });
  });

  it("marks a shared mailbox whose access could not be verified", async () => {
    const { record_shared_grant_failure } =
      await import("@/services/shared_grant_confirmation");

    record_shared_grant_failure("bob-1", "shared-1");

    const label = account_row_label(shared("alice@astermail.org"), "Team", t);

    expect(label.unverified).toBe(true);
    expect(label.awaiting_review).toBe(false);
  });
});
