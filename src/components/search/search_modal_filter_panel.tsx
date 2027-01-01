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
import type {
  FilterState,
  SearchScope,
} from "@/components/search/search_modal_types";
import type { TranslationKey } from "@/lib/i18n/types";

import { useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagnifyingGlassIcon, PaperClipIcon } from "@heroicons/react/24/solid";
import { Checkbox, Input } from "@aster/ui";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { use_i18n } from "@/lib/i18n/context";
import { DateInput } from "@/components/ui/date_input";
import { use_should_reduce_motion } from "@/provider";
import { SEARCH_SCOPES, search_scope_label_key } from "@/utils/search_query";
import { SEARCH_WITHIN_DAYS } from "@/utils/search_filter_state";

interface SearchModalFilterPanelProps {
  standalone?: boolean;
  show_filters: boolean;
  filters: FilterState;
  set_filters: React.Dispatch<React.SetStateAction<FilterState>>;
  on_submit: () => void;
  on_create_filter?: () => void;
}

const MAX_FIELD_LEN = 200;

const WITHIN_LABEL_KEYS: Record<
  (typeof SEARCH_WITHIN_DAYS)[number],
  TranslationKey
> = {
  "": "mail.chip_any_time",
  "7": "mail.chip_last_7_days",
  "30": "mail.chip_last_30_days",
  "183": "mail.chip_last_6_months",
  "365": "mail.chip_last_year",
};

const ANY_TIME = "any";

const TRIGGER_CLASS = "search_filter_select";

const DATE_FIELD_CLASS =
  "aster_input aster_input_md h-9 w-full text-[13px] text-txt-primary";

function sanitize(value: string): string {
  return value.replace(/[\r\n\t]/g, " ").slice(0, MAX_FIELD_LEN);
}

export function SearchModalFilterPanel({
  standalone = false,
  show_filters,
  filters,
  set_filters,
  on_submit,
  on_create_filter,
}: SearchModalFilterPanelProps) {
  const { t } = use_i18n();
  const reduce_motion = use_should_reduce_motion();

  const update = <K extends keyof FilterState>(key: K, value: FilterState[K]) =>
    set_filters((prev) => ({ ...prev, [key]: value }));

  const scope_options = SEARCH_SCOPES.map((value) => ({
    value: value as SearchScope,
    label: t(search_scope_label_key(value) ?? "mail.all_mail"),
  }));

  const within_options = SEARCH_WITHIN_DAYS.map((value) => ({
    value,
    label: t(WITHIN_LABEL_KEYS[value]),
  }));

  return (
    <AnimatePresence>
      {show_filters && (
        <motion.div
          animate={{ y: 0, opacity: 1 }}
          className="min-h-0 overflow-hidden"
          exit={{ opacity: 0 }}
          initial={reduce_motion || standalone ? false : { y: 6, opacity: 0 }}
          transition={{
            duration: reduce_motion ? 0 : 0.18,
            ease: [0.2, 0, 0, 1],
          }}
        >
          <form
            className={
              standalone
                ? "flex flex-col max-h-[min(calc(100dvh-120px),640px)]"
                : "flex flex-col max-h-[min(58vh,540px)]"
            }
            onSubmit={(e) => {
              e.preventDefault();
              on_submit();
            }}
          >
            <div className="relative min-h-0 overflow-y-auto overscroll-contain px-4 pb-4 pt-1 sm:px-6 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
              <InputRow
                label={t("common.from_label")}
                on_change={(value) => update("from", value)}
                placeholder={t("mail.search_from_placeholder")}
                value={filters.from}
              />
              <InputRow
                label={t("common.to_label")}
                on_change={(value) => update("to", value)}
                placeholder={t("mail.search_to_placeholder")}
                value={filters.to}
              />

              <InputRow
                wide
                label={t("common.subject_label")}
                on_change={(value) => update("subject", value)}
                placeholder={t("mail.search_subject_placeholder")}
                value={filters.subject}
              />
              <InputRow
                label={t("mail.search_has_words")}
                on_change={(value) => update("has_words", value)}
                placeholder={t("mail.search_has_words_placeholder")}
                value={filters.has_words}
              />
              <InputRow
                label={t("mail.search_does_not_have")}
                on_change={(value) => update("does_not_have", value)}
                placeholder={t("mail.search_does_not_have_placeholder")}
                value={filters.does_not_have}
              />
              <FieldRow wide label={t("mail.search_size_label")}>
                <div className="flex items-center gap-2">
                  <Select
                    value={filters.size_op}
                    onValueChange={(value) =>
                      update("size_op", value as FilterState["size_op"])
                    }
                  >
                    <SelectTrigger
                      aria-label={t("mail.search_size_op")}
                      className={`${TRIGGER_CLASS} w-auto flex-shrink-0`}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="greater">
                        {t("mail.search_size_greater")}
                      </SelectItem>
                      <SelectItem value="less">
                        {t("mail.search_size_less")}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    aria-label={t("mail.search_size_label")}
                    className="h-9 flex-1 min-w-0 text-[13px]"
                    inputMode="numeric"
                    maxLength={12}
                    pattern="[0-9]*"
                    placeholder="0"
                    type="text"
                    value={filters.size_value}
                    onChange={(e) =>
                      update(
                        "size_value",
                        e.target.value.replace(/[^0-9]/g, "").slice(0, 12),
                      )
                    }
                  />
                  <Select
                    value={filters.size_unit}
                    onValueChange={(value) =>
                      update("size_unit", value as FilterState["size_unit"])
                    }
                  >
                    <SelectTrigger
                      aria-label={t("mail.search_size_unit")}
                      className={`${TRIGGER_CLASS} w-auto flex-shrink-0`}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mb">MB</SelectItem>
                      <SelectItem value="kb">KB</SelectItem>
                      <SelectItem value="bytes">B</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </FieldRow>

              <FieldRow label={t("mail.search_date_within")}>
                <Select
                  value={filters.within_days || ANY_TIME}
                  onValueChange={(value) =>
                    update("within_days", value === ANY_TIME ? "" : value)
                  }
                >
                  <SelectTrigger
                    aria-label={t("mail.search_date_within")}
                    className={TRIGGER_CLASS}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {within_options.map((opt) => (
                      <SelectItem
                        key={opt.value || ANY_TIME}
                        value={opt.value || ANY_TIME}
                      >
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FieldRow>
              <FieldRow label={t("mail.from_date")}>
                <DateInput
                  aria_label={t("mail.from_date")}
                  className={DATE_FIELD_CLASS}
                  max={filters.date_to || undefined}
                  on_change={(value) => update("date_from", value)}
                  value={filters.date_from}
                />
              </FieldRow>
              <FieldRow label={t("mail.to_date")}>
                <DateInput
                  aria_label={t("mail.to_date")}
                  className={DATE_FIELD_CLASS}
                  min={filters.date_from || undefined}
                  on_change={(value) => update("date_to", value)}
                  value={filters.date_to}
                />
              </FieldRow>

              <FieldRow label={t("mail.search_scope_label")}>
                <Select
                  value={filters.scope}
                  onValueChange={(value) =>
                    update("scope", value as SearchScope)
                  }
                >
                  <SelectTrigger
                    aria-label={t("mail.search_scope_label")}
                    className={TRIGGER_CLASS}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {scope_options.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FieldRow>
              <FilterCheckbox
                checked={filters.has_attachments === true}
                on_change={() =>
                  update(
                    "has_attachments",
                    filters.has_attachments ? undefined : true,
                  )
                }
              >
                <PaperClipIcon className="size-4 shrink-0" />
                {t("mail.has_attachments")}
              </FilterCheckbox>
              <FilterCheckbox
                checked={filters.search_content}
                on_change={() =>
                  update("search_content", !filters.search_content)
                }
              >
                {t("mail.search_message_content")}
              </FilterCheckbox>
            </div>

            <div className="flex items-center justify-between shrink-0 gap-3 px-4 sm:px-6 py-3 border-t border-[var(--aster-island-divider,var(--aster-floating-divider,var(--border-secondary)))]">
              {on_create_filter ? (
                <button
                  className="text-xs font-medium text-[var(--accent-color,#3b82f6)] hover:underline"
                  type="button"
                  onClick={on_create_filter}
                >
                  {t("mail.create_filter")}
                </button>
              ) : (
                <span />
              )}
              <button
                className="inline-flex items-center gap-1.5 h-9 px-5 rounded-[var(--aster-radius-control)] bg-[var(--accent-color,#3b82f6)] text-[var(--accent-fg,#ffffff)] text-[13px] font-medium hover:bg-[color-mix(in_srgb,var(--accent-color,#3b82f6)_92%,white)] focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[var(--accent-color,#3b82f6)]"
                type="submit"
              >
                <MagnifyingGlassIcon className="w-4 h-4" />
                {t("common.search")}
              </button>
            </div>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FilterCheckbox({
  checked,
  on_change,
  children,
}: {
  checked: boolean;
  on_change: () => void;
  children: React.ReactNode;
}) {
  const id = useId();

  return (
    <div className="flex min-w-0 items-center gap-2">
      <Checkbox
        checked={checked}
        className="min-h-10 shrink-0"
        id={id}
        onChange={on_change}
      />
      <label
        className="flex min-h-10 min-w-0 cursor-pointer select-none items-center gap-1.5 text-[13px] text-txt-secondary"
        htmlFor={id}
      >
        {children}
      </label>
    </div>
  );
}

function FieldRow({
  wide,
  label,
  children,
}: {
  label: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={wide ? "min-w-0 sm:col-span-2" : "min-w-0"}>
      <label className="block mb-1 text-[13px] font-medium text-txt-secondary">
        {label}
      </label>
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  );
}

function InputRow({
  wide,
  label,
  value,
  placeholder,
  on_change,
}: {
  label: string;
  wide?: boolean;
  value: string;
  placeholder?: string;
  on_change: (value: string) => void;
}) {
  return (
    <FieldRow label={label} wide={wide}>
      <Input
        aria-label={label}
        className="h-9 w-full text-[13px]"
        maxLength={MAX_FIELD_LEN}
        placeholder={placeholder}
        type="text"
        value={value}
        onChange={(e) => on_change(sanitize(e.target.value))}
      />
    </FieldRow>
  );
}
