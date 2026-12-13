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
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from "@/components/ui/alert_dialog";
import { use_i18n } from "@/lib/i18n/context";
import { display_address } from "@/lib/display_address";
import { format_fingerprint } from "@/services/api/keys";
import {
  set_shared_grant_prompt_handler,
  type PendingSharedGrant,
} from "@/services/shared_grant_confirmation";

export const SHARED_GRANT_ARM_DELAY_MS = 1200;

const OPEN_DIALOG_SELECTOR = '[role="dialog"],[role="alertdialog"]';

function prompt_in_front(element: HTMLElement | null): boolean {
  if (!element || !element.isConnected) return false;
  if (document.visibilityState !== "visible") return false;
  if (!document.hasFocus()) return false;

  const open_dialogs = Array.from(
    document.querySelectorAll<HTMLElement>(OPEN_DIALOG_SELECTOR),
  ).filter((dialog) => dialog.getAttribute("data-state") !== "closed");

  return open_dialogs[open_dialogs.length - 1] === element;
}

function FingerprintBox({
  label,
  value,
  test_id,
  muted,
}: {
  label: string;
  value: string;
  test_id: string;
  muted?: boolean;
}): React.ReactElement {
  const groups = format_fingerprint(value).split(" ");
  const half = Math.ceil(groups.length / 2);
  const lines =
    groups.length > 5 ? [groups.slice(0, half), groups.slice(half)] : [groups];

  return (
    <div className="mt-3 rounded-lg border border-edge-secondary px-3 py-2.5">
      <div className="text-[12px] text-txt-muted">{label}</div>
      <div
        className={
          muted
            ? "mt-1 font-mono text-[13px] leading-relaxed text-txt-muted break-all"
            : "mt-1 font-mono text-[15px] font-semibold leading-relaxed text-txt-primary break-all"
        }
        data-testid={test_id}
        dir="ltr"
      >
        {lines.map((line, index) => (
          <span key={index} className="block">
            {line.join(" ")}
          </span>
        ))}
      </div>
    </div>
  );
}

export function SharedGrantPrompt(): React.ReactElement {
  const { t } = use_i18n();
  const [grant, set_grant] = useState<PendingSharedGrant | null>(null);
  const [armed_for, set_armed_for] = useState<PendingSharedGrant | null>(null);
  const [in_front, set_in_front] = useState(false);
  const content_ref = useRef<HTMLDivElement | null>(null);
  const pending_resolve = useRef<((accepted: boolean) => void) | null>(null);

  useEffect(() => {
    set_shared_grant_prompt_handler((pending) => {
      pending_resolve.current?.(false);

      return new Promise<boolean>((resolve) => {
        pending_resolve.current = resolve;
        set_grant(pending);
      });
    });

    return () => {
      set_shared_grant_prompt_handler(null);
      pending_resolve.current?.(false);
      pending_resolve.current = null;
    };
  }, []);

  useEffect(() => {
    if (!grant) {
      set_in_front(false);

      return;
    }

    const evaluate = () => set_in_front(prompt_in_front(content_ref.current));
    const step_back = () => set_in_front(false);
    const observer = new MutationObserver(evaluate);

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-state", "role"],
    });
    document.addEventListener("visibilitychange", evaluate);
    document.addEventListener("focusin", evaluate);
    window.addEventListener("focus", evaluate);
    window.addEventListener("blur", step_back);
    evaluate();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", evaluate);
      document.removeEventListener("focusin", evaluate);
      window.removeEventListener("focus", evaluate);
      window.removeEventListener("blur", step_back);
    };
  }, [grant]);

  useEffect(() => {
    if (!grant || !in_front) {
      set_armed_for(null);

      return;
    }

    const timer = window.setTimeout(
      () => set_armed_for(grant),
      SHARED_GRANT_ARM_DELAY_MS,
    );

    return () => window.clearTimeout(timer);
  }, [grant, in_front]);

  const armed = grant !== null && armed_for === grant;

  const settle = (accepted: boolean) => {
    if (accepted && !armed) return;

    const resolve = pending_resolve.current;

    pending_resolve.current = null;
    set_armed_for(null);
    set_grant(null);
    resolve?.(accepted);
  };

  const mailbox = display_address(grant?.mailbox_email ?? "");
  const granter = display_address(grant?.granter_email ?? "");
  const previous_fingerprint =
    grant?.previous_fingerprint &&
    grant.previous_fingerprint !== grant.fingerprint
      ? grant.previous_fingerprint
      : null;
  const key_changed = previous_fingerprint !== null;

  return (
    <AlertDialog
      open={grant !== null}
      onOpenChange={(open) => !open && settle(false)}
    >
      <AlertDialogContent
        ref={content_ref}
        className="gap-0 p-0 overflow-hidden max-w-[440px]"
        on_overlay_click={() => settle(false)}
      >
        <div className="px-6 pt-6 pb-5">
          <AlertDialogHeader className="space-y-2">
            <AlertDialogTitle className="text-base font-semibold">
              {key_changed
                ? t("shared_mailboxes.granter_changed_title")
                : t("shared_mailboxes.granter_prompt_title")}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-sm leading-normal">
              {t(
                key_changed
                  ? "shared_mailboxes.granter_changed_message"
                  : "shared_mailboxes.granter_prompt_message",
                { mailbox: mailbox.text, granter: granter.text },
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          {previous_fingerprint && (
            <FingerprintBox
              muted
              label={t("shared_mailboxes.granter_previous_fingerprint")}
              test_id="shared-grant-previous-fingerprint"
              value={previous_fingerprint}
            />
          )}
          <FingerprintBox
            label={
              key_changed
                ? t("shared_mailboxes.granter_new_fingerprint")
                : t("shared_mailboxes.granter_prompt_fingerprint", {
                    granter: granter.text,
                  })
            }
            test_id="shared-grant-fingerprint"
            value={grant?.fingerprint ?? ""}
          />
          {(mailbox.suspicious || granter.suspicious) && (
            <p
              className="mt-3 text-[13px] leading-normal text-red-500"
              data-testid="shared-grant-address-warning"
            >
              {t("shared_mailboxes.granter_address_warning")}
            </p>
          )}
          <p className="mt-4 text-[13px] leading-normal text-txt-muted">
            {t("shared_mailboxes.granter_prompt_scope")}
          </p>
        </div>

        <AlertDialogFooter className="flex-row flex-wrap gap-3 px-6 pb-6 pt-2 sm:justify-end">
          <AlertDialogCancel asChild>
            <Button
              className="mt-0 whitespace-nowrap max-sm:flex-1"
              variant="outline"
              onClick={() => settle(false)}
            >
              {t("shared_mailboxes.granter_prompt_decline")}
            </Button>
          </AlertDialogCancel>
          <Button
            className="whitespace-nowrap max-sm:flex-1"
            data-testid="shared-grant-accept"
            disabled={!armed}
            variant={key_changed ? "destructive" : "primary"}
            onClick={() => settle(true)}
          >
            {key_changed
              ? t("shared_mailboxes.granter_changed_accept")
              : t("shared_mailboxes.granter_prompt_accept")}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
