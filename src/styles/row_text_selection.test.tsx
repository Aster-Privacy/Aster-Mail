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
import { act, type ReactElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { IslandRow, SettingToggleRow, Switch } from "@aster/ui";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/services/api/contacts", () => ({
  bulk_delete_contacts: vi.fn(),
  update_contact_encrypted: vi.fn(),
}));

vi.mock("@/components/common/contacts/contact_avatar", () => ({
  ContactAvatar: () => null,
}));

import { ContactMergeModal } from "@/components/contacts/contact_merge_modal";
import { FolderSelectionSection } from "@/components/settings/external_accounts/folder_selection_section";
import { SettingsRow } from "@/pages/mobile/settings/shared";
import { element_with_text, is_text_selectable } from "@/tests/text_selection";

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

function render(node: ReactElement) {
  act(() => root.render(node));
}

function selectable(text: string): boolean {
  return is_text_selectable(element_with_text(document.body, text));
}

describe("text selection in clickable rows", () => {
  it("keeps toggle row text from being highlighted", () => {
    render(
      <>
        <IslandRow
          description="row note"
          label="Renew automatically"
          toggle={{ checked: true, on_change: () => {}, aria_label: "renew" }}
        />
        <SettingToggleRow
          checked
          description="warning note"
          label="External link warnings"
          on_change={() => {}}
        />
      </>,
    );

    expect(selectable("Renew automatically")).toBe(false);
    expect(selectable("row note")).toBe(false);
    expect(selectable("External link warnings")).toBe(false);
    expect(selectable("warning note")).toBe(false);
  });

  it("keeps text in plain rows and marked values selectable", () => {
    render(
      <>
        <IslandRow label="Record" value="v=spf1 -all" />
        <IslandRow
          label={<span data-selectable="">shop.example</span>}
          toggle={{ checked: true, on_change: () => {}, aria_label: "shop" }}
        />
      </>,
    );

    expect(selectable("Record")).toBe(true);
    expect(selectable("v=spf1 -all")).toBe(true);
    expect(selectable("shop.example")).toBe(true);
  });

  it("covers mobile toggle rows and leaves value rows alone", () => {
    render(
      <>
        <SettingsRow
          label="Mobile toggle"
          trailing={
            <Switch checked aria-label="toggle" onCheckedChange={() => {}} />
          }
        />
        <SettingsRow label="Mobile value" value="me@astermail.org" />
      </>,
    );

    expect(selectable("Mobile toggle")).toBe(false);
    expect(selectable("me@astermail.org")).toBe(true);
  });

  it("covers folder rows", () => {
    render(
      <FolderSelectionSection
        has_fetched_folders
        available_folders={[]}
        handle_fetch_folders={() => {}}
        handle_folder_toggle={() => {}}
        is_fetching_folders={false}
        selected_folders={[]}
        t={((key: string) => key) as never}
        truncated_folders={[{ name: "Receipts", path: "Receipts" } as never]}
      />,
    );

    expect(selectable("Receipts")).toBe(false);
  });

  it("covers contact rows and keeps their addresses selectable", () => {
    render(
      <ContactMergeModal
        contacts={
          [
            {
              id: "c1",
              first_name: "Dana",
              last_name: "Reed",
              emails: ["dana@one.example"],
            },
            {
              id: "c2",
              first_name: "Dee",
              last_name: "Reed",
              emails: ["dee@two.example"],
            },
          ] as never
        }
        on_close={() => {}}
        on_merged={() => {}}
      />,
    );

    expect(selectable("Dee Reed")).toBe(false);
    expect(selectable("dee@two.example")).toBe(true);
  });
});
