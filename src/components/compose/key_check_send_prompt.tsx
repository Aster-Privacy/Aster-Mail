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

import { SafetyNumberDialog } from "@/components/common/safety_number/safety_number_dialog";
import {
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal";
import { use_i18n } from "@/lib/i18n/context";
import { read_safety_number_state } from "@/services/crypto/safety_number_status";
import {
  set_key_check_prompt_handler,
  type KeyCheckAnswer,
} from "@/services/post_quantum_consent";

export function KeyCheckSendPrompt(): React.ReactElement {
  const { t } = use_i18n();
  const [email, set_email] = useState<string | null>(null);
  const [is_comparing, set_is_comparing] = useState(false);
  const pending_resolve = useRef<((answer: KeyCheckAnswer) => void) | null>(
    null,
  );

  useEffect(() => {
    set_key_check_prompt_handler((next) => {
      pending_resolve.current?.("cancel");

      return new Promise<KeyCheckAnswer>((resolve) => {
        pending_resolve.current = resolve;
        set_is_comparing(false);
        set_email(next);
      });
    });

    return () => {
      set_key_check_prompt_handler(null);
      pending_resolve.current?.("cancel");
      pending_resolve.current = null;
    };
  }, []);

  const settle = (answer: KeyCheckAnswer) => {
    const resolve = pending_resolve.current;

    pending_resolve.current = null;
    set_email(null);
    set_is_comparing(false);
    resolve?.(answer);
  };

  const finish_comparing = async () => {
    if (!email) return;

    const state = await read_safety_number_state(email).catch(() => null);

    settle(state === "verified" ? "compared" : "cancel");
  };

  return (
    <>
      <Modal
        is_open={email !== null && !is_comparing}
        on_close={() => settle("cancel")}
        size="sm"
      >
        <ModalHeader>
          <ModalTitle>
            {t("common.safety_number_unchecked_send_title")}
          </ModalTitle>
        </ModalHeader>
        <ModalBody>
          <p className="text-[14px] leading-relaxed text-txt-secondary [overflow-wrap:anywhere]">
            {t("common.safety_number_unchecked_send_description", {
              name: email ?? "",
            })}
          </p>
        </ModalBody>
        <ModalFooter className="flex-wrap">
          <button
            className="aster_btn aster_btn_ghost aster_btn_sm"
            type="button"
            onClick={() => settle("cancel")}
          >
            {t("common.cancel")}
          </button>
          <button
            className="aster_btn aster_btn_secondary aster_btn_sm"
            data-testid="key_check_send_once"
            type="button"
            onClick={() => settle("send_once")}
          >
            {t("common.safety_number_send_once")}
          </button>
          <button
            className="aster_btn aster_btn_primary aster_btn_sm"
            data-testid="key_check_compare"
            type="button"
            onClick={() => set_is_comparing(true)}
          >
            {t("common.safety_number_compare")}
          </button>
        </ModalFooter>
      </Modal>
      <SafetyNumberDialog
        email={email ?? ""}
        is_open={email !== null && is_comparing}
        name=""
        on_close={() => void finish_comparing()}
      />
    </>
  );
}
