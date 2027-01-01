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
import { useEffect, useState, useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";
import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import { use_i18n } from "@/lib/i18n/context";
import {
  are_kept_contact_keys_waiting,
  keep_saved_contact_keys,
  kept_contact_keys_offer_start_over,
  kept_contact_keys_owner_address,
  start_over_contact_keys,
  subscribe_kept_contact_keys,
  watch_kept_contact_keys,
} from "@/services/crypto/kept_contact_keys";

export function KeptContactKeysPrompt(): React.ReactElement {
  const { t } = use_i18n();
  const is_open = useSyncExternalStore(
    subscribe_kept_contact_keys,
    are_kept_contact_keys_waiting,
  );
  const offers_start_over = useSyncExternalStore(
    subscribe_kept_contact_keys,
    kept_contact_keys_offer_start_over,
  );
  const owner_address = useSyncExternalStore(
    subscribe_kept_contact_keys,
    kept_contact_keys_owner_address,
  );
  const [is_deleting, set_is_deleting] = useState(false);
  const [has_failed, set_has_failed] = useState(false);

  useEffect(() => watch_kept_contact_keys(), []);

  const keep = () => {
    set_has_failed(false);
    keep_saved_contact_keys();
  };

  const start_over = async () => {
    set_is_deleting(true);
    set_has_failed(!(await start_over_contact_keys()));
    set_is_deleting(false);
  };

  return (
    <Modal close_on_overlay={false} is_open={is_open} on_close={keep} size="md">
      <ModalHeader>
        <ModalTitle>{t("common.saved_contact_keys_title")}</ModalTitle>
      </ModalHeader>
      <ModalBody>
        <div className="space-y-3 text-sm text-txt-secondary">
          {owner_address && (
            <p className="font-medium text-txt-primary">
              {t("common.saved_contact_keys_account", {
                email: owner_address,
              })}
            </p>
          )}
          <p>{t("common.saved_contact_keys_body")}</p>
          <p>{t("common.saved_contact_keys_retry_note")}</p>
          {offers_start_over ? (
            <>
              <p>{t("common.saved_contact_keys_start_over_note")}</p>
              <p>{t("common.saved_contact_keys_not_you_note")}</p>
            </>
          ) : (
            <p>{t("common.saved_contact_keys_remove_note")}</p>
          )}
          {has_failed && (
            <p className="text-red-600 dark:text-red-400">
              {t("common.something_went_wrong")}
            </p>
          )}
        </div>
      </ModalBody>
      <ModalFooter>
        {offers_start_over && (
          <Button disabled={is_deleting} variant="outline" onClick={start_over}>
            {t("common.saved_contact_keys_start_over")}
          </Button>
        )}
        <Button autoFocus disabled={is_deleting} variant="depth" onClick={keep}>
          {t("common.saved_contact_keys_keep")}
        </Button>
      </ModalFooter>
    </Modal>
  );
}
