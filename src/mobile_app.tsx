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
import { FamilyInvitationBanner } from "@/components/family/family_invitation_banner";
import { PlanChangeBanner } from "@/components/family/plan_change_banner";
import type { EditDraftData } from "@/components/compose/compose_shared";

import { Suspense, useState, useCallback, useRef, useEffect } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";

import { CalendarBillingReturn } from "@/components/calendar_billing_return";
import { AnimatePresence } from "framer-motion";

import { use_delayed_flag } from "@/hooks/use_delayed_flag";
import { use_auth } from "@/contexts/auth_context";
import { use_background_subscription_scan } from "@/hooks/use_background_subscription_scan";
import { use_account_data_conversion } from "@/hooks/use_account_data_conversion";
import { use_mail_rule_local_apply } from "@/hooks/use_mail_rule_local_apply";
import { use_device_recovery } from "@/hooks/use_device_recovery";
import { use_key_rotation } from "@/hooks/use_key_rotation";
import { AppLock } from "@/components/mobile/app_lock";
import { Skeleton } from "@/components/ui/skeleton";
import { MobileDrawer } from "@/components/mobile/mobile_drawer";
import { MobileFab } from "@/components/mobile/mobile_fab";
import { RefreshLoadingNotice } from "@/components/common/refresh_loading_notice";
import { SimpleToast } from "@/components/toast/simple_toast";
import { KeyTrustChangePrompt } from "@/components/compose/key_trust_change_prompt";
import { KeptContactKeysPrompt } from "@/components/common/kept_contact_keys_prompt";
import { SharedGrantPrompt } from "@/components/settings/billing/shared_grant_prompt";
import { KeyPublishPrompt } from "@/components/crypto/key_publish_prompt";
import { ScheduledDiscardPrompt } from "@/components/scheduled/scheduled_discard_prompt";
import { SessionPasswordPrompt } from "@/components/crypto/session_password_prompt";
import { GuardApprovalHost } from "@/components/guard/guard_approval_sheet";
import { TotpRequirementWarmup } from "@/hooks/use_totp_required";
import {
  compose_options_from_draft,
  type CarriedDraftFields,
} from "@/services/draft_send_options";
import { DraftOptionsSendPrompt } from "@/components/compose/draft_options_send_prompt";
import { DraftOriginSendPrompt } from "@/components/compose/draft_origin_send_prompt";
import { PostQuantumSendPrompt } from "@/components/compose/post_quantum_send_prompt";
import { KeyCheckSendPrompt } from "@/components/compose/key_check_send_prompt";
import { CreationTokenPrompt } from "@/components/auth/creation_token_prompt";
import { ActionToast } from "@/components/toast/action_toast";
import { UndoSendContainer } from "@/components/toast/undo_send_container";
import { ProfilePictureDialog } from "@/components/profile/profile_picture_dialog";
import {
  AliasCapUpsellModalHost,
  SpecialOfferModalHost,
  OfferModalHost,
  UpgradeModalHost,
} from "@/components/upgrade/upgrade_modal_hosts";
import { EmailNotificationManager } from "@/components/email/email_notification_manager";
import { RemoteImagePrefetcher } from "@/components/email/remote_image_prefetcher";
import { UndoSendPreviewModal } from "@/components/toast/undo_send_preview_modal";
import { Family2faDialog } from "@/components/common/family_2fa_dialog";
import { BillingAlertBanner } from "@/components/common/billing_alert_banner";
import { ExternalAccountHealthBanner } from "@/components/common/external_account_health_banner";
import { set_view_cache_owner } from "@/lib/view_cache";
import { ConnectionFallbackNotice } from "@/components/common/connection_fallback_notice";
import { LockedDataBanner } from "@/components/common/locked_data_banner";
import { CheckoutReturnHandler } from "@/components/common/checkout_return_handler";
import { MobileBillingReturnHandler } from "@/pages/mobile/mobile_billing_return_handler";
import { MobileDomainOrderReturn } from "@/pages/mobile/mobile_domain_order_return";
import { MobileRecoveryEmailResult } from "@/pages/mobile/mobile_recovery_email_result";
import { UnsubscribeConfirmationModal } from "@/components/modals/unsubscribe_confirmation_modal";
import { QuoteChoiceModal } from "@/components/modals/quote_choice_modal";
import { BlockSenderDialogHost } from "@/components/modals/block_sender_dialog_host";
import { CreateTagModalHost } from "@/components/tags/create_tag_modal_host";
import { PendingDeletionDialog } from "@/components/common/pending_deletion_dialog";
import { PasskeyWindowHost } from "@/components/common/passkey_window_host";
import { SendingLimitedHost } from "@/components/common/sending_limited_host";
import { SentCopyUploadHost } from "@/components/common/sent_copy_upload_host";
import {
  SuspendedPage,
  SuspensionStatusWatcher,
} from "@/components/common/suspended_account_gate";
import { SUSPENDED_PATH, use_suspension_state } from "@/lib/suspension_state";
import { ErrorBoundary } from "@/components/ui/error_boundary";
import { lazy_with_retry } from "@/utils/lazy_with_retry";
import { FullPageLoader } from "@/components/common/full_page_loader";
import { ignore_error } from "@/lib/ignore_error";
import { escape_mailto_body } from "@/lib/mailto_link";
import { set_pending_settings_anchor } from "@/lib/settings_anchor";
import { read_settings_navigation } from "@/lib/settings_links";
import { use_upgrade_prompt_events } from "@/stores/upgrade_store";
import { safe_local_get } from "@/lib/safe_storage";
import { abandon_restored_compose } from "@/hooks/restored_compose_tickets";
import { use_mobile_undo_restore } from "@/hooks/use_mobile_undo_restore";
import { selected_alias_from_location } from "@/components/compose/selected_alias";
import { PUBLIC_CANCEL_ENABLED } from "@/pages/public_cancel/enabled";
import { marketing_url } from "@/lib/site_hosts";

const MobileInbox = lazy_with_retry(
  () => import("@/pages/mobile/mobile_inbox"),
);
const MobileMailDetail = lazy_with_retry(
  () => import("@/pages/mobile/mobile_mail_detail"),
);
const MobileComposePage = lazy_with_retry(
  () => import("@/pages/mobile/mobile_compose_page"),
);
const MobileSearchPage = lazy_with_retry(
  () => import("@/pages/mobile/mobile_search_page"),
);
const MobileContactsPage = lazy_with_retry(
  () => import("@/pages/mobile/mobile_contacts_page"),
);
const MobileSettingsPage = lazy_with_retry(
  () => import("@/pages/mobile/mobile_settings_page"),
);
const MobileSubscriptionsPage = lazy_with_retry(
  () => import("@/pages/mobile/mobile_subscriptions_page"),
);
const MobileNewSendersPage = lazy_with_retry(
  () => import("@/pages/mobile/mobile_new_senders_page"),
);
const MobileWelcomePage = lazy_with_retry(
  () => import("@/pages/mobile/mobile_welcome"),
);
const SignInPage = lazy_with_retry(
  () => import("@/pages/mobile/mobile_sign_in"),
);
const RegisterPage = lazy_with_retry(
  () => import("@/pages/mobile/mobile_register"),
);

if (safe_local_get("aster_preferences_cache")) {
  import("@/pages/mobile/mobile_inbox").catch((caught) =>
    ignore_error("mobile_app:preload_mobile_inbox", caught),
  );
}

import("@/pages/mobile/mobile_sign_in").catch((caught) =>
  ignore_error("mobile_app", caught),
);
import("@/pages/mobile/mobile_register").catch((caught) =>
  ignore_error("mobile_app", caught),
);
import("@/pages/mobile/mobile_welcome").catch((caught) =>
  ignore_error("mobile_app", caught),
);
const ForgotPasswordPage = lazy_with_retry(
  () => import("@/pages/mobile/mobile_forgot_password"),
);
const GuardVetoPage = lazy_with_retry(
  () => import("@/pages/guard/guard_veto_page"),
);
const PublicCancelPage = lazy_with_retry(() => import("@/pages/public_cancel"));
const PublicCancelConfirmPage = lazy_with_retry(
  () => import("@/pages/public_cancel/confirm_page"),
);
const ResetPasswordPage = lazy_with_retry(
  () => import("@/pages/reset_password"),
);
const VerifyRecoveryEmailPage = lazy_with_retry(
  () => import("@/pages/verify_recovery_email"),
);
const SecureViewPage = lazy_with_retry(() => import("@/pages/secure_view"));
const GiftsPage = lazy_with_retry(() => import("@/pages/gifts"));
const GiftRedeemPage = lazy_with_retry(() => import("@/pages/gift_redeem"));
const InvitePage = lazy_with_retry(() => import("@/pages/invite"));
const JoinFamilyPage = lazy_with_retry(() => import("@/pages/join_family"));
const FamilyClaimPage = lazy_with_retry(() => import("@/pages/family_claim"));
const LinkDevicePage = lazy_with_retry(() => import("@/pages/link_device"));
const CryptoInvoicePage = lazy_with_retry(
  () => import("@/pages/crypto_invoice"),
);
const ExternalRedirect = ({ url }: { url: string }) => {
  window.location.href = url;

  return null;
};
const NotFoundPage = lazy_with_retry(() => import("@/pages/not_found"));

function MobileLoader() {
  const skeleton_visible = use_delayed_flag(true);

  if (!skeleton_visible) {
    return (
      <div
        aria-busy="true"
        className="h-screen w-full bg-[var(--bg-primary)]"
      />
    );
  }

  return (
    <div className="flex h-screen w-full flex-col bg-[var(--bg-primary)]">
      <div className="flex items-center gap-3 px-4 pt-[env(safe-area-inset-top)] pb-2">
        <Skeleton className="h-8 w-8 rounded-full" />
        <Skeleton className="h-5 w-32 rounded" />
      </div>
      <div className="flex-1 space-y-1 px-4 pt-2">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3 rounded-xl p-3">
            <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-3/4 rounded" />
              <Skeleton className="h-3 w-1/2 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MobileProtectedRoute({
  children,
  returns_after_sign_in = false,
}: {
  children: React.ReactNode;
  returns_after_sign_in?: boolean;
}) {
  const {
    current_account_id,
    is_authenticated,
    is_loading,
    is_completing_registration,
  } = use_auth();
  const location = useLocation();
  const suspension_state = use_suspension_state();

  if (is_loading) {
    return null;
  }

  set_view_cache_owner(is_authenticated ? current_account_id : null);

  if (!is_authenticated && !is_completing_registration) {
    const path = `${location.pathname}${location.search}`;
    const next = encodeURIComponent(path);

    if (returns_after_sign_in) {
      return <Navigate replace to={`/sign-in?next=${next}`} />;
    }

    return (
      <Navigate
        replace
        state={{ from: location }}
        to={path === "/" ? "/welcome" : `/welcome?next=${next}`}
      />
    );
  }

  if (is_authenticated && suspension_state === "suspended") {
    return <Navigate replace to={SUSPENDED_PATH} />;
  }

  return <>{children}</>;
}

const AUTH_PREFIXES = [
  "/suspended",
  "/welcome",
  "/sign-in",
  "/register",
  "/signup",
  "/forgot-password",
  "/guard/veto",
  "/cancel",
  "/reset-password",
  "/verify-recovery-email",
  "/browser-login",
  "/terms",
  "/privacy",
  "/view/",
  "/gift/",
  "/join/",
  "/family/claim/",
];

const LIST_PATHS = [
  "/",
  "/inbox",
  "/all",
  "/starred",
  "/sent",
  "/drafts",
  "/scheduled",
  "/snoozed",
  "/archive",
  "/spam",
  "/trash",
];

function is_list_page(pathname: string): boolean {
  if (LIST_PATHS.includes(pathname)) return true;
  if (
    pathname.startsWith("/folder/") ||
    pathname.startsWith("/tag/") ||
    pathname.startsWith("/alias/")
  )
    return true;

  return false;
}

function MobileApp() {
  const navigate = useNavigate();
  const location = useLocation();
  const [is_compose_open, set_is_compose_open] = useState(false);
  const compose_open_ref = useRef(false);

  compose_open_ref.current = compose_open_ref.current || is_compose_open;
  const [compose_session, set_compose_session] = useState(0);
  const [is_drawer_open, set_is_drawer_open] = useState(false);
  const [is_selection_active, set_is_selection_active] = useState(false);
  const edit_draft_ref = useRef<EditDraftData | null>(null);
  const compose_alias_ref = useRef<string | null>(null);
  const location_ref = useRef(location);
  const { is_authenticated } = use_auth();

  location_ref.current = location;

  use_background_subscription_scan();
  use_account_data_conversion();
  use_mail_rule_local_apply();
  use_device_recovery();
  use_key_rotation({ auto_check: false });
  use_upgrade_prompt_events();

  const handle_selection_mode_change = useCallback((active: boolean) => {
    set_is_selection_active(active);
  }, []);

  const handle_compose_open = useCallback((to?: string) => {
    compose_alias_ref.current = selected_alias_from_location(
      location_ref.current.pathname,
      location_ref.current.state,
    );
    if (to) {
      const mailto_match = to.match(/^mailto:(.+)/i);
      const raw_recipients = mailto_match
        ? decodeURIComponent(mailto_match[1])
        : to;
      const recipients = raw_recipients
        .split(",")
        .map((e) => e.trim())
        .filter(Boolean);

      edit_draft_ref.current = {
        id: "",
        version: 0,
        draft_type: "new",
        to_recipients: recipients,
        cc_recipients: [],
        bcc_recipients: [],
        subject: "",
        message: "",
        updated_at: new Date().toISOString(),
      };
    } else {
      edit_draft_ref.current = null;
    }
    set_is_compose_open(true);
  }, []);

  const handle_compose_close = useCallback(() => {
    abandon_restored_compose(edit_draft_ref.current?.restore_key);
    compose_open_ref.current = false;
    edit_draft_ref.current = null;
    compose_alias_ref.current = null;
    set_is_compose_open(false);
    set_compose_session((value) => value + 1);
  }, []);

  const handle_draft_click = useCallback(
    (
      draft: {
        id: string;
        version: number;
        draft_type: string;
        reply_to_id?: string;
        forward_from_id?: string;
        subject: string;
        draft_subject?: string;
        full_message: string;
        to_recipients: string[];
        cc_recipients: string[];
        bcc_recipients: string[];
        from_email?: string;
        updated_at: string;
        draft_attachments?: EditDraftData["attachments"];
        is_plain_text?: boolean;
        message_expires_at?: string;
        message_password?: string;
      } & CarriedDraftFields,
    ) => {
      compose_alias_ref.current = null;
      edit_draft_ref.current = {
        id: draft.id,
        version: draft.version,
        draft_type: draft.draft_type as "new" | "reply" | "forward",
        reply_to_id: draft.reply_to_id,
        forward_from_id: draft.forward_from_id,
        subject: draft.draft_subject ?? draft.subject,
        message: draft.full_message,
        to_recipients: draft.to_recipients,
        cc_recipients: draft.cc_recipients,
        bcc_recipients: draft.bcc_recipients,
        from_email: draft.from_email,
        updated_at: draft.updated_at,
        attachments: draft.draft_attachments,
        is_plain_text: draft.is_plain_text,
        ...compose_options_from_draft(draft),
      };
      set_is_compose_open(true);
    },
    [],
  );

  const handle_open_drawer = useCallback(() => {
    set_is_drawer_open(true);
  }, []);

  const handle_close_drawer = useCallback(() => {
    set_is_drawer_open(false);
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      const data = (
        e as CustomEvent<{
          to_recipients: string[];
          cc_recipients: string[];
          bcc_recipients: string[];
          subject: string;
          message: string;
          draft_type: "reply" | "forward" | "new";
          reply_to_id?: string;
          rfc_message_id?: string;
          forward_from_id?: string;
          withhold_forward_attachments?: boolean;
          is_quote_choice_made?: boolean;
          thread_token?: string;
          from_email?: string;
          thread_addresses?: string[];
        }>
      ).detail;

      edit_draft_ref.current = {
        id: "",
        version: 0,
        draft_type: data.draft_type,
        reply_to_id: data.reply_to_id,
        rfc_message_id: data.rfc_message_id,
        forward_from_id: data.forward_from_id,
        withhold_forward_attachments: data.withhold_forward_attachments,
        is_quote_choice_made: data.is_quote_choice_made,
        thread_token: data.thread_token,
        to_recipients: data.to_recipients,
        cc_recipients: data.cc_recipients,
        bcc_recipients: data.bcc_recipients,
        subject: data.subject,
        message: data.message,
        from_email: data.from_email,
        thread_addresses: data.thread_addresses,
        updated_at: new Date().toISOString(),
      };
      set_is_compose_open(true);
    };

    window.addEventListener("aster:mobile-compose", handler);

    return () => window.removeEventListener("aster:mobile-compose", handler);
  }, []);

  useEffect(() => {
    const open_compose = (to?: string, subject?: string, body?: string) => {
      edit_draft_ref.current = {
        id: "",
        version: 0,
        draft_type: "new",
        to_recipients: to ? [to] : [],
        cc_recipients: [],
        bcc_recipients: [],
        subject: subject || "",
        message: body || "",
        updated_at: new Date().toISOString(),
      };
      set_is_compose_open(true);
    };

    const pending = (window as unknown as Record<string, unknown>)
      .__aster_pending_compose as
      { to: string; subject: string; body: string } | undefined;

    if (pending) {
      delete (window as unknown as Record<string, unknown>)
        .__aster_pending_compose;
      open_compose(pending.to, pending.subject, pending.body);

      return;
    }

    const params = new URLSearchParams(window.location.search);

    if (params.get("compose") === "true") {
      open_compose(
        params.get("to") || undefined,
        params.get("subject") || undefined,
        escape_mailto_body(params.get("body") || "") || undefined,
      );
      window.history.replaceState({}, "", "/");
    }
  }, []);

  useEffect(() => {
    const handle_prefilled_compose = (e: Event) => {
      const detail = (e as CustomEvent).detail as {
        to: string[];
        cc?: string[];
        bcc?: string[];
        subject: string;
        body: string;
      };

      edit_draft_ref.current = {
        id: "",
        version: 0,
        draft_type: "new",
        to_recipients: detail.to,
        cc_recipients: detail.cc ?? [],
        bcc_recipients: detail.bcc ?? [],
        subject: detail.subject,
        message: detail.body,
        updated_at: new Date().toISOString(),
      };
      set_is_compose_open(true);
    };

    window.addEventListener(
      "aster:open-compose-prefilled",
      handle_prefilled_compose,
    );

    return () =>
      window.removeEventListener(
        "aster:open-compose-prefilled",
        handle_prefilled_compose,
      );
  }, []);

  useEffect(() => {
    const handle_internal_link = (e: Event) => {
      const path = (e as CustomEvent<{ path: string }>).detail?.path || "";

      if (path.startsWith("settings")) {
        const section = path.split("/")[1];

        if (section) {
          navigate(`/settings?section=${encodeURIComponent(section)}`);
        } else {
          navigate("/settings");
        }
      }
    };

    window.addEventListener("aster-internal-link", handle_internal_link);

    return () =>
      window.removeEventListener("aster-internal-link", handle_internal_link);
  }, [navigate]);

  const pathname_ref = useRef(location.pathname);

  pathname_ref.current = location.pathname;

  useEffect(() => {
    const handle_navigate_settings = (e: Event) => {
      if (pathname_ref.current.startsWith("/settings")) return;

      const { section, anchor } = read_settings_navigation(
        (e as CustomEvent<unknown>).detail,
      );

      if (section && anchor) set_pending_settings_anchor(anchor);

      navigate(
        section ? `/settings/${encodeURIComponent(section)}` : "/settings",
      );
    };

    window.addEventListener("navigate-settings", handle_navigate_settings);

    return () =>
      window.removeEventListener("navigate-settings", handle_navigate_settings);
  }, [navigate]);

  const handle_navigate = useCallback(
    (path: string) => {
      navigate(path);
    },
    [navigate],
  );

  const open_restored_compose = useCallback((draft: EditDraftData) => {
    edit_draft_ref.current = draft;
    set_is_compose_open(true);
  }, []);

  use_mobile_undo_restore({
    is_compose_open,
    compose_open_ref,
    open_restored: open_restored_compose,
  });

  useEffect(() => {
    const handle_back = (e: Event) => {
      if (is_compose_open) return;

      if (is_drawer_open) {
        e.preventDefault();
        handle_close_drawer();
      } else if (is_selection_active) {
        e.preventDefault();
        handle_selection_mode_change(false);
      }
    };

    window.addEventListener("capacitor:backbutton", handle_back);

    return () =>
      window.removeEventListener("capacitor:backbutton", handle_back);
  }, [
    is_compose_open,
    is_drawer_open,
    is_selection_active,
    handle_close_drawer,
    handle_selection_mode_change,
  ]);

  const is_auth_route = AUTH_PREFIXES.some((p) =>
    location.pathname.startsWith(p),
  );
  const is_scheduled_message_open =
    location.pathname === "/scheduled" &&
    new URLSearchParams(location.search).has("message");
  const show_fab =
    is_list_page(location.pathname) &&
    !is_auth_route &&
    !is_selection_active &&
    !is_scheduled_message_open;

  return (
    <AppLock>
      <div className="relative flex h-[100dvh] flex-col bg-[var(--bg-primary)]">
        <MobileBillingReturnHandler />
        <CheckoutReturnHandler />
        <MobileDomainOrderReturn />
        <MobileRecoveryEmailResult />
        {!is_auth_route && <ConnectionFallbackNotice />}
        {!is_auth_route && <LockedDataBanner />}
        {!is_auth_route && is_authenticated && (
          <FamilyInvitationBanner
            is_suppressed={
              location.pathname.startsWith("/settings") ||
              location.pathname.startsWith("/join/")
            }
          />
        )}
        {!is_auth_route && is_authenticated && <BillingAlertBanner />}
        {!is_auth_route &&
          is_authenticated &&
          !location.pathname.startsWith("/settings") && (
            <ExternalAccountHealthBanner />
          )}
        {is_authenticated && (
          <PlanChangeBanner
            is_suppressed={
              is_auth_route || location.pathname.startsWith("/settings")
            }
          />
        )}
        <ErrorBoundary>
          <Suspense fallback={<MobileLoader />}>
            <Routes>
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileInbox
                      key="inbox"
                      on_compose={handle_compose_open}
                      on_open_drawer={handle_open_drawer}
                      on_selection_mode_change={handle_selection_mode_change}
                    />
                  </MobileProtectedRoute>
                }
                path="/"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileInbox
                      key="inbox"
                      on_compose={handle_compose_open}
                      on_open_drawer={handle_open_drawer}
                      on_selection_mode_change={handle_selection_mode_change}
                    />
                  </MobileProtectedRoute>
                }
                path="/inbox"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileInbox
                      key="all"
                      mailbox="all"
                      on_compose={handle_compose_open}
                      on_open_drawer={handle_open_drawer}
                      on_selection_mode_change={handle_selection_mode_change}
                    />
                  </MobileProtectedRoute>
                }
                path="/all"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileInbox
                      key="starred"
                      mailbox="starred"
                      on_compose={handle_compose_open}
                      on_open_drawer={handle_open_drawer}
                      on_selection_mode_change={handle_selection_mode_change}
                    />
                  </MobileProtectedRoute>
                }
                path="/starred"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileInbox
                      key="sent"
                      mailbox="sent"
                      on_compose={handle_compose_open}
                      on_open_drawer={handle_open_drawer}
                      on_selection_mode_change={handle_selection_mode_change}
                    />
                  </MobileProtectedRoute>
                }
                path="/sent"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileInbox
                      key="drafts"
                      mailbox="drafts"
                      on_compose={handle_compose_open}
                      on_draft_click={handle_draft_click}
                      on_open_drawer={handle_open_drawer}
                      on_selection_mode_change={handle_selection_mode_change}
                    />
                  </MobileProtectedRoute>
                }
                path="/drafts"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileInbox
                      key="scheduled"
                      mailbox="scheduled"
                      on_compose={handle_compose_open}
                      on_open_drawer={handle_open_drawer}
                      on_selection_mode_change={handle_selection_mode_change}
                    />
                  </MobileProtectedRoute>
                }
                path="/scheduled"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileInbox
                      key="snoozed"
                      mailbox="snoozed"
                      on_compose={handle_compose_open}
                      on_open_drawer={handle_open_drawer}
                      on_selection_mode_change={handle_selection_mode_change}
                    />
                  </MobileProtectedRoute>
                }
                path="/snoozed"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileInbox
                      key="archive"
                      mailbox="archive"
                      on_compose={handle_compose_open}
                      on_open_drawer={handle_open_drawer}
                      on_selection_mode_change={handle_selection_mode_change}
                    />
                  </MobileProtectedRoute>
                }
                path="/archive"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileInbox
                      key="spam"
                      mailbox="spam"
                      on_compose={handle_compose_open}
                      on_open_drawer={handle_open_drawer}
                      on_selection_mode_change={handle_selection_mode_change}
                    />
                  </MobileProtectedRoute>
                }
                path="/spam"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileInbox
                      key="trash"
                      mailbox="trash"
                      on_compose={handle_compose_open}
                      on_open_drawer={handle_open_drawer}
                      on_selection_mode_change={handle_selection_mode_change}
                    />
                  </MobileProtectedRoute>
                }
                path="/trash"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileInbox
                      on_compose={handle_compose_open}
                      on_open_drawer={handle_open_drawer}
                      on_selection_mode_change={handle_selection_mode_change}
                    />
                  </MobileProtectedRoute>
                }
                path="/folder/:folder_token"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileInbox
                      on_compose={handle_compose_open}
                      on_open_drawer={handle_open_drawer}
                      on_selection_mode_change={handle_selection_mode_change}
                    />
                  </MobileProtectedRoute>
                }
                path="/tag/:tag_token"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileInbox
                      on_compose={handle_compose_open}
                      on_open_drawer={handle_open_drawer}
                      on_selection_mode_change={handle_selection_mode_change}
                    />
                  </MobileProtectedRoute>
                }
                path="/alias/:alias_address"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileMailDetail />
                  </MobileProtectedRoute>
                }
                path="/email/:email_id"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileSearchPage />
                  </MobileProtectedRoute>
                }
                path="/search"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileContactsPage
                      on_compose={handle_compose_open}
                      on_open_drawer={handle_open_drawer}
                    />
                  </MobileProtectedRoute>
                }
                path="/contacts"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileSubscriptionsPage
                      on_open_drawer={handle_open_drawer}
                    />
                  </MobileProtectedRoute>
                }
                path="/subscriptions"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileNewSendersPage />
                  </MobileProtectedRoute>
                }
                path="/new-senders"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <MobileSettingsPage />
                  </MobileProtectedRoute>
                }
                path="/settings/:section?"
              />
              <Route element={<MobileWelcomePage />} path="/welcome" />
              <Route element={<SuspendedPage />} path={SUSPENDED_PATH} />
              <Route element={<SignInPage />} path="/sign-in" />
              <Route element={<RegisterPage />} path="/register" />
              <Route element={<InvitePage />} path="/invite/:code" />
              <Route element={<RegisterPage />} path="/signup" />
              <Route element={<ForgotPasswordPage />} path="/forgot-password" />
              <Route element={<GuardVetoPage />} path="/guard/veto" />
              {PUBLIC_CANCEL_ENABLED && (
                <Route element={<PublicCancelPage />} path="/cancel" />
              )}
              {PUBLIC_CANCEL_ENABLED && (
                <Route
                  element={<PublicCancelConfirmPage />}
                  path="/cancel/confirm"
                />
              )}
              <Route element={<ResetPasswordPage />} path="/reset-password" />
              <Route
                element={<VerifyRecoveryEmailPage />}
                path="/verify-recovery-email"
              />
              <Route
                element={
                  <MobileProtectedRoute returns_after_sign_in>
                    <GiftsPage />
                  </MobileProtectedRoute>
                }
                path="/gifts"
              />
              <Route element={<GiftRedeemPage />} path="/gift/:code" />
              <Route element={<SecureViewPage />} path="/view/:token" />
              <Route element={<JoinFamilyPage />} path="/join/family" />
              <Route
                element={<FamilyClaimPage />}
                path="/family/claim/:token"
              />
              <Route
                element={
                  <MobileProtectedRoute returns_after_sign_in>
                    <LinkDevicePage />
                  </MobileProtectedRoute>
                }
                path="/link-device"
              />
              <Route
                element={<ExternalRedirect url={marketing_url("/terms")} />}
                path="/terms"
              />
              <Route
                element={<ExternalRedirect url={marketing_url("/privacy")} />}
                path="/privacy"
              />
              <Route
                element={
                  <MobileProtectedRoute>
                    <CryptoInvoicePage />
                  </MobileProtectedRoute>
                }
                path="/crypto-invoice/:id"
              />
              <Route
                element={<CalendarBillingReturn />}
                path="/calendar/billing"
              />
              <Route element={<NotFoundPage />} path="*" />
            </Routes>
          </Suspense>
        </ErrorBoundary>

        {show_fab && <MobileFab on_press={handle_compose_open} />}

        {!is_auth_route && (
          <MobileDrawer
            active_path={location.pathname}
            is_open={is_drawer_open}
            on_close={handle_close_drawer}
            on_navigate={handle_navigate}
          />
        )}

        <AnimatePresence>
          {is_compose_open && (
            <Suspense fallback={<FullPageLoader />}>
              <MobileComposePage
                key={compose_session}
                edit_draft={edit_draft_ref.current}
                on_close={handle_compose_close}
                selected_alias={compose_alias_ref.current}
              />
            </Suspense>
          )}
        </AnimatePresence>
        <SuspensionStatusWatcher />
        <PendingDeletionDialog />
        <SendingLimitedHost />
        <SentCopyUploadHost />
        <PasskeyWindowHost />
        <Family2faDialog />
        <SimpleToast position="top" />
        <RefreshLoadingNotice />
        <ActionToast position="top" />
        <UndoSendContainer is_mobile max_visible={1} position="bottom-center" />
        <UndoSendPreviewModal />
        <UnsubscribeConfirmationModal />
        <QuoteChoiceModal />
        <BlockSenderDialogHost />
        <CreateTagModalHost />
        <KeyTrustChangePrompt />
        <SharedGrantPrompt />
        <SessionPasswordPrompt />
        <KeptContactKeysPrompt />
        <KeyPublishPrompt />
        <ScheduledDiscardPrompt />
        <ErrorBoundary fallback={null}>
          <GuardApprovalHost show_rescue_banner />
          <TotpRequirementWarmup />
        </ErrorBoundary>
        <PostQuantumSendPrompt />
        <KeyCheckSendPrompt />
        <DraftOptionsSendPrompt />
        <DraftOriginSendPrompt />
        <CreationTokenPrompt />
        <ErrorBoundary fallback={null}>
          <UpgradeModalHost />
          <AliasCapUpsellModalHost />
        </ErrorBoundary>
        <ProfilePictureDialog />
        <ErrorBoundary fallback={null}>
          <SpecialOfferModalHost />
          <OfferModalHost />
        </ErrorBoundary>
        <EmailNotificationManager />
        <RemoteImagePrefetcher />
      </div>
    </AppLock>
  );
}

export default MobileApp;
