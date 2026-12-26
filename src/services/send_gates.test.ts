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

import {
  PREFERENCES_CACHE_KEY,
  seed_known_preferences,
} from "@/tests/known_preferences";

const internal = new Set<string>();
const consent = vi.fn();
const discover = vi.fn();
const accepted_routes = new Set<string>();
const saved_key = vi.fn();

vi.mock("./recipient_classification", () => ({
  classify_recipients: vi.fn(async () => new Map()),
  held_recipients: () => [],
  is_internal_recipient: (email: string) => internal.has(email),
}));
vi.mock("@/services/crypto/hosted_contact_route", () => ({
  is_external_route_accepted: async (email: string) =>
    accepted_routes.has(email),
}));
vi.mock("./crypto/ratchet_identity_pin", async (original) => ({
  ...(await original<typeof import("./crypto/ratchet_identity_pin")>()),
  find_saved_recipient_key: (...args: unknown[]) => saved_key(...args),
}));
vi.mock("./post_quantum_consent", () => ({
  ensure_post_quantum_consent: (...args: unknown[]) => consent(...args),
}));
vi.mock("@/utils/email_crypto", async (original) => ({
  ...(await original<typeof import("@/utils/email_crypto")>()),
  discover_external_recipient_keys: (...args: unknown[]) => discover(...args),
}));

const { check_scheduled_send } = await import("./scheduled_send_gate");
const { check_reply_send } = await import("./reply_send_gate");
const { assert_required_encryption_keys } =
  await import("./send_queue_execute");
const { get_active_translations } = await import("@/lib/i18n/translations");
const {
  create_recipient_lock_scope,
  forget_recipient_lock_statuses,
  record_field_lock_statuses,
} = await import("./recipient_lock_state");

const lock_scope = create_recipient_lock_scope();

function show_lock(
  email: string,
  status: "encrypted" | "available",
  hosted = false,
): void {
  record_field_lock_statuses(lock_scope, "to", [
    [email, { status, internal: hosted }],
  ]);
}

const DAY = 24 * 60 * 60 * 1000;
const soon = () => new Date(Date.now() + DAY);
const strings = () => get_active_translations();

function key_for(email: string) {
  return {
    email,
    has_key: true,
    public_key: "-----BEGIN PGP PUBLIC KEY BLOCK-----",
    fingerprint: "f",
    source: "wkd",
  };
}

beforeEach(() => {
  seed_known_preferences();
  internal.clear();
  accepted_routes.clear();
  internal.add("me@astermail.org");
  internal.add("friend@astermail.org");
  consent.mockReset();
  consent.mockResolvedValue({ proceed: true, post_quantum_grant: undefined });
  discover.mockReset();
  saved_key.mockReset();
  saved_key.mockResolvedValue(null);
  forget_recipient_lock_statuses();
});

describe("check_scheduled_send", () => {
  it("blocks times past the 28 day window before classifying", async () => {
    const result = await check_scheduled_send(
      ["friend@astermail.org"],
      "me@astermail.org",
      new Date(Date.now() + 29 * DAY),
      false,
    );

    expect(result).toEqual({
      proceed: false,
      blocked_by: "common.scheduled_too_far_ahead",
    });
  });

  it("blocks a scheduled time that has already passed", async () => {
    const result = await check_scheduled_send(
      ["friend@astermail.org"],
      "me@astermail.org",
      new Date(Date.now() - 60 * 1000),
      false,
    );

    expect(result).toEqual({
      proceed: false,
      blocked_by: "mail_rules.snooze_needs_future",
    });
    expect(consent).not.toHaveBeenCalled();
  });

  it("blocks when the scheduled time passes while consent is pending", async () => {
    const scheduled_at = new Date(Date.now() + 60 * 1000);

    consent.mockImplementation(async () => {
      vi.setSystemTime(scheduled_at.getTime() + 1000);

      return { proceed: true, post_quantum_grant: undefined };
    });
    vi.useFakeTimers({ toFake: ["Date"] });

    try {
      const result = await check_scheduled_send(
        ["friend@astermail.org"],
        "me@astermail.org",
        scheduled_at,
        false,
      );

      expect(result).toEqual({
        proceed: false,
        blocked_by: "mail_rules.snooze_needs_future",
      });
    } finally {
      vi.useRealTimers();
    }
  });

  it("allows mixed Aster and outside recipients with consent for Aster recipients only", async () => {
    const result = await check_scheduled_send(
      ["friend@astermail.org", "bob@example.com"],
      "me@astermail.org",
      soon(),
      false,
    );

    expect(consent).toHaveBeenCalledWith(
      ["friend@astermail.org"],
      "me@astermail.org",
    );
    expect(result).toEqual({ proceed: true, post_quantum_grant: undefined });
  });

  it("blocks mixed recipients when encryption is required", async () => {
    const result = await check_scheduled_send(
      ["friend@astermail.org", "bob@example.com"],
      "me@astermail.org",
      soon(),
      true,
    );

    expect(result).toEqual({
      proceed: false,
      blocked_by: "common.scheduled_requires_encryption",
    });
    expect(consent).not.toHaveBeenCalled();
  });

  it("holds outside recipients until Require encryption is known", async () => {
    localStorage.removeItem(PREFERENCES_CACHE_KEY);

    const schedule = (recipients: string[]) =>
      check_scheduled_send(recipients, "me@astermail.org", soon(), false);

    expect(await schedule(["friend@astermail.org", "bob@example.com"])).toEqual({
      proceed: false,
      blocked_by: "common.offline_settings_unavailable",
    });
    expect(consent).not.toHaveBeenCalled();
    expect((await schedule(["friend@astermail.org"])).proceed).toBe(true);

    seed_known_preferences();

    expect((await schedule(["bob@example.com"])).proceed).toBe(true);
  });

  it("does not ask for consent when every recipient is outside", async () => {
    const result = await check_scheduled_send(
      ["bob@example.com"],
      "me@astermail.org",
      soon(),
      false,
    );

    expect(consent).not.toHaveBeenCalled();
    expect(result).toEqual({ proceed: true, post_quantum_grant: undefined });
  });

  it("blocks outside recipients when encryption is required", async () => {
    const result = await check_scheduled_send(
      ["bob@example.com"],
      "me@astermail.org",
      soon(),
      true,
    );

    expect(result).toEqual({
      proceed: false,
      blocked_by: "common.scheduled_requires_encryption",
    });
  });

  it("blocks an outside recipient whose chip shows a lock", async () => {
    show_lock("bob@example.com", "encrypted");

    const result = await check_scheduled_send(
      ["bob@example.com"],
      "me@astermail.org",
      soon(),
      false,
      lock_scope,
    );

    expect(result).toEqual({
      proceed: false,
      blocked_by: "common.scheduled_no_pgp",
    });
  });

  it("blocks a locked Aster address that now resolves as outside until its route is accepted", async () => {
    const check = () =>
      check_scheduled_send(
        ["team@custom-domain.example"],
        "me@astermail.org",
        soon(),
        false,
        lock_scope,
      );

    show_lock("team@custom-domain.example", "encrypted", true);

    expect(await check()).toEqual({
      proceed: false,
      blocked_by: "common.scheduled_no_pgp",
    });

    accepted_routes.add("team@custom-domain.example");

    expect(await check()).toMatchObject({ proceed: true });
  });

  it("schedules when the lock is hidden or not shown", async () => {
    show_lock("bob@example.com", "available");

    expect(
      await check_scheduled_send(
        ["bob@example.com"],
        "me@astermail.org",
        soon(),
        false,
        lock_scope,
      ),
    ).toEqual({ proceed: true, post_quantum_grant: undefined });

    show_lock("bob@example.com", "encrypted");

    expect(
      await check_scheduled_send(
        ["bob@example.com"],
        "me@astermail.org",
        soon(),
        false,
        null,
      ),
    ).toEqual({ proceed: true, post_quantum_grant: undefined });
  });

  it("ignores a lock shown in another composer", async () => {
    show_lock("bob@example.com", "encrypted");

    expect(
      await check_scheduled_send(
        ["bob@example.com"],
        "me@astermail.org",
        soon(),
        false,
        create_recipient_lock_scope(),
      ),
    ).toEqual({ proceed: true, post_quantum_grant: undefined });
  });

  it("blocks an outside recipient without a shown status when encryption was chosen", async () => {
    for (const recipients of [
      ["bob@example.com"],
      ["friend@astermail.org", "bob@example.com"],
    ]) {
      expect(
        await check_scheduled_send(
          recipients,
          "me@astermail.org",
          soon(),
          false,
          lock_scope,
          true,
        ),
      ).toEqual({ proceed: false, blocked_by: "common.scheduled_no_pgp" });
    }

    expect(consent).not.toHaveBeenCalled();
  });

  it("schedules when encryption was not chosen or every recipient is on Aster", async () => {
    for (const pgp_override of [null, false]) {
      expect(
        await check_scheduled_send(
          ["bob@example.com"],
          "me@astermail.org",
          soon(),
          false,
          lock_scope,
          pgp_override,
        ),
      ).toEqual({ proceed: true, post_quantum_grant: undefined });
    }

    expect(
      await check_scheduled_send(
        ["friend@astermail.org"],
        "me@astermail.org",
        soon(),
        false,
        lock_scope,
        true,
      ),
    ).toEqual({ proceed: true, post_quantum_grant: undefined });
  });

  describe("an outside recipient without a shown status", () => {
    const known_key = {
      fingerprint: "f",
      accepted_missing: false,
      unreadable: false,
    };
    const schedule = (pgp_override: boolean | null = null) =>
      check_scheduled_send(
        ["bob@example.com"],
        "me@astermail.org",
        soon(),
        false,
        lock_scope,
        pgp_override,
      );

    beforeEach(() => {
      seed_known_preferences({
        require_encryption: false,
        encrypt_emails: true,
      });
      saved_key.mockResolvedValue(known_key);
    });

    it("is blocked when a key is saved while encryption is the default", async () => {
      expect(await schedule()).toEqual({
        proceed: false,
        blocked_by: "common.scheduled_no_pgp",
      });
    });

    it("is scheduled when encryption is not the default", async () => {
      seed_known_preferences({
        require_encryption: false,
        encrypt_emails: false,
      });

      expect((await schedule()).proceed).toBe(true);
    });

    it("is scheduled when encryption was turned off for this message", async () => {
      expect((await schedule(false)).proceed).toBe(true);
    });

    it("is scheduled when no key is saved or its loss was accepted", async () => {
      saved_key.mockResolvedValue(null);
      expect((await schedule()).proceed).toBe(true);

      saved_key.mockResolvedValue({ ...known_key, accepted_missing: true });
      expect((await schedule()).proceed).toBe(true);
    });
  });

  it("runs post-quantum consent for Aster recipients", async () => {
    const grant = {
      epoch: "e",
      recipients: ["friend@astermail.org"],
      identities: {},
    };

    consent.mockResolvedValue({ proceed: true, post_quantum_grant: grant });

    const result = await check_scheduled_send(
      ["friend@astermail.org"],
      "me@astermail.org",
      soon(),
      true,
    );

    expect(consent).toHaveBeenCalledWith(
      ["friend@astermail.org"],
      "me@astermail.org",
    );
    expect(result).toEqual({ proceed: true, post_quantum_grant: grant });
  });

  it("stops when post-quantum consent is declined", async () => {
    consent.mockResolvedValue({ proceed: false });

    const result = await check_scheduled_send(
      ["friend@astermail.org"],
      undefined,
      soon(),
      false,
    );

    expect(result).toEqual({ proceed: false });
  });

  it("passes an untrusted key block through to the caller", async () => {
    consent.mockResolvedValue({
      proceed: false,
      post_quantum_grant: undefined,
      blocked_by: "errors.recipient_key_untrusted",
    });

    const result = await check_scheduled_send(
      ["friend@astermail.org"],
      "me@astermail.org",
      soon(),
      false,
    );

    expect(result).toEqual({
      proceed: false,
      blocked_by: "errors.recipient_key_untrusted",
    });
  });

  it("blocks when recipients cannot be classified", async () => {
    const { classify_recipients } = await import("./recipient_classification");

    vi.mocked(classify_recipients).mockRejectedValueOnce(new Error("offline"));

    const result = await check_scheduled_send(
      ["friend@example.com"],
      "me@astermail.org",
      soon(),
      false,
    );

    expect(result).toEqual({
      proceed: false,
      blocked_by: "errors.key_trust_check_failed",
    });
    expect(consent).not.toHaveBeenCalled();
  });

  it("blocks with the classification message when a recipient stays unresolved", async () => {
    const { classify_recipients } = await import("./recipient_classification");
    const { RecipientClassificationUnavailableError } =
      await import("./send_queue_types");

    vi.mocked(classify_recipients).mockRejectedValueOnce(
      new RecipientClassificationUnavailableError("unresolved tracy@scofz.com", [
        "tracy@scofz.com",
      ]),
    );

    const result = await check_scheduled_send(
      ["tracy@scofz.com"],
      "me@astermail.org",
      soon(),
      false,
    );

    expect(result).toEqual({
      proceed: false,
      blocked_by: "errors.recipient_classification_unavailable",
      message: "unresolved tracy@scofz.com",
    });
    expect(consent).not.toHaveBeenCalled();
  });
});

describe("check_reply_send", () => {
  it("allows mixed recipients when encryption is optional", async () => {
    expect(
      await check_reply_send(
        ["friend@astermail.org", "bob@example.com"],
        false,
      ),
    ).toBeNull();
    expect(discover).not.toHaveBeenCalled();
  });

  it("checks keys only for the outside half of a mixed reply", async () => {
    discover.mockResolvedValue({
      recipients_with_keys: [key_for("bob@example.com")],
    });

    expect(
      await check_reply_send(["friend@astermail.org", "bob@example.com"], true),
    ).toBeNull();
    expect(discover).toHaveBeenCalledWith(["bob@example.com"], true);
  });

  it("blocks a mixed reply when an outside recipient has no key and encryption is required", async () => {
    discover.mockResolvedValue({ recipients_with_keys: [] });

    const error = await check_reply_send(
      ["friend@astermail.org", "bob@example.com"],
      true,
    );

    expect(error).toBe(strings().errors.cannot_send_no_recipient_keys);
    expect(discover).toHaveBeenCalledWith(["bob@example.com"], true);
  });

  it("names only the outside recipient without a key in a mixed reply", async () => {
    discover.mockResolvedValue({
      recipients_with_keys: [key_for("bob@example.com")],
    });

    const error = await check_reply_send(
      ["friend@astermail.org", "bob@example.com", "eve@example.com"],
      true,
    );

    expect(error).toContain("eve@example.com");
    expect(error).not.toContain("friend@astermail.org");
    expect(error).not.toContain("bob@example.com");
  });

  it("blocks outside recipients without a key when encryption is required", async () => {
    discover.mockResolvedValue({ recipients_with_keys: [] });

    expect(await check_reply_send(["bob@example.com"], true)).toBe(
      strings().errors.cannot_send_no_recipient_keys,
    );
  });

  it("names the outside recipients that have no key", async () => {
    discover.mockResolvedValue({
      recipients_with_keys: [key_for("bob@example.com")],
    });

    const error = await check_reply_send(
      ["bob@example.com", "eve@example.com"],
      true,
    );

    expect(error).toContain("eve@example.com");
    expect(error).not.toContain("bob@example.com");
  });

  it("allows outside recipients with keys when encryption is required", async () => {
    discover.mockResolvedValue({
      recipients_with_keys: [key_for("bob@example.com")],
    });

    expect(await check_reply_send(["bob@example.com"], true)).toBeNull();
    expect(discover).toHaveBeenCalledWith(["bob@example.com"], true);
  });

  it("blocks when key discovery fails and encryption is required", async () => {
    discover.mockRejectedValue(new Error("network"));

    expect(await check_reply_send(["bob@example.com"], true)).not.toBeNull();
  });

  it("blocks when recipients cannot be classified", async () => {
    const { classify_recipients } = await import("./recipient_classification");

    vi.mocked(classify_recipients).mockRejectedValueOnce(new Error("offline"));

    expect(await check_reply_send(["friend@astermail.org"], false)).toBe(
      strings().errors.key_trust_check_failed,
    );
  });

  it("blocks with the classification message when a recipient stays unresolved", async () => {
    const { classify_recipients } = await import("./recipient_classification");
    const { RecipientClassificationUnavailableError } =
      await import("./send_queue_types");

    vi.mocked(classify_recipients).mockRejectedValueOnce(
      new RecipientClassificationUnavailableError("unresolved tracy@scofz.com", [
        "tracy@scofz.com",
      ]),
    );

    expect(await check_reply_send(["tracy@scofz.com"], false)).toBe(
      "unresolved tracy@scofz.com",
    );
    expect(discover).not.toHaveBeenCalled();
  });

  it("requires every recipient to resolve before a reply sends", async () => {
    const { classify_recipients } = await import("./recipient_classification");

    vi.mocked(classify_recipients).mockClear();
    await check_reply_send(["bob@example.com"], false);

    expect(classify_recipients).toHaveBeenCalledWith(["bob@example.com"], {
      require_resolved: true,
    });
  });

  it("allows outside recipients when encryption is optional", async () => {
    expect(await check_reply_send(["bob@example.com"], false)).toBeNull();
  });

  it("holds a reply to an outside recipient without a key until the setting is known", async () => {
    localStorage.removeItem(PREFERENCES_CACHE_KEY);
    discover.mockResolvedValue({ recipients_with_keys: [] });

    expect(await check_reply_send(["bob@example.com"], false)).toBe(
      strings().common.offline_settings_unavailable,
    );

    seed_known_preferences();

    expect(await check_reply_send(["bob@example.com"], false)).toBeNull();
  });

  it("allows Aster recipients and outside keys while the setting is unknown", async () => {
    localStorage.removeItem(PREFERENCES_CACHE_KEY);
    discover.mockResolvedValue({
      recipients_with_keys: [key_for("bob@example.com")],
    });

    expect(await check_reply_send(["friend@astermail.org"], false)).toBeNull();
    expect(await check_reply_send(["bob@example.com"], false)).toBeNull();
  });

  it("allows Aster recipients when encryption is required", async () => {
    expect(await check_reply_send(["friend@astermail.org"], true)).toBeNull();
  });
});

describe("assert_required_encryption_keys", () => {
  it("passes when every outside recipient has a key", async () => {
    await expect(
      assert_required_encryption_keys(
        ["bob@example.com", "Ann@Example.com"],
        [key_for("bob@example.com"), key_for("ann@example.com")],
      ),
    ).resolves.toBeUndefined();
    expect(discover).not.toHaveBeenCalled();
  });

  it("names the recipients without a key", async () => {
    await expect(
      assert_required_encryption_keys(
        ["bob@example.com", "eve@example.com"],
        [key_for("bob@example.com")],
      ),
    ).rejects.toMatchObject({
      message: expect.stringContaining("eve@example.com"),
    });
  });

  it("ignores lookup results that carry no usable key", async () => {
    await expect(
      assert_required_encryption_keys(
        ["bob@example.com"],
        [{ ...key_for("bob@example.com"), has_key: false, public_key: null }],
      ),
    ).rejects.toMatchObject({
      message: expect.stringContaining("bob@example.com"),
    });
  });

  it("discovers keys when none were supplied", async () => {
    discover.mockResolvedValue({ recipients_with_keys: [] });

    await expect(
      assert_required_encryption_keys(["bob@example.com"]),
    ).rejects.toMatchObject({
      message: strings().errors.cannot_send_no_recipient_keys,
    });
    expect(discover).toHaveBeenCalledWith(["bob@example.com"], true);
  });

  it("does nothing without outside recipients", async () => {
    await expect(assert_required_encryption_keys([])).resolves.toBeUndefined();
  });
});
