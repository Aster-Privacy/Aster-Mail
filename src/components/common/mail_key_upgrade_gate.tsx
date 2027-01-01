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
import type { KeyboardEvent } from "react";

import { useCallback, useState, useSyncExternalStore } from "react";
import {
  ExclamationTriangleIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/solid";
import { Button } from "@aster/ui";

import { RecoverDataModal } from "@/components/common/recover_data_modal";
import {
  Modal,
  ModalBody,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal";
import { InfoPopover } from "@/components/ui/info_popover";
import { Spinner } from "@/components/ui/spinner";
import { use_auth } from "@/contexts/auth_context";
import { use_i18n } from "@/lib/i18n/context";
import { marketing_url } from "@/lib/site_hosts";
import {
  dismiss_mail_legacy_migration,
  get_mail_legacy_migration_progress,
  retry_mail_legacy_migration,
  subscribe_mail_legacy_migration,
  type MailLegacyMigrationProgress,
} from "@/services/crypto/mail_legacy_migration";

const LOCKED_MESSAGES_HELP_PATH =
  "/support/articles/security-encryption/restore-sent-mail";

interface MailKeyUpgradeDialogProps {
  progress: MailLegacyMigrationProgress;
  on_retry: () => void;
  on_dismiss: () => void;
  on_recover?: () => void;
}

export function is_mail_key_upgrade_blocking(
  progress: MailLegacyMigrationProgress,
): boolean {
  return (
    progress.forced &&
    (progress.phase === "running" ||
      progress.phase === "failed" ||
      (progress.phase === "done" && progress.unreadable > 0))
  );
}

export function MailKeyUpgradeDialog({
  progress,
  on_retry,
  on_dismiss,
  on_recover,
}: MailKeyUpgradeDialogProps) {
  const { t } = use_i18n();
  const failed = progress.phase === "failed";
  const done = progress.phase === "done";

  const keep_open_for_handled_escape = (event: KeyboardEvent) => {
    if (event.key === "Escape" && event.defaultPrevented) {
      event.stopPropagation();
    }
  };

  return (
    <Modal
      is_open
      close_on_overlay={false}
      on_close={on_dismiss}
      size="sm"
      z_index={90}
    >
      <div
        className="contents"
        data-testid="mail-key-upgrade-gate"
        role="presentation"
        onKeyDown={keep_open_for_handled_escape}
      >
        <ModalHeader>
          <div className="flex items-center gap-2.5">
            {failed || done ? (
              <ExclamationTriangleIcon
                className="w-6 h-6 shrink-0"
                data-testid="mail-key-upgrade-warning-icon"
                style={{ color: "var(--color-warning)" }}
              />
            ) : (
              <ShieldCheckIcon
                className="w-6 h-6 shrink-0"
                style={{ color: "var(--color-info)" }}
              />
            )}
            <ModalTitle className="!w-auto">
              {done
                ? t("common.mail_key_upgrade_done_title")
                : t("common.mail_key_upgrade_title")}
            </ModalTitle>
            {done && (
              <InfoPopover
                description={t("common.mail_key_upgrade_unreadable_info")}
                title={t("common.mail_key_upgrade_unreadable_info_title")}
              />
            )}
          </div>
          <ModalDescription>
            {done
              ? t("common.mail_key_upgrade_unreadable", {
                  count: progress.unreadable,
                })
              : failed
                ? t("common.mail_key_upgrade_failed")
                : t("common.mail_key_upgrade_running")}
          </ModalDescription>
        </ModalHeader>
        <ModalBody>
          {done && (
            <a
              className="text-[14px] font-medium hover:underline"
              href={marketing_url(LOCKED_MESSAGES_HELP_PATH)}
              rel="noopener noreferrer"
              style={{ color: "var(--accent-color)" }}
              target="_blank"
            >
              {t("common.learn_more")}
            </a>
          )}
          {!done && (
            <div
              aria-live="polite"
              className="flex flex-col gap-1 p-3 rounded-lg"
              style={{ backgroundColor: "var(--bg-tertiary)" }}
            >
              <div className="flex items-center gap-2">
                {!failed && <Spinner size="sm" />}
                <span
                  className="text-[12px] font-medium"
                  style={{ color: "var(--text-muted)" }}
                >
                  {t("common.mail_key_upgrade_progress", {
                    count: progress.processed,
                  })}
                </span>
              </div>
              {failed && progress.skipped > 0 && (
                <span
                  className="text-[12px] font-medium"
                  style={{ color: "var(--text-muted)" }}
                >
                  {t("common.mail_key_upgrade_skipped", {
                    count: progress.skipped,
                  })}
                </span>
              )}
            </div>
          )}
        </ModalBody>
        <ModalFooter className="pt-5">
          {done ? (
            on_recover ? (
              <>
                <Button variant="outline" onClick={on_dismiss}>
                  {t("common.close")}
                </Button>
                <Button variant="depth" onClick={on_recover}>
                  {t("common.locked_data_banner_action")}
                </Button>
              </>
            ) : (
              <Button variant="depth" onClick={on_dismiss}>
                {t("common.close")}
              </Button>
            )
          ) : (
            <>
              <Button variant="outline" onClick={on_dismiss}>
                {t("common.not_now")}
              </Button>
              {failed && (
                <Button variant="depth" onClick={on_retry}>
                  {t("common.mail_key_upgrade_retry")}
                </Button>
              )}
            </>
          )}
        </ModalFooter>
      </div>
    </Modal>
  );
}

export function MailKeyUpgradeGate() {
  const { user } = use_auth();
  const account_id = user?.id ?? null;
  const [is_recover_open, set_is_recover_open] = useState(false);
  const progress = useSyncExternalStore(
    subscribe_mail_legacy_migration,
    get_mail_legacy_migration_progress,
  );

  const open_recover = useCallback(() => {
    dismiss_mail_legacy_migration();
    set_is_recover_open(true);
  }, []);
  const close_recover = useCallback(() => set_is_recover_open(false), []);

  return (
    <>
      {is_mail_key_upgrade_blocking(progress) && (
        <MailKeyUpgradeDialog
          on_dismiss={dismiss_mail_legacy_migration}
          on_recover={account_id ? open_recover : undefined}
          on_retry={retry_mail_legacy_migration}
          progress={progress}
        />
      )}
      {account_id && (
        <RecoverDataModal
          account_id={account_id}
          is_open={is_recover_open}
          on_close={close_recover}
        />
      )}
    </>
  );
}
