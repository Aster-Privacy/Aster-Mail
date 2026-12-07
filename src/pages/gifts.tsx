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
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeftIcon, GiftIcon, LinkIcon } from "@heroicons/react/24/outline";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { show_toast } from "@/components/toast/simple_toast";
import {
  FAMILY_PLAN_TIERS,
  PLAN_TIERS,
} from "@/components/settings/billing/billing_constants";
import { use_i18n } from "@/lib/i18n/context";
import { copy_text_or_throw } from "@/utils/copy_text";
import { public_web_url } from "@/lib/public_origin";
import { format_price, format_date } from "@/services/api/billing";
import { type GiftSummary, list_gifts } from "@/services/api/gifts";
import {
  GIFT_TERM_MONTHS,
  gift_price_cents,
  open_gift_checkout,
} from "@/lib/gift_checkout";
import { SPECIAL_OFFER_BILLED_CURRENCY } from "@/lib/special_offer";
import { use_special_offer_status } from "@/stores/special_offer_status";

const GIFT_PLAN_ORDER = ["star", "nova", "supernova", "duo", "family"];
const PENDING_GIFT_RETRIES = 4;
const PENDING_GIFT_RETRY_MS = 2500;

function plan_tier(code: string) {
  return (
    PLAN_TIERS.find((tier) => tier.id === code) ??
    FAMILY_PLAN_TIERS.find((tier) => tier.id === code)
  );
}

type load_state =
  | { state: "loading" }
  | { state: "failed" }
  | { state: "ready"; gifts: GiftSummary[] };

function GiftRow({ gift }: { gift: GiftSummary }) {
  const { t } = use_i18n();
  const tier = plan_tier(gift.plan_code);
  const status_key =
    gift.status === "ready"
      ? "settings.gift_status_ready"
      : gift.status === "redeemed"
        ? "settings.gift_status_redeemed"
        : "settings.gift_status_void";

  const copy_link = async () => {
    try {
      await copy_text_or_throw(public_web_url(gift.link));
      show_toast(t("settings.gift_link_copied"), "success");
    } catch {
      show_toast(t("common.failed_to_copy"), "error");
    }
  };

  return (
    <li className="flex items-center gap-3 py-3">
      <GiftIcon
        aria-hidden="true"
        className="h-5 w-5 shrink-0 text-txt-tertiary"
      />
      <div className="min-w-0 flex-1">
        <p className="text-[14px] font-semibold text-txt-primary">
          {t("settings.gift_row_title", {
            plan: tier?.name ?? gift.plan_code,
            months: String(GIFT_TERM_MONTHS),
          })}
        </p>
        <p className="text-[12px] text-txt-tertiary">
          {t(status_key)}
          {" · "}
          {format_date(gift.redeemed_at ?? gift.created_at)}
        </p>
      </div>
      {gift.status === "ready" && (
        <button
          className="aster_btn aster_btn_secondary aster_btn_sm inline-flex items-center gap-1.5"
          type="button"
          onClick={() => void copy_link()}
        >
          <LinkIcon aria-hidden="true" className="h-4 w-4" />
          {t("settings.gift_copy_link")}
        </button>
      )}
    </li>
  );
}

function BuyGift() {
  const { t } = use_i18n();
  const { status } = use_special_offer_status();
  const [choice, set_choice] = useState<string | null>(null);
  const [is_starting, set_is_starting] = useState(false);
  const starting_ref = useRef(false);
  const percent_off = status?.gift_percent_off ?? 0;
  const plan_codes =
    status?.gifts_enabled && percent_off > 0
      ? GIFT_PLAN_ORDER.filter((code) =>
          (status.gift_plan_codes ?? []).includes(code),
        )
      : [];

  if (plan_codes.length === 0) {
    return (
      <p className="text-[13px] text-txt-secondary">
        {t("settings.gift_buy_unavailable")}
      </p>
    );
  }

  const selected =
    choice && plan_codes.includes(choice) ? choice : plan_codes[0];
  const selected_tier = plan_tier(selected);
  const price_for = (code: string) => {
    const tier = plan_tier(code);

    return tier
      ? format_price(
          gift_price_cents(tier.yearly_cents, percent_off),
          SPECIAL_OFFER_BILLED_CURRENCY,
        )
      : "";
  };

  const buy = async () => {
    if (starting_ref.current) return;

    starting_ref.current = true;
    set_is_starting(true);

    try {
      const outcome = await open_gift_checkout(selected);

      if (!outcome.ok) {
        show_toast(
          t(outcome.error_key ?? "settings.gift_error_generic"),
          "error",
          4000,
        );
      }
    } finally {
      starting_ref.current = false;
      set_is_starting(false);
    }
  };

  return (
    <div>
      <p className="text-[13px] leading-relaxed text-txt-secondary">
        {t("settings.holiday_gift_body", { percent: String(percent_off) })}
      </p>
      <p
        className="mt-5 text-[13px] font-medium text-txt-secondary"
        id="gift_page_plan_label"
      >
        {t("settings.holiday_gift_choose_plan")}
      </p>
      <div
        aria-labelledby="gift_page_plan_label"
        className="special_offer_plans mt-2"
        role="radiogroup"
      >
        {plan_codes.map((code) => {
          const tier = plan_tier(code);

          return (
            <label
              key={code}
              className="special_offer_plan"
              data-selected={code === selected || undefined}
            >
              <input
                checked={code === selected}
                className="sr-only"
                name="gift_page_plan"
                type="radio"
                value={code}
                onChange={() => set_choice(code)}
              />
              <span aria-hidden="true" className="special_offer_radio" />
              <span className="min-w-0 flex-1 text-[14px] font-semibold text-txt-primary">
                {tier?.name ?? code}
              </span>
              {tier && (
                <span className="flex shrink-0 items-baseline gap-2">
                  <span className="text-[12px] text-txt-tertiary line-through">
                    {format_price(
                      tier.yearly_cents,
                      SPECIAL_OFFER_BILLED_CURRENCY,
                    )}
                  </span>
                  <span className="text-[14px] font-semibold text-txt-primary">
                    {price_for(code)}
                  </span>
                  <span className="text-[12px] font-medium text-txt-tertiary">
                    {t("settings.holiday_gift_for_one_year")}
                  </span>
                </span>
              )}
            </label>
          );
        })}
      </div>
      <Button
        className="mt-4 w-full !h-11 !text-[15px] !font-semibold"
        disabled={is_starting}
        is_loading={is_starting}
        variant="depth"
        onClick={() => void buy()}
      >
        <GiftIcon aria-hidden="true" className="h-[18px] w-[18px]" />
        {t("settings.holiday_gift_cta", {
          plan: selected_tier?.name ?? selected,
          price: price_for(selected),
        })}
      </Button>
      <p className="mt-3 text-center text-[12px] leading-relaxed text-txt-tertiary">
        {t("settings.holiday_gift_fine_print", {
          months: String(GIFT_TERM_MONTHS),
        })}
      </p>
    </div>
  );
}

export default function GiftsPage() {
  const { t } = use_i18n();
  const navigate = useNavigate();
  const [search_params] = useSearchParams();
  const [load, set_load] = useState<load_state>({ state: "loading" });
  const [reload_count, set_reload_count] = useState(0);
  const session_id = search_params.get("session_id");
  const was_cancelled = search_params.get("gift") === "cancelled";
  const handled_return_ref = useRef(false);

  const fetch_gifts = useCallback(async () => {
    const response = await list_gifts();

    return response.data ?? null;
  }, []);

  useEffect(() => {
    if (handled_return_ref.current) return;
    if (!session_id && !was_cancelled) return;

    handled_return_ref.current = true;
    show_toast(
      t(
        session_id
          ? "settings.gift_purchase_received"
          : "settings.gift_purchase_cancelled",
      ),
      session_id ? "success" : "info",
      4000,
    );
    navigate("/gifts", { replace: true });
  }, [session_id, was_cancelled, navigate, t]);

  useEffect(() => {
    let active = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const expect_new = !!session_id;
    let attempts = 0;

    const run = async () => {
      const gifts = await fetch_gifts();

      if (!active) return;
      if (!gifts) {
        set_load({ state: "failed" });

        return;
      }

      set_load({ state: "ready", gifts });
      attempts += 1;
      if (expect_new && gifts.length === 0 && attempts < PENDING_GIFT_RETRIES) {
        timer = setTimeout(() => void run(), PENDING_GIFT_RETRY_MS);
      }
    };

    void run();

    return () => {
      active = false;
      if (timer) clearTimeout(timer);
    };
  }, [fetch_gifts, reload_count, session_id]);

  return (
    <div className="fixed inset-0 overflow-y-auto bg-surf-primary">
      <div className="mx-auto w-full max-w-lg px-4 py-8">
        <Link
          className="inline-flex items-center gap-1.5 text-[13px] text-txt-secondary hover:text-txt-primary"
          to="/"
        >
          <ArrowLeftIcon aria-hidden="true" className="h-4 w-4" />
          {t("settings.gift_back_to_mail")}
        </Link>
        <h1 className="mt-4 text-[22px] font-semibold tracking-[-0.015em] text-txt-primary">
          {t("settings.gift_page_title")}
        </h1>
        <p className="mt-2 text-[13px] leading-relaxed text-txt-secondary">
          {t("settings.gift_page_body")}
        </p>

        <section className="mt-6">
          {load.state === "loading" && (
            <div className="flex justify-center py-6">
              <Spinner />
            </div>
          )}
          {load.state === "failed" && (
            <LoadFailedNotice
              on_retry={() => {
                set_load({ state: "loading" });
                set_reload_count((value) => value + 1);
              }}
            />
          )}
          {load.state === "ready" &&
            (load.gifts.length === 0 ? (
              <p className="text-[13px] text-txt-tertiary">
                {session_id
                  ? t("settings.gift_pending")
                  : t("settings.gift_list_empty")}
              </p>
            ) : (
              <ul className="divide-y divide-edge-secondary">
                {load.gifts.map((gift) => (
                  <GiftRow key={gift.id} gift={gift} />
                ))}
              </ul>
            ))}
        </section>

        <section className="mt-8 border-t border-edge-secondary pt-6">
          <h2 className="text-[15px] font-semibold text-txt-primary">
            {t("settings.gift_buy_title")}
          </h2>
          <div className="mt-2">
            <BuyGift />
          </div>
        </section>
      </div>
    </div>
  );
}
