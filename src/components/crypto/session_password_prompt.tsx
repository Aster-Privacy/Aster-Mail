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
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { use_i18n } from "@/lib/i18n/context";
import { clamp_password } from "@/services/sanitize";
import {
  register_session_password_prompt,
  type SessionPasswordRequest,
} from "@/services/crypto/session_password_access";

interface PendingRequest {
  request: SessionPasswordRequest;
  resolve: (bytes: Uint8Array | null) => void;
}

export function SessionPasswordPrompt(): React.ReactElement {
  const { t } = use_i18n();
  const [is_open, set_is_open] = useState(false);
  const [password, set_password] = useState("");
  const [has_error, set_has_error] = useState(false);
  const pending = useRef<PendingRequest | null>(null);

  useEffect(() => {
    const unregister = register_session_password_prompt(
      (request) =>
        new Promise<Uint8Array | null>((resolve) => {
          pending.current?.resolve(null);
          pending.current = { request, resolve };
          set_password("");
          set_has_error(false);
          set_is_open(true);
        }),
    );

    return () => {
      unregister();
      pending.current?.resolve(null);
      pending.current = null;
    };
  }, []);

  const finish = (bytes: Uint8Array | null) => {
    const current = pending.current;

    pending.current = null;
    set_password("");
    set_has_error(false);
    set_is_open(false);
    current?.resolve(bytes);
  };

  const submit = async () => {
    const current = pending.current;

    if (!current || password.length === 0) return;

    const candidates = [password, clamp_password(password)];
    let accepted: string | undefined;

    for (const candidate of candidates) {
      if (await current.request.verify(candidate).catch(() => false)) {
        accepted = candidate;
        break;
      }
    }

    if (pending.current !== current) return;
    if (accepted === undefined) {
      set_has_error(true);

      return;
    }

    finish(new TextEncoder().encode(accepted));
  };

  return (
    <Modal
      close_on_overlay={false}
      is_open={is_open}
      on_close={() => finish(null)}
      size="md"
    >
      <ModalHeader>
        <ModalTitle>{t("settings.password_required_title")}</ModalTitle>
        <ModalDescription>
          {t("settings.enter_password_required")}
        </ModalDescription>
      </ModalHeader>
      <ModalBody>
        <div className="space-y-2">
          <label
            className="text-sm font-medium block mb-2 text-txt-primary"
            htmlFor="session-password-input"
          >
            {t("settings.password")}
          </label>
          <Input
            autoFocus
            autoComplete="current-password"
            id="session-password-input"
            name="password"
            placeholder={t("settings.enter_your_password_placeholder")}
            status={has_error ? "error" : "default"}
            type="password"
            value={password}
            onChange={(event) => {
              set_password(event.target.value);
              if (has_error) set_has_error(false);
            }}
            onKeyDown={(event) => event["key"] === "Enter" && submit()}
          />
          {has_error && (
            <p className="text-sm text-red-600 dark:text-red-400">
              {t("common.app_lock_wrong_password")}
            </p>
          )}
        </div>
      </ModalBody>
      <ModalFooter>
        <Button variant="outline" onClick={() => finish(null)}>
          {t("common.cancel")}
        </Button>
        <Button
          disabled={password.length === 0}
          variant="depth"
          onClick={submit}
        >
          {t("common.continue")}
        </Button>
      </ModalFooter>
    </Modal>
  );
}
