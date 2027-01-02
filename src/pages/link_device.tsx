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
import type { ReactNode } from "react";
import type { StepUpProof } from "@/services/api/guard";

import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ComputerDesktopIcon,
  PuzzlePieceIcon,
} from "@heroicons/react/24/solid";
import { PlusIcon } from "@heroicons/react/20/solid";
import { Button } from "@aster/ui";

import { use_auth } from "@/contexts/auth_context";
import { use_i18n } from "@/lib/i18n/context";
import {
  verify_device_code,
  confirm_device_code,
  revoke_device,
} from "@/services/api/devices";
import {
  choose_envelope_version,
  seal_vault_key_for_device,
  base64url_encode,
  base64url_decode,
} from "@/lib/crypto/device_envelope";
import { fingerprint_of_encoded_device_keys } from "@/lib/crypto/device_fingerprint";
import {
  type link_proof_source,
  generate_proof_code,
} from "@/lib/crypto/device_link_proof";
import { copy_text_or_throw } from "@/utils/copy_text";
import {
  capture_link_commitment,
  clear_link_commitment,
  clear_pending_link_code,
  format_fingerprint_input,
  clear_link_secret,
  link_commitment_fragment,
  normalize_fingerprint,
  read_link_commitment,
  read_link_secret,
  remember_pending_link_code,
  take_pending_link_code,
} from "@/lib/device_link_commitment";
import {
  get_raw_passphrase_from_memory,
  get_vault_from_memory,
} from "@/services/crypto/memory_key_store";
import { encode_extension_link_keys } from "@/lib/crypto/extension_link_keys";
import { app_pathname } from "@/lib/account_index_url";
import { show_toast } from "@/components/toast/simple_toast";
import { ButtonSpinner, Spinner } from "@/components/ui/spinner";
import { PlanUpgradeSelection } from "@/components/settings/billing/plan_upgrade_selection";
import { is_composing } from "@/utils/ime";
import { classify_link_error } from "@/pages/link_device_error";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { AccountPill } from "@/components/common/account_pill";
import { PlanBadge } from "@/components/common/plan_badge";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { use_preferences } from "@/contexts/preferences_context";
import { use_primary_identity } from "@/lib/primary_identity";
import { is_official_address } from "@/lib/utils";
import { set_post_switch_path } from "@/lib/post_switch_path";
import { api_client } from "@/services/api/client";
import { has_stored_session_passphrase } from "@/contexts/auth/session_passphrase";
import { UNLIMITED_ACCOUNTS } from "@/services/plan_limits";
import { guard_device_code_action } from "@/services/guard/device_code_approval";
import { use_guard_step_up } from "@/components/guard/use_guard_step_up";
import {
  use_link_device_step_up,
  type LinkDeviceStepUp,
} from "@/pages/use_link_device_step_up";
import { get_user_info } from "@/services/api/auth";
import { STEP_UP_REQUIRED_CODE } from "@/services/api/step_up";
import { guard_error_text_or_null } from "@/components/guard/guard_error_text";
import { held_of } from "@/services/guard/held_outcome";
import {
  session_password_needed,
  with_session_password,
} from "@/services/crypto/session_password_access";

type PageState =
  | "choose_account"
  | "input"
  | "confirming_device"
  | "sealing"
  | "upgrade_required"
  | "success"
  | "error";

const MAX_NOTICE_DEVICE_NAME = 40;

function quoted_device_name(machine_name: string): string {
  const flat = machine_name
    .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069"\u201c\u201d]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const shortened =
    flat.length > MAX_NOTICE_DEVICE_NAME
      ? `${flat.slice(0, MAX_NOTICE_DEVICE_NAME)}\u2026`
      : flat;

  return `\u201c${shortened}\u201d`;
}

interface DeviceInfo {
  machine_name: string;
  ed25519_pk: string;
  mlkem_pk: string;
  x25519_pk: string;
  device_type?: string;
  envelope_versions?: number[];
  action_pk?: string | null;
  keys_digest?: string;
}

async function encode_passphrase_secret(): Promise<Uint8Array> {
  const passphrase = get_raw_passphrase_from_memory();

  if (passphrase) return new TextEncoder().encode(passphrase);

  if (session_password_needed()) {
    const granted = await with_session_password(
      async () => encode_passphrase_secret(),
      { interactive: true },
    );

    if (granted) return granted;
  }

  throw new Error("vault_locked");
}

function choose_proof_source(fingerprint: string | null): link_proof_source {
  const secret = read_link_secret(fingerprint);

  return secret
    ? { kind: "secret", secret }
    : { kind: "code", code: generate_proof_code() };
}

function LinkError({
  children,
  className,
  is_hinted,
}: {
  children: ReactNode;
  className: string;
  is_hinted: boolean;
}) {
  const { t } = use_i18n();

  return (
    <div className={`${className} text-[13px] leading-relaxed text-center`}>
      <p className="text-red-500" role="alert">
        {children}
      </p>
      {is_hinted && (
        <p
          className="mt-2 text-txt-tertiary"
          data-testid="link_proof_approver_failed"
        >
          {t("auth.link_proof_approver_failed")}
        </p>
      )}
    </div>
  );
}

function LinkDeviceShell({
  children,
  heading,
  description,
}: {
  children: ReactNode;
  heading: string;
  description?: string;
}) {
  const { t } = use_i18n();

  return (
    <div className="fixed inset-0 overflow-y-auto bg-surf-primary">
      <div className="min-h-full flex items-center justify-center px-4 py-10">
        <div className="flex flex-col items-center w-full max-w-[352px]">
          <img
            alt={t("common.aster_mail")}
            className="h-9"
            decoding="async"
            draggable={false}
            src="/text_logo.png"
          />
          <h1 className="text-[21px] font-semibold mt-6 text-txt-primary text-center tracking-[-0.01em]">
            {heading}
          </h1>
          {description && (
            <p className="text-[13.5px] mt-2 leading-relaxed text-txt-tertiary text-center">
              {description}
            </p>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}

function ProofCodeCard({ code }: { code: string }) {
  const { t } = use_i18n();

  const handle_copy = async () => {
    try {
      await copy_text_or_throw(code);
      show_toast(t("common.copied_to_clipboard"), "success");
    } catch {
      show_toast(t("common.failed_to_copy"), "error");
    }
  };

  return (
    <div className="account_menu_card mt-5 w-full rounded-xl px-4 py-4 text-center">
      <span className="block text-[12px] font-medium text-txt-muted">
        {t("auth.link_proof_label")}
      </span>
      <span
        className="mt-1.5 block select-text whitespace-nowrap font-mono text-[18px] font-semibold tracking-wide text-txt-primary"
        data-testid="link_proof_code"
        dir="ltr"
      >
        {code}
      </span>
      <button
        className="account_menu_manage mt-3.5 w-full h-9 rounded-full text-[13px] font-medium transition-colors"
        type="button"
        onClick={handle_copy}
      >
        {t("common.copy")}
      </button>
    </div>
  );
}

function Panel({ children }: { children: ReactNode }) {
  return <div className="w-full mt-6 flex flex-col gap-2">{children}</div>;
}

function use_time_greeting() {
  const { t } = use_i18n();
  const [greeting, set_greeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();

    if (hour < 5) set_greeting(t("auth.greeting_night"));
    else if (hour < 12) set_greeting(t("auth.greeting_morning"));
    else if (hour < 18) set_greeting(t("auth.greeting_afternoon"));
    else set_greeting(t("auth.greeting_evening"));
  }, [t]);

  return greeting;
}

function use_account_identity() {
  const { user } = use_auth();
  const { preferences } = use_preferences();
  const { plan_code } = use_plan_limits();

  const account_email = user?.email ?? "";
  const primary_identity = use_primary_identity(account_email);
  const display_email = primary_identity.email || account_email;
  const display_name =
    user?.display_name || user?.username || display_email.split("@")[0];

  return {
    account_email,
    display_email,
    display_name,
    profile_picture: user?.profile_picture,
    profile_color: user?.profile_color || preferences.profile_color,
    plan_code,
    is_paid_plan: !!plan_code && plan_code !== "free",
  };
}

function CurrentAccountCard({
  action_label,
  on_action,
  is_busy,
}: {
  action_label: string;
  on_action: () => void;
  is_busy: boolean;
}) {
  const { t } = use_i18n();
  const identity = use_account_identity();
  const greeting = use_time_greeting();

  return (
    <div className="account_menu_card rounded-xl px-4 py-4">
      <div className="flex items-center gap-3.5">
        <span
          className={`link_device_avatar_slot inline-flex leading-none flex-shrink-0 ${identity.is_paid_plan ? "plan_ring" : ""}`}
        >
          <ProfileAvatar
            email={identity.account_email}
            image_url={identity.profile_picture}
            name={identity.display_name}
            profile_color={identity.profile_color}
            size="lg"
          />
        </span>
        <div className="flex flex-col min-w-0 flex-1 gap-0.5">
          <span
            className="text-[12px] leading-tight"
            style={{ color: "var(--text-muted)" }}
          >
            {greeting && `${greeting}${t("auth.greeting_comma")}`}
          </span>
          <span className="flex items-center gap-1.5 min-w-0">
            {is_official_address(identity.display_email) && (
              <img
                alt={t("mail.official_sender")}
                className="block h-4 w-4 flex-shrink-0"
                draggable={false}
                src="/official_badge.webp"
                title={t("mail.official_sender")}
              />
            )}
            <span
              className="min-w-0 flex-1 text-[15px] font-semibold leading-tight truncate"
              style={{ color: "var(--text-primary)" }}
              title={identity.display_name}
            >
              {identity.display_name}
            </span>
            <PlanBadge plan_code={identity.plan_code} />
          </span>
          <span
            className="text-[12px] leading-tight truncate"
            style={{ color: "var(--text-muted)" }}
            title={identity.display_email}
          >
            {identity.display_email}
          </span>
        </div>
      </div>

      <button
        className="account_menu_manage mt-3.5 w-full h-9 rounded-full text-[13px] font-medium transition-colors"
        disabled={is_busy}
        type="button"
        onClick={on_action}
      >
        {action_label}
      </button>
    </div>
  );
}

function CurrentAccountPill({ on_click }: { on_click: () => void }) {
  const { t } = use_i18n();
  const identity = use_account_identity();

  if (!identity.display_email) return null;

  return (
    <AccountPill
      avatar={
        <ProfileAvatar
          email={identity.account_email}
          image_url={identity.profile_picture}
          name={identity.display_name}
          profile_color={identity.profile_color}
          size="xs"
        />
      }
      className="mt-5"
      email={identity.display_email}
      label={t("auth.link_device_change_account")}
      on_click={on_click}
    />
  );
}

function AccountChooser({
  on_select_current,
  on_cancel,
  on_leave,
}: {
  on_select_current: () => void;
  on_cancel: () => void;
  on_leave: () => void;
}) {
  const { t } = use_i18n();
  const {
    accounts,
    current_account_id,
    switch_to_account,
    set_is_adding_account,
    max_account_limit,
  } = use_auth();
  const navigate = useNavigate();
  const [switching_id, set_switching_id] = useState<string | null>(null);

  const other_accounts = useMemo(
    () => accounts.filter((a) => a.id !== current_account_id),
    [accounts, current_account_id],
  );

  const personal_account_count = useMemo(
    () => accounts.filter((a) => a.kind !== "shared").length,
    [accounts],
  );

  const is_unlimited_accounts = max_account_limit === UNLIMITED_ACCOUNTS;
  const at_limit =
    !is_unlimited_accounts &&
    max_account_limit !== null &&
    max_account_limit > 0 &&
    personal_account_count >= max_account_limit;

  const token_backed_sessions = api_client.can_persist_session();
  const return_path = () =>
    `${app_pathname()}${window.location.search}${link_commitment_fragment()}`;

  const handle_switch = async (account_id: string) => {
    if (switching_id) return;

    set_switching_id(account_id);
    on_leave();
    set_post_switch_path(return_path());

    try {
      await switch_to_account(account_id);
      set_switching_id(null);
    } catch {
      set_switching_id(null);
      show_toast(t("settings.switch_failed"), "error");
    }
  };

  const handle_add_account = () => {
    if (at_limit) {
      show_toast(
        t("auth.account_limit_for_plan", { max: String(max_account_limit) }),
        "info",
      );

      return;
    }

    on_leave();
    set_is_adding_account(true);
    navigate(`/sign-in?next=${encodeURIComponent(return_path())}`);
  };

  return (
    <LinkDeviceShell
      description={t("auth.link_device_choose_account_description")}
      heading={t("auth.link_device_choose_account")}
    >
      <Panel>
        <CurrentAccountCard
          action_label={t("auth.link_device_use_this_account")}
          is_busy={switching_id !== null}
          on_action={on_select_current}
        />

        <div className="flex flex-col gap-2">
          {other_accounts.length > 0 && (
            <p
              className="px-3.5 pt-1.5 text-[12px] font-medium"
              style={{ color: "var(--text-muted)" }}
            >
              {t("auth.link_device_other_accounts")}
            </p>
          )}
          {other_accounts.length > 0 && (
            <div
              className={`flex flex-col gap-1.5 ${
                other_accounts.length > 4
                  ? "aster_scrollbar_thin max-h-[min(42vh,300px)] overflow-y-auto pe-0.5"
                  : ""
              }`}
            >
              {other_accounts.map((acc) => {
                const acc_name =
                  acc.user.display_name ||
                  acc.user.username ||
                  acc.user.email.split("@")[0];
                const needs_sign_in = token_backed_sessions
                  ? !(acc.refresh_token || acc.refresh_in_device_store)
                  : !has_stored_session_passphrase(acc.id);

                return (
                  <button
                    key={acc.id}
                    className="account_menu_row group relative w-full h-[60px] flex-shrink-0 px-3.5 flex items-center gap-3.5 rounded-xl"
                    disabled={switching_id !== null}
                    type="button"
                    onClick={() => handle_switch(acc.id)}
                  >
                    <span className="inline-flex leading-none flex-shrink-0">
                      <ProfileAvatar
                        email={acc.user.email}
                        image_url={acc.user.profile_picture}
                        name={acc_name}
                        profile_color={acc.user.profile_color}
                        size="sm"
                      />
                    </span>
                    <div className="flex flex-col min-w-0 flex-1 gap-0.5 text-start">
                      <span
                        className="text-[13px] font-medium leading-tight truncate"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {acc_name}
                      </span>
                      <span
                        className="text-[11px] leading-tight truncate"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {acc.user.email}
                      </span>
                    </div>
                    {needs_sign_in ? (
                      <span className="account_menu_badge account_menu_badge_muted">
                        {t("auth.session_expired_tag")}
                      </span>
                    ) : null}
                    {switching_id === acc.id && <ButtonSpinner />}
                  </button>
                );
              })}
            </div>
          )}

          <button
            className={`account_menu_tile ${at_limit ? "opacity-60" : ""}`}
            disabled={switching_id !== null}
            type="button"
            onClick={handle_add_account}
          >
            <span className="account_menu_tile_icon">
              <PlusIcon className="w-[18px] h-[18px]" />
            </span>
            <span className="account_menu_tile_label">
              {t("auth.link_device_use_another_account")}
            </span>
            {is_unlimited_accounts ? null : (
              <span className="account_menu_tile_meta tabular-nums">
                {personal_account_count}/{max_account_limit}
              </span>
            )}
          </button>
        </div>
      </Panel>

      <p className="mt-4 px-2 text-center text-[12px] leading-relaxed text-txt-muted">
        {t("auth.link_device_choose_account_note")}
      </p>

      <button
        className="mt-4 rounded-[var(--aster-radius-control)] px-4 py-2 text-[13px] font-medium text-txt-tertiary transition-colors hover:text-txt-primary"
        type="button"
        onClick={on_cancel}
      >
        {t("auth.link_device_cancel")}
      </button>
    </LinkDeviceShell>
  );
}

export default function LinkDevice() {
  const step_up = use_guard_step_up();
  const link_step_up = use_link_device_step_up();

  return (
    <>
      <LinkDeviceFlow
        confirm_with_proof={link_step_up.run}
        request_proof={step_up.request_proof}
      />
      {step_up.step_up_modal}
      {link_step_up.step_up_modal}
    </>
  );
}

function LinkDeviceFlow({
  confirm_with_proof,
  request_proof,
}: {
  confirm_with_proof: LinkDeviceStepUp["run"];
  request_proof: () => Promise<StepUpProof | null>;
}) {
  const { t } = use_i18n();
  const navigate = useNavigate();
  const {
    is_authenticated,
    is_loading: auth_loading,
    has_keys,
    accounts,
    user,
  } = use_auth();

  const [page_state, set_page_state] = useState<PageState>("choose_account");
  const [code_input, set_code_input] = useState(() => {
    const pending = take_pending_link_code();

    return pending ? `${pending.slice(0, 4)}-${pending.slice(4)}` : "";
  });
  const [device_info, set_device_info] = useState<DeviceInfo | null>(null);
  const [error, set_error] = useState<string | null>(null);
  const [has_sent_request, set_has_sent_request] = useState(false);
  const [is_verifying, set_is_verifying] = useState(false);
  const [replace_device_id, set_replace_device_id] = useState<string | null>(
    null,
  );
  const [is_replacing, set_is_replacing] = useState(false);
  const [link_commitment, set_link_commitment] = useState<string | null>(() => {
    capture_link_commitment();

    return read_link_commitment();
  });
  const [fingerprint_input, set_fingerprint_input] = useState("");
  const [fingerprint_missing, set_fingerprint_missing] = useState(false);
  const [linked_proof, set_linked_proof] = useState<link_proof_source | null>(
    null,
  );
  const fingerprint_ref = useRef<HTMLInputElement>(null);
  const identity = use_account_identity();
  const device_fingerprint = useMemo(
    () =>
      device_info ? fingerprint_of_encoded_device_keys(device_info) : null,
    [device_info],
  );
  const is_extension = device_info?.device_type === "extension";
  const typed_fingerprint = normalize_fingerprint(fingerprint_input);
  const fingerprint_matches =
    device_fingerprint !== null && typed_fingerprint === device_fingerprint;
  const fingerprint_rejected =
    typed_fingerprint !== null && !fingerprint_matches;
  const link_conflict =
    link_commitment !== null &&
    device_fingerprint !== null &&
    link_commitment !== device_fingerprint;

  const reset_link = (next_state: PageState) => {
    set_replace_device_id(null);
    clear_link_commitment();
    clear_pending_link_code();
    set_fingerprint_missing(false);
    set_link_commitment(null);
    set_device_info(null);
    set_code_input("");
    set_fingerprint_input("");
    set_page_state(next_state);
  };

  useEffect(() => {
    const handle_fragment = () => {
      if (window.location.hash.length < 2) return;

      capture_link_commitment();
      set_link_commitment(read_link_commitment());
    };

    window.addEventListener("hashchange", handle_fragment);

    return () => window.removeEventListener("hashchange", handle_fragment);
  }, []);

  useEffect(() => {
    if (auth_loading) return;
    if (accounts.length > 1) return;
    set_page_state((prev) => (prev === "choose_account" ? "input" : prev));
  }, [auth_loading, accounts.length]);

  useEffect(() => {
    document.title = `${t("auth.link_device_title")} | ${t("common.aster_mail")}`;
  }, [t]);

  useEffect(() => {
    if (auth_loading) return;
    if (!is_authenticated) {
      const next = encodeURIComponent(
        app_pathname() + window.location.search + link_commitment_fragment(),
      );

      navigate(`/sign-in?next=${next}`, { replace: true });
    }
  }, [auth_loading, is_authenticated, navigate]);

  const format_code_input = (raw: string): string => {
    const clean = raw
      .replace(/[^a-zA-Z0-9]/g, "")
      .toUpperCase()
      .slice(0, 8);

    if (clean.length > 4) {
      return `${clean.slice(0, 4)}-${clean.slice(4)}`;
    }

    return clean;
  };

  const handle_code_change = (e: React.ChangeEvent<HTMLInputElement>) => {
    set_code_input(format_code_input(e.target.value));
    set_error(null);
  };

  const handle_verify = async () => {
    if (is_verifying) return;

    const normalized = code_input.replace(/-/g, "");

    if (normalized.length !== 8) {
      set_has_sent_request(false);
      set_error(t("auth.link_device_invalid_code"));

      return;
    }

    set_is_verifying(true);
    set_has_sent_request(true);
    set_error(null);

    try {
      const response = await verify_device_code(normalized);

      if (response.error || !response.data) {
        const info = classify_link_error(response);

        set_error(t(info.key));
        show_toast(t(info.key), "error");
        set_is_verifying(false);

        return;
      }

      if (
        !Array.isArray(response.data.envelope_versions) ||
        !response.data.envelope_versions.includes(2)
      ) {
        set_error(t("auth.link_device_update_required"));
        return;
      }
      if (!fingerprint_of_encoded_device_keys(response.data)) {
        set_error(t("auth.link_device_failed"));

        return;
      }

      set_link_commitment(read_link_commitment());
      set_fingerprint_input("");
      set_fingerprint_missing(false);
      set_device_info(response.data);
      set_page_state("confirming_device");
    } catch {
      set_error(t("auth.link_device_failed"));
    } finally {
      set_is_verifying(false);
    }
  };

  const handle_confirm = async () => {
    if (!device_info) {
      set_error(t("auth.link_device_expired_code"));
      reset_link("input");

      return;
    }
    if (link_conflict) {
      fingerprint_ref.current?.focus();

      return;
    }
    if (!fingerprint_matches) {
      set_fingerprint_missing(typed_fingerprint === null);
      fingerprint_ref.current?.focus();

      return;
    }

    set_page_state("sealing");
    set_error(null);
    set_has_sent_request(true);
    set_replace_device_id(null);

    try {
      const guard = await guard_device_code_action(
        user?.id,
        device_info,
        request_proof,
      );

      if (guard.kind === "canceled") {
        set_error(t("auth.link_device_step_up_canceled"));
        set_page_state("confirming_device");

        return;
      }
      if (guard.kind === "needs_approver" || guard.kind === "keys_mismatch") {
        const message = t(
          guard.kind === "needs_approver"
            ? "guard.link_device_needs_approver"
            : "guard.link_device_keys_changed",
        );

        set_error(message);
        show_toast(message, "error");
        set_page_state("confirming_device");

        return;
      }

      const secret_bytes = is_extension
        ? encode_extension_link_keys(get_vault_from_memory())
        : await encode_passphrase_secret();

      const normalized = code_input.replace(/-/g, "");
      const proof_source = choose_proof_source(device_fingerprint);
      let envelope: Uint8Array;

      try {
        envelope = await seal_vault_key_for_device(
          secret_bytes,
          {
            ed25519_pk: base64url_decode(device_info.ed25519_pk),
            mlkem_pk: base64url_decode(device_info.mlkem_pk),
            x25519_pk: base64url_decode(device_info.x25519_pk),
          },
          choose_envelope_version(device_info.envelope_versions),
          { link_code: normalized, source: proof_source },
        );
      } finally {
        secret_bytes.fill(0);
      }

      const envelope_b64 = base64url_encode(envelope);

      let response =
        guard.kind === "signed"
          ? await confirm_device_code(normalized, envelope_b64, guard.action)
          : await confirm_device_code(normalized, envelope_b64);

      if (
        guard.kind !== "signed" &&
        response.server_code === STEP_UP_REQUIRED_CODE
      ) {
        const proven = await confirm_with_proof(async (proof) => {
          const session = await get_user_info();
          const session_user_id = session.data?.user_id;

          if (!session_user_id) {
            return {
              error: session.error || "session_unavailable",
              code: session.code,
            };
          }
          if (session_user_id !== user?.id) return null;

          return confirm_device_code(
            normalized,
            envelope_b64,
            undefined,
            proof,
          );
        });

        if (!proven) {
          set_error(t("auth.link_device_step_up_canceled"));
          set_page_state("confirming_device");

          return;
        }
        response = proven;
      }

      if (response.error === "plan_upgrade_required") {
        set_error(null);
        set_page_state("upgrade_required");
        show_toast(t("auth.link_device_upgrade_required_toast"), "info", 15000);

        return;
      }

      if (response.error) {
        const info = classify_link_error(response);

        set_error(t(info.key));
        show_toast(t(info.key), "error");
        if (info.restart) {
          reset_link("input");
        } else {
          set_replace_device_id(info.replace_device_id ?? null);
          set_page_state("confirming_device");
        }

        return;
      }

      clear_link_commitment();
      clear_link_secret();
      clear_pending_link_code();
      set_linked_proof(proof_source);
      set_page_state("success");
    } catch (err) {
      const offline =
        typeof navigator !== "undefined" && navigator.onLine === false;
      const message =
        err instanceof Error && err.message === "vault_locked"
          ? t("common.session_expired_sign_in")
          : t(offline ? "errors.connection_failed" : "auth.link_device_failed");

      set_error(message);
      show_toast(message, "error");
      set_page_state("confirming_device");
    }
  };

  const handle_replace_old_link = async () => {
    if (!replace_device_id || is_replacing) return;
    if (!device_info || link_conflict || !fingerprint_matches) {
      set_replace_device_id(null);
      fingerprint_ref.current?.focus();

      return;
    }

    set_is_replacing(true);
    try {
      const response = await revoke_device(replace_device_id);

      if (held_of(response)) {
        set_replace_device_id(null);
        set_error(t("guard.link_device_replace_held"));

        return;
      }
      if (response.error) {
        set_replace_device_id(null);
        set_error(
          guard_error_text_or_null(t, response) ??
            t("guard.link_device_replace_failed"),
        );

        return;
      }

      set_replace_device_id(null);
      await handle_confirm();
    } catch {
      set_replace_device_id(null);
      set_error(t("guard.link_device_replace_failed"));
    } finally {
      set_is_replacing(false);
    }
  };

  const handle_restart = () => {
    set_error(null);
    reset_link("input");
  };

  const open_account_chooser = () => {
    set_error(null);
    set_page_state("choose_account");
  };

  const keep_code_for_next_account = () => {
    remember_pending_link_code(code_input);
  };

  if (auth_loading || !is_authenticated) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-surf-primary">
        <Spinner size="md" />
      </div>
    );
  }

  if (!has_keys) {
    return (
      <LinkDeviceShell
        description={t("common.session_expired_sign_in")}
        heading={t("auth.link_device_title")}
      >
        <Button
          className="w-full mt-8"
          size="xl"
          variant="depth"
          onClick={() =>
            navigate(
              `/sign-in?next=${encodeURIComponent(app_pathname() + window.location.search + link_commitment_fragment())}`,
            )
          }
        >
          {t("auth.sign_in")}
        </Button>
      </LinkDeviceShell>
    );
  }

  if (page_state === "choose_account") {
    return (
      <AccountChooser
        on_cancel={() => navigate("/")}
        on_leave={keep_code_for_next_account}
        on_select_current={() =>
          set_page_state(
            device_info && device_fingerprint ? "confirming_device" : "input",
          )
        }
      />
    );
  }

  if (page_state === "upgrade_required") {
    return (
      <PlanUpgradeSelection
        back_label={t("auth.link_device_cancel")}
        heading={t("auth.link_device_upgrade_title")}
        on_back={handle_restart}
        subheading={`${t("auth.link_device_upgrade_description")} ${t("auth.link_proof_approver_failed")}`}
      />
    );
  }

  if (page_state === "success") {
    return (
      <LinkDeviceShell
        description={t(
          linked_proof?.kind === "code"
            ? "auth.link_proof_approver_hint"
            : "auth.link_device_success_description",
        )}
        heading={t("auth.link_device_success")}
      >
        <div className="link_device_success_mark mt-7 flex h-14 w-14 items-center justify-center">
          <svg
            className="h-12 w-12"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              d="M5 13l4 4L19 7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        {linked_proof?.kind === "code" && (
          <ProofCodeCard code={linked_proof.code} />
        )}
        {linked_proof?.kind === "secret" && (
          <p
            className="mt-5 text-[13px] leading-relaxed text-center text-txt-tertiary"
            data-testid="link_proof_automatic"
          >
            {t("auth.link_proof_automatic")}
          </p>
        )}
        <Button
          className="w-full mt-8"
          size="xl"
          variant="depth"
          onClick={() => navigate("/", { replace: true })}
        >
          {t("common.done")}
        </Button>
      </LinkDeviceShell>
    );
  }

  if (page_state === "sealing") {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-surf-primary">
        <div className="flex flex-col items-center">
          <Spinner size="md" />
          <p className="text-sm mt-4 text-txt-secondary">
            {t("auth.link_device_confirming")}
          </p>
        </div>
      </div>
    );
  }

  if (page_state === "confirming_device" && device_info && device_fingerprint) {
    return (
      <LinkDeviceShell
        description={t("auth.link_device_confirm_prompt")}
        heading={t("auth.link_device_title")}
      >
        <CurrentAccountPill on_click={open_account_chooser} />

        <Panel>
          <div className="account_menu_card rounded-xl px-4 py-4">
            <div className="flex items-center gap-3.5">
              <span className="account_menu_tile_icon">
                {is_extension ? (
                  <PuzzlePieceIcon className="w-[18px] h-[18px]" />
                ) : (
                  <ComputerDesktopIcon className="w-[18px] h-[18px]" />
                )}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span
                  className="text-[13px] font-medium leading-tight truncate"
                  style={{ color: "var(--text-primary)" }}
                >
                  {device_info.machine_name}
                </span>
                <span
                  className="text-[11px] leading-tight truncate"
                  style={{ color: "var(--text-muted)" }}
                >
                  {t(
                    is_extension
                      ? "auth.link_device_extension"
                      : "auth.link_device_desktop",
                  )}
                </span>
              </div>
            </div>
            <div
              className="mt-3.5 border-t pt-3.5"
              style={{ borderColor: "var(--border-secondary)" }}
            >
              <p
                className="text-[12px] leading-relaxed"
                data-testid="link_device_grant"
                style={{ color: "var(--text-primary)" }}
              >
                {t(
                  is_extension
                    ? "auth.link_device_extension_grant_notice"
                    : "auth.link_device_grant_notice",
                  {
                    device: quoted_device_name(device_info.machine_name),
                    email: identity.account_email,
                  },
                )}
              </p>
              <p
                className="mt-2 text-[13px] font-medium leading-relaxed"
                style={{ color: "var(--color-warning)" }}
              >
                {t("auth.link_device_own_device_warning")}
              </p>
            </div>
            <div
              className="mt-3.5 border-t pt-3.5"
              style={{ borderColor: "var(--border-secondary)" }}
            >
              <span
                className="block text-[11px] font-medium leading-tight"
                style={{ color: "var(--text-muted)" }}
              >
                {t("auth.device_fingerprint")}
              </span>
              <input
                aria-describedby="device_fingerprint_help"
                ref={fingerprint_ref}
                aria-invalid={
                  fingerprint_rejected || link_conflict || fingerprint_missing
                }
                aria-label={t("auth.device_fingerprint")}
                autoCapitalize="characters"
                autoComplete="off"
                className="link_device_code_input mt-2 w-full rounded-lg px-3 py-2.5 text-center font-mono text-[14px] font-semibold tracking-wide text-txt-primary placeholder:font-normal placeholder:text-txt-muted"
                data-testid="device_fingerprint_input"
                placeholder={t("auth.link_device_fingerprint_placeholder")}
                spellCheck={false}
                type="text"
                value={fingerprint_input}
                onChange={(e) => {
                  set_fingerprint_input(
                    format_fingerprint_input(e.target.value),
                  );
                  set_fingerprint_missing(false);
                  set_error(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !is_composing(e)) {
                    handle_confirm();
                  }
                }}
              />
              {link_conflict && (
                <span
                  className="mt-1.5 block text-[11px] leading-relaxed text-red-500"
                  data-testid="device_fingerprint_link_error"
                  role="alert"
                >
                  {t("auth.link_device_fingerprint_link_mismatch")}
                </span>
              )}
              {fingerprint_missing && !link_conflict && (
                <span
                  className="mt-1.5 block text-[11px] leading-relaxed text-red-500"
                  data-testid="device_fingerprint_missing"
                  role="alert"
                >
                  {t("auth.link_device_fingerprint_incomplete")}
                </span>
              )}
              {fingerprint_rejected && !link_conflict && (
                <span
                  className="mt-1.5 block text-[11px] leading-relaxed text-red-500"
                  data-testid="device_fingerprint_error"
                  role="alert"
                >
                  {t("auth.link_device_fingerprint_mismatch")}
                </span>
              )}
              <span
                className="mt-1.5 block text-[11px] leading-relaxed"
                id="device_fingerprint_help"
                style={{ color: "var(--text-muted)" }}
              >
                {t("auth.link_device_fingerprint_enter")}
              </span>
              <span
                className="mt-1.5 block text-[11px] leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                {t("auth.link_device_update_desktop")}
              </span>
            </div>
          </div>
        </Panel>

        {error && (
          <LinkError className="mt-4" is_hinted={has_sent_request}>
            {error}
          </LinkError>
        )}

        {replace_device_id ? (
          <Button
            className="w-full mt-6"
            disabled={is_replacing}
            size="xl"
            variant="depth"
            onClick={handle_replace_old_link}
          >
            {is_replacing ? (
              <ButtonSpinner />
            ) : (
              t("guard.link_device_replace_button")
            )}
          </Button>
        ) : (
          <Button
            aria-describedby="device_fingerprint_help"
            className="w-full mt-6"
            size="xl"
            variant="depth"
            onClick={handle_confirm}
          >
            {t("auth.link_device_confirm_button")}
          </Button>
        )}
        <button
          className="mt-4 rounded-[var(--aster-radius-control)] px-4 py-2 text-[13px] font-medium text-txt-tertiary transition-colors hover:text-txt-primary"
          type="button"
          onClick={handle_restart}
        >
          {t("auth.link_device_cancel")}
        </button>
      </LinkDeviceShell>
    );
  }

  return (
    <LinkDeviceShell
      description={t("auth.link_device_enter_code")}
      heading={t("auth.link_device_title")}
    >
      <CurrentAccountPill on_click={open_account_chooser} />

      <input
        autoFocus
        aria-label={t("auth.link_device_enter_code")}
        autoComplete="off"
        className="link_device_code_input w-full mt-6 rounded-xl px-5 py-4 text-center text-2xl font-mono font-bold tracking-[0.15em] text-txt-primary placeholder:text-txt-muted placeholder:font-normal placeholder:text-xl placeholder:tracking-[0.1em]"
        placeholder={t("auth.link_device_code_placeholder")}
        spellCheck={false}
        type="text"
        value={code_input}
        onChange={handle_code_change}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !is_composing(e)) handle_verify();
        }}
      />

      {error && (
        <LinkError className="mt-3" is_hinted={has_sent_request}>
          {error}
        </LinkError>
      )}

      <Button
        className="w-full mt-5"
        is_loading={is_verifying}
        size="xl"
        variant="depth"
        onClick={handle_verify}
      >
        {t("auth.link_device_verify_button")}
      </Button>
      <button
        className="mt-4 rounded-[var(--aster-radius-control)] px-4 py-2 text-[13px] font-medium text-txt-tertiary transition-colors hover:text-txt-primary"
        type="button"
        onClick={() => navigate("/")}
      >
        {t("auth.link_device_cancel")}
      </button>
    </LinkDeviceShell>
  );
}
