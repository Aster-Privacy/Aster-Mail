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
import { useState } from "react";

import {
  format_proof_code,
  normalize_proof_code,
} from "@/lib/crypto/device_link_proof";
import { use_i18n } from "@/lib/i18n/context";
import { is_composing } from "@/utils/ime";

interface DesktopLinkProofProps {
  is_link_opened: boolean;
  is_rejected: boolean;
  on_submit: (code: string) => void;
  on_skip: () => void;
  on_start_over: () => void;
}

export function DesktopLinkProof({
  is_link_opened,
  is_rejected,
  on_submit,
  on_skip,
  on_start_over,
}: DesktopLinkProofProps) {
  const { t } = use_i18n();
  const [value, set_value] = useState("");
  const [is_skipping, set_is_skipping] = useState(false);
  const [is_edited, set_is_edited] = useState(false);
  const code = normalize_proof_code(value);
  const show_mismatch = is_rejected && !is_edited;

  const submit = () => {
    if (!code) return;
    set_is_edited(false);
    on_submit(code);
  };

  if (is_skipping && !is_rejected && !is_link_opened) {
    return (
      <>
        <h1 className="text-xl font-semibold mt-6 text-txt-primary text-center">
          {t("auth.link_proof_skip_title")}
        </h1>
        <p
          className="text-sm mt-2 leading-relaxed text-txt-tertiary text-center"
          data-testid="link_proof_skip_warning"
        >
          {t("auth.link_proof_skip_description")}
        </p>
        <button
          className="aster_btn aster_btn_depth aster_btn_xl w-full mt-6"
          type="button"
          onClick={() => set_is_skipping(false)}
        >
          {t("common.go_back")}
        </button>
        <button
          className="aster_btn aster_btn_secondary aster_btn_xl w-full mt-3"
          data-testid="link_proof_skip_confirm"
          type="button"
          onClick={on_skip}
        >
          {t("auth.link_proof_skip_confirm")}
        </button>
      </>
    );
  }

  return (
    <>
      <h1 className="text-xl font-semibold mt-6 text-txt-primary text-center">
        {t("auth.link_proof_title")}
      </h1>
      <p
        className="text-sm mt-2 leading-relaxed text-txt-tertiary text-center"
        id="link_proof_help"
      >
        {t("auth.link_proof_description")}
      </p>
      <input
        autoFocus
        aria-describedby="link_proof_help"
        aria-invalid={show_mismatch}
        aria-label={t("auth.link_proof_label")}
        autoCapitalize="characters"
        autoComplete="off"
        className="link_device_code_input mt-6 w-full rounded-lg px-3 py-3 text-center font-mono text-base font-semibold tracking-wide text-txt-primary placeholder:font-normal placeholder:text-txt-muted"
        data-testid="link_proof_input"
        placeholder="XXXX-XXXX-XXXX-XXXX"
        spellCheck={false}
        type="text"
        value={value}
        onChange={(e) => {
          set_value(format_proof_code(e.target.value));
          set_is_edited(true);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !is_composing(e)) submit();
        }}
      />
      {show_mismatch && (
        <p
          className="mt-2 text-xs leading-relaxed text-center text-red-500"
          data-testid="link_proof_mismatch"
          role="alert"
        >
          {t("auth.link_proof_mismatch")}
        </p>
      )}
      <button
        className="aster_btn aster_btn_depth aster_btn_xl w-full mt-6"
        disabled={!code}
        type="button"
        onClick={submit}
      >
        {t("common.continue")}
      </button>
      <button
        className="aster_btn aster_btn_secondary aster_btn_xl w-full mt-3"
        type="button"
        onClick={on_start_over}
      >
        {t("auth.device_code_get_new")}
      </button>
      {is_link_opened && (
        <p
          className="mt-4 text-xs leading-relaxed text-center text-txt-tertiary"
          data-testid="link_proof_opened_hint"
        >
          {t("auth.link_proof_opened_hint")}
        </p>
      )}
      {!is_rejected && !is_link_opened && (
        <button
          className="mt-4 px-4 py-2 text-[13px] font-medium text-txt-tertiary transition-colors hover:text-txt-primary"
          data-testid="link_proof_skip"
          type="button"
          onClick={() => set_is_skipping(true)}
        >
          {t("auth.link_proof_none")}
        </button>
      )}
    </>
  );
}
