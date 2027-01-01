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
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { en } from "@/lib/i18n/translations/en";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const h = vi.hoisted(() => ({
  t: (key: string, _params?: Record<string, string>): string => key,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, string>) => h.t(key, params),
  }),
}));
vi.mock("@/hooks/use_folders", () => ({
  use_folders: () => ({ state: { folders: [] } }),
}));
vi.mock("@/services/api/email_import", () => ({
  list_import_jobs: async () => ({ data: { jobs: [] } }),
  delete_import_job: vi.fn(),
}));
vi.mock("@/services/api/external_accounts", () => ({
  list_external_accounts: async () => ({ data: [] }),
  trigger_sync: vi.fn(),
  cancel_sync: vi.fn(),
  delete_external_account: vi.fn(),
  get_sync_progress: vi.fn(),
  purge_external_account_mail: vi.fn(),
}));
vi.mock("@/services/sync_manager", () => ({ stop_sync_polling: vi.fn() }));
vi.mock("@/services/external_account_setup", () => ({
  apply_oauth_folder_selection: vi.fn(),
}));
vi.mock("@/services/search/index_removals", () => ({
  note_bulk_mail_removed: vi.fn(),
}));
vi.mock("@/services/import/repair_threads", () => ({
  regroup_conversations: vi.fn(),
}));
vi.mock("@/hooks/email_list_cache", () => ({ invalidate_mail_cache: vi.fn() }));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));
vi.mock("@/components/common/page_loading_notice", () => ({
  PageLoadingNotice: () => null,
}));
vi.mock("@/components/settings/load_failed_notice", () => ({
  LoadFailedNotice: () => null,
}));
vi.mock("@/components/settings/oauth_folder_picker_modal", () => ({
  OAuthFolderPickerModal: () => null,
}));
vi.mock("@/components/email/inbox/inbox_confirmation_dialog", () => ({
  ConfirmModal: () => null,
}));
vi.mock("../import_modal", () => ({ ImportModal: () => null }));
vi.mock("../connect_provider_modal", () => ({
  ConnectProviderModal: () => null,
}));
vi.mock("./gmail_sync_modal", () => ({ GmailSyncModal: () => null }));
vi.mock("./connected_account", () => ({ ConnectedAccountCard: () => null }));
vi.mock("./job_card", () => ({ ImportJobCard: () => null }));

const { ImportSection } = await import("./import_section");

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  h.t = (key, params) => {
    const [namespace, name] = key.split(".");
    const texts = en as unknown as Record<string, Record<string, string>>;
    const text = texts[namespace]?.[name] ?? key;

    return Object.entries(params ?? {}).reduce(
      (result, [param, value]) => result.replace(`{{${param}}}`, value),
      text,
    );
  };
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

it("names each import button after what it does", async () => {
  await act(async () => {
    root.render(<ImportSection />);
  });

  const labels = Array.from(container.querySelectorAll("button")).map(
    (button) => button.textContent?.trim(),
  );

  expect(labels).toContain("Sign in with Microsoft");
  expect(
    labels.filter((label) => label === "Choose a mail file"),
  ).toHaveLength(4);
  expect(labels).not.toContain("OAuth");
  expect(labels).not.toContain("Manual");
  expect(container.textContent).toContain(
    'Click "Choose a mail file" next to your provider above',
  );
  expect(container.textContent).not.toContain('"Manual"');
});
