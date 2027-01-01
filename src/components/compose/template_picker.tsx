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
import { useState } from "react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { toolbar_button_class } from "@/components/compose/compose_toolbar/shared";
import { use_i18n } from "@/lib/i18n/context";
import { use_overlay_layer } from "@/lib/overlay_layer_stack";
import { use_templates } from "@/contexts/templates_context";
import { truncate_with_ellipsis } from "@/utils/preview_text";

interface TemplatePickerProps {
  on_select: (content: string) => void;
  disabled?: boolean;
  open_direction?: "up" | "down";
}

export function TemplatePicker({
  on_select,
  disabled = false,
  open_direction = "down",
}: TemplatePickerProps) {
  const { t } = use_i18n();
  const { templates, grouped_templates, is_loading } = use_templates();
  const [is_open, set_is_open] = useState(false);

  use_overlay_layer(is_open, "compose_template_picker");

  const handle_select = (content: string) => {
    on_select(content);
    set_is_open(false);
  };

  if (is_loading || templates.length === 0) {
    return null;
  }

  return (
    <Popover open={is_open} onOpenChange={set_is_open}>
      <PopoverTrigger asChild>
        <button
          className={toolbar_button_class(is_open)}
          disabled={disabled}
          title={t("mail.insert_template")}
          type="button"
          onMouseDown={(e) => e.preventDefault()}
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
          </svg>
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-72 overflow-hidden p-1.5"
        side={open_direction === "up" ? "top" : "bottom"}
      >
        <div className="max-h-96 overflow-y-auto">
          {Object.entries(grouped_templates).map(
            ([category, category_templates]) => (
              <div key={category}>
                <div className="px-2.5 pt-2 pb-1 text-[11px] font-medium text-txt-muted sticky -top-1.5 bg-[var(--aster-floating-bg)]">
                  {category}
                </div>
                {category_templates.map((template) => (
                  <button
                    key={template.id}
                    className="w-full px-2.5 py-2 text-sm text-start rounded-[var(--aster-radius-item)] transition-colors hover:bg-[var(--aster-floating-hover)]"
                    type="button"
                    onClick={() => handle_select(template.content)}
                  >
                    <div className="font-medium text-txt-primary">
                      {template.name}
                    </div>
                    <div className="text-xs text-txt-muted truncate">
                      {truncate_with_ellipsis(template.content, 60)}
                    </div>
                  </button>
                ))}
              </div>
            ),
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
