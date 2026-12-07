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
import { readdirSync, readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, relative, resolve } from "node:path";

import { describe, expect, it } from "vitest";

const here = dirname(fileURLToPath(import.meta.url));
const src_root = resolve(here, "..");

const EXPLICIT_CREATE_SOURCES = [
  "components/common/contacts/contact_import_handler.ts",
  "components/common/hooks/use_contacts_state.ts",
  "components/layout/quick_contacts_panel.tsx",
  "components/modals/hooks/use_contacts_modal.ts",
  "components/profile/profile_dropdown.tsx",
  "components/profile/sender_profile_modal.tsx",
  "components/profile/sender_profile_trigger.tsx",
  "pages/mobile/use_mobile_contacts_state.ts",
  "services/contacts_auto_save.ts",
];

const SEND_AUTO_SAVE_SOURCES = [
  "components/compose/use_compose_send.ts",
  "components/modals/hooks/use_forward_modal/hook.ts",
  "components/modals/hooks/use_reply_modal.ts",
];

function list_sources(dir: string): string[] {
  const out: string[] = [];

  for (const name of readdirSync(dir)) {
    const full = join(dir, name);

    if (statSync(full).isDirectory()) {
      out.push(...list_sources(full));
      continue;
    }
    if (!/\.(ts|tsx)$/.test(name)) continue;
    if (/\.test\.(ts|tsx)$/.test(name)) continue;
    out.push(relative(src_root, full).split("\\").join("/"));
  }

  return out;
}

const sources = list_sources(src_root).map((path) => ({
  path,
  text: readFileSync(resolve(src_root, path), "utf8"),
}));

function callers_of(name: string): string[] {
  const pattern = new RegExp(`\\b${name}\\s*\\(`);

  return sources
    .filter(
      (file) =>
        file.path !== "services/api/contacts.ts" && pattern.test(file.text),
    )
    .map((file) => file.path)
    .sort();
}

describe("contact creation sources", () => {
  it("creates contacts only from explicit actions and the send auto-save", () => {
    expect(callers_of("create_contact_encrypted")).toEqual(
      [...EXPLICIT_CREATE_SOURCES].sort(),
    );
    expect(callers_of("create_contact")).toEqual([]);
  });

  it("auto-saves contacts only from send paths", () => {
    expect(
      callers_of("auto_save_recipients_to_contacts").filter(
        (path) => path !== "services/contacts_auto_save.ts",
      ),
    ).toEqual([...SEND_AUTO_SAVE_SOURCES].sort());
  });

  it("gates every send-path auto-save on the loaded setting", () => {
    for (const path of SEND_AUTO_SAVE_SOURCES) {
      const text = sources.find((file) => file.path === path)?.text ?? "";

      expect(text).toContain("should_auto_save_contacts(");
      expect(text).toContain("enabled: auto_save_contacts");
    }
  });
});
