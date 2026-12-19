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
import type { TranslationKey } from "@/lib/i18n/types";

import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { GiftIcon } from "@heroicons/react/24/outline";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { ScrollablePage } from "@/components/common/scrollable_page";
import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { show_toast } from "@/components/toast/simple_toast";
import {
  FAMILY_PLAN_TIERS,
  PLAN_TIERS,
} from "@/components/settings/billing/billing_constants";
import { use_i18n } from "@/lib/i18n/context";
import { use_auth_safe } from "@/contexts/auth_context";
import {
  gift_error_key,
  gift_term_label_key,
  gift_term_or_default,
} from "@/lib/gift_checkout";
import {
  type GiftPreview,
  gift_error_code,
  preview_gift,
  redeem_gift,
} from "@/services/api/gifts";

const GIFT_CODE_PATTERN = /^[0-9A-Z -]{12,40}$/;
const TRANSIENT_ERROR_CODES = new Set([
  "NETWORK_ERROR",
  "TIMEOUT_ERROR",
  "SERVER_ERROR",
]);

type preview_state =
  | { state: "loading" }
  | { state: "failed" }
  | { state: "invalid"; error_key: TranslationKey }
  | { state: "ready"; preview: GiftPreview };

function plan_name(code: string): string {
  return (
    PLAN_TIERS.find((tier) => tier.id === code)?.name ??
    FAMILY_PLAN_TIERS.find((tier) => tier.id === code)?.name ??
    code
  );
}

export default function GiftRedeemPage() {
  const { t } = use_i18n();
  const navigate = useNavigate();
  const params = useParams<{ code: string }>();
  const code = (params.code ?? "").trim().toUpperCase();
  const auth = use_auth_safe();
  const is_signed_in = auth?.is_authenticated ?? false;
  const is_auth_loading = auth?.is_loading ?? false;
  const [preview, set_preview] = useState<preview_state>({ state: "loading" });
  const [reload_count, set_reload_count] = useState(0);
  const [is_redeeming, set_is_redeeming] = useState(false);
  const [redeemed_plan, set_redeemed_plan] = useState<string | null>(null);
  const [redeemed_term, set_redeemed_term] = useState<number | null>(null);
  const redeeming_ref = useRef(false);
  const next_path = `/gift/${encodeURIComponent(code)}`;

  useEffect(() => {
    if (!GIFT_CODE_PATTERN.test(code)) {
      set_preview({
        state: "invalid",
        error_key: "settings.gift_error_not_found",
      });

      return;
    }

    let active = true;

    void preview_gift(code).then((response) => {
      if (!active) return;
      if (response.data) {
        set_preview({ state: "ready", preview: response.data });

        return;
      }
      if (response.code && TRANSIENT_ERROR_CODES.has(response.code)) {
        set_preview({ state: "failed" });

        return;
      }
      set_preview({
        state: "invalid",
        error_key: gift_error_key(gift_error_code(response)),
      });
    });

    return () => {
      active = false;
    };
  }, [code, reload_count]);

  const redeem = async () => {
    if (redeeming_ref.current) return;

    redeeming_ref.current = true;
    set_is_redeeming(true);

    try {
      const response = await redeem_gift(code);

      if (response.data) {
        set_redeemed_term(response.data.term_months);
        set_redeemed_plan(response.data.plan_code);

        return;
      }

      show_toast(t(gift_error_key(gift_error_code(response))), "error", 5000);
    } finally {
      redeeming_ref.current = false;
      set_is_redeeming(false);
    }
  };

  const ready = preview.state === "ready" ? preview.preview : null;
  const is_ready_to_redeem = ready?.status === "ready";
  const status_error_key: TranslationKey | null =
    ready && ready.status === "redeemed"
      ? "settings.gift_error_already_redeemed"
      : ready && ready.status === "void"
        ? "settings.gift_error_void"
        : null;

  return (
    <ScrollablePage class_name="bg-surf-primary" inner_class_name="px-4 py-8">
      <div className="w-full max-w-sm text-center">
        <GiftIcon
          aria-hidden="true"
          className="mx-auto h-10 w-10 text-txt-secondary"
        />

        {preview.state === "loading" && (
          <div className="mt-6 flex justify-center">
            <Spinner />
          </div>
        )}

        {preview.state === "failed" && (
          <div className="mt-6">
            <LoadFailedNotice
              on_retry={() => {
                set_preview({ state: "loading" });
                set_reload_count((value) => value + 1);
              }}
            />
          </div>
        )}

        {preview.state === "invalid" && (
          <>
            <h1 className="mt-4 text-[20px] font-semibold text-txt-primary">
              {t("settings.gift_redeem_unavailable_title")}
            </h1>
            <p className="mt-2 text-[13px] leading-relaxed text-txt-secondary">
              {t(preview.error_key)}
            </p>
          </>
        )}

        {ready && redeemed_plan && (
          <>
            <h1 className="mt-4 text-[20px] font-semibold text-txt-primary">
              {t("settings.gift_redeemed_title", {
                plan: plan_name(redeemed_plan),
              })}
            </h1>
            <p className="mt-2 text-[13px] leading-relaxed text-txt-secondary">
              {t("settings.gift_redeemed_body", {
                term: t(
                  gift_term_label_key(
                    gift_term_or_default(redeemed_term ?? ready.term_months),
                  ),
                ),
              })}
            </p>
            <Button
              className="mt-6 w-full !h-11"
              variant="depth"
              onClick={() => navigate("/", { replace: true })}
            >
              {t("settings.gift_open_mail")}
            </Button>
          </>
        )}

        {ready && !redeemed_plan && (
          <>
            <h1 className="mt-4 text-[20px] font-semibold text-txt-primary">
              {t("settings.gift_redeem_title", {
                plan: plan_name(ready.plan_code),
              })}
            </h1>
            <p className="mt-2 text-[13px] leading-relaxed text-txt-secondary">
              {status_error_key
                ? t(status_error_key)
                : t("settings.gift_redeem_body", {
                    plan: plan_name(ready.plan_code),
                    term: t(
                      gift_term_label_key(
                        gift_term_or_default(ready.term_months),
                      ),
                    ),
                  })}
            </p>

            {is_ready_to_redeem && is_auth_loading && (
              <div className="mt-6 flex justify-center">
                <Spinner />
              </div>
            )}

            {is_ready_to_redeem && !is_auth_loading && is_signed_in && (
              <>
                <Button
                  className="mt-6 w-full !h-11 !text-[15px] !font-semibold"
                  disabled={is_redeeming}
                  is_loading={is_redeeming}
                  variant="depth"
                  onClick={() => void redeem()}
                >
                  {t("settings.gift_redeem_cta")}
                </Button>
                <p className="mt-3 text-[12px] leading-relaxed text-txt-tertiary">
                  {t("settings.gift_redeem_fine_print")}
                </p>
              </>
            )}

            {is_ready_to_redeem && !is_auth_loading && !is_signed_in && (
              <div className="mt-6 flex flex-col gap-2">
                <Link
                  className="aster_btn aster_btn_depth aster_btn_lg w-full justify-center"
                  to={`/register?next=${encodeURIComponent(next_path)}`}
                >
                  {t("settings.gift_create_account")}
                </Link>
                <Link
                  className="aster_btn aster_btn_secondary aster_btn_lg w-full justify-center"
                  to={`/sign-in?next=${encodeURIComponent(next_path)}`}
                >
                  {t("settings.gift_sign_in")}
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </ScrollablePage>
  );
}
