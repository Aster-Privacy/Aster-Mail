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
import { ArrowLeftIcon, LinkIcon, GiftIcon } from "@heroicons/react/24/solid";

import { IslandRow, IslandSection } from "@aster/ui";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { show_toast } from "@/components/toast/simple_toast";
import { HolidayOfferHero } from "@/components/upgrade/holiday_offer_hero";
import {
  GiftPlanFeatures,
  GiftPlanPicker,
  gift_campaign_plan_codes,
  gift_offer_end_date,
  gift_plan_tier,
  gift_price_labels,
  use_gift_selection,
} from "@/components/upgrade/gift_plan_picker";
import { use_i18n } from "@/lib/i18n/context";
import { copy_text_or_throw } from "@/utils/copy_text";
import { public_web_url } from "@/lib/public_origin";
import { format_date } from "@/services/api/billing";
import { type GiftSummary, list_gifts } from "@/services/api/gifts";
import {
  GIFT_TERM_MONTHS,
  forget_known_gift_ids,
  gift_term_label_key,
  gift_term_or_default,
  open_gift_checkout,
  read_known_gift_ids,
} from "@/lib/gift_checkout";
import { use_special_offer_status } from "@/stores/special_offer_status";

const PENDING_GIFT_RETRIES = 12;
const PENDING_GIFT_RETRY_MS = 2500;

function has_new_gift(
  gifts: GiftSummary[],
  known_ids: string[] | null,
): boolean {
  if (!known_ids) return gifts.length > 0;

  return gifts.some((gift) => !known_ids.includes(gift.id));
}

type load_state =
  | { state: "loading" }
  | { state: "failed" }
  | { state: "ready"; gifts: GiftSummary[] };

function GiftRow({ gift }: { gift: GiftSummary }) {
  const { t } = use_i18n();
  const tier = gift_plan_tier(gift.plan_code);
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
    <IslandRow
      description={`${t(status_key)}, ${format_date(
        gift.redeemed_at ?? gift.created_at,
      )}`}
      label={t("settings.gift_row_title", {
        plan: tier?.name ?? gift.plan_code,
        term: t(gift_term_label_key(gift_term_or_default(gift.term_months))),
      })}
      trailing={
        gift.status === "ready" ? (
          <button
            className="aster_btn aster_btn_secondary aster_btn_sm inline-flex items-center gap-1.5"
            type="button"
            onClick={() => void copy_link()}
          >
            <LinkIcon aria-hidden="true" className="h-4 w-4" />
            {t("settings.gift_copy_link")}
          </button>
        ) : undefined
      }
    />
  );
}

function BuyGift() {
  const { t } = use_i18n();
  const { status } = use_special_offer_status();
  const [is_starting, set_is_starting] = useState(false);
  const starting_ref = useRef(false);
  const percent_off = status?.gift_percent_off ?? 0;
  const plan_codes = gift_campaign_plan_codes(status);
  const { term, set_term, selected, select } = use_gift_selection(plan_codes);
  const ends_on = gift_offer_end_date(status);

  if (plan_codes.length === 0) {
    return (
      <section>
        <h1 className="text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-txt-primary">
          {t("settings.gift_page_title")}
        </h1>
        <p className="mt-2 text-[14px] text-txt-secondary">
          {t("settings.gift_buy_unavailable")}
        </p>
      </section>
    );
  }

  const term_label = t(gift_term_label_key(term));
  const selected_tier = selected ? gift_plan_tier(selected) : undefined;
  const selected_labels = selected
    ? gift_price_labels(selected, term, percent_off)
    : null;

  const buy = async () => {
    if (starting_ref.current || !selected) return;

    starting_ref.current = true;
    set_is_starting(true);

    try {
      const outcome = await open_gift_checkout(selected, term);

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
    <section aria-labelledby="gift_page_headline">
      <HolidayOfferHero
        is_gift
        class_name="gift_page_banner"
        duration_months={GIFT_TERM_MONTHS}
        ends_on={ends_on}
        percent_off={percent_off}
        show_snow={false}
      />
      <div className="mt-8 max-w-2xl">
        <h1
          className="text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-txt-primary sm:text-[36px]"
          id="gift_page_headline"
        >
          {t("settings.gift_modal_title")}
        </h1>
        <p className="mt-3 text-[16px] leading-[1.6] text-txt-secondary">
          {t("settings.gift_page_lead")}
        </p>
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-10">
        <div className="min-w-0">
          <GiftPlanPicker
            id_prefix="gift_page"
            on_select={select}
            on_term_change={set_term}
            percent_off={percent_off}
            plan_codes={plan_codes}
            selected={selected}
            term={term}
          />
          <Button
            className="mt-5 w-full !h-11 !text-[15px] !font-semibold"
            disabled={is_starting || !selected}
            is_loading={is_starting}
            variant="depth"
            onClick={() => void buy()}
          >
            <GiftIcon aria-hidden="true" className="h-[18px] w-[18px]" />
            {t("settings.gift_cta_full", {
              plan: selected_tier?.name ?? selected ?? "",
              term: term_label,
              price: selected_labels?.offer ?? "",
            })}
          </Button>
          <p className="mt-2 text-center text-[12px] leading-relaxed text-txt-tertiary">
            {t("settings.gift_how_it_works")}
          </p>
        </div>
        {selected && (
          <div className="min-w-0">
            <GiftPlanFeatures code={selected} />
          </div>
        )}
      </div>
    </section>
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
  const [is_awaiting_new_gift, set_is_awaiting_new_gift] = useState(
    () => !!session_id,
  );
  const [known_gift_ids] = useState(() =>
    session_id ? read_known_gift_ids() : null,
  );

  const fetch_gifts = useCallback(async () => {
    const response = await list_gifts();

    return response.data ?? null;
  }, []);

  useEffect(() => {
    if (handled_return_ref.current) return;
    if (!session_id && !was_cancelled) return;

    handled_return_ref.current = true;
    if (session_id) set_is_awaiting_new_gift(true);
    forget_known_gift_ids();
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
    const expect_new = is_awaiting_new_gift;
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
      if (
        expect_new &&
        !has_new_gift(gifts, known_gift_ids) &&
        attempts < PENDING_GIFT_RETRIES
      ) {
        timer = setTimeout(() => void run(), PENDING_GIFT_RETRY_MS);
      }
    };

    void run();

    return () => {
      active = false;
      if (timer) clearTimeout(timer);
    };
  }, [fetch_gifts, reload_count, is_awaiting_new_gift, known_gift_ids]);

  const show_pending =
    load.state === "ready" &&
    is_awaiting_new_gift &&
    !has_new_gift(load.gifts, known_gift_ids);

  return (
    <div className="fixed inset-0 overflow-y-auto bg-surf-primary">
      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <Link
          className="inline-flex items-center gap-1.5 text-[13px] text-txt-secondary hover:text-txt-primary"
          to="/"
        >
          <ArrowLeftIcon
            aria-hidden="true"
            className="h-4 w-4 rtl:-scale-x-100"
          />
          {t("settings.gift_back_to_mail")}
        </Link>
        <div className="mt-6">
          <BuyGift />
        </div>

        {load.state === "failed" && (
          <section className="mt-10">
            <LoadFailedNotice
              on_retry={() => {
                set_load({ state: "loading" });
                set_reload_count((value) => value + 1);
              }}
            />
          </section>
        )}
        {load.state === "loading" && is_awaiting_new_gift && (
          <div className="mt-10 flex justify-center">
            <Spinner />
          </div>
        )}
        {load.state === "ready" &&
          (load.gifts.length > 0 || is_awaiting_new_gift) && (
            <IslandSection
              className="mt-12"
              description={t("settings.gift_page_body")}
              divided
              title={t("settings.gift_history_title")}
            >
              {show_pending && <IslandRow label={t("settings.gift_pending")} />}
              {load.gifts.map((gift) => (
                <GiftRow key={gift.id} gift={gift} />
              ))}
            </IslandSection>
          )}
      </div>
    </div>
  );
}
