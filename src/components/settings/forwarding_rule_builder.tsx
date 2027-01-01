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
  ForwardingScope,
  StoredForwardingScope,
} from "@/lib/mail_rules/forwarding_filter";

import { useId, useState } from "react";
import { PlusIcon } from "@heroicons/react/16/solid";
import { XMarkIcon } from "@heroicons/react/20/solid";
import { Button, Checkbox } from "@aster/ui";

import { is_same_scope } from "@/lib/mail_rules/forwarding_filter";
import {
  RuleFilterEditor,
  use_rule_filter,
} from "@/components/mail_rules/rule_filter_editor";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { ModalFooter } from "@/components/ui/modal";
import { ButtonSpinner } from "@/components/ui/spinner";
import { use_i18n } from "@/lib/i18n/context";
import { is_composing } from "@/utils/ime";
import { is_valid_email } from "@/components/compose/compose_shared_core";

const MAX_RULE_NAME_LENGTH = 200;

export interface ForwardingRuleDraft {
  name: string;
  forward_to: string[];
  keep_copy: boolean;
  scope?: ForwardingScope;
}

interface ForwardingRuleBuilderProps {
  initial_name?: string;
  initial_forward_to?: string[];
  initial_scope?: StoredForwardingScope;
  initial_keep_copy?: boolean;
  on_save: (draft: ForwardingRuleDraft) => void;
  on_cancel: () => void;
  is_saving?: boolean;
}

export function ForwardingRuleBuilder({
  initial_name = "",
  initial_forward_to = [""],
  initial_scope: stored_scope,
  initial_keep_copy = true,
  on_save,
  on_cancel,
  is_saving = false,
}: ForwardingRuleBuilderProps) {
  const { t, is_rtl } = use_i18n();
  const initial_scope: StoredForwardingScope = stored_scope ?? { kind: "all" };
  const [name, set_name] = useState(initial_name);
  const [forward_to, set_forward_to] = useState<string[]>(
    initial_forward_to.length > 0 ? initial_forward_to : [""],
  );
  const [scope_kind, set_scope_kind] = useState<ForwardingScope["kind"]>(
    initial_scope.kind === "all" ? "all" : "filter",
  );
  const filter_editor = use_rule_filter(
    initial_scope.kind === "filter"
      ? {
          match_mode: initial_scope.match_mode,
          conditions: initial_scope.conditions,
        }
      : undefined,
  );
  const conditions_label_id = useId();
  const [keep_copy, set_keep_copy] = useState(initial_keep_copy);

  const add_forward_address = () => {
    if (forward_to.length >= 10) return;
    set_forward_to([...forward_to, ""]);
  };

  const remove_forward_address = (index: number) => {
    if (forward_to.length <= 1) return;
    set_forward_to(forward_to.filter((_, i) => i !== index));
  };

  const update_forward_address = (index: number, value: string) => {
    const updated = [...forward_to];

    updated[index] = value;
    set_forward_to(updated);
  };

  const trimmed_addresses = forward_to.map((a) => a.trim());

  const invalid_address_indexes = trimmed_addresses
    .map((address, index) => ({ address, index }))
    .filter(
      (entry) => entry.address.length > 0 && !is_valid_email(entry.address),
    )
    .map((entry) => entry.index);

  const valid_addresses = trimmed_addresses.filter((a) => is_valid_email(a));

  const has_valid_address = valid_addresses.length > 0;

  const is_newer = initial_scope.kind === "newer";
  const is_unreadable = initial_scope.kind === "unreadable";

  const ready_scope = (): ForwardingScope | null => {
    if (scope_kind === "all") return { kind: "all" };

    return filter_editor.ready_filter
      ? { kind: "filter", ...filter_editor.ready_filter }
      : null;
  };

  const is_scope_unchanged = (): boolean => {
    if (!stored_scope) return false;
    if (stored_scope.kind === "newer") return true;
    if (scope_kind === "all") return stored_scope.kind === "all";

    const current = filter_editor.current_filter;

    if (!current || stored_scope.kind === "all") return false;
    if (stored_scope.kind === "unreadable") {
      return current.conditions.length === 0;
    }

    return is_same_scope({ kind: "filter", ...current }, stored_scope);
  };

  const keeps_stored_scope = is_scope_unchanged();
  const scope = keeps_stored_scope ? null : ready_scope();

  const can_save =
    has_valid_address &&
    invalid_address_indexes.length === 0 &&
    (keeps_stored_scope || scope !== null);

  const handle_save = () => {
    if (!can_save || is_saving) return;

    on_save({
      name: (name.trim() || valid_addresses.join(", ")).slice(
        0,
        MAX_RULE_NAME_LENGTH,
      ),
      forward_to: valid_addresses,
      keep_copy,
      ...(scope ? { scope } : {}),
    });
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="text-sm font-medium block mb-2 text-txt-primary">
          {t("settings.rule_name_optional")}
        </label>
        <Input
          maxLength={MAX_RULE_NAME_LENGTH}
          placeholder={t("settings.rule_name_placeholder")}
          value={name}
          onChange={(e) => set_name(e.target.value)}
        />
      </div>

      <div>
        <span
          className="text-sm font-medium block mb-2 text-txt-primary"
          id={conditions_label_id}
        >
          {t("settings.conditions")}
        </span>
        {is_newer ? (
          <p className="text-[13px] text-txt-muted">
            {t("settings.forwarding_conditions_newer")}
          </p>
        ) : (
          <div className="space-y-3">
            {is_unreadable ? (
              <p className="text-[13px] text-txt-muted">
                {t("settings.forwarding_conditions_unreadable")}
              </p>
            ) : (
              <Select
                dir={is_rtl ? "rtl" : "ltr"}
                value={scope_kind}
                onValueChange={(value) =>
                  set_scope_kind(value === "all" ? "all" : "filter")
                }
              >
                <SelectTrigger
                  aria-labelledby={conditions_label_id}
                  className="h-9 w-full"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    {t("settings.all_emails_option")}
                  </SelectItem>
                  <SelectItem value="filter">
                    {t("mail_rules.when_mail_matches")}
                  </SelectItem>
                </SelectContent>
              </Select>
            )}
            {scope_kind === "filter" && (
              <RuleFilterEditor editor={filter_editor} />
            )}
          </div>
        )}
      </div>

      <div>
        <label className="text-sm font-medium block mb-2 text-txt-primary">
          {t("settings.forward_to")}
        </label>
        <div className="space-y-2">
          {forward_to.map((address, index) => (
            <div key={index} className="flex items-center gap-2">
              <Input
                className="flex-1"
                placeholder={t("settings.email_address_input_placeholder")}
                status={
                  invalid_address_indexes.includes(index) ? "error" : "default"
                }
                type="email"
                value={address}
                onChange={(e) => update_forward_address(index, e.target.value)}
                onKeyDown={(e) => {
                  if (e["key"] === "Enter" && !is_composing(e)) {
                    e.preventDefault();
                    if (
                      index === forward_to.length - 1 &&
                      address.trim().length > 0
                    ) {
                      add_forward_address();
                    }
                  }
                }}
              />
              {forward_to.length > 1 && (
                <button
                  aria-label={t("common.remove")}
                  className="p-1.5 rounded-xl transition-colors hover:bg-surf-hover"
                  type="button"
                  onClick={() => remove_forward_address(index)}
                >
                  <XMarkIcon className="w-4 h-4 text-txt-muted" />
                </button>
              )}
            </div>
          ))}
        </div>
        {invalid_address_indexes.length > 0 && (
          <p className="text-[11px] text-danger mt-1.5">
            {t("common.enter_valid_email")}
          </p>
        )}
        {forward_to.length < 10 && (
          <button
            className="flex items-center gap-1.5 text-[13px] mt-1.5 transition-colors hover:opacity-80"
            style={{ color: "var(--accent-blue)" }}
            type="button"
            onClick={add_forward_address}
          >
            <PlusIcon className="w-3.5 h-3.5" />
            {t("settings.add_another_address")}
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          checked={keep_copy}
          id="forwarding-keep-copy"
          onCheckedChange={(checked) => set_keep_copy(checked === true)}
        />
        <label
          className="text-sm text-txt-primary cursor-pointer select-none"
          htmlFor="forwarding-keep-copy"
        >
          {t("settings.keep_copy_inbox")}
        </label>
      </div>

      <ModalFooter className="px-0 pb-0">
        <Button variant="outline" onClick={on_cancel}>
          {t("common.cancel")}
        </Button>
        <Button
          disabled={is_saving || !can_save}
          variant="depth"
          onClick={handle_save}
        >
          {t("settings.save_rule")}
          {is_saving && <ButtonSpinner />}
        </Button>
      </ModalFooter>
    </div>
  );
}
