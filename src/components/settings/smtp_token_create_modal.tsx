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
import type { VerifiedDomainAddress } from "@/components/settings/hooks/use_verified_domain_addresses";

import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ClipboardDocumentIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/solid";
import { StatusAlert } from "@/components/ui/status_alert";
import { Button } from "@/components/ui/button";

import { is_composing } from "@/utils/ime";
import { show_toast } from "@/components/toast/simple_toast";
import { held_of } from "@/services/guard/held_outcome";
import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  create_smtp_token,
  SMTP_TOKEN_NAME_MAX_LENGTH,
  type CreateSmtpTokenResult,
} from "@/services/api/smtp_tokens";
import {
  build_smtp_connection_rows,
  smtp_settings_rows_to_text,
  SmtpTokenSettingsRows,
  type SmtpTokenSettingsRow,
} from "@/components/settings/smtp_token_settings_rows";
import { smtp_token_refusal_key } from "@/components/settings/smtp_token_refusal";
import { use_should_reduce_motion } from "@/provider";
import { use_i18n } from "@/lib/i18n/context";
import { copy_text } from "@/utils/copy_text";
import { clear_copied_secret } from "@/utils/clear_copied_secret";
import { format_guard_time } from "@/components/guard/guard_waiting_screen";

interface SmtpTokenCreateModalProps {
  is_open: boolean;
  on_close: () => void;
  on_created: () => void;
  addresses: VerifiedDomainAddress[];
}

type Step = "form" | "reveal";

function DisclosureCallout() {
  const { t } = use_i18n();

  return (
    <div className="rounded-xl bg-amber-500 p-3.5">
      <div className="flex items-start gap-2.5">
        <ExclamationTriangleIcon className="w-5 h-5 flex-shrink-0 text-black mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-black">
            {t("settings.smtp_token_not_e2e_title")}
          </p>
          <p className="text-xs text-black/80 leading-relaxed mt-1">
            {t("settings.smtp_token_not_e2e_body")}
          </p>
        </div>
      </div>
    </div>
  );
}

export function SmtpTokenCreateModal({
  is_open,
  on_close,
  on_created,
  addresses,
}: SmtpTokenCreateModalProps) {
  const { t } = use_i18n();
  const reduce_motion = use_should_reduce_motion();
  const [step, set_step] = useState<Step>("form");
  const [name, set_name] = useState("");
  const [bound_address, set_bound_address] = useState("");
  const [is_loading, set_is_loading] = useState(false);
  const [error, set_error] = useState("");
  const [created, set_created] = useState<CreateSmtpTokenResult | null>(null);

  const reset_state = useCallback(() => {
    set_step("form");
    set_name("");
    set_bound_address("");
    set_is_loading(false);
    set_error("");
    set_created(null);
  }, []);

  const was_open_ref = useRef(false);

  useEffect(() => {
    if (!is_open) {
      was_open_ref.current = false;

      return;
    }

    if (was_open_ref.current) return;
    was_open_ref.current = true;
    reset_state();
  }, [is_open, reset_state]);

  useEffect(() => {
    if (!is_open || step !== "form" || bound_address) return;
    set_bound_address(addresses[0]?.value ?? "");
  }, [is_open, step, addresses, bound_address]);

  const handle_dismiss = () => {
    if (step !== "form") on_created();
    on_close();
  };

  const handle_create = async () => {
    if (!name.trim() || !bound_address) return;

    const selected = addresses.find((addr) => addr.value === bound_address);

    if (!selected) {
      set_error(t("settings.smtp_token_create_failed"));

      return;
    }

    set_is_loading(true);
    set_error("");

    try {
      const response = await create_smtp_token({
        name: name.trim(),
        from_address: selected.value,
        domain_name: selected.domain_name,
        local_part: selected.local_part,
        local_part_hash: selected.local_part_hash,
      });

      if (held_of(response)) {
        on_close();

        return;
      }

      if (response.error || !response.data) {
        if (response.code === "FORBIDDEN") {
          const refusal_key = smtp_token_refusal_key(response.server_code);

          set_error(
            refusal_key
              ? t(refusal_key)
              : (response.error ?? t("settings.smtp_token_error_forbidden")),
          );
        } else if (response.code === "CONFLICT") {
          set_error(t("settings.smtp_token_error_conflict"));
        } else {
          set_error(response.error ?? t("settings.smtp_token_create_failed"));
        }

        return;
      }

      set_created(response.data);
      set_step("reveal");
    } catch {
      set_error(t("settings.smtp_token_create_failed"));
    } finally {
      set_is_loading(false);
    }
  };

  const copy_value = async (value: string) => {
    if (await copy_text(value)) {
      if (value === created?.token) clear_copied_secret(value);
      show_toast(t("common.copied_to_clipboard"), "success");
    } else {
      show_toast(t("common.failed_to_copy"), "error");
    }
  };

  const reveal_rows = (): SmtpTokenSettingsRow[] => {
    if (!created) return [];

    return [
      ...build_smtp_connection_rows(t, created.smtp_settings),
      {
        label: t("settings.smtp_token_password"),
        value: created.token,
        mono: true,
      },
    ];
  };

  const copy_all = async () => {
    if (!created) return;

    if (await copy_text(smtp_settings_rows_to_text(reveal_rows()))) {
      clear_copied_secret(smtp_settings_rows_to_text(reveal_rows()));
      show_toast(t("common.copied_to_clipboard"), "success");
    } else {
      show_toast(t("common.failed_to_copy"), "error");
    }
  };

  const handle_done = () => {
    on_created();
    on_close();
  };

  const render_form_step = () => (
    <>
      <ModalHeader>
        <ModalTitle>{t("settings.smtp_token_create_title")}</ModalTitle>
        <ModalDescription>
          {t("settings.smtp_token_create_description")}
        </ModalDescription>
      </ModalHeader>
      <ModalBody className="space-y-4">
        <div>
          <label
            className="block text-sm font-medium text-txt-primary mb-1.5"
            htmlFor="smtp-token-name"
          >
            {t("settings.smtp_token_name_label")}
          </label>
          <Input
            id="smtp-token-name"
            maxLength={SMTP_TOKEN_NAME_MAX_LENGTH}
            placeholder={t("settings.smtp_token_name_placeholder")}
            status={error ? "error" : "default"}
            value={name}
            onChange={(e) => set_name(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter" || is_composing(e)) return;
              if (!name.trim() || !bound_address || is_loading) return;
              e.preventDefault();
              handle_create();
            }}
          />
        </div>
        <div>
          <label
            className="block text-sm font-medium text-txt-primary mb-1.5"
            htmlFor="smtp-token-address"
          >
            {t("settings.smtp_token_address_label")}
          </label>
          <Select value={bound_address} onValueChange={set_bound_address}>
            <SelectTrigger
              aria-label={t("settings.smtp_token_address_label")}
              className="h-11 w-full text-sm"
              id="smtp-token-address"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {addresses.map((addr) => (
                <SelectItem key={addr.value} value={addr.value}>
                  {addr.value}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-txt-muted mt-1.5">
            {t("settings.smtp_token_address_hint")}
          </p>
        </div>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <DisclosureCallout />
      </ModalBody>
      <ModalFooter>
        <Button variant="outline" onClick={on_close}>
          {t("common.cancel")}
        </Button>
        <Button
          disabled={!name.trim() || !bound_address || is_loading}
          is_loading={is_loading}
          variant="depth"
          onClick={handle_create}
        >
          {t("settings.smtp_token_generate")}
        </Button>
      </ModalFooter>
    </>
  );

  const render_reveal_step = () => {
    if (!created) return null;

    const rows = reveal_rows();

    return (
      <>
        <ModalHeader>
          <ModalTitle>{t("settings.smtp_token_ready_title")}</ModalTitle>
          <ModalDescription>
            {t("settings.smtp_token_ready_description")}
          </ModalDescription>
        </ModalHeader>
        <ModalBody className="space-y-4">
          <SmtpTokenSettingsRows rows={rows} on_copy={copy_value} />
          <Button
            className="w-full"
            size="lg"
            variant="secondary"
            onClick={copy_all}
          >
            <ClipboardDocumentIcon className="w-4 h-4 me-2" />
            {t("settings.smtp_token_copy_all")}
          </Button>
          {created.activates_at && (
            <StatusAlert data-testid="smtp_token_activates_at" tone="neutral">
              {t("guard.mail_app_activates_at", {
                time: format_guard_time(created.activates_at),
              })}
            </StatusAlert>
          )}
          <DisclosureCallout />
        </ModalBody>
        <ModalFooter>
          <Button variant="depth" onClick={handle_done}>
            {t("common.done")}
          </Button>
        </ModalFooter>
      </>
    );
  };

  return (
    <Modal
      close_on_escape={step === "form"}
      close_on_overlay={false}
      is_open={is_open}
      on_close={handle_dismiss}
      show_close_button={step === "form"}
      size="md"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          initial={reduce_motion ? false : { opacity: 0 }}
          transition={{ duration: reduce_motion ? 0 : 0.15 }}
        >
          {step === "form" && render_form_step()}
          {step === "reveal" && render_reveal_step()}
        </motion.div>
      </AnimatePresence>
    </Modal>
  );
}
