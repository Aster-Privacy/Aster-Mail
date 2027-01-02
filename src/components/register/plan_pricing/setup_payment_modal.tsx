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
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CheckIcon } from "@heroicons/react/20/solid";
import {
  ShieldCheckIcon,
  SparklesIcon,
  TagIcon,
} from "@heroicons/react/24/solid";
import { Button } from "@aster/ui";

import {
  CardBrandMarks,
  CoinStack,
  SecurityMarks,
} from "@/components/settings/billing/payment_brand_marks";
import {
  PlanHighlights,
  plan_rows_for,
} from "@/components/register/plan_pricing/plan_highlights";
import {
  choice_group,
  choice_mark,
  choice_row,
  plan_title,
} from "@/components/register/plan_pricing/checkout_parts";
import { PlanFeaturesModal } from "@/components/settings/billing/plan_features_modal";
import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalBody,
} from "@/components/ui/modal";
import { ButtonSpinner } from "@/components/ui/spinner";
import { use_i18n } from "@/lib/i18n/context";
import { is_onion_host } from "@/lib/onion_host";
import { format_price } from "@/services/api/billing";
import { convert_cents } from "@/components/settings/billing/billing_constants";
import {
  SPECIAL_OFFER_DURATION_MONTHS,
  special_offer_term_months,
  type SpecialOfferPlanPricing,
} from "@/lib/special_offer";

import "@/components/register/register.css";

export interface plan_term_option {
  id: string;
  label: string;
  per_month_cents: number;
  total_cents: number;
  save_cents: number;
  crypto_only?: boolean;
}

type pay_method = "card" | "crypto";

export interface plan_choice_option {
  id: string;
  name: string;
  price_label: string;
  note?: string;
  is_recommended?: boolean;
}

export interface plan_feature_line {
  label: ReactNode;
  on?: boolean;
}

interface setup_payment_modal_props {
  open: boolean;
  plan_name: string;
  term_options?: plan_term_option[];
  selected_term?: string;
  on_select_term?: (id: string) => void;
  plan_choices?: plan_choice_option[];
  selected_plan_id?: string;
  on_select_plan?: (id: string) => void;
  features?: plan_feature_line[];
  full_feature_lines?: plan_feature_line[];
  comparison_plan_code?: string | null;
  busy?: boolean;
  credit_balance_cents?: number;
  credits_apply_to_card?: boolean;
  discount_percent_off?: number;
  discount_duration_months?: number;
  applied_discount_percent?: number | null;
  special_offer?: SpecialOfferPlanPricing;
  card_currency?: string;
  promo_slot?: ReactNode;
  on_close: () => void;
  on_choose_card: (term_id?: string) => void;
  on_choose_crypto: (term_id?: string) => void;
}

function section_heading(text: string) {
  return (
    <p className="mb-2 px-1 text-[13px] font-semibold text-txt-primary">
      {text}
    </p>
  );
}

export function SetupPaymentModal({
  open,
  plan_name,
  term_options,
  selected_term,
  on_select_term,
  plan_choices,
  selected_plan_id,
  on_select_plan,
  features,
  full_feature_lines,
  comparison_plan_code,
  busy = false,
  credit_balance_cents,
  credits_apply_to_card = true,
  discount_percent_off,
  discount_duration_months,
  applied_discount_percent,
  special_offer,
  card_currency,
  promo_slot,
  on_close,
  on_choose_card,
  on_choose_crypto,
}: setup_payment_modal_props) {
  const { t } = use_i18n();
  const [active_term, set_active_term] = useState(selected_term);
  const [method, set_method] = useState<pay_method>("card");
  const [features_open, set_features_open] = useState(false);
  const has_plan_features = !!features && features.length > 0;
  const was_open_ref = useRef(false);

  useEffect(() => {
    if (open && !was_open_ref.current) {
      was_open_ref.current = true;
      set_active_term(selected_term);
      set_method("card");
      set_features_open(false);
    }

    if (!open) {
      was_open_ref.current = false;
      set_features_open(false);
    }
  }, [open, selected_term, selected_plan_id]);

  const term_id = active_term ?? selected_term;
  const active_option = term_options?.find((option) => option.id === term_id);
  const on_onion = is_onion_host();
  const card_unavailable = !!active_option?.crypto_only || on_onion;
  const effective_method: pay_method = card_unavailable ? "crypto" : method;
  const active_choice = plan_choices?.find(
    (choice) => choice.id === selected_plan_id,
  );
  const summary_name = active_choice?.name ?? plan_name;
  const credit_amount =
    credits_apply_to_card && credit_balance_cents && credit_balance_cents > 0
      ? format_price(credit_balance_cents)
      : null;
  const discount_note =
    discount_percent_off &&
    discount_percent_off > 0 &&
    discount_duration_months &&
    discount_duration_months > 0
      ? t(
          discount_duration_months === 1
            ? "settings.first_addon_discount_applied_singular"
            : "settings.first_addon_discount_applied",
          {
            percent: String(discount_percent_off),
            months: String(discount_duration_months),
          },
        )
      : null;
  const method_currency = (entry_method: pay_method) =>
    entry_method === "card" && card_currency ? card_currency : undefined;
  const to_method_cents = (entry_method: pay_method, cents: number) => {
    const currency = method_currency(entry_method);

    return currency ? convert_cents(cents, currency) : cents;
  };
  const format_for = (entry_method: pay_method, cents: number) =>
    format_price(cents, method_currency(entry_method));
  const option_offer_quote = (
    entry_method: pay_method,
    option: plan_term_option | undefined,
  ) => {
    if (!special_offer || !option) return null;

    const term_months = special_offer_term_months(option.id);

    if (!term_months) return null;

    const list_total_cents = to_method_cents(entry_method, option.total_cents);
    const offer_total_cents = special_offer.discounted_total_cents(
      entry_method,
      option.id,
      list_total_cents,
    );

    if (offer_total_cents === null || offer_total_cents >= list_total_cents) {
      return null;
    }

    return {
      list_per_month_cents: to_method_cents(
        entry_method,
        option.per_month_cents,
      ),
      offer_total_cents,
      offer_per_month_cents: Math.round(offer_total_cents / term_months),
      offer_save_cents: list_total_cents - offer_total_cents,
      term_months,
    };
  };
  const offer_quote = (entry_method: pay_method) =>
    option_offer_quote(entry_method, active_option);
  const summary_quote = offer_quote(effective_method);
  const offer_switch = (() => {
    if (!special_offer || summary_quote || busy) return null;

    const method_order: pay_method[] = [
      method,
      method === "card" ? "crypto" : "card",
    ];

    for (const entry_method of method_order) {
      const option = (term_options ?? []).find(
        (candidate) =>
          !(entry_method === "card" && (candidate.crypto_only || on_onion)) &&
          !!option_offer_quote(entry_method, candidate),
      );

      if (option) return { method: entry_method, option };
    }

    return null;
  })();
  const offer_switch_label = offer_switch
    ? offer_switch.option.id !== term_id
      ? t("settings.checkout_offer_switch_term", {
          term: offer_switch.option.label,
          percent: String(special_offer?.percent_off ?? 0),
        })
      : t(
          offer_switch.method === "crypto"
            ? "settings.checkout_offer_switch_crypto"
            : "settings.checkout_offer_switch_card",
          { percent: String(special_offer?.percent_off ?? 0) },
        )
    : null;
  const apply_offer_switch = () => {
    if (!offer_switch) return;

    set_method(offer_switch.method);
    if (offer_switch.option.id !== term_id) {
      set_active_term(offer_switch.option.id);
      on_select_term?.(offer_switch.option.id);
    }
  };
  const offer_renewal_note =
    summary_quote &&
    effective_method === "card" &&
    summary_quote.term_months === 1 &&
    active_option
      ? t("settings.checkout_offer_renewal", {
          offer_price: format_for("card", summary_quote.offer_total_cents),
          months: String(SPECIAL_OFFER_DURATION_MONTHS),
          price: format_for("card", summary_quote.list_per_month_cents),
        })
      : null;
  const summary_per_month_cents =
    summary_quote?.offer_per_month_cents ??
    to_method_cents(effective_method, active_option?.per_month_cents ?? 0);
  const summary_list_total_cents = to_method_cents(
    effective_method,
    active_option?.total_cents ?? 0,
  );
  const applied_discount_cents =
    !summary_quote && applied_discount_percent && applied_discount_percent > 0
      ? Math.min(
          summary_list_total_cents,
          Math.round(
            (summary_list_total_cents * applied_discount_percent) / 100,
          ),
        )
      : 0;
  const summary_saved_cents =
    summary_quote?.offer_save_cents ?? applied_discount_cents;
  const highlight_rows = plan_rows_for(
    comparison_plan_code ?? selected_plan_id,
  );
  const summary_total_cents =
    summary_quote?.offer_total_cents ??
    summary_list_total_cents - applied_discount_cents;
  const card_charged_in_usd =
    effective_method === "card" &&
    !!card_currency &&
    card_currency.toLowerCase() !== "usd";
  const amount_due = active_option
    ? format_for(effective_method, summary_total_cents)
    : null;
  const save_badge = special_offer ? (
    <span className="flex-shrink-0 text-[12px] font-semibold text-[var(--accent-text)]">
      {t("settings.special_offer_save_badge", {
        percent: String(special_offer.percent_off),
      })}
    </span>
  ) : null;
  const original_per_month = (
    entry_method: pay_method,
    list_per_month_cents: number,
    tone_class: string,
  ) => {
    const label = t("settings.checkout_term_per_month", {
      amount: format_for(entry_method, list_per_month_cents),
    });

    return (
      <>
        <span className="sr-only">
          {t("settings.special_offer_original_price", { price: label })}
        </span>
        <span aria-hidden="true" className={`line-through ${tone_class}`}>
          {label}
        </span>
      </>
    );
  };

  const methods: {
    id: pay_method;
    label: string;
    note: string;
    disabled: boolean;
  }[] = [
    {
      id: "card",
      label: t("settings.checkout_method_card"),
      note: t("settings.checkout_method_card_note"),
      disabled: card_unavailable,
    },
    {
      id: "crypto",
      label: t("settings.checkout_method_crypto"),
      note: t("settings.crypto_no_renew_notice"),
      disabled: false,
    },
  ];

  const request_close = () => {
    if (busy) return;

    on_close();
  };

  const handle_continue = () => {
    if (effective_method === "crypto") {
      on_choose_crypto(term_id);

      return;
    }
    on_choose_card(term_id);
  };

  return (
    <Modal
      show_close_button
      close_on_escape={false}
      close_on_overlay={false}
      is_open={open}
      on_close={request_close}
      size="2xl"
    >
      <ModalHeader>
        <ModalTitle>{t("settings.checkout_review_title")}</ModalTitle>
      </ModalHeader>
      <ModalBody className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-6">
          {plan_choices && plan_choices.length > 1 && (
            <div>
              {section_heading(t("settings.change_plan"))}
              <div className={choice_group} role="radiogroup">
                {plan_choices.map((choice) => {
                  const active = choice.id === selected_plan_id;

                  return (
                    <button
                      key={choice.id}
                      aria-checked={active}
                      className={`${choice_row} items-center`}
                      disabled={busy}
                      role="radio"
                      type="button"
                      onClick={() => on_select_plan?.(choice.id)}
                    >
                      {choice_mark(active)}
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[14px] font-medium text-txt-primary">
                          {choice.name}
                        </span>
                        {choice.note && (
                          <span className="mt-0.5 block text-[12px] text-txt-muted">
                            {choice.note}
                          </span>
                        )}
                      </span>
                      <span className="flex-shrink-0 text-[14px] font-semibold text-txt-primary">
                        {choice.price_label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {term_options && term_options.length > 1 && (
            <div>
              {section_heading(t("settings.checkout_term_title"))}
              <div className={choice_group} role="radiogroup">
                {term_options.map((option) => {
                  const active = option.id === term_id;
                  const term_quote = option_offer_quote(
                    effective_method,
                    option,
                  );
                  const save_cents =
                    term_quote?.offer_save_cents ?? option.save_cents;

                  return (
                    <button
                      key={option.id}
                      aria-checked={active}
                      className={`${choice_row} items-center`}
                      disabled={busy}
                      role="radio"
                      type="button"
                      onClick={() => {
                        set_active_term(option.id);
                        on_select_term?.(option.id);
                      }}
                    >
                      {choice_mark(active)}
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2 text-[14px] font-medium text-txt-primary">
                          <span>{option.label}</span>
                          {term_quote && save_badge}
                        </span>
                        {save_cents > 0 && (
                          <span className="mt-0.5 block text-[12px] font-medium text-[var(--accent-text)]">
                            {t("settings.checkout_term_save", {
                              amount: term_quote
                                ? format_for(effective_method, save_cents)
                                : format_price(save_cents),
                            })}
                          </span>
                        )}
                      </span>
                      {term_quote ? (
                        <span
                          className="flex-shrink-0 text-end"
                          data-special-offer-term={option.id}
                        >
                          <span className="block text-[12px]">
                            {original_per_month(
                              effective_method,
                              term_quote.list_per_month_cents,
                              "text-txt-muted",
                            )}
                          </span>
                          <span className="block text-[14px] font-semibold text-txt-primary">
                            {t("settings.checkout_term_per_month", {
                              amount: format_for(
                                effective_method,
                                term_quote.offer_per_month_cents,
                              ),
                            })}
                          </span>
                          <span className="block text-[12px] text-txt-muted">
                            {t("settings.checkout_term_total", {
                              amount: format_for(
                                effective_method,
                                term_quote.offer_total_cents,
                              ),
                            })}
                          </span>
                        </span>
                      ) : (
                        <span className="flex-shrink-0 text-end">
                          <span className="block text-[14px] font-semibold text-txt-primary">
                            {t("settings.checkout_term_per_month", {
                              amount: format_price(option.per_month_cents),
                            })}
                          </span>
                          {option.total_cents !== option.per_month_cents && (
                            <span className="mt-0.5 block text-[12px] text-txt-muted">
                              {t("settings.checkout_term_total", {
                                amount: format_price(option.total_cents),
                              })}
                            </span>
                          )}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div>
            {section_heading(t("settings.payment_details"))}
            <div className={choice_group} role="radiogroup">
              {methods.map((entry) => {
                const active = entry.id === effective_method;
                const quote = offer_quote(entry.id);

                return (
                  <button
                    key={entry.id}
                    aria-checked={active}
                    className={`${choice_row} items-start`}
                    disabled={busy || entry.disabled}
                    role="radio"
                    type="button"
                    onClick={() => set_method(entry.id)}
                  >
                    {choice_mark(active)}
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-medium leading-5 text-txt-primary">
                        {entry.label}
                      </span>
                      <span className="mt-0.5 block text-[12px] leading-snug text-txt-muted">
                        {entry.note}
                      </span>
                      {entry.id === "card" ? (
                        <CardBrandMarks class_name="mt-2.5" />
                      ) : (
                        <CoinStack class_name="mt-2.5" />
                      )}
                      {entry.id === "card" && discount_note && (
                        <span className="text-txt-secondary mt-2 flex items-start gap-1.5 text-[12px] leading-snug">
                          <TagIcon className="mt-px h-3.5 w-3.5 flex-shrink-0" />
                          <span>{discount_note}</span>
                        </span>
                      )}
                      {entry.id === "card" &&
                        credit_amount &&
                        !offer_quote("card") && (
                          <span className="text-txt-secondary mt-2 flex items-start gap-1.5 text-[12px] leading-snug">
                            <SparklesIcon className="mt-px h-3.5 w-3.5 flex-shrink-0" />
                            <span>
                              {t("settings.credits_will_be_applied", {
                                amount: credit_amount,
                              })}
                            </span>
                          </span>
                        )}
                    </span>
                    {quote && (
                      <span
                        className="flex flex-shrink-0 flex-col items-end gap-1 text-end"
                        data-special-offer-price={entry.id}
                      >
                        <span className="text-[12px] leading-none">
                          {original_per_month(
                            entry.id,
                            quote.list_per_month_cents,
                            "text-txt-muted",
                          )}
                        </span>
                        <span className="text-[14px] font-semibold leading-tight text-txt-primary">
                          {t("settings.checkout_term_per_month", {
                            amount: format_for(
                              entry.id,
                              quote.offer_per_month_cents,
                            ),
                          })}
                        </span>
                        {save_badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {card_unavailable && (
              <p className="mt-2 px-1 text-[12px] leading-relaxed text-txt-muted">
                {on_onion
                  ? t("settings.billing_onion_card_notice")
                  : t("settings.checkout_card_term_unavailable")}
              </p>
            )}
          </div>

          {promo_slot && <div data-checkout-promo>{promo_slot}</div>}
        </div>

        <aside className="min-w-0">
          <div className="rounded-[var(--aster-radius-control)] bg-[var(--aster-field-bg)] p-5">
            {plan_title(summary_name)}

            {active_option && (
              <>
                <div className="mt-3 space-y-2 text-[13px] text-txt-secondary">
                  <div className="flex items-center justify-between gap-2">
                    <span>{active_option.label}</span>
                    <span
                      className="flex flex-wrap items-baseline justify-end gap-x-1.5"
                      data-special-offer-summary={
                        summary_quote ? effective_method : undefined
                      }
                    >
                      {summary_quote &&
                        original_per_month(
                          effective_method,
                          summary_quote.list_per_month_cents,
                          "text-txt-muted",
                        )}
                      <span>
                        {t("settings.checkout_term_per_month", {
                          amount: format_for(
                            effective_method,
                            summary_per_month_cents,
                          ),
                        })}
                      </span>
                    </span>
                  </div>
                  {summary_saved_cents > 0 && (
                    <>
                      <div className="flex items-center justify-between gap-2">
                        <span>{t("common.subtotal")}</span>
                        <span>
                          {format_for(
                            effective_method,
                            summary_total_cents + summary_saved_cents,
                          )}
                        </span>
                      </div>
                      <div
                        className="flex items-center justify-between gap-2 font-medium text-[var(--accent-text)]"
                        data-applied-discount={
                          applied_discount_cents > 0 ? true : undefined
                        }
                      >
                        <span>
                          {t("settings.special_offer_save_badge", {
                            percent: String(
                              summary_quote
                                ? (special_offer?.percent_off ?? 0)
                                : applied_discount_percent,
                            ),
                          })}
                        </span>
                        <span>
                          -{format_for(effective_method, summary_saved_cents)}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-4 flex items-end justify-between gap-2">
                  <span className="text-[14px] font-medium text-txt-primary">
                    {t("settings.checkout_amount_due")}
                  </span>
                  <span className="text-[24px] font-semibold leading-none text-txt-primary">
                    {amount_due}
                  </span>
                </div>
                {offer_renewal_note && (
                  <p className="mt-2 text-[12px] leading-snug text-txt-muted">
                    {offer_renewal_note}
                  </p>
                )}
                {card_charged_in_usd && (
                  <p className="mt-2 text-[12px] leading-snug text-txt-muted">
                    {t("settings.crypto_charged_in_usd")}
                  </p>
                )}
              </>
            )}

            <Button
              className="mt-4 w-full"
              disabled={busy}
              size="lg"
              variant="depth"
              onClick={handle_continue}
            >
              {summary_quote
                ? t("settings.special_offer_cta", {
                    percent: String(special_offer?.percent_off ?? 0),
                  })
                : t("settings.continue_to_checkout")}
              {busy && <ButtonSpinner size="xs" />}
            </Button>

            {offer_switch_label && (
              <button
                data-special-offer-switch
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded text-[12px] font-semibold text-txt-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
                type="button"
                onClick={apply_offer_switch}
              >
                <TagIcon className="h-3.5 w-3.5 flex-shrink-0" />
                <span>{offer_switch_label}</span>
              </button>
            )}

            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[12px] leading-snug text-txt-muted">
              <span className="flex items-center gap-1.5">
                <ShieldCheckIcon
                  aria-hidden="true"
                  className="h-3.5 w-3.5 flex-shrink-0"
                />
                {t("settings.money_back_guarantee")}
              </span>
              {effective_method === "card" && (
                <SecurityMarks
                  class_name="!text-[12px]"
                  label={t("settings.stripe_secure_short")}
                />
              )}
            </div>

            {has_plan_features && (
              <div className="mt-6">
                <p className="text-[13px] font-semibold text-txt-primary">
                  {t("settings.checkout_what_you_get")}
                </p>
                {highlight_rows.length > 0 ? (
                  <PlanHighlights class_name="mt-3" rows={highlight_rows} />
                ) : (
                  <ul className="mt-3 space-y-2.5">
                    {features?.slice(0, 5).map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-[13px] leading-5 text-txt-secondary"
                      >
                        <CheckIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-txt-primary" />
                        <span>{feature.label}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <button
                  className="mx-auto mt-5 block rounded text-center text-[13px] font-medium text-[var(--accent-text)] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
                  type="button"
                  onClick={() => set_features_open(true)}
                >
                  {t("auth.plan_view_full_features")}
                </button>
              </div>
            )}

            {effective_method === "card" && (
              <p className="mt-5 text-[12px] leading-snug text-txt-muted">
                {t("settings.autorenew_notice_short")}
              </p>
            )}
          </div>
        </aside>
      </ModalBody>

      {has_plan_features && (
        <PlanFeaturesModal
          feature_lines={full_feature_lines}
          highlight_plan_code={comparison_plan_code}
          is_open={features_open}
          on_close={() => set_features_open(false)}
          plan_name={summary_name}
          z_index={80}
        />
      )}
    </Modal>
  );
}
