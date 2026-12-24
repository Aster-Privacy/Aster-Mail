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
import type { ApiResponse } from "@/services/api/client";
import type { CreateRuleRequest, Rule } from "@/services/api/mail_rules";

import { useCallback, useEffect, useRef, useState } from "react";

import {
  delete_rule_script,
  get_rule_script,
  open_rule_script,
  RuleScriptTooLarge,
  save_rule_script,
  seal_rule_script,
  type RuleScriptText,
  type SealedRuleScript,
  type StoredRuleScript,
} from "@/services/api/mail_rule_script";
import { held_of } from "@/services/guard/held_outcome";
import { load_rules } from "@/stores/mail_rules_store";

export interface LoadedRuleScript extends StoredRuleScript {
  text: RuleScriptText | null;
}

export type RuleScriptState =
  | { status: "loading" | "unavailable" | "failed" }
  | { status: "ready"; script: LoadedRuleScript | null };

export type RuleScriptOutcome =
  | "saved"
  | "held"
  | "changed"
  | "plan_limit"
  | "too_large"
  | "too_many_saves"
  | "failed";

export interface UseRuleScriptReturn {
  state: RuleScriptState;
  reload: () => Promise<void>;
  save: (
    text: RuleScriptText,
    enabled: boolean,
    rules: CreateRuleRequest[],
  ) => Promise<RuleScriptOutcome>;
  turn_off: (live_rules: Rule[]) => Promise<RuleScriptOutcome>;
  remove: () => Promise<RuleScriptOutcome>;
}

function outcome_of(response: ApiResponse<unknown>): RuleScriptOutcome {
  if (held_of(response)) return "held";
  if (!response.error) return "saved";
  if (response.server_code === "SCRIPT_CHANGED") return "changed";
  if (response.server_code === "PLAN_LIMIT_EXCEEDED") return "plan_limit";
  if (response.code === "RATE_LIMIT_EXCEEDED") return "too_many_saves";

  return "failed";
}

export function use_rule_script(): UseRuleScriptReturn {
  const [state, set_state] = useState<RuleScriptState>({ status: "loading" });
  const generation = useRef(0);
  const script = state.status === "ready" ? state.script : null;

  const reload = useCallback(async () => {
    generation.current += 1;
    const current = generation.current;
    let next: RuleScriptState;

    try {
      const response = await get_rule_script();

      if (response.data) {
        const stored = response.data.script;

        next = {
          status: "ready",
          script: stored && {
            ...stored,
            text: await open_rule_script(stored),
          },
        };
      } else {
        next = {
          status:
            response.code === "NOT_FOUND" || response.status === 405
              ? "unavailable"
              : "failed",
        };
      }
    } catch {
      next = { status: "failed" };
    }
    if (generation.current !== current) return;
    set_state((previous) =>
      next.status === "failed" && previous.status === "ready" ? previous : next,
    );
  }, []);

  useEffect(() => {
    void reload();

    return () => {
      generation.current += 1;
    };
  }, [reload]);

  const refresh = useCallback(async () => {
    await Promise.all([load_rules(), reload()]);
  }, [reload]);

  const put = useCallback(
    async (
      seal: () => Promise<SealedRuleScript>,
      enabled: boolean,
      rules: CreateRuleRequest[],
    ): Promise<RuleScriptOutcome> => {
      const started = generation.current;
      let outcome: RuleScriptOutcome;

      try {
        outcome = outcome_of(
          await save_rule_script({
            ...(await seal()),
            base_revision: script?.revision ?? null,
            enabled,
            rules,
          }),
        );
      } catch (error) {
        outcome = error instanceof RuleScriptTooLarge ? "too_large" : "failed";
      }
      if (
        generation.current === started &&
        (outcome === "saved" || outcome === "held" || outcome === "changed")
      ) {
        await refresh();
      }

      return outcome;
    },
    [script, refresh],
  );

  const save = useCallback(
    (text: RuleScriptText, enabled: boolean, rules: CreateRuleRequest[]) =>
      put(() => seal_rule_script(text), enabled, rules),
    [put],
  );

  const turn_off = useCallback(
    async (live_rules: Rule[]): Promise<RuleScriptOutcome> => {
      if (!script) return "failed";
      const { encrypted_source, source_nonce } = script;

      return put(
        async () => ({ encrypted_source, source_nonce }),
        false,
        live_rules
          .filter((rule) => rule.actions.length > 0)
          .map(({ name, color, match_mode, conditions, actions }) => ({
            name,
            color,
            enabled: false,
            match_mode,
            conditions,
            actions,
          })),
      );
    },
    [script, put],
  );

  const remove = useCallback(async (): Promise<RuleScriptOutcome> => {
    if (!script) return "failed";
    const started = generation.current;
    let outcome: RuleScriptOutcome;

    try {
      const response = await delete_rule_script(script.revision);

      outcome = response.code === "NOT_FOUND" ? "saved" : outcome_of(response);
    } catch {
      outcome = "failed";
    }
    if (
      generation.current === started &&
      (outcome === "saved" || outcome === "held" || outcome === "changed")
    ) {
      await refresh();
    }

    return outcome;
  }, [script, refresh]);

  return { state, reload, save, turn_off, remove };
}
