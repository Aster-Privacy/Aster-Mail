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
import { useState, useCallback } from "react";
import { Button } from "@aster/ui";

import { ButtonSpinner } from "@/components/ui/spinner";
import {
  create_alias,
  validate_local_part,
  check_alias_availability,
} from "@/services/api/aliases";
import { emit_aliases_changed } from "@/hooks/mail_events";
import { use_i18n } from "@/lib/i18n/context";
import { is_composing } from "@/utils/ime";
import {
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal";

const ALIAS_DOMAIN = "astermail.org";

interface CreateAliasModalProps {
  is_open: boolean;
  on_close: () => void;
}

export function CreateAliasModal({ is_open, on_close }: CreateAliasModalProps) {
  const { t } = use_i18n();
  const [local_part, set_local_part] = useState("");
  const [is_creating, set_is_creating] = useState(false);
  const [error, set_error] = useState("");

  const handle_create = useCallback(async () => {
    if (is_creating) return;

    const trimmed = local_part.trim().toLowerCase();
    const validation = validate_local_part(trimmed);

    if (!validation.valid) {
      set_error(validation.error || t("settings.alias_invalid"));

      return;
    }

    set_is_creating(true);
    set_error("");

    try {
      const availability = await check_alias_availability(
        trimmed,
        ALIAS_DOMAIN,
      );

      if (availability.data && !availability.data.available) {
        set_error(t("settings.alias_already_taken"));
        set_is_creating(false);

        return;
      }

      const result = await create_alias(trimmed, ALIAS_DOMAIN);

      if (result.data?.success) {
        emit_aliases_changed();
        set_local_part("");
        on_close();
      } else {
        set_error(result.error || t("settings.alias_create_failed"));
      }
    } catch {
      set_error(t("settings.alias_create_failed"));
    }

    set_is_creating(false);
  }, [is_creating, local_part, on_close, t]);

  const handle_close = () => {
    if (is_creating) return;
    set_local_part("");
    set_error("");
    on_close();
  };

  return (
    <Modal is_open={is_open} on_close={handle_close} size="md">
      <ModalHeader>
        <ModalTitle>{t("settings.create_alias")}</ModalTitle>
      </ModalHeader>
      <ModalBody>
        <div className="space-y-4">
          <div>
            <label
              className="block text-[13px] font-medium mb-2 text-txt-secondary"
              htmlFor="create-alias-local-part"
            >
              {t("settings.alias_address")}
            </label>
            <div
              className={`aster_input flex w-full items-center !p-0 focus-within:!shadow-[inset_0_0_0_2px_var(--accent-color)] ${error ? "aster_input_error" : ""}`}
            >
              <input
                autoFocus
                aria-invalid={!!error}
                autoCapitalize="none"
                autoCorrect="off"
                className="min-w-0 flex-1 self-stretch border-0 bg-transparent ps-3.5 text-txt-primary outline-none placeholder:text-txt-muted"
                disabled={is_creating}
                id="create-alias-local-part"
                placeholder={t("settings.alias_local_part_placeholder")}
                spellCheck={false}
                type="text"
                value={local_part}
                onChange={(e) => {
                  set_local_part(e.target.value);
                  set_error("");
                }}
                onKeyDown={(e) =>
                  e.key === "Enter" && !is_composing(e) && handle_create()
                }
              />
              <span className="flex-shrink-0 select-none pe-3.5 text-txt-muted">
                @{ALIAS_DOMAIN}
              </span>
            </div>
            {local_part.trim() && (
              <p className="mt-1.5 text-[13px] break-all text-txt-secondary">
                {local_part.trim().toLowerCase()}@{ALIAS_DOMAIN}
              </p>
            )}
          </div>

          {error && (
            <p className="text-[13px] text-red-600 dark:text-red-400">
              {error}
            </p>
          )}
        </div>
      </ModalBody>

      <ModalFooter>
        <Button disabled={is_creating} variant="outline" onClick={handle_close}>
          {t("common.cancel")}
        </Button>
        <Button
          disabled={!local_part.trim() || is_creating}
          variant="depth"
          onClick={handle_create}
        >
          {t("common.create")}
          {is_creating && <ButtonSpinner />}
        </Button>
      </ModalFooter>
    </Modal>
  );
}
