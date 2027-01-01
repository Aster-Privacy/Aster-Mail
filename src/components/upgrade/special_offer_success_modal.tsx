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
import type { TranslationKey } from "@/lib/i18n/types";

import { CheckCircleIcon } from "@heroicons/react/24/solid";

import { Button } from "@/components/ui/button";
import {
  Modal,
  ModalBody,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal";
import { use_plan_features } from "@/components/settings/billing/use_plan_features";
import {
  FAMILY_PLAN_DUO_FEATURES,
  FAMILY_PLAN_FAMILY_FEATURES,
  FAMILY_PLAN_TIERS,
  PLAN_TIERS,
} from "@/components/settings/billing/billing_constants";
import { use_i18n } from "@/lib/i18n/context";

const SPECIAL_OFFER_FEATURE_KEYS: [TranslationKey, TranslationKey][] = [
  [
    "settings.special_offer_feature_aliases",
    "settings.special_offer_feature_aliases_body",
  ],
  [
    "settings.special_offer_feature_storage",
    "settings.special_offer_feature_storage_body",
  ],
  [
    "settings.special_offer_feature_domains",
    "settings.special_offer_feature_domains_body",
  ],
  [
    "settings.special_offer_feature_vanguard",
    "settings.special_offer_feature_vanguard_body",
  ],
];

export function SpecialOfferFeatureList() {
  const { t } = use_i18n();

  return (
    <ul className="special_offer_features">
      {SPECIAL_OFFER_FEATURE_KEYS.map(([title_key, body_key]) => (
        <li key={title_key} className="special_offer_feature">
          <CheckCircleIcon
            aria-hidden="true"
            className="special_offer_check h-[18px] w-[18px]"
            strokeWidth={2}
          />
          <div className="min-w-0">
            <p className="special_offer_feature_title">{t(title_key)}</p>
            <p className="special_offer_feature_body">{t(body_key)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function PlanFeatureSummary({ plan_code }: { plan_code: string }) {
  const { t } = use_i18n();
  const plan_features = use_plan_features();
  const family_features =
    plan_code === "duo"
      ? FAMILY_PLAN_DUO_FEATURES
      : plan_code === "family"
        ? FAMILY_PLAN_FAMILY_FEATURES
        : null;
  const features = (
    family_features
      ? family_features.map((feature) => ({
          label: t(feature.label_key),
          on: feature.on,
        }))
      : (plan_features[plan_code] ?? [])
  ).filter((feature) => feature.on);

  if (features.length === 0) return null;

  return (
    <ul className="special_offer_features">
      {features.slice(0, 6).map((feature) => (
        <li key={feature.label} className="special_offer_feature">
          <CheckCircleIcon
            aria-hidden="true"
            className="special_offer_check h-[18px] w-[18px]"
            strokeWidth={2}
          />
          <div className="min-w-0">
            <p className="special_offer_feature_title">{feature.label}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

interface SpecialOfferSuccessModalProps {
  is_open: boolean;
  on_close: () => void;
  plan_code?: string | null;
}

export function SpecialOfferSuccessModal({
  is_open,
  on_close,
  plan_code,
}: SpecialOfferSuccessModalProps) {
  const { t } = use_i18n();
  const purchased_tier = plan_code
    ? (PLAN_TIERS.find((tier) => tier.id === plan_code) ??
      FAMILY_PLAN_TIERS.find((tier) => tier.id === plan_code))
    : undefined;
  const show_plan_features = !!purchased_tier && purchased_tier.id !== "nova";

  return (
    <Modal
      is_open={is_open}
      on_close={on_close}
      panel_class_name="special_offer_panel"
      size="sm"
    >
      <ModalHeader>
        <ModalTitle>
          {show_plan_features && purchased_tier
            ? t("settings.special_offer_success_title_plan", {
                plan: purchased_tier.name,
              })
            : t("settings.special_offer_success_title")}
        </ModalTitle>
        <ModalDescription>
          {t("settings.special_offer_success_body")}
        </ModalDescription>
      </ModalHeader>
      <ModalBody>
        {show_plan_features && plan_code ? (
          <PlanFeatureSummary plan_code={plan_code} />
        ) : (
          <SpecialOfferFeatureList />
        )}
      </ModalBody>
      <ModalFooter>
        <Button variant="depth" onClick={on_close}>
          {t("common.done")}
        </Button>
      </ModalFooter>
    </Modal>
  );
}
