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
import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/16/solid";

import { Input } from "@/components/ui/input";
import { use_i18n } from "@/lib/i18n/context";

interface BottomPaginationProps {
  current_page: number;
  total_pages: number;
  on_page_change: (page: number) => void;
}

export function BottomPagination({
  current_page,
  total_pages,
  on_page_change,
}: BottomPaginationProps) {
  const { t } = use_i18n();
  const [editing_idx, set_editing_idx] = useState<number | null>(null);
  const [input_value, set_input_value] = useState("");
  const input_ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing_idx !== null && input_ref.current) {
      input_ref.current.focus();
    }
  }, [editing_idx]);

  const handle_submit = useCallback(() => {
    const page_num = parseInt(input_value, 10);

    if (!isNaN(page_num) && total_pages > 0) {
      const clamped = Math.min(Math.max(page_num, 1), total_pages);

      on_page_change(clamped - 1);
    }
    set_editing_idx(null);
    set_input_value("");
  }, [input_value, total_pages, on_page_change]);

  const page_items = useMemo((): (number | "ellipsis")[] => {
    if (total_pages <= 5) {
      return Array.from({ length: total_pages }, (_, i) => i);
    }
    const items: (number | "ellipsis")[] = [];
    const start = Math.max(0, current_page - 1);
    const end = Math.min(total_pages - 1, current_page + 1);

    if (start > 0) {
      items.push(0);
      if (start > 1) items.push("ellipsis");
    }
    for (let i = start; i <= end; i++) {
      items.push(i);
    }
    if (end < total_pages - 1) {
      if (end < total_pages - 2) items.push("ellipsis");
      items.push(total_pages - 1);
    }

    return items;
  }, [current_page, total_pages]);

  if (total_pages <= 1) return null;

  return (
    <div className="flex justify-center py-3">
      <div className="flex h-8 select-none items-center overflow-hidden rounded-full bg-[var(--aster-field-bg)]">
        <button
          className="flex items-center justify-center h-8 w-8 rounded-full text-txt-secondary hover:text-txt-primary hover:bg-[var(--aster-hover)] disabled:opacity-30 disabled:cursor-default transition-colors"
          aria-label={t("common.previous")}
          disabled={current_page === 0}
          type="button"
          onClick={() => on_page_change(current_page - 1)}
        >
          <ChevronLeftIcon className="w-4 h-4 rtl:-scale-x-100" />
        </button>
        {page_items.map((item, idx) =>
          item === "ellipsis" ? (
            editing_idx === idx ? (
              <Input
                key={`e-${idx}`}
                ref={input_ref}
                className="text-center"
                placeholder={String(current_page + 1)}
                size="sm"
                style={{ width: "3rem", flex: "0 0 auto" }}
                value={input_value}
                onBlur={handle_submit}
                onChange={(e) =>
                  set_input_value(e.target.value.replace(/\D/g, ""))
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") handle_submit();
                  if (e.key === "Escape") {
                    set_editing_idx(null);
                    set_input_value("");
                  }
                }}
              />
            ) : (
              <button
                key={`e-${idx}`}
                className="flex items-center justify-center h-8 w-8 rounded-full text-[13px] text-txt-secondary hover:text-txt-primary hover:bg-[var(--aster-hover)] transition-colors"
                type="button"
                onClick={() => set_editing_idx(idx)}
              >
                ...
              </button>
            )
          ) : (
            <button
              key={item}
              aria-current={item === current_page ? "page" : undefined}
              className={`flex items-center justify-center h-8 min-w-8 rounded-full px-1 text-[13px] font-medium transition-colors ${item === current_page ? "bg-[var(--accent-color)] text-[var(--accent-fg,#ffffff)]" : "text-txt-secondary hover:text-txt-primary hover:bg-[var(--aster-hover)]"}`}
              type="button"
              onClick={() => {
                if (item !== current_page) on_page_change(item);
              }}
            >
              {item + 1}
            </button>
          ),
        )}
        <button
          className="flex items-center justify-center h-8 w-8 rounded-full text-txt-secondary hover:text-txt-primary hover:bg-[var(--aster-hover)] disabled:opacity-30 disabled:cursor-default transition-colors"
          aria-label={t("common.next")}
          disabled={current_page >= total_pages - 1}
          type="button"
          onClick={() => on_page_change(current_page + 1)}
        >
          <ChevronRightIcon className="w-4 h-4 rtl:-scale-x-100" />
        </button>
      </div>
    </div>
  );
}
