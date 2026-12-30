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
import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";

import { EncryptionInfoDropdown } from "./encryption_info_dropdown";

vi.mock("@aster/ui", () => ({
  use_escape_layer: () => {},
  EncryptionInfoDropdownView: ({
    description,
  }: {
    description: import("react").ReactNode;
  }) => <div>{description}</div>,
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

async function lock_text(
  sender_identity: "first_contact" | "unproven" | "unverified" | "mismatch",
) {
  const host = document.createElement("div");
  const root = createRoot(host);

  await act(async () => {
    root.render(
      <EncryptionInfoDropdown
        e2e_verified
        is_received
        has_pq_protection={false}
        is_external={false}
        message={{ id: "m", sender_identity }}
      />,
    );
  });
  const text = host.textContent;

  await act(async () => root.unmount());

  return text;
}

describe("lock text", () => {
  it.each(["first_contact", "unproven"] as const)(
    "states only the encryption for %s",
    async (kind) => {
      expect(await lock_text(kind)).toContain(
        "common.message_end_to_end_encrypted",
      );
    },
  );

  it.each(["unverified", "mismatch"] as const)(
    "keeps the usual text for %s",
    async (kind) => {
      expect(await lock_text(kind)).not.toContain(
        "common.message_end_to_end_encrypted",
      );
    },
  );
});
