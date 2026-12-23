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
import type { Dispatch, SetStateAction } from "react";

import { useCallback, useEffect, useRef, useState } from "react";

import { show_toast } from "@/components/toast/simple_toast";
import { use_i18n } from "@/lib/i18n/context";
import { RuleSwitchHistory } from "@/lib/mail_rules/rule_switch_history";
import {
  list_forwarding_rules,
  toggle_forwarding_rule,
  type ForwardingRuleResponse,
} from "@/services/api/auto_forward";
import { held_of } from "@/services/guard/held_outcome";

interface PendingSwitch {
  desired: boolean;
  confirmed: boolean;
}

type SetRules = Dispatch<SetStateAction<ForwardingRuleResponse[]>>;

function is_offline(): boolean {
  return typeof navigator !== "undefined" && navigator.onLine === false;
}

export function use_forwarding_rule_switch(set_rules: SetRules) {
  const { t } = use_i18n();
  const pending_ref = useRef(new Map<string, PendingSwitch>());
  const deleted_ref = useRef(new Set<string>());
  const mounted_ref = useRef(true);
  const [history] = useState(() => new RuleSwitchHistory());

  useEffect(() => {
    mounted_ref.current = true;

    return () => {
      mounted_ref.current = false;
    };
  }, []);

  const request_started = useCallback(
    () => history.request_started(),
    [history],
  );

  const with_current_switch = useCallback(
    (rule: ForwardingRuleResponse, started: number): ForwardingRuleResponse => {
      const is_enabled =
        pending_ref.current.get(rule.id)?.desired ??
        history.position(rule.id, rule.is_enabled, started);

      return is_enabled === rule.is_enabled ? rule : { ...rule, is_enabled };
    },
    [history],
  );

  const show_list = useCallback(
    (rules: ForwardingRuleResponse[], started: number) => {
      if (!history.accept_list(started)) return;
      set_rules(
        rules
          .filter((rule) => !deleted_ref.current.has(rule.id))
          .map((rule) => with_current_switch(rule, started)),
      );
    },
    [history, set_rules, with_current_switch],
  );

  const rules_deleted = useCallback((ids: string[]) => {
    ids.forEach((id) => deleted_ref.current.add(id));
  }, []);

  const reload_quietly = useCallback(async () => {
    const started = history.request_started();
    const response = await list_forwarding_rules({ skip_cache: true });

    if (mounted_ref.current && response.data) {
      show_list(response.data, started);
    }
  }, [history, show_list]);

  const switch_rule = useCallback(
    async (rule: ForwardingRuleResponse, is_enabled: boolean) => {
      const show = (value: boolean, saved?: ForwardingRuleResponse) =>
        set_rules((current) =>
          current.map((entry) =>
            entry.id === rule.id
              ? { ...entry, ...saved, is_enabled: value }
              : entry,
          ),
        );
      const active = pending_ref.current.get(rule.id);

      if (active) {
        active.desired = is_enabled;
        show(is_enabled);

        return;
      }
      if (rule.is_enabled === is_enabled) return;
      if (is_offline()) {
        show_toast(t("guard.error_offline"), "error");

        return;
      }

      const pending: PendingSwitch = {
        desired: is_enabled,
        confirmed: rule.is_enabled,
      };
      let failed = false;

      pending_ref.current.set(rule.id, pending);
      show(is_enabled);

      while (pending.desired !== pending.confirmed) {
        const target = pending.desired;
        const response = await toggle_forwarding_rule(rule.id, target);

        if (held_of(response)) {
          if (pending.desired === target) break;
          continue;
        }
        if (!response.data) {
          failed = true;
          break;
        }
        pending.confirmed = response.data.is_enabled;
        history.switch_saved(rule.id, pending.confirmed);
        show(pending.desired, response.data);
        if (response.data.is_enabled !== target) {
          failed = true;
          break;
        }
      }

      pending_ref.current.delete(rule.id);
      show(pending.confirmed);
      if (failed && mounted_ref.current) {
        show_toast(
          t(
            is_offline()
              ? "guard.error_offline"
              : "common.failed_to_update_rule",
          ),
          "error",
        );
        await reload_quietly();
      }
    },
    [history, reload_quietly, set_rules, t],
  );

  return {
    switch_rule,
    request_started,
    show_list,
    with_current_switch,
    rules_deleted,
  };
}
