//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { afterEach, describe, expect, it, vi } from "vitest";

const owner = vi.hoisted(() => ({ id: "owner-1" as string | null }));

vi.mock("@/services/format_retirement", () => ({
  record_format_floor: vi.fn(async () => true),
}));

vi.mock("@/services/crypto/memory_key_store", async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  get_vault_owner_id: () => owner.id,
}));

import {
  created_after_item_floor,
  item_floor_at,
  reset_kept_item_floors,
  settle_inbound_floor,
  settle_unbound_body,
} from "./inbound_envelope_floor";

import { record_format_floor } from "@/services/format_retirement";
import {
  reset_format_retirements,
  sync_format_retirements,
  with_format_retired,
} from "@/services/format_retirement/record";
import {
  clear_ratchet_verification_status,
  get_message_sender_identity,
} from "@/services/crypto/ratchet_verification_status";
import { mail_item_provenance } from "@/services/calendar/invite_store";
import { is_official_sender } from "@/lib/utils";

const NOW = Date.UTC(2026, 11, 12);
const DAY = 86_400_000;

function v7_at(at_ms: number): string {
  const time = at_ms.toString(16).padStart(12, "0");

  return `${time.slice(0, 8)}-${time.slice(8)}-7abc-8def-00000000000a`;
}

afterEach(() => {
  reset_format_retirements();
  reset_kept_item_floors();
  globalThis.localStorage.clear();
  clear_ratchet_verification_status();
  vi.unstubAllEnvs();
  vi.useRealTimers();
  vi.mocked(record_format_floor).mockClear();
});

describe("item floor stays unarmed until a trusted time source exists", () => {
  it("does not arm from a bound envelope or a synced retirement", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(NOW);
    sync_format_retirements({
      format_retirements: with_format_retired(
        {},
        "inbound_item_floor",
        1,
        NOW - 5 * DAY,
      ),
    });
    await settle_inbound_floor(0x08, v7_at(NOW - DAY));

    expect(item_floor_at()).toBeNull();
    expect(record_format_floor).not.toHaveBeenCalled();
  });

  it("records no doubt for any server-chosen id while unarmed", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(NOW);
    await settle_inbound_floor(0x08, v7_at(NOW - 5 * DAY));

    for (const id of [
      v7_at(NOW - DAY),
      v7_at(NOW - 30 * DAY),
      "3f1c2a4e-9b7d-4c1e-8a2b-1d2e3f4a5b6c",
    ]) {
      expect(created_after_item_floor(id)).toBe(false);
      settle_unbound_body(id);
      expect(get_message_sender_identity(id)).not.toBe("unverified");
    }
  });

  it("arms only when the build turns the floor on", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(NOW);
    vi.stubEnv("VITE_INBOUND_ITEM_FLOOR_ARMED", "1");
    sync_format_retirements({
      format_retirements: with_format_retired(
        {},
        "inbound_item_floor",
        1,
        NOW - 5 * DAY,
      ),
    });
    await settle_inbound_floor(0x08);

    expect(item_floor_at()).toBe(NOW - 5 * DAY);
    expect(created_after_item_floor(v7_at(NOW - DAY))).toBe(true);
  });
});

describe("server-supplied trust inputs need a client check", () => {
  const internal_invite = {
    item_type: "received" as const,
    is_external: false,
    system_origin: false,
    dmarc_result: undefined,
    created_at: new Date(NOW).toISOString(),
  };

  it("does not trust a received invite the server marks internal", () => {
    expect(mail_item_provenance(internal_invite).trusted).toBe(false);
    expect(mail_item_provenance(internal_invite, null).trusted).toBe(false);
    expect(mail_item_provenance(internal_invite, "verified").trusted).toBe(
      true,
    );
  });

  it("does not show the official badge from server system_origin alone", () => {
    const system = {
      sender_email: "security@astermail.org",
      system_origin: true,
      is_external: false,
    };

    expect(is_official_sender(system)).toBe(false);
    expect(
      is_official_sender({ ...system, sender_identity: "unverified" }),
    ).toBe(false);
    expect(is_official_sender({ ...system, sender_identity: "verified" })).toBe(
      true,
    );
  });
});
