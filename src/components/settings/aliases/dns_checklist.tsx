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
import { use_i18n } from "@/lib/i18n/context";

export type StepStatus = "pending" | "verified" | "failed" | "checking";

export interface ChecklistStep {
  id: string;
  title: string;
  record_type: string;
  status: StepStatus;
  optional?: boolean;
}

interface DnsChecklistProps {
  steps: ChecklistStep[];
  active_step: number;
  on_step_click: (index: number) => void;
  disabled?: boolean;
}

function segment_color(is_lit: boolean): string {
  if (is_lit) return "var(--accent-color)";

  return "color-mix(in srgb, var(--text-primary) 12%, transparent)";
}

export function DnsChecklist({
  steps,
  active_step,
  on_step_click,
  disabled = false,
}: DnsChecklistProps) {
  const { t } = use_i18n();

  const status_label: Record<StepStatus, string> = {
    checking: t("settings.domain_connect_status_checking"),
    failed: t("settings.domain_connect_status_missing"),
    pending: t("settings.domain_connect_status_waiting"),
    verified: t("settings.domain_connect_status_found"),
  };

  return (
    <div>
      <p
        className="mb-1 text-[12px] font-medium tabular-nums text-txt-muted"
        data-testid="dns-step-counter"
      >
        {t("common.step_x_of_y", {
          current: active_step + 1,
          total: steps.length,
        })}
      </p>
      <ol className="flex gap-1.5">
        {steps.map((step, index) => {
          const is_active = index === active_step;

          return (
            <li key={step.id} className="flex-1">
              <button
                aria-current={is_active ? "step" : undefined}
                aria-label={`${step.title}: ${status_label[step.status]}`}
                className="group block w-full py-2 disabled:cursor-default"
                data-status={step.status}
                data-step={step.id}
                disabled={disabled}
                title={step.title}
                type="button"
                onClick={() => on_step_click(index)}
              >
                <span
                  data-lit={is_active || step.status === "verified"}
                  className="block h-1 rounded-full transition-colors duration-200 ease-out"
                  style={{
                    backgroundColor: segment_color(
                      is_active || step.status === "verified",
                    ),
                  }}
                />
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
