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
import * as React from "react";
import {
  FolderIcon,
  SparklesIcon,
  StarIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/solid";
import {
  BellAlertIcon,
  CalendarDaysIcon,
  ClockIcon,
  CpuChipIcon,
  NewspaperIcon,
  PaperClipIcon,
  ReceiptPercentIcon,
  ShieldExclamationIcon,
  StarIcon as StarSmallIcon,
  TagIcon,
  UserGroupIcon,
} from "@heroicons/react/20/solid";
import { Button } from "@aster/ui";

import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import { use_i18n } from "@/lib/i18n/context";
import {
  RULE_TEMPLATES,
  RULE_TEMPLATE_CATEGORIES,
  type RuleTemplate,
  type RuleTemplateCategory,
} from "@/components/mail_rules/rule_templates";
import { SearchField } from "@/components/ui/search_field";

const CATEGORY_ICON: Record<
  RuleTemplateCategory,
  React.ComponentType<{ className?: string }>
> = {
  organize: FolderIcon,
  cleanup: SparklesIcon,
  priority: StarIcon,
  security: ShieldCheckIcon,
};

const TEMPLATE_ICON: Record<
  string,
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  folder_auto_clean: ClockIcon,
  newsletters: NewspaperIcon,
  social: UserGroupIcon,
  promotions: TagIcon,
  calendar: CalendarDaysIcon,
  no_reply: CpuChipIcon,
  large_attachments: PaperClipIcon,
  receipts: ReceiptPercentIcon,
  vip_sender: BellAlertIcon,
  keyword_star: StarSmallIcon,
  auth_failures: ShieldExclamationIcon,
};

const CATEGORY_LABEL_KEY: Record<
  RuleTemplateCategory,
  "mail_rules.templates_category_organize"
> = {
  organize: "mail_rules.templates_category_organize",
  cleanup:
    "mail_rules.templates_category_cleanup" as "mail_rules.templates_category_organize",
  priority:
    "mail_rules.templates_category_priority" as "mail_rules.templates_category_organize",
  security:
    "mail_rules.templates_category_security" as "mail_rules.templates_category_organize",
};

interface TemplateGalleryModalProps {
  is_open: boolean;
  on_close: () => void;
  on_select: (template: RuleTemplate) => void;
}

export function TemplateGalleryModal({
  is_open,
  on_close,
  on_select,
}: TemplateGalleryModalProps) {
  const { t } = use_i18n();
  const [query, set_query] = React.useState("");

  React.useEffect(() => {
    if (is_open) set_query("");
  }, [is_open]);

  const normalized = query.trim().toLowerCase();

  const filtered = React.useMemo(() => {
    if (!normalized) return RULE_TEMPLATES;

    return RULE_TEMPLATES.filter((tpl) => {
      const name = t(tpl.name_key).toLowerCase();
      const desc = t(tpl.description_key).toLowerCase();

      return name.includes(normalized) || desc.includes(normalized);
    });
  }, [normalized, t]);

  return (
    <Modal is_open={is_open} on_close={on_close} size="2xl">
      <ModalHeader>
        <ModalTitle>{t("mail_rules.templates_title")}</ModalTitle>
        <ModalDescription>
          {t("mail_rules.templates_subtitle")}
        </ModalDescription>
      </ModalHeader>

      <ModalBody className="space-y-5">
        <SearchField
          placeholder={t("mail_rules.templates_search_placeholder")}
          value={query}
          on_value_change={set_query}
        />

        {filtered.length === 0 && (
          <div className="text-center py-8 text-sm text-txt-muted">
            {t("mail_rules.templates_empty")}
          </div>
        )}

        {RULE_TEMPLATE_CATEGORIES.map((category) => {
          const items = filtered.filter((tpl) => tpl.category === category);

          if (items.length === 0) return null;
          const CategoryIcon = CATEGORY_ICON[category];

          return (
            <div key={category}>
              <div className="flex items-center gap-1.5 mb-2 text-[12px] font-semibold text-txt-tertiary">
                <CategoryIcon className="w-3.5 h-3.5" />
                {t(CATEGORY_LABEL_KEY[category])}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {items.map((tpl) => (
                  <button
                    key={tpl.id}
                    className="group text-start rounded-[var(--aster-radius-control)] bg-[var(--aster-field-bg)] p-3 transition-colors hover:bg-[var(--aster-field-hover)] cursor-pointer"
                    type="button"
                    onClick={() => on_select(tpl)}
                  >
                    <div className="mb-0.5 flex items-center gap-2 text-[13px] font-medium text-txt-primary">
                      {(() => {
                        const TemplateIcon = TEMPLATE_ICON[tpl.id];

                        return TemplateIcon ? (
                          <TemplateIcon
                            aria-hidden
                            className="h-4 w-4 flex-shrink-0"
                          />
                        ) : null;
                      })()}
                      {t(tpl.name_key)}
                    </div>
                    <p
                      className={`text-xs text-txt-muted leading-snug ${TEMPLATE_ICON[tpl.id] ? "ps-6" : ""}`}
                    >
                      {t(tpl.description_key)}
                    </p>
                    {tpl.needs_config && (
                      <span
                        className={`inline-block mt-2 text-[10.5px] font-medium text-amber-600 dark:text-amber-400 ${TEMPLATE_ICON[tpl.id] ? "ms-6" : ""}`}
                      >
                        {t("mail_rules.templates_customize")}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </ModalBody>

      <ModalFooter>
        <Button variant="ghost" onClick={on_close}>
          {t("mail_rules.cancel")}
        </Button>
      </ModalFooter>
    </Modal>
  );
}
