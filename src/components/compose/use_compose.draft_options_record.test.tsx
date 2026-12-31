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
import type { LoadForwardAttachmentsOptions } from "@/services/forward_attachments";
import type {
  CarriedDraftFields,
  MissingFiles,
} from "@/services/draft_send_options";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { beforeEach, afterEach, describe, it, expect, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  preferences: {
    auto_save_drafts: true,
    compose_mode: "rich_text",
    signature_mode: "off",
    show_badges_in_signature: false,
    show_aster_branding: false,
    low_network_mode: false,
  } as Record<string, unknown>,
  save_draft: vi.fn(),
  delete_draft: vi.fn(),
  queued_email_id: null as string | null,
  handle_send: vi.fn(),
  handle_scheduled_send: vi.fn(),
  send_options: null as {
    recipients: { to: string[]; cc: string[]; bcc: string[] };
    flush_recipients?: () => boolean;
    scheduled_time?: Date | null;
    pgp_state?: [boolean | null, (value: boolean | null) => void];
    current_draft_fields?: () => CarriedDraftFields;
    clear_unresolved?: (cleared?: string) => void;
    missing_files?: () => MissingFiles | undefined;
  } | null,
  toast: vi.fn(),
  load_forward: vi.fn(),
  store: new Map<string, unknown>(),
  is_storage_failing: false,
  plan: {
    limits: {} as object | null,
    is_feature_locked: (_feature: string) => false as boolean,
  },
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: mocks.preferences }),
}));
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { email: "me@astermail.org" }, vault: {} }),
}));
vi.mock("@/contexts/signatures_context", () => ({
  use_signatures: () => ({
    default_signature: null,
    get_formatted_signature: () => "",
    resolve_signature: () => null,
  }),
}));
vi.mock("@/stores/my_badge_prefs_store", () => ({
  use_my_badge_prefs: () => null,
}));
vi.mock("@/services/api/user", () => ({
  fetch_my_badges: async () => ({ data: [] }),
}));
vi.mock("@/hooks/use_suggestion_contacts", () => ({
  use_suggestion_contacts: () => [],
}));
vi.mock("@/services/api/recent_recipients", () => ({
  list_recent_recipients: async () => ({ data: null }),
  decrypt_recent_recipients: async () => [],
}));
vi.mock("@/hooks/use_sender_aliases", () => ({
  use_sender_aliases: () => ({ sender_options: [], loading: false }),
  is_signature_bindable_sender_type: () => false,
}));
vi.mock("@/hooks/use_preferred_sender_ready", () => ({
  use_preferred_sender_ready: () => true,
}));
vi.mock("@/hooks/use_ghost_mode", () => ({
  use_ghost_mode: () => ({ is_ghost_enabled: false }),
}));
vi.mock("@/hooks/use_ghost_sender_binding", () => ({
  use_ghost_sender_binding: () => vi.fn(),
}));
vi.mock("@/services/recipient_classification", () => ({
  begin_recipient_classification_session: vi.fn(),
  is_internal_recipient: () => true,
  use_recipient_classification: vi.fn(),
}));
vi.mock("@/services/crypto/encrypted_drafts", () => ({
  draft_manager: {
    load_context: () => "context-1",
    create_context: () => "context-1",
    set_context_owner: () => undefined,
    clear_context: vi.fn(),
    get_context: () => null,
    await_pending_save: async () => {},
    delete_draft: mocks.delete_draft,
    save_draft: mocks.save_draft,
  },
}));
vi.mock("@/components/compose/use_compose_send", () => ({
  use_compose_send: (options: NonNullable<typeof mocks.send_options>) => {
    mocks.send_options = options;

    return {
      handle_send: mocks.handle_send,
      handle_scheduled_send: mocks.handle_scheduled_send,
      is_sending: false,
      pgp_enabled: false,
      pgp_override: null,
      toggle_pgp: vi.fn(),
      queued_email_id: mocks.queued_email_id,
      set_queued_email_id: vi.fn(),
    };
  },
}));
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => mocks.plan,
}));
vi.mock("@/services/forward_attachments", () => ({
  load_forward_attachments: mocks.load_forward,
}));
vi.mock("@/services/api/csrf", () => ({ has_csrf_token: () => true }));
vi.mock("@/services/crypto/encrypted_storage", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/encrypted_storage")
  >()),
  encrypted_get: async (key: string) => {
    if (mocks.is_storage_failing) throw new Error("storage");

    return mocks.store.get(key) ?? null;
  },
  encrypted_has: async (key: string) => {
    if (mocks.is_storage_failing) throw new Error("storage");

    return mocks.store.has(key);
  },
  encrypted_update: async (
    key: string,
    build: (current: unknown) => unknown,
  ) => {
    if (mocks.is_storage_failing) throw new Error("storage");

    mocks.store.set(key, build(mocks.store.get(key) ?? null));
  },
}));
vi.mock("@/services/compose_owner", async (import_original) => ({
  ...(await import_original<typeof import("@/services/compose_owner")>()),
  live_account_id: () => "account-a",
}));
vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: mocks.toast,
}));

import { use_compose } from "./use_compose";

import type { EditDraftData } from "@/components/compose/compose_shared";
import {
  confirm_missing_draft_options,
  set_draft_options_prompt_handler,
} from "@/services/draft_options_consent";
import {
  clear_remembered_draft_options,
  note_draft_options_saved,
} from "@/services/draft_options_record";

const expires_at = "2027-03-01T10:00:00.000Z";
const expiry_password = "swordfish-4821";

const BOTH = { expiry: true, password: true };
const prompt = vi.fn();

let root: Root;
let compose: ReturnType<typeof use_compose>;

function Probe({ edit_draft }: { edit_draft: EditDraftData | null }) {
  const hook = use_compose({
    on_close: () => {},
    edit_draft,
    session_storage_key: "compose-options-record",
  });

  compose = hook;

  return (
    <div
      ref={(el) => {
        (
          hook.message_textarea_ref as { current: HTMLDivElement | null }
        ).current = el;
      }}
      contentEditable
    />
  );
}

function saved_draft(overrides: Partial<EditDraftData> = {}): EditDraftData {
  return {
    id: "draft-1",
    version: 3,
    draft_type: "new",
    to_recipients: ["alice@example.com"],
    cc_recipients: [],
    bcc_recipients: [],
    subject: "Notes",
    message: "Hello<br>there",
    updated_at: "2026-10-06T10:00:00.000Z",
    ...overrides,
  };
}

async function open(edit_draft: EditDraftData | null) {
  await act(async () => root.render(<Probe edit_draft={edit_draft} />));
  await act(async () => {
    await vi.advanceTimersByTimeAsync(10);
  });
}

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2027-02-01T10:00:00.000Z"));
  mocks.save_draft.mockReset();
  mocks.save_draft.mockResolvedValue({ success: true, id: "draft-1" });
  mocks.delete_draft.mockReset();
  mocks.delete_draft.mockResolvedValue(true);
  mocks.queued_email_id = null;
  mocks.handle_send.mockReset();
  mocks.handle_scheduled_send.mockReset();
  mocks.toast.mockReset();
  mocks.load_forward.mockReset();
  mocks.load_forward.mockResolvedValue([]);
  mocks.store.clear();
  clear_remembered_draft_options();
  mocks.is_storage_failing = false;
  prompt.mockReset();
  prompt.mockResolvedValue(false);
  set_draft_options_prompt_handler(prompt);
  mocks.plan = { limits: {}, is_feature_locked: () => false };
  mocks.preferences.compose_mode = "rich_text";
  root = createRoot(document.createElement("div"));
});

afterEach(async () => {
  await act(async () => root.unmount());
  set_draft_options_prompt_handler(null);
  vi.useRealTimers();
});

function confirm_send(draft_id: string) {
  return confirm_missing_draft_options({
    draft_id,
    expires_at: null,
    expiry_password: null,
    owner: "account-a",
  });
}

describe("an address typed while the recorded options are looked up", () => {
  async function flush_typed(address: string) {
    let is_stopped: boolean | undefined;

    await open(saved_draft({ id: "flow-typed" }));
    await act(async () => compose.update_input("cc", address));
    await act(async () => {
      is_stopped = mocks.send_options?.flush_recipients?.();
    });

    return is_stopped;
  }

  it("becomes a recipient", async () => {
    expect(await flush_typed("bob@example.com")).toBe(false);
    expect(mocks.send_options?.recipients.cc).toEqual(["bob@example.com"]);
    expect(compose.inputs.cc).toBe("");
  });

  it("is a recipient by the time the send starts", async () => {
    const at_send: string[][] = [];

    mocks.handle_send.mockImplementation(async () => {
      at_send.push(mocks.send_options!.recipients.cc);
    });
    await open(saved_draft({ id: "flow-typed-send" }));
    await act(async () => compose.update_input("cc", "bob@example.com"));
    await act(async () => compose.handle_send());

    expect(at_send).toEqual([["bob@example.com"]]);
  });

  it("stops the send when it is not valid", async () => {
    expect(await flush_typed("bob@exam")).toBe(true);
    expect(mocks.send_options?.recipients.cc).toEqual([]);
    expect(compose.inputs.cc).toBe("bob@exam");
    expect(mocks.toast).toHaveBeenCalledWith(
      "common.please_enter_valid_email",
      "error",
    );
  });
});

describe("compose with the real record of draft options", () => {
  it("asks later when a draft it opened with options comes back without them", async () => {
    await open(saved_draft({ id: "flow-1", expires_at, expiry_password }));
    expect(mocks.toast).not.toHaveBeenCalled();
    await act(async () => root.unmount());

    root = createRoot(document.createElement("div"));
    await open(saved_draft({ id: "flow-1" }));

    expect(mocks.toast).toHaveBeenCalledWith(
      "common.draft_options_missing",
      "warning",
      8000,
    );
    expect(await confirm_send("flow-1")).toBe(false);
    expect(prompt).toHaveBeenCalledWith(BOTH);
  });

  it("asks when storage fails after the draft was opened", async () => {
    await note_draft_options_saved("flow-2", {
      message_expires_at: expires_at,
      message_password: expiry_password,
    });
    await open(saved_draft({ id: "flow-2" }));
    mocks.is_storage_failing = true;

    expect(await confirm_send("flow-2")).toBe(false);
    expect(prompt).toHaveBeenCalledWith(BOTH);
  });

  it.each([[false], [true]])(
    "sends an ordinary draft without asking, storage failing: %s",
    async (is_storage_failing) => {
      mocks.is_storage_failing = is_storage_failing;
      await open(saved_draft({ id: "flow-3" }));

      expect(await confirm_send("flow-3")).toBe(true);
      expect(prompt).not.toHaveBeenCalled();
      expect(mocks.toast).not.toHaveBeenCalled();
    },
  );
});

describe("draft fields that travel with a reopened draft", () => {
  const scheduled_at = "2027-04-01T09:00:00.000Z";
  const carried: CarriedDraftFields = {
    draft_options: {
      other_option: 1,
      force_pgp: true,
      scheduled_at,
      unresolved: ["expiry_unusable", "password_missing", "newer_entry"],
    },
    unknown_fields: { other_field: "kept" },
  };
  const unresolved_now = () =>
    mocks.send_options?.current_draft_fields?.().draft_options?.unresolved;

  async function wait_for_autosave() {
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1500);
    });
  }

  it("restores the padlock and the schedule time and saves every field", async () => {
    await open(saved_draft({ id: "flow-fields", ...carried }));

    expect(mocks.send_options?.pgp_state?.[0]).toBe(true);
    expect(mocks.send_options?.scheduled_time?.toISOString()).toBe(
      scheduled_at,
    );

    await act(async () => compose.set_subject("Notes, edited"));
    await wait_for_autosave();

    expect(mocks.save_draft.mock.calls.at(-1)?.[1]).toMatchObject({
      subject: "Notes, edited",
      ...carried,
    });
  });

  it("saves the padlock and the schedule time once they are turned off", async () => {
    await open(saved_draft({ id: "flow-off", ...carried }));
    await act(async () => {
      mocks.send_options?.pgp_state?.[1](null);
      compose.set_scheduled_time(null);
    });
    await wait_for_autosave();

    expect(mocks.save_draft.mock.calls.at(-1)?.[1].draft_options).toEqual({
      other_option: 1,
      unresolved: carried.draft_options?.unresolved,
    });
  });

  it("shows the notice for an unresolved entry", async () => {
    await open(saved_draft({ id: "flow-notice", ...carried }));

    expect(mocks.toast).toHaveBeenCalledWith(
      "common.draft_options_missing",
      "warning",
      8000,
    );
  });

  it.each([
    ["set", new Date(expires_at), expiry_password],
    ["removed", null, null],
  ])(
    "clears the entry of an option that is %s",
    async (_label, expiry, password) => {
      await open(saved_draft({ id: "flow-clear", ...carried }));
      await act(async () => compose.set_expires_at(expiry));

      expect(unresolved_now()).toEqual(["password_missing", "newer_entry"]);

      await act(async () => compose.set_expiry_password(password));

      expect(unresolved_now()).toEqual(["newer_entry"]);
    },
  );

  it("saves a draft without entries once the person confirmed", async () => {
    await open(saved_draft({ id: "flow-confirmed", ...carried }));
    await act(async () => mocks.send_options?.clear_unresolved?.());
    await wait_for_autosave();

    expect(mocks.save_draft.mock.calls.at(-1)?.[1].draft_options).toEqual({
      other_option: 1,
      force_pgp: true,
      scheduled_at,
    });
  });

  it("keeps the entry for missing files until it is confirmed by name", async () => {
    const saved_entries = () =>
      mocks.save_draft.mock.calls.at(-1)?.[1].draft_options?.unresolved;

    await open(
      saved_draft({
        id: "flow-files",
        draft_options: {
          unresolved: ["options_unavailable", "attachments_missing"],
        },
      }),
    );
    await act(async () => {
      compose.set_expires_at(null);
      compose.set_expiry_password(null);
      mocks.send_options?.clear_unresolved?.();
    });
    await wait_for_autosave();

    expect(unresolved_now()).toEqual(["attachments_missing"]);
    expect(saved_entries()).toEqual(["attachments_missing"]);

    await act(async () =>
      mocks.send_options?.clear_unresolved?.("attachments_missing"),
    );
    await wait_for_autosave();

    expect(saved_entries()).toBeUndefined();
  });

  it.each([
    [
      "by name",
      async (_id: string, options: LoadForwardAttachmentsOptions) => {
        options.on_missing?.({ names: ["report.pdf"], count: 1 });

        return [];
      },
      { names: ["report.pdf"], count: 1 },
    ],
    [
      "without a name",
      async () => {
        throw new Error("network down");
      },
      undefined,
    ],
  ])(
    "holds a forward whose files did not load, known %s",
    async (_label, load, files) => {
      mocks.load_forward.mockImplementation(load);
      await open(
        saved_draft({
          id: "",
          version: 0,
          draft_type: "forward",
          forward_from_id: "mail-1",
        }),
      );

      expect(mocks.load_forward.mock.calls[0][0]).toBe("mail-1");
      expect(unresolved_now()).toEqual(["attachments_missing"]);
      expect(mocks.send_options?.missing_files?.()).toEqual(files);

      await act(async () => compose.set_subject("Notes, edited"));
      await wait_for_autosave();

      expect(
        mocks.save_draft.mock.calls.at(-1)?.[1].draft_options?.unresolved,
      ).toEqual(["attachments_missing"]);
    },
  );

  it("shows the notice for missing files only", async () => {
    await open(
      saved_draft({
        id: "flow-files-notice",
        draft_options: { unresolved: ["attachments_missing"] },
      }),
    );

    expect(mocks.toast.mock.calls).toEqual([
      ["common.draft_files_missing", "warning", 8000],
    ]);
  });

  it("does not send by itself when the schedule time passed", async () => {
    const past = "2027-01-01T09:00:00.000Z";

    await open(
      saved_draft({ id: "flow-past", draft_options: { scheduled_at: past } }),
    );
    await wait_for_autosave();

    expect(mocks.send_options?.scheduled_time?.toISOString()).toBe(past);
    expect(mocks.handle_send).not.toHaveBeenCalled();
    expect(mocks.handle_scheduled_send).not.toHaveBeenCalled();
  });
});
