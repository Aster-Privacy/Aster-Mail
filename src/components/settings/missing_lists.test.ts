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
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { expect, it } from "vitest";

const LISTS = [
  ["billing_section.tsx", "plans_response.data.plans"],
  ["billing_section.tsx", "history_response.data.items"],
  ["billing_section.tsx", "addons_response.data.available_addons"],
  ["trusted_devices_panel.tsx", "response.data.sessions"],
  ["referral_tab.tsx", "history_res.data.referrals"],
  ["billing/credits_section.tsx", "res.data.transactions"],
  ["billing/family_kids_addresses.tsx", "r.data.reservations"],
  ["billing/family_section/activity.tsx", "r.data.entries"],
  ["billing/family_section/activity.tsx", "r.data!.entries"],
  ["billing/shared_mailboxes_tab.tsx", "response.data.mailboxes"],
  ["hooks/use_aliases.ts", "response.data.domains"],
  ["templates_section.tsx", "response.data.templates"],
  ["signature_section/use_signature_section.ts", "response.data.signatures"],
  ["domains/domain_health_panel.tsx", "response.data.records"],
  ["security/hardware_keys_section.tsx", "response.data.keys"],
];

it.each(LISTS)("%s falls back when %s is missing", (file, list) => {
  const source = readFileSync(
    resolve(process.cwd(), "src/components/settings", file),
    "utf8",
  );
  const uses = source.split(list).slice(1);

  expect(uses.length).toBeGreaterThan(0);
  uses.forEach((rest) => expect(rest).toMatch(/^\s*\?\?\s*\[\]/));
});
