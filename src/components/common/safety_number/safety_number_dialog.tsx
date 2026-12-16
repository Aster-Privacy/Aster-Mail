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
import { DocumentDuplicateIcon } from "@heroicons/react/24/outline";

import { ContactAvatar } from "@/components/common/contacts/contact_avatar";
import { show_toast } from "@/components/toast/simple_toast";
import {
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal";
import { Spinner } from "@/components/ui/spinner";
import { use_i18n } from "@/lib/i18n/context";
import {
  clear_safety_number_verification,
  load_safety_number,
  mark_safety_number_verified,
  type SafetyNumberView,
} from "@/services/crypto/safety_number_status";
import {
  allow_replaced_contact_keys,
  load_replaced_key_view,
  type ReplacedKeyView,
} from "@/services/crypto/retired_key_recovery";

interface SafetyNumberDialogProps {
  is_open: boolean;
  email: string;
  name: string;
  on_close: () => void;
}

type Loaded = SafetyNumberView | "unavailable" | null;

export function SafetyNumberDialog({
  is_open,
  email,
  name,
  on_close,
}: SafetyNumberDialogProps) {
  const { t } = use_i18n();
  const [loaded, set_loaded] = useState<Loaded>(null);
  const [is_saving, set_is_saving] = useState(false);
  const [replaced, set_replaced] = useState<ReplacedKeyView | null>(null);
  const label = name.trim() || email;
  const opened = useRef(0);

  useEffect(() => {
    if (!is_open) return;

    const generation = ++opened.current;
    const live = () => opened.current === generation;

    set_loaded(null);
    set_replaced(null);
    void load_safety_number(email).then((view) => {
      if (live()) set_loaded(view ?? "unavailable");
    });
    void load_replaced_key_view(email).then((found) => {
      if (live()) set_replaced(found);
    });

    return () => {
      opened.current += 1;
    };
  }, [is_open, email]);

  const view = loaded && loaded !== "unavailable" ? loaded : null;

  const allow_replaced = async (shown: ReplacedKeyView) => {
    if (is_saving) return;

    set_is_saving(true);

    const generation = opened.current;
    const outcome = await allow_replaced_contact_keys(shown);

    set_is_saving(false);
    if (opened.current !== generation) return;
    show_toast(
      t(
        outcome === "allowed"
          ? "common.safety_number_replaced_allowed"
          : outcome === "changed"
            ? "common.safety_number_replaced_changed"
            : "common.safety_number_save_failed",
      ),
      outcome === "allowed" ? "success" : "error",
    );
    if (outcome === "allowed") {
      on_close();

      return;
    }
    set_replaced(null);

    const reloaded = await load_replaced_key_view(email);

    if (opened.current === generation) set_replaced(reloaded);
  };

  const copy_number = async () => {
    if (!view) return;

    try {
      await navigator.clipboard.writeText(view.groups.join(" "));
      show_toast(t("common.copied_to_clipboard"), "success");
    } catch {
      show_toast(t("common.failed_to_copy"), "error");
    }
  };

  const confirm = async () => {
    if (!view || is_saving) return;

    set_is_saving(true);

    const generation = opened.current;
    const outcome =
      view.state === "verified"
        ? (await clear_safety_number_verification(view.email))
          ? "verified"
          : "failed"
        : await mark_safety_number_verified(view);

    set_is_saving(false);
    if (opened.current !== generation) return;

    if (outcome !== "verified") {
      show_toast(
        t(
          outcome === "unbound"
            ? "common.safety_number_unbound"
            : "common.safety_number_save_failed",
        ),
        "error",
      );
      set_loaded(null);

      const reloaded = await load_safety_number(email);

      if (opened.current === generation) set_loaded(reloaded ?? "unavailable");

      return;
    }

    on_close();
  };

  return (
    <Modal is_open={is_open} on_close={on_close} size="sm">
      <ModalHeader>
        <ModalTitle>{t("common.safety_number")}</ModalTitle>
      </ModalHeader>
      <ModalBody>
        <p className="text-[14px] leading-relaxed text-txt-secondary">
          {t("common.safety_number_description", { name: label })}
        </p>
        <div className="mt-5 flex items-center gap-3">
          <ContactAvatar email={email} name={name} size_px={40} />
          <div className="min-w-0">
            <p className="truncate text-[15px] font-medium text-txt-primary">
              {label}
            </p>
            {view?.state === "verified" && (
              <p className="text-[13px] text-txt-muted">
                {t("common.safety_number_verified")}
              </p>
            )}
            {view?.state === "changed" && (
              <p className="text-[13px] text-txt-muted">
                {t("common.safety_number_changed")}
              </p>
            )}
          </div>
        </div>
        {loaded === null && (
          <div className="flex justify-center py-8">
            <Spinner />
          </div>
        )}
        {loaded === "unavailable" && (
          <p
            className="mt-5 text-[14px] text-txt-secondary"
            data-testid="safety_number_unavailable"
          >
            {t("common.safety_number_unavailable")}
          </p>
        )}
        {view && (
          <>
            <div
              aria-label={t("common.safety_number")}
              className="mt-5 grid grid-cols-4 gap-x-4 gap-y-3 rounded-2xl bg-surf-secondary px-5 py-4 font-mono text-[17px] tabular-nums tracking-wide text-txt-primary select-text"
              data-testid="safety_number_groups"
              dir="ltr"
              role="group"
            >
              {view.groups.map((group, index) => (
                <span key={index} className="text-center">
                  {group}
                </span>
              ))}
            </div>
            <button
              className="aster_btn aster_btn_ghost aster_btn_sm mt-3"
              type="button"
              onClick={() => void copy_number()}
            >
              <DocumentDuplicateIcon className="h-4 w-4" />
              {t("common.safety_number_copy")}
            </button>
          </>
        )}
        {replaced && (
          <div className="mt-6" data-testid="safety_number_replaced">
            <p className="text-[14px] leading-relaxed text-txt-secondary">
              {t("common.safety_number_replaced_description", { name: label })}
            </p>
            <div
              aria-label={t("common.safety_number")}
              className="mt-3 grid grid-cols-4 gap-x-4 gap-y-3 rounded-2xl bg-surf-secondary px-5 py-4 font-mono text-[17px] tabular-nums tracking-wide text-txt-primary select-text"
              data-testid="safety_number_replaced_groups"
              dir="ltr"
              role="group"
            >
              {replaced.safety.groups.map((group, index) => (
                <span key={index} className="text-center">
                  {group}
                </span>
              ))}
            </div>
            {replaced.identity_groups.length > 0 && (
              <>
                <p className="mt-3 text-[13px] text-txt-muted">
                  {t("common.safety_number_identity_key")}
                </p>
                <div
                  aria-label={t("common.safety_number_identity_key")}
                  className="mt-2 grid grid-cols-4 gap-x-4 gap-y-2 rounded-2xl bg-surf-secondary px-5 py-4 font-mono text-[15px] tracking-wide text-txt-primary select-text"
                  data-testid="safety_number_replaced_identity"
                  dir="ltr"
                  role="group"
                >
                  {replaced.identity_groups.map((group, index) => (
                    <span key={index} className="text-center">
                      {group}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </ModalBody>
      <ModalFooter>
        <button
          className="aster_btn aster_btn_secondary aster_btn_sm"
          type="button"
          onClick={on_close}
        >
          {t("common.cancel")}
        </button>
        {replaced && (
          <button
            className="aster_btn aster_btn_secondary aster_btn_sm"
            data-testid="safety_number_allow_replaced"
            disabled={is_saving}
            type="button"
            onClick={() => void allow_replaced(replaced)}
          >
            {t("common.safety_number_allow_replaced")}
          </button>
        )}
        {view && (
          <button
            className="aster_btn aster_btn_primary aster_btn_sm"
            disabled={is_saving}
            type="button"
            onClick={() => void confirm()}
          >
            {view.state === "verified"
              ? t("common.safety_number_clear")
              : t("common.safety_number_mark_verified")}
          </button>
        )}
      </ModalFooter>
    </Modal>
  );
}
