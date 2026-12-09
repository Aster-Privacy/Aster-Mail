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
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  save_draft: vi.fn(),
  vault: {},
  preferences: { auto_save_drafts: true, low_network_mode: false },
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ vault: mocks.vault }),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: mocks.preferences }),
}));
vi.mock("@/services/crypto/encrypted_drafts", () => ({
  draft_manager: {
    save_draft: mocks.save_draft,
    get_context: () => ({ is_deleted: false }),
    await_pending_save: async () => {},
    clear_context: vi.fn(),
    delete_draft: async () => true,
  },
}));
vi.mock("@/services/api/client", () => ({
  api_client: { refresh_session: vi.fn() },
}));
vi.mock("@/services/api/csrf", () => ({ has_csrf_token: () => true }));
vi.mock("@/components/compose/compose_shared", () => ({}));
vi.mock("@/components/compose/compose_draft_helpers", () => ({
  attachments_to_draft_data: () => [],
}));

import { use_compose_drafts } from "./use_compose_drafts";

const RECIPIENTS = { to: ["alice@astermail.org"], cc: [], bcc: [] };

let root: Root;
let message = "";
let loading = false;
const attachments_ref = { current: [] as never[] };
const is_sending_ref = { current: false };
const save_timer_ref: {
  current: ReturnType<typeof setTimeout> | null;
} = { current: null };
const draft_context_id_ref: { current: string | null } = { current: "draft-1" };

function Probe() {
  use_compose_drafts({
    recipients: RECIPIENTS,
    subject: "Fwd: report",
    message,
    attachments: [],
    attachments_ref,
    on_close: () => {},
    reset_form: () => {},
    is_sending_ref,
    save_timer_ref,
    draft_context_id_ref,
    is_attachment_set_loading: () => loading,
  });

  return null;
}

async function wait(ms: number) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

beforeEach(async () => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  vi.useFakeTimers();
  mocks.save_draft.mockReset();
  mocks.save_draft.mockResolvedValue({ success: true });
  message = "";
  loading = false;
  save_timer_ref.current = null;
  root = createRoot(document.createElement("div"));
  await act(async () => root.render(<Probe />));
});

afterEach(async () => {
  await act(async () => root.unmount());
  vi.useRealTimers();
});

describe("draft autosave while forwarded attachments load", () => {
  it("waits for the attachments before saving the draft", async () => {
    loading = true;
    message = "<p>see below</p>";
    await act(async () => root.render(<Probe />));
    await wait(5000);

    expect(mocks.save_draft).not.toHaveBeenCalled();

    loading = false;
    await wait(1000);

    expect(mocks.save_draft).toHaveBeenCalledTimes(1);
  });

  it("saves right away when nothing is loading", async () => {
    message = "<p>see below</p>";
    await act(async () => root.render(<Probe />));
    await wait(1000);

    expect(mocks.save_draft).toHaveBeenCalledTimes(1);
  });
});
