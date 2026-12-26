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
import { describe, it, expect, beforeEach, vi } from "vitest";

const h = vi.hoisted(() => ({
  inactive: [] as { id: string; retired_at?: string }[] | null,
  current: "current password" as string | null,
  restored: 0,
  wrong_password: false,
  restore_error: null as Error | null,
  restore_calls: [] as string[],
  conversion: null as Record<string, number | boolean> | null,
  conversion_calls: [] as string[],
  reseal: {
    checked: 0,
    rewritten: 0,
    unreadable: 0,
    failed: 0,
    locked_attachments: 0,
  },
  reseal_calls: [] as [string, string][],
  during_reseal: null as (() => void) | null,
  identity_key: "synthetic identity",
  code_restored: { restored: 0, incomplete: 0 },
  code_error: null as Error | null,
  code_calls: [] as string[],
  keys_ready_calls: 0,
  refresh_calls: 0,
  locked_vault_keys: false,
  imported_locked: false as boolean | "partial" | null,
  imported_probes: 0,
}));

vi.mock("./api/recovery", () => ({
  list_inactive_key_sets: async () =>
    h.inactive === null
      ? { error: "offline" }
      : { data: { inactive_key_sets: h.inactive } },
}));

vi.mock("./crypto/memory_key_store", () => ({
  get_vault_from_memory: () => ({ identity_key: h.identity_key }),
  get_passphrase_from_memory: () => h.current,
  get_raw_passphrase_from_memory: () => h.current,
  matches_passphrase_in_memory: (candidate: string) =>
    candidate === h.current,
  get_passphrase_bytes: () =>
    h.current === null ? null : new TextEncoder().encode(h.current),
  re_trigger_keys_ready: () => {
    h.keys_ready_calls += 1;
  },
}));

vi.mock("@/hooks/mail_events", () => ({
  emit_refresh_requested: () => {
    h.refresh_calls += 1;
  },
}));

vi.mock("./crypto/vault_key_recovery", () => ({
  recover_storage_keys_from_history: async () => ({
    recovered: 0,
    complete: true,
  }),
}));

vi.mock("./crypto/restore_inactive_keys", () => ({
  RECOVERY_CODE_RATE_LIMITED: "recovery_code_rate_limited",
  vault_keys_need_previous_password: async () => h.locked_vault_keys,
  restore_inactive_key_sets_with_code: async (code: string) => {
    h.code_calls.push(code);
    if (h.code_error) throw h.code_error;

    return h.code_restored;
  },
  restore_inactive_key_sets: async (password: string) => {
    h.restore_calls.push(password);
    if (h.restore_error) throw h.restore_error;

    return {
      restored: h.restored,
      incomplete: 0,
      wrong_password: h.wrong_password,
    };
  },
}));

vi.mock("./account_data_conversion", () => ({
  recover_sent_mail_with_password: async (_id: string, password: string) => {
    h.conversion_calls.push(password);

    return h.conversion;
  },
}));

vi.mock("./sent_mail_reseal", () => ({
  reencrypt_all_sent_mail: async (old_password: string, next: string) => {
    h.reseal_calls.push([old_password, next]);
    h.during_reseal?.();

    return h.reseal;
  },
  locked_after_reseal: (summary: {
    unreadable: number;
    locked_attachments: number;
  }) => summary.unreadable + summary.locked_attachments,
}));

vi.mock("./imported_attachment_meta", () => ({
  imported_attachments_locked: async () => {
    h.imported_probes += 1;

    return h.imported_locked;
  },
}));

import {
  note_locked_attachment,
  note_locked_message,
  read_locked_attachments,
} from "./locked_attachment_store";
import {
  IMPORTED_PROBE_TTL_MS,
  announce_locked_data_changed,
  forget_imported_attachment_probe,
  get_locked_data_status,
  has_locked_data,
  recover_locked_data,
  recover_locked_data_with_code,
} from "./locked_data";
import {
  LOCKED_DATA_CHANGED_EVENT,
  read_locked_sent_mail,
  write_locked_sent_mail,
} from "./locked_sent_mail_store";

function summary(overrides: Record<string, number> = {}) {
  return { converted: 0, skipped: 0, unreadable: 0, failed: 0, ...overrides };
}

beforeEach(() => {
  localStorage.clear();
  h.inactive = [];
  h.current = "current password";
  h.restored = 0;
  h.wrong_password = false;
  h.restore_error = null;
  h.restore_calls = [];
  h.conversion = null;
  h.conversion_calls = [];
  h.reseal = {
    checked: 0,
    rewritten: 0,
    unreadable: 0,
    failed: 0,
    locked_attachments: 0,
  };
  h.imported_locked = false;
  h.imported_probes = 0;
  h.reseal_calls = [];
  h.during_reseal = null;
  h.identity_key = "synthetic identity";
  h.code_restored = { restored: 0, incomplete: 0 };
  h.code_error = null;
  h.code_calls = [];
  h.keys_ready_calls = 0;
  h.refresh_calls = 0;
  h.locked_vault_keys = false;
  forget_imported_attachment_probe();
});

describe("locked data status", () => {
  it("reports nothing locked for a clean account", async () => {
    const status = await get_locked_data_status("account-1");

    expect(status).toEqual({
      inactive_key_sets: 0,
      locked_sent_mail: 0,
      locked_vault_keys: false,
      locked_imported_attachments: false,
      locked_attachments: 0,
      signature: "|",
      latest_retired_at: null,
    });
    expect(has_locked_data(status)).toBe(false);
  });

  it("reports vault keys that still need the previous password", async () => {
    h.locked_vault_keys = true;

    const status = await get_locked_data_status("account-1");

    expect(status?.inactive_key_sets).toBe(0);
    expect(status?.locked_vault_keys).toBe(true);
    expect(status?.signature).toBe("||keys");
    expect(has_locked_data(status)).toBe(true);
  });

  it("reports imported attachments the current password cannot open", async () => {
    h.imported_locked = true;

    const status = await get_locked_data_status("account-1");

    expect(status?.locked_imported_attachments).toBe(true);
    expect(status?.signature).toBe("||imported");
    expect(has_locked_data(status)).toBe(true);
  });

  it("probes imported attachments once per account until recovery", async () => {
    h.imported_locked = true;

    await get_locked_data_status("account-1");
    await get_locked_data_status("account-1");

    expect(h.imported_probes).toBe(1);

    h.current = "current password";
    await recover_locked_data("account-1", "old password");
    h.imported_locked = false;

    const status = await get_locked_data_status("account-1");

    expect(h.imported_probes).toBe(2);
    expect(status?.locked_imported_attachments).toBe(false);
  });

  it("still probes imported attachments while the password is not in memory", async () => {
    h.current = null;
    h.imported_locked = true;

    const status = await get_locked_data_status("account-1");

    expect(h.imported_probes).toBe(1);
    expect(status?.locked_imported_attachments).toBe(true);
    expect(has_locked_data(status)).toBe(true);
  });

  it("probes again when the keys were not loaded on the first check", async () => {
    h.imported_locked = null;

    const first = await get_locked_data_status("account-1");

    expect(first?.locked_imported_attachments).toBe(false);

    h.imported_locked = true;

    const second = await get_locked_data_status("account-1");

    expect(h.imported_probes).toBe(2);
    expect(second?.locked_imported_attachments).toBe(true);
  });

  it("keeps a partial check hidden and repeats it only once it is old", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-01T10:00:00Z"));
    h.imported_locked = "partial";

    try {
      const first = await get_locked_data_status("account-1");

      await get_locked_data_status("account-1");

      expect(has_locked_data(first)).toBe(false);
      expect(h.imported_probes).toBe(1);

      h.imported_locked = true;
      vi.setSystemTime(Date.now() + IMPORTED_PROBE_TTL_MS + 1);

      const later = await get_locked_data_status("account-1");

      expect(h.imported_probes).toBe(2);
      expect(has_locked_data(later)).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });

  it("keeps a known lock through partial checks until a full check is clear", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-01T10:00:00Z"));

    const check_later = async (locked: boolean | "partial") => {
      h.imported_locked = locked;
      vi.setSystemTime(Date.now() + IMPORTED_PROBE_TTL_MS + 1);

      return (await get_locked_data_status("account-1"))
        ?.locked_imported_attachments;
    };

    try {
      expect(await check_later(true)).toBe(true);
      expect(await check_later("partial")).toBe(true);
      await get_locked_data_status("account-1");
      expect(h.imported_probes).toBe(2);
      expect(await check_later("partial")).toBe(true);
      expect(await check_later(false)).toBe(false);
      expect(await check_later("partial")).toBe(false);
    } finally {
      vi.useRealTimers();
    }
  });

  it("keeps a known lock after a recovery that did not cover every item", async () => {
    const locked = async () =>
      (await get_locked_data_status("account-1"))?.locked_imported_attachments;

    h.imported_locked = true;
    expect(await locked()).toBe(true);
    h.imported_locked = "partial";

    h.reseal = { ...h.reseal, failed: 1 };
    await recover_locked_data("account-1", "old password");
    expect(await locked()).toBe(true);

    h.conversion = summary({ converted: 1 });
    await recover_locked_data("account-1", "old password");
    expect(await locked()).toBe(true);

    h.code_restored = { restored: 1, incomplete: 0 };
    await recover_locked_data_with_code("account-1", "code");
    expect(await locked()).toBe(true);

    h.conversion = { ...summary({ converted: 1 }), complete: true };
    await recover_locked_data("account-1", "old password");
    expect(await locked()).toBe(false);
  });

  it("clears a known lock after a reseal covers every item", async () => {
    h.imported_locked = true;
    await get_locked_data_status("account-1");
    h.imported_locked = "partial";
    await recover_locked_data("account-1", "old password");

    const status = await get_locked_data_status("account-1");

    expect(status?.locked_imported_attachments).toBe(false);
  });

  it("probes again once a negative result is old", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-01T10:00:00Z"));

    try {
      await get_locked_data_status("account-1");

      h.imported_locked = true;
      vi.setSystemTime(Date.now() + IMPORTED_PROBE_TTL_MS + 1);

      const status = await get_locked_data_status("account-1");

      expect(h.imported_probes).toBe(2);
      expect(status?.locked_imported_attachments).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });

  it("reports locked imported items seen on this device", async () => {
    note_locked_attachment("account-1", "att-1");
    note_locked_message("account-1", "mail-1");

    const status = await get_locked_data_status("account-1");

    expect(status?.locked_attachments).toBe(2);
    expect(status?.signature).toBe("||attachments");
    expect(has_locked_data(status)).toBe(true);
  });

  it("forgets locked items seen on this device after a recovery restores keys", async () => {
    note_locked_message("account-1", "mail-1");
    h.restored = 1;

    await recover_locked_data("account-1", "old password");

    expect(read_locked_attachments("account-1")).toBe(0);
  });

  it("tells the user when the typed password is the current one", async () => {
    const result = await recover_locked_data("account-1", "current password");

    expect(result.current_password).toBe(true);
  });

  it("reports when the most recent key set was retired", async () => {
    h.inactive = [
      { id: "a", retired_at: "2026-01-01T00:00:00Z" },
      { id: "b", retired_at: "2026-03-01T00:00:00Z" },
      { id: "c", retired_at: "not a date" },
    ];

    const status = await get_locked_data_status("account-1");

    expect(status?.latest_retired_at).toBe(Date.parse("2026-03-01T00:00:00Z"));
  });

  it("reports no reset time when archived key sets carry none", async () => {
    h.inactive = [{ id: "a" }];

    const status = await get_locked_data_status("account-1");

    expect(status?.inactive_key_sets).toBe(1);
    expect(status?.latest_retired_at).toBeNull();
  });

  it("builds a stable signature from sorted key set ids and locked mail", async () => {
    h.inactive = [{ id: "b" }, { id: "a" }, { id: "" }];
    write_locked_sent_mail("account-1", 2);

    const status = await get_locked_data_status("account-1");

    expect(status?.inactive_key_sets).toBe(2);
    expect(status?.locked_sent_mail).toBe(2);
    expect(status?.signature).toBe("a,b|sent");
    expect(has_locked_data(status)).toBe(true);
  });

  it("changes the signature when another key set is archived", async () => {
    h.inactive = [{ id: "a" }];
    const first = await get_locked_data_status("account-1");

    h.inactive = [{ id: "a" }, { id: "c" }];
    const second = await get_locked_data_status("account-1");

    expect(first?.signature).not.toBe(second?.signature);
  });

  it("returns null when the list cannot be loaded or there is no account", async () => {
    expect(await get_locked_data_status("")).toBeNull();

    h.inactive = null;
    expect(await get_locked_data_status("account-1")).toBeNull();
    expect(has_locked_data(null)).toBe(false);
  });
});

describe("recovering locked data", () => {
  it("does nothing without an account or a password", async () => {
    expect(await recover_locked_data("", "old")).toEqual({
      restored_key_sets: 0,
      recovered_sent_mail: 0,
      failed: false,
      incomplete: false,
      rate_limited: false,
      wrong_password: false,
    });
    await recover_locked_data("account-1", "");

    expect(h.restore_calls).toEqual([]);
    expect(h.conversion_calls).toEqual([]);
  });

  it("reports a password that opens no archive", async () => {
    h.wrong_password = true;

    const result = await recover_locked_data("account-1", "not the old one");

    expect(result.wrong_password).toBe(true);
    expect(result.restored_key_sets).toBe(0);
    expect(result.failed).toBe(false);
  });

  it("restores key sets and converts sent mail with the old password", async () => {
    h.restored = 1;
    h.conversion = summary({ converted: 4 });

    const result = await recover_locked_data("account-1", "old password");

    expect(result).toEqual({
      restored_key_sets: 1,
      recovered_sent_mail: 4,
      failed: false,
      incomplete: false,
      rate_limited: false,
      wrong_password: false,
    });
    expect(h.restore_calls).toEqual(["old password"]);
    expect(h.conversion_calls).toEqual(["old password"]);
    expect(h.reseal_calls).toEqual([]);
  });

  it("never rewrites sent mail when the typed password is the current one", async () => {
    const result = await recover_locked_data("account-1", "current password");

    expect(result.failed).toBe(false);
    expect(h.conversion_calls).toEqual([]);
    expect(h.reseal_calls).toEqual([]);
  });

  it("falls back to the legacy reseal while conversion is off", async () => {
    write_locked_sent_mail("account-1", 3);
    h.reseal = {
      checked: 3,
      rewritten: 2,
      unreadable: 1,
      failed: 0,
      locked_attachments: 0,
    };

    const result = await recover_locked_data("account-1", "old password");

    expect(h.reseal_calls).toEqual([["old password", "current password"]]);
    expect(result.recovered_sent_mail).toBe(2);
    expect(result.failed).toBe(false);
    expect(read_locked_sent_mail("account-1")).toBe(1);
  });

  it("stores a reseal count only while the same keys are loaded", async () => {
    write_locked_sent_mail("account-1", 3);
    h.during_reseal = () => {
      h.identity_key = "other identity";
    };

    await recover_locked_data("account-1", "old password");

    expect(h.reseal_calls).toHaveLength(1);
    expect(read_locked_sent_mail("account-1")).toBe(3);

    h.during_reseal = null;
    await recover_locked_data("account-1", "old password");

    expect(read_locked_sent_mail("account-1")).toBe(0);
  });

  it("counts imported attachments the old password cannot open", async () => {
    h.reseal = {
      checked: 1,
      rewritten: 4,
      unreadable: 0,
      failed: 0,
      locked_attachments: 2,
    };

    await recover_locked_data("account-1", "old password");

    expect(read_locked_sent_mail("account-1")).toBe(2);
  });

  it("reports failure when the account is locked", async () => {
    h.current = null;

    const result = await recover_locked_data("account-1", "old password");

    expect(result.failed).toBe(true);
    expect(h.reseal_calls).toEqual([]);
  });

  it("still recovers sent mail when restoring key sets throws", async () => {
    h.restore_error = new Error("network");
    h.conversion = summary({ converted: 1 });

    const result = await recover_locked_data("account-1", "old password");

    expect(result.failed).toBe(true);
    expect(result.recovered_sent_mail).toBe(1);
  });

  it("reports failure when a conversion write fails", async () => {
    h.conversion = summary({ converted: 1, failed: 1 });

    expect((await recover_locked_data("account-1", "old")).failed).toBe(true);
  });

  it("announces the change so the banner refreshes", async () => {
    const listener = vi.fn();

    window.addEventListener(LOCKED_DATA_CHANGED_EVENT, listener);
    await recover_locked_data("account-1", "current password");
    window.removeEventListener(LOCKED_DATA_CHANGED_EVENT, listener);

    expect(listener).toHaveBeenCalled();
  });
});

describe("recovering locked data with a recovery code", () => {
  const CODE = "ASTER-AAAA-BBBB-CCCC-DDDD";

  it("does nothing without an account or a code", async () => {
    await recover_locked_data_with_code("", CODE);
    await recover_locked_data_with_code("account-1", "");

    expect(h.code_calls).toEqual([]);
  });

  it("reports a full restore", async () => {
    h.code_restored = { restored: 2, incomplete: 0 };

    expect(await recover_locked_data_with_code("account-1", CODE)).toEqual({
      restored_key_sets: 2,
      recovered_sent_mail: 0,
      failed: false,
      incomplete: false,
      rate_limited: false,
      wrong_password: false,
    });
    expect(h.code_calls).toEqual([CODE]);
  });

  it("reports a partial restore without failing", async () => {
    h.code_restored = { restored: 1, incomplete: 1 };

    const result = await recover_locked_data_with_code("account-1", CODE);

    expect(result.restored_key_sets).toBe(1);
    expect(result.incomplete).toBe(true);
    expect(result.failed).toBe(false);
  });

  it("reports no match as neither restored nor failed", async () => {
    const result = await recover_locked_data_with_code("account-1", CODE);

    expect(result.restored_key_sets).toBe(0);
    expect(result.failed).toBe(false);
    expect(result.rate_limited).toBe(false);
  });

  it("reports failure when the recovered keys could not be stored", async () => {
    h.code_restored = { restored: 0, incomplete: 1 };

    expect(
      (await recover_locked_data_with_code("account-1", CODE)).failed,
    ).toBe(true);
  });

  it("reports a rate limit", async () => {
    h.code_error = new Error("recovery_code_rate_limited");

    const result = await recover_locked_data_with_code("account-1", CODE);

    expect(result.failed).toBe(true);
    expect(result.rate_limited).toBe(true);
  });

  it("reports failure without a rate limit on another error", async () => {
    h.code_error = new Error("network");

    const result = await recover_locked_data_with_code("account-1", CODE);

    expect(result.failed).toBe(true);
    expect(result.rate_limited).toBe(false);
  });

  it("never uses the old-password path", async () => {
    h.code_restored = { restored: 1, incomplete: 0 };

    await recover_locked_data_with_code("account-1", CODE);

    expect(h.restore_calls).toEqual([]);
    expect(h.conversion_calls).toEqual([]);
    expect(h.reseal_calls).toEqual([]);
  });

  it("announces the change so the banner refreshes", async () => {
    const listener = vi.fn();

    window.addEventListener(LOCKED_DATA_CHANGED_EVENT, listener);
    await recover_locked_data_with_code("account-1", CODE);
    window.removeEventListener(LOCKED_DATA_CHANGED_EVENT, listener);

    expect(listener).toHaveBeenCalled();
  });
});

describe("announcing a locked data change", () => {
  it("reloads mail when keys were restored", () => {
    const listener = vi.fn();

    window.addEventListener(LOCKED_DATA_CHANGED_EVENT, listener);
    announce_locked_data_changed(true);
    window.removeEventListener(LOCKED_DATA_CHANGED_EVENT, listener);

    expect(listener).toHaveBeenCalledTimes(1);
    expect(h.keys_ready_calls).toBe(1);
    expect(h.refresh_calls).toBe(1);
  });

  it("only refreshes the banner when nothing was restored", () => {
    const listener = vi.fn();

    window.addEventListener(LOCKED_DATA_CHANGED_EVENT, listener);
    announce_locked_data_changed(false);
    window.removeEventListener(LOCKED_DATA_CHANGED_EVENT, listener);

    expect(listener).toHaveBeenCalledTimes(1);
    expect(h.keys_ready_calls).toBe(0);
    expect(h.refresh_calls).toBe(0);
  });

  it("reloads mail after a recovery code restores key sets", async () => {
    h.code_restored = { restored: 1, incomplete: 0 };
    await recover_locked_data_with_code("account-1", "ASTER-AAAA-BBBB-CCCC-DDDD");

    expect(h.refresh_calls).toBe(1);
  });

  it("does not reload mail when a recovery code matches nothing", async () => {
    await recover_locked_data_with_code("account-1", "ASTER-AAAA-BBBB-CCCC-DDDD");

    expect(h.refresh_calls).toBe(0);
  });

  it("reloads mail after the old password restores key sets", async () => {
    h.inactive = [{ id: "set-1" }];
    h.restored = 1;
    await recover_locked_data("account-1", "old");

    expect(h.refresh_calls).toBe(1);
  });
});
