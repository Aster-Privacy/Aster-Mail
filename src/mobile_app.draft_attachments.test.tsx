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

import { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter, useLocation } from "react-router-dom";
import { expect, it, vi } from "vitest";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const stubs = vi.hoisted(() => {
  const page_props: Record<string, unknown>[] = [];

  return {
    auth: { is_authenticated: true },
    page_props,
    empty: () => null,
    gifts: () => <div data-gifts-page />,
    pass: ({ children }: { children?: ReactNode }) => children ?? null,
    page: (props: Record<string, unknown>) => {
      page_props.push(props);

      return null;
    },
  };
});

vi.mock("@/components/family/family_invitation_banner", () => ({
  FamilyInvitationBanner: stubs.empty,
}));
vi.mock("@/components/family/plan_change_banner", () => ({
  PlanChangeBanner: stubs.empty,
}));
vi.mock("@/components/calendar_billing_return", () => ({
  CalendarBillingReturn: stubs.empty,
}));
vi.mock("@/components/common/sent_copy_upload_host", () => ({
  SentCopyUploadHost: stubs.empty,
}));
vi.mock("framer-motion", () => ({ AnimatePresence: stubs.pass }));
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({
    is_authenticated: stubs.auth.is_authenticated,
    is_loading: false,
    is_completing_registration: false,
  }),
}));
vi.mock("@/hooks/use_background_subscription_scan", () => ({
  use_background_subscription_scan: stubs.empty,
}));
vi.mock("@/hooks/use_account_data_conversion", () => ({
  use_account_data_conversion: stubs.empty,
}));
vi.mock("@/hooks/use_mail_rule_local_apply", () => ({
  use_mail_rule_local_apply: stubs.empty,
}));
vi.mock("@/hooks/use_device_recovery", () => ({
  use_device_recovery: stubs.empty,
}));
vi.mock("@/hooks/use_key_rotation", () => ({ use_key_rotation: stubs.empty }));
vi.mock("@/components/mobile/app_lock", () => ({ AppLock: stubs.pass }));
vi.mock("@/components/ui/skeleton", () => ({ Skeleton: stubs.empty }));
vi.mock("@/components/mobile/mobile_drawer", () => ({
  MobileDrawer: stubs.empty,
}));
vi.mock("@/components/mobile/mobile_fab", () => ({
  MobileFab: () => <button data-compose-button type="button" />,
}));
vi.mock("@/components/common/refresh_loading_notice", () => ({
  RefreshLoadingNotice: stubs.empty,
}));
vi.mock("@/components/toast/simple_toast", () => ({
  SimpleToast: stubs.empty,
}));
vi.mock("@/components/compose/key_trust_change_prompt", () => ({
  KeyTrustChangePrompt: stubs.empty,
}));
vi.mock("@/components/common/kept_contact_keys_prompt", () => ({
  KeptContactKeysPrompt: stubs.empty,
}));
vi.mock("@/components/settings/billing/shared_grant_prompt", () => ({
  SharedGrantPrompt: stubs.empty,
}));
vi.mock("@/components/crypto/key_publish_prompt", () => ({
  KeyPublishPrompt: stubs.empty,
}));
vi.mock("@/components/crypto/session_password_prompt", () => ({
  SessionPasswordPrompt: stubs.empty,
}));
vi.mock("@/components/guard/guard_approval_sheet", () => ({
  GuardApprovalHost: stubs.empty,
}));
vi.mock("@/hooks/use_totp_required", () => ({
  TotpRequirementWarmup: stubs.empty,
}));
vi.mock("@/components/compose/key_check_send_prompt", () => ({
  KeyCheckSendPrompt: () => null,
}));
vi.mock("@/components/compose/post_quantum_send_prompt", () => ({
  PostQuantumSendPrompt: stubs.empty,
}));
vi.mock("@/components/auth/creation_token_prompt", () => ({
  CreationTokenPrompt: stubs.empty,
}));
vi.mock("@/components/toast/action_toast", () => ({
  ActionToast: stubs.empty,
}));
vi.mock("@/components/toast/undo_send_container", () => ({
  UndoSendContainer: stubs.empty,
}));
vi.mock("@/components/profile/profile_picture_dialog", () => ({
  ProfilePictureDialog: stubs.empty,
}));
vi.mock("@/components/upgrade/upgrade_modal_hosts", () => ({
  AliasCapUpsellModalHost: stubs.empty,
  SpecialOfferModalHost: stubs.empty,
  OfferModalHost: stubs.empty,
  UpgradeModalHost: stubs.empty,
}));
vi.mock("@/components/email/email_notification_manager", () => ({
  EmailNotificationManager: stubs.empty,
}));
vi.mock("@/components/email/remote_image_prefetcher", () => ({
  RemoteImagePrefetcher: stubs.empty,
}));
vi.mock("@/components/toast/undo_send_preview_modal", () => ({
  UndoSendPreviewModal: stubs.empty,
}));
vi.mock("@/components/common/family_2fa_dialog", () => ({
  Family2faDialog: stubs.empty,
}));
vi.mock("@/components/common/billing_alert_banner", () => ({
  BillingAlertBanner: stubs.empty,
}));
vi.mock("@/components/common/external_account_health_banner", () => ({
  ExternalAccountHealthBanner: stubs.empty,
}));
vi.mock("@/components/common/connection_fallback_notice", () => ({
  ConnectionFallbackNotice: stubs.empty,
}));
vi.mock("@/components/common/locked_data_banner", () => ({
  LockedDataBanner: stubs.empty,
}));
vi.mock("@/components/common/checkout_return_handler", () => ({
  CheckoutReturnHandler: stubs.empty,
}));
vi.mock("@/pages/mobile/mobile_billing_return_handler", () => ({
  MobileBillingReturnHandler: stubs.empty,
}));
vi.mock("@/pages/mobile/mobile_domain_order_return", () => ({
  MobileDomainOrderReturn: stubs.empty,
}));
vi.mock("@/components/modals/unsubscribe_confirmation_modal", () => ({
  UnsubscribeConfirmationModal: stubs.empty,
}));
vi.mock("@/components/modals/block_sender_dialog_host", () => ({
  BlockSenderDialogHost: stubs.empty,
}));
vi.mock("@/components/tags/create_tag_modal_host", () => ({
  CreateTagModalHost: stubs.empty,
}));
vi.mock("@/components/common/pending_deletion_dialog", () => ({
  PendingDeletionDialog: stubs.empty,
}));
vi.mock("@/components/common/passkey_window_host", () => ({
  PasskeyWindowHost: stubs.empty,
}));
vi.mock("@/components/common/sending_limited_host", () => ({
  SendingLimitedHost: stubs.empty,
}));
vi.mock("@/components/common/suspended_account_gate", () => ({
  SuspendedPage: stubs.empty,
  SuspensionStatusWatcher: stubs.empty,
}));
vi.mock("@/lib/suspension_state", () => ({
  SUSPENDED_PATH: "/suspended",
  use_suspension_state: () => "active",
}));
vi.mock("@/components/ui/error_boundary", () => ({
  ErrorBoundary: stubs.pass,
}));
vi.mock("@/utils/lazy_with_retry", () => ({
  lazy_with_retry: (load: () => unknown) =>
    load.toString().includes("pages/gifts") ? stubs.gifts : stubs.page,
}));
vi.mock("@/components/common/full_page_loader", () => ({
  FullPageLoader: stubs.empty,
}));
vi.mock("@/lib/ignore_error", () => ({ ignore_error: stubs.empty }));
vi.mock("@/lib/mailto_link", () => ({ escape_mailto_body: stubs.empty }));
vi.mock("@/lib/settings_links", () => ({
  read_settings_navigation: stubs.empty,
}));
vi.mock("@/stores/upgrade_store", () => ({
  use_upgrade_prompt_events: stubs.empty,
}));
vi.mock("@/lib/safe_storage", () => ({ safe_local_get: stubs.empty }));
vi.mock("@/hooks/restored_compose_tickets", () => ({
  abandon_restored_compose: stubs.empty,
}));
vi.mock("@/hooks/use_mobile_undo_restore", () => ({
  use_mobile_undo_restore: stubs.empty,
}));
vi.mock("@/components/compose/selected_alias", () => ({
  selected_alias_from_location: stubs.empty,
}));
vi.mock("@/pages/public_cancel/enabled", () => ({
  PUBLIC_CANCEL_ENABLED: false,
}));
vi.mock("@/lib/site_hosts", () => ({ marketing_url: (path: string) => path }));
vi.mock("@/pages/mobile/mobile_sign_in", () => ({ default: stubs.empty }));
vi.mock("@/pages/mobile/mobile_register", () => ({ default: stubs.empty }));
vi.mock("@/pages/mobile/mobile_welcome", () => ({ default: stubs.empty }));
vi.mock("@/pages/mobile/mobile_inbox", () => ({ default: stubs.empty }));

const { default: MobileApp } = await import("./mobile_app");

it.each([
  ["/scheduled", true],
  ["/scheduled?message=1", false],
  ["/inbox?message=1", true],
])("on %s the compose button shows: %s", async (path, is_shown) => {
  const host = document.createElement("div");
  const root = createRoot(host);

  await act(async () =>
    root.render(
      <MemoryRouter initialEntries={[path]}>
        <MobileApp />
      </MemoryRouter>,
    ),
  );

  expect(host.querySelector("[data-compose-button]") !== null).toBe(is_shown);
  act(() => root.unmount());
});

it("opens the gifts page after a gift is bought on a phone", async () => {
  const host = document.createElement("div");
  const root = createRoot(host);

  await act(async () =>
    root.render(
      <MemoryRouter initialEntries={["/gifts?session_id=x"]}>
        <MobileApp />
      </MemoryRouter>,
    ),
  );

  expect(host.querySelector("[data-gifts-page]")).not.toBeNull();
  expect(host.querySelector("[data-compose-button]")).toBeNull();
  act(() => root.unmount());
});

it("asks a signed-out person to sign in before the gifts page", async () => {
  const host = document.createElement("div");
  const root = createRoot(host);
  let search = "";

  function Watch() {
    search = useLocation().search;

    return null;
  }

  stubs.auth.is_authenticated = false;

  try {
    await act(async () =>
      root.render(
        <MemoryRouter initialEntries={["/gifts?session_id=x"]}>
          <MobileApp />
          <Watch />
        </MemoryRouter>,
      ),
    );

    expect(host.querySelector("[data-gifts-page]")).toBeNull();
    expect(new URLSearchParams(search).get("next")).toBe("/gifts?session_id=x");
  } finally {
    stubs.auth.is_authenticated = true;
    act(() => root.unmount());
  }
});

it.each([
  ["/settings/billing", "/settings/billing"],
  ["/settings?section=security", "/settings?section=security"],
  ["/", null],
])("keeps %s for after sign-in on the welcome page", async (path, next) => {
  const root = createRoot(document.createElement("div"));
  let shown = { pathname: "", search: "" };

  function Watch() {
    shown = useLocation();

    return null;
  }

  stubs.auth.is_authenticated = false;

  try {
    await act(async () =>
      root.render(
        <MemoryRouter initialEntries={[path]}>
          <MobileApp />
          <Watch />
        </MemoryRouter>,
      ),
    );

    expect(shown.pathname).toBe("/welcome");
    expect(new URLSearchParams(shown.search).get("next")).toBe(next);
  } finally {
    stubs.auth.is_authenticated = true;
    act(() => root.unmount());
  }
});

it("hands the stored attachments of a tapped draft to compose", async () => {
  const draft_attachments = [
    {
      id: "a1",
      name: "a.txt",
      size: "3 B",
      size_bytes: 3,
      mime_type: "text/plain",
      data_base64: "AAAA",
    },
  ];
  const root = createRoot(document.createElement("div"));

  await act(async () =>
    root.render(
      <MemoryRouter initialEntries={["/drafts"]}>
        <MobileApp />
      </MemoryRouter>,
    ),
  );

  const open_draft = stubs.page_props.find((props) => props.on_draft_click)
    ?.on_draft_click as (draft: unknown) => void;

  await act(async () =>
    open_draft({
      id: "draft_1",
      version: 3,
      draft_type: "new",
      subject: "hello",
      full_message: "body",
      to_recipients: ["someone@example.com"],
      cc_recipients: [],
      bcc_recipients: [],
      updated_at: "2026-11-10T10:00:00.000Z",
      draft_attachments,
    }),
  );

  const compose = stubs.page_props.find((props) => "edit_draft" in props);

  expect(compose?.edit_draft).toMatchObject({
    id: "draft_1",
    version: 3,
    attachments: draft_attachments,
  });

  act(() => root.unmount());
});
