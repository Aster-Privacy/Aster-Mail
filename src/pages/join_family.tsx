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

import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

import { Logo } from "@/components/auth/auth_styles";
import { BenefitItem } from "@/components/common/benefit_item";
import { ScrollablePage } from "@/components/common/scrollable_page";
import { FamilyInvitationInfo } from "@/components/family/family_invitation_info";
import {
  invitation_consequences,
  invitation_message,
  invitation_obstacle,
  invitation_storage,
} from "@/components/family/invitation_text";
import { show_toast } from "@/components/toast/simple_toast";
import { ButtonSpinner, Spinner } from "@/components/ui/spinner";
import { build_restore_sign_in_path } from "@/contexts/auth/restore_sign_in_path";
import { use_auth } from "@/contexts/auth/use_auth_hook";
import { use_join_family } from "@/hooks/use_join_family";
import {
  account_index_path,
  account_index_routing_enabled,
} from "@/lib/account_index_url";
import { hard_redirect } from "@/lib/hard_redirect";
import { use_i18n } from "@/lib/i18n/context";
import { set_post_switch_path } from "@/lib/post_switch_path";
import { marketing_url } from "@/lib/site_hosts";
import { UNLIMITED_ACCOUNTS } from "@/services/plan_limits";

const AUTH_WAIT_MS = 15_000;
const JOIN_PATHNAME = "/join/family";
const PRIMARY_ACTION =
  "aster_btn aster_btn_depth aster_btn_lg w-full text-center block";
const SECONDARY_ACTION =
  "aster_btn aster_btn_secondary aster_btn_lg w-full text-center block";

function JoinFamilyLayout({
  title,
  lines = [],
  has_benefits = false,
  children,
}: {
  title: string;
  lines?: (string | null | undefined)[];
  has_benefits?: boolean;
  children: ReactNode;
}) {
  return (
    <ScrollablePage class_name="bg-surf-secondary" inner_class_name="p-4">
      <main className="max-w-sm w-full space-y-6">
        <div className="flex flex-col items-center gap-6 text-center">
          <Logo />
          <div className="w-full space-y-3" role="status">
            <h1 className="text-2xl font-bold text-txt-primary [overflow-wrap:anywhere]">
              {title}
            </h1>
            {lines
              .filter((line) => line)
              .map((line) => (
                <p
                  key={line}
                  className="text-sm leading-relaxed text-txt-secondary [overflow-wrap:anywhere]"
                >
                  {line}
                </p>
              ))}
          </div>
        </div>
        {has_benefits && <JoinFamilyBenefits />}
        <div className="space-y-3">{children}</div>
      </main>
    </ScrollablePage>
  );
}

function JoinFamilyBenefits() {
  const { t } = use_i18n();

  return (
    <section
      aria-labelledby="join_family_benefits"
      className="account_menu_card rounded-xl p-5 space-y-3"
    >
      <div className="flex items-center justify-between gap-2">
        <h2
          className="text-[12px] font-semibold text-txt-muted"
          id="join_family_benefits"
        >
          {t("settings.family_join_benefits_heading")}
        </h2>
        <FamilyInvitationInfo />
      </div>
      <ul className="space-y-3">
        {[
          t("settings.family_join_benefit_private_inbox"),
          t("settings.family_join_benefit_separate"),
          t("settings.family_join_benefit_e2e"),
          t("settings.family_join_benefit_no_tracking"),
        ].map((item) => (
          <BenefitItem key={item} text={item} />
        ))}
      </ul>
    </section>
  );
}

function JoinFamilyTerms() {
  const { t } = use_i18n();

  return (
    <p className="pt-3 text-center text-xs text-txt-muted">
      {t("settings.family_join_terms_prefix")}{" "}
      <a
        className="underline"
        href={marketing_url("/terms")}
        rel="noopener noreferrer"
        target="_blank"
      >
        {t("settings.family_join_terms_link")}
      </a>{" "}
      {t("settings.family_join_terms_and")}{" "}
      <a
        className="underline"
        href={marketing_url("/privacy")}
        rel="noopener noreferrer"
        target="_blank"
      >
        {t("settings.family_join_privacy_link")}
      </a>
    </p>
  );
}

export default function JoinFamilyPage() {
  const [search_params] = useSearchParams();
  const navigate = useNavigate();
  const {
    is_authenticated,
    is_loading,
    user,
    accounts,
    current_account_id,
    max_account_limit,
    set_is_adding_account,
    switch_to_account,
  } = use_auth();
  const { t } = use_i18n();
  const token = search_params.get("token") ?? "";
  const [auth_wait_expired, set_auth_wait_expired] = useState(false);
  const [switching_id, set_switching_id] = useState<string | null>(null);
  const { view, is_joining, open_invitation, confirm_join } = use_join_family({
    token,
    is_ready: !is_loading,
    is_authenticated,
    account_id: current_account_id,
  });

  useEffect(() => {
    if (!is_loading) {
      set_auth_wait_expired(false);

      return;
    }

    const timer = setTimeout(() => set_auth_wait_expired(true), AUTH_WAIT_MS);

    return () => clearTimeout(timer);
  }, [is_loading]);

  const is_waiting = is_loading ? !auth_wait_expired : view.kind === "loading";

  useEffect(() => {
    if (!is_waiting) {
      window.dispatchEvent(new CustomEvent("astermail:app-ready"));
    }
  }, [is_waiting]);

  const join_search = `?token=${encodeURIComponent(token)}`;
  const join_path = `${JOIN_PATHNAME}${join_search}`;
  const current_account = accounts.find(
    (account) => account.id === current_account_id,
  );
  const current_local = (
    current_account?.user.email ??
    user?.email ??
    ""
  ).split("@")[0];

  if (is_waiting) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (is_loading) {
    return (
      <JoinFamilyLayout
        lines={[t("common.something_went_wrong_try_again")]}
        title={t("common.loading_stuck")}
      >
        <button
          className={PRIMARY_ACTION}
          type="button"
          onClick={() => window.location.reload()}
        >
          {t("common.retry")}
        </button>
      </JoinFamilyLayout>
    );
  }

  const inbox_action = (class_name: string) =>
    is_authenticated ? (
      <button
        className={class_name}
        type="button"
        onClick={() => navigate("/", { replace: true })}
      >
        {t("common.go_to_inbox")}
      </button>
    ) : (
      <Link
        className={class_name}
        to={build_restore_sign_in_path(current_local, "/", "")}
      >
        {t("common.go_to_inbox")}
      </Link>
    );

  if (view.kind === "gone") {
    return (
      <JoinFamilyLayout
        lines={[t("settings.family_invitation_gone")]}
        title={t("settings.family_join_invalid_title")}
      >
        {inbox_action(PRIMARY_ACTION)}
      </JoinFamilyLayout>
    );
  }

  if (view.kind === "unreachable" || view.kind === "loading") {
    return (
      <JoinFamilyLayout
        lines={[t("settings.family_invitation_retry")]}
        title={t("common.something_went_wrong")}
      >
        <button
          className={PRIMARY_ACTION}
          type="button"
          onClick={open_invitation}
        >
          {t("common.retry")}
        </button>
      </JoinFamilyLayout>
    );
  }

  if (view.kind === "signed_out") {
    const { preview } = view;
    const has_accounts = accounts.length > 0;
    const sign_in = (
      <Link
        className={has_accounts ? PRIMARY_ACTION : SECONDARY_ACTION}
        to={build_restore_sign_in_path(
          current_local,
          JOIN_PATHNAME,
          join_search,
        )}
      >
        {t("settings.family_join_login")}
      </Link>
    );
    const create_account = (
      <Link
        className={has_accounts ? SECONDARY_ACTION : PRIMARY_ACTION}
        to={`/register?next=${encodeURIComponent(join_path)}`}
      >
        {t("settings.family_join_create_account")}
      </Link>
    );

    return (
      <JoinFamilyLayout
        has_benefits
        lines={[
          invitation_storage(t, preview.allocated_storage_bytes),
          t("settings.family_invitation_signed_out"),
          preview.require_2fa ? t("settings.family_invitation_two_factor") : "",
        ]}
        title={
          preview.inviter_name && preview.plan_name
            ? t("settings.family_invitation_message", {
                name: preview.inviter_name,
                plan: preview.plan_name,
              })
            : t("settings.family_join_title")
        }
      >
        {has_accounts ? sign_in : create_account}
        {has_accounts ? create_account : sign_in}
        <JoinFamilyTerms />
      </JoinFamilyLayout>
    );
  }

  const { invitation } = view;

  if (view.kind === "joined") {
    return (
      <JoinFamilyLayout
        lines={[
          invitation_storage(t, view.storage_bytes),
          invitation.require_two_factor
            ? t("settings.family_invitation_two_factor")
            : "",
          t("settings.family_join_signed_in_as", {
            email: invitation.account_address,
          }),
        ]}
        title={
          invitation.plan_name
            ? t("settings.family_invitation_joined", {
                plan: invitation.plan_name,
              })
            : t("settings.family_invitation_already_member")
        }
      >
        {inbox_action(PRIMARY_ACTION)}
      </JoinFamilyLayout>
    );
  }

  if (invitation.state === "ready") {
    return (
      <JoinFamilyLayout
        has_benefits
        lines={[
          view.rule_changed ? t("settings.family_rule_changed") : "",
          invitation_storage(t, invitation.allocated_storage_bytes),
          ...invitation_consequences(t, invitation),
          t("settings.family_join_signed_in_as", {
            email: invitation.account_address,
          }),
        ]}
        title={invitation_message(t, invitation)}
      >
        <button
          className="aster_btn aster_btn_depth aster_btn_lg w-full flex items-center justify-center gap-2 disabled:opacity-60"
          disabled={is_joining}
          type="button"
          onClick={() => confirm_join(invitation)}
        >
          {t("settings.family_invitation_join")}
          {is_joining && <ButtonSpinner />}
        </button>
        {inbox_action(SECONDARY_ACTION)}
        <JoinFamilyTerms />
      </JoinFamilyLayout>
    );
  }

  const is_account_problem =
    invitation.state === "other_account" || invitation.state === "not_eligible";
  const other_accounts = accounts.filter(
    (account) => account.id !== current_account_id && account.kind !== "shared",
  );

  const handle_switch = async (account_id: string) => {
    if (switching_id) return;

    set_switching_id(account_id);

    if (account_index_routing_enabled()) {
      const index = accounts.findIndex((account) => account.id === account_id);

      hard_redirect(account_index_path(index, join_path));

      return;
    }

    set_post_switch_path(join_path);

    try {
      await switch_to_account(account_id);
    } catch {
      show_toast(t("settings.switch_failed"), "error");
    } finally {
      set_switching_id(null);
    }
  };

  const handle_use_another = () => {
    const personal_accounts = accounts.filter(
      (account) => account.kind !== "shared",
    );

    if (
      max_account_limit !== null &&
      max_account_limit !== UNLIMITED_ACCOUNTS &&
      max_account_limit > 0 &&
      personal_accounts.length >= max_account_limit
    ) {
      show_toast(
        t("auth.account_limit_for_plan", { max: String(max_account_limit) }),
        "info",
      );

      return;
    }

    set_is_adding_account(true);
    navigate(`/sign-in?next=${encodeURIComponent(join_path)}`);
  };

  return (
    <JoinFamilyLayout
      lines={[
        invitation.state === "other_account"
          ? t("settings.family_invitation_other_account", {
              email: invitation.account_address,
            })
          : invitation_obstacle(t, invitation),
        is_account_problem
          ? ""
          : t("settings.family_join_signed_in_as", {
              email: invitation.account_address,
            }),
      ]}
      title={
        is_account_problem
          ? t("settings.family_invitation_other_account_title")
          : invitation_message(t, invitation)
      }
    >
      {is_account_problem ? (
        <>
          {other_accounts.map((account) => (
            <button
              key={account.id}
              className={`${PRIMARY_ACTION} truncate disabled:opacity-60`}
              disabled={switching_id !== null}
              type="button"
              onClick={() => void handle_switch(account.id)}
            >
              {t("settings.family_invitation_switch", {
                email: account.user.email,
              })}
            </button>
          ))}
          <button
            className={
              other_accounts.length > 0 ? SECONDARY_ACTION : PRIMARY_ACTION
            }
            type="button"
            onClick={handle_use_another}
          >
            {t("settings.family_invitation_use_another")}
          </button>
          {inbox_action(SECONDARY_ACTION)}
        </>
      ) : (
        <>
          <button
            className={PRIMARY_ACTION}
            type="button"
            onClick={open_invitation}
          >
            {t("common.retry")}
          </button>
          {inbox_action(SECONDARY_ACTION)}
        </>
      )}
    </JoinFamilyLayout>
  );
}
