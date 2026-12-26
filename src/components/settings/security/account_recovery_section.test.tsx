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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { AccountRecoverySection } from "./account_recovery_section";
import { clear_recovery_section_cache } from "./recovery_section_cache";

import { InfoPopover } from "@/components/ui/info_popover";

import {
  get_codes_status,
  get_recovery_methods,
} from "@/services/api/recovery";
import { vault_keys_need_previous_password } from "@/services/crypto/restore_inactive_keys";
import { write_locked_sent_mail } from "@/services/locked_sent_mail_store";
import { imported_attachments_need_recovery } from "@/services/locked_data";
import {
  note_locked_attachment,
  note_locked_message,
} from "@/services/locked_attachment_store";

const vault_state = vi.hoisted(() => ({
  codes: [] as string[],
  server_codes: null as string[] | null,
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  get_vault_from_memory: () => ({ recovery_codes: vault_state.codes }),
  get_vault_owner_id: () => "account-1",
}));

vi.mock("@/services/crypto/vault_cas_write", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/vault_cas_write")
  >()),
  adopt_latest_vault_when: async (
    accept: (vault: { recovery_codes: string[] }) => boolean,
  ) => {
    const vault = {
      recovery_codes: vault_state.server_codes ?? vault_state.codes,
    };

    return accept(vault) ? vault : null;
  },
}));

vi.mock("@/services/locked_data", () => ({
  imported_attachments_need_recovery: vi.fn(),
}));

vi.mock("@/services/crypto/restore_inactive_keys", () => ({
  vault_keys_need_previous_password: vi.fn(),
}));

vi.mock("@/services/api/recovery", () => ({
  get_codes_status: vi.fn(),
  get_recovery_methods: vi.fn(),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { id: "account-1" } }),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/components/settings/security/recovery_codes_modal", () => ({
  RecoveryCodesModal: () => null,
}));

vi.mock("@/components/common/recover_data_modal", () => ({
  RecoverDataModal: ({
    account_id,
    is_open,
  }: {
    account_id: string;
    is_open: boolean;
  }) =>
    is_open ? <div data-testid="recover-data-modal">{account_id}</div> : null,
}));

function methods(inactive_key_sets: number) {
  return {
    data: {
      has_phrase: false,
      has_codes: true,
      codes_remaining: 10,
      recovery_email_set: true,
      recovery_email_verified: true,
      inactive_key_sets,
    },
  };
}

describe("AccountRecoverySection", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    vault_state.codes = [];
    vault_state.server_codes = null;
    clear_recovery_section_cache();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    vi.mocked(vault_keys_need_previous_password).mockResolvedValue(false);
    vi.mocked(imported_attachments_need_recovery).mockResolvedValue(false);
    vi.mocked(get_codes_status).mockResolvedValue({
      data: {
        created_at: "2026-10-07T00:00:00Z",
        remaining: 10,
        total: 10,
      },
    } as never);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    localStorage.clear();
    vi.clearAllMocks();
  });

  async function render() {
    await act(async () => {
      root.render(<AccountRecoverySection />);
    });
  }

  function recover_button() {
    return Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent === "common.locked_data_banner_action",
    );
  }

  const SHORT_CODES = ["ASTER-AAAA-BBBB-CCCC"];

  function notice_shown() {
    return container.textContent?.includes(
      "settings.recovery_codes_short_notice",
    );
  }

  it("suggests new codes to a holder of short codes until dismissed", async () => {
    vault_state.codes = SHORT_CODES;
    vi.mocked(get_recovery_methods).mockResolvedValue(methods(0) as never);
    await render();

    expect(notice_shown()).toBe(true);

    await act(async () => {
      Array.from(container.querySelectorAll("button"))
        .find((button) => button.textContent === "common.dismiss")!
        .click();
    });

    expect(notice_shown()).toBe(false);

    act(() => root.unmount());
    root = createRoot(container);
    await render();

    expect(notice_shown()).toBe(false);
  });

  it("says nothing about current codes", async () => {
    vault_state.codes = ["ASTER-AAAA-BBBB-CCCC-DDDD"];
    vi.mocked(get_recovery_methods).mockResolvedValue(methods(0) as never);
    await render();

    expect(notice_shown()).toBe(false);
  });

  it("says nothing when another device already replaced the codes", async () => {
    vault_state.codes = SHORT_CODES;
    vault_state.server_codes = ["ASTER-AAAA-BBBB-CCCC-DDDD"];
    vi.mocked(get_recovery_methods).mockResolvedValue(methods(0) as never);
    await render();

    expect(notice_shown()).toBe(false);
  });

  const REFUSAL_KEY = "aster_recovery_backup_refusal:account-1";

  function mismatch_shown() {
    return container.textContent?.includes(
      "settings.recovery_codes_mismatch_notice",
    );
  }

  it("offers new codes after a refused backup until dismissed", async () => {
    vault_state.codes = SHORT_CODES;
    localStorage.setItem(
      REFUSAL_KEY,
      JSON.stringify({ code_set: "2026-10-07T00:00:00Z", dismissed: false }),
    );
    vi.mocked(get_recovery_methods).mockResolvedValue(methods(0) as never);
    await render();

    expect(mismatch_shown()).toBe(true);
    expect(notice_shown()).toBe(false);

    await act(async () => {
      Array.from(container.querySelectorAll("button"))
        .find((button) => button.textContent === "common.dismiss")!
        .click();
    });

    act(() => root.unmount());
    root = createRoot(container);
    await render();

    expect(mismatch_shown()).toBe(false);
    expect(notice_shown()).toBe(false);
  });

  it("forgets a refusal once the code set has been replaced", async () => {
    localStorage.setItem(
      REFUSAL_KEY,
      JSON.stringify({ code_set: "2026-01-01T00:00:00Z", dismissed: false }),
    );
    vi.mocked(get_recovery_methods).mockResolvedValue(methods(0) as never);
    await render();

    expect(mismatch_shown()).toBe(false);
    expect(localStorage.getItem(REFUSAL_KEY)).toBeNull();
  });

  it("renders the loading state until recovery data arrives", async () => {
    let resolve_methods: (value: unknown) => void = () => undefined;

    vi.mocked(get_recovery_methods).mockReturnValue(
      new Promise((resolve) => {
        resolve_methods = resolve;
      }) as never,
    );
    await render();

    expect(container.textContent).not.toContain(
      "settings.account_recovery_title",
    );

    await act(async () => {
      resolve_methods(methods(0));
    });

    expect(container.textContent).toContain("settings.account_recovery_title");
  });

  it("renders the loaded state at once on a repeat visit", async () => {
    vi.mocked(get_recovery_methods).mockResolvedValue(methods(1) as never);
    await render();
    act(() => root.unmount());
    root = createRoot(container);
    vi.mocked(get_recovery_methods).mockReturnValue(
      new Promise(() => undefined) as never,
    );

    act(() => {
      root.render(<AccountRecoverySection />);
    });

    expect(container.textContent).toContain("common.recover_data_title");
  });

  it("offers to recover data while older key sets are locked", async () => {
    vi.mocked(get_recovery_methods).mockResolvedValue(methods(1) as never);
    await render();

    expect(container.textContent).toContain("common.recover_data_title");
    const button = recover_button();

    expect(button).toBeDefined();

    await act(async () => {
      button!.click();
    });

    expect(
      container.querySelector('[data-testid="recover-data-modal"]')
        ?.textContent,
    ).toBe("account-1");
  });

  it("uses the shared info trigger for the protection note", async () => {
    vi.mocked(get_recovery_methods).mockResolvedValue({
      data: { ...methods(0).data, has_phrase: true },
    } as never);
    await render();
    const triggers = Array.from(
      container.querySelectorAll('button[aria-haspopup="dialog"]'),
    );
    const reference = document.createElement("div");
    const reference_root = createRoot(reference);

    act(() =>
      reference_root.render(<InfoPopover description="body" title="title" />),
    );

    expect(triggers.length).toBeGreaterThan(0);
    triggers.forEach((trigger) =>
      expect(trigger.className).toBe(
        reference.querySelector("button")!.className,
      ),
    );
    act(() => reference_root.unmount());
  });

  it("hides the row when no older key sets are locked", async () => {
    vi.mocked(get_recovery_methods).mockResolvedValue(methods(0) as never);
    await render();

    expect(container.textContent).not.toContain("common.recover_data_title");
    expect(recover_button()).toBeUndefined();
  });

  it("offers to recover data when vault keys need the previous password", async () => {
    vi.mocked(get_recovery_methods).mockResolvedValue(methods(0) as never);
    vi.mocked(vault_keys_need_previous_password).mockResolvedValue(true);
    await render();

    expect(container.textContent).toContain("common.recover_data_title");
    expect(recover_button()).toBeDefined();
  });

  it("offers to recover data while sent mail is sealed with a previous password", async () => {
    vi.mocked(get_recovery_methods).mockResolvedValue(methods(0) as never);
    write_locked_sent_mail("account-1", 2);
    await render();

    expect(container.textContent).toContain("common.recover_data_title");
    expect(recover_button()).toBeDefined();
  });

  it("shows the row once sent mail is found locked after loading", async () => {
    vi.mocked(get_recovery_methods).mockResolvedValue(methods(0) as never);
    await render();

    expect(recover_button()).toBeUndefined();

    await act(async () => {
      write_locked_sent_mail("account-1", 1);
    });

    expect(recover_button()).toBeDefined();
  });

  it("offers to recover data while imported attachments are sealed with a previous password", async () => {
    vi.mocked(get_recovery_methods).mockResolvedValue(methods(0) as never);
    vi.mocked(imported_attachments_need_recovery).mockResolvedValue(true);
    await render();

    expect(container.textContent).toContain("common.recover_data_title");
    expect(recover_button()).toBeDefined();
  });

  it("offers to recover data once a locked imported message was seen on this device", async () => {
    vi.mocked(get_recovery_methods).mockResolvedValue(methods(0) as never);
    note_locked_message("account-1", "imported-1");
    await render();

    expect(container.textContent).toContain("common.recover_data_title");
    expect(recover_button()).toBeDefined();
  });

  it("shows the row when a locked attachment is seen after loading", async () => {
    vi.mocked(get_recovery_methods).mockResolvedValue(methods(0) as never);
    await render();

    expect(recover_button()).toBeUndefined();

    await act(async () => {
      note_locked_attachment("account-1", "att-1");
    });

    expect(recover_button()).toBeDefined();
  });
});
