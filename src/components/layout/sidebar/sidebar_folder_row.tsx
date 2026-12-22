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
import type { SidebarFolderRowViewProps } from "@aster/ui";

import { ChevronDownIcon, ChevronRightIcon } from "@heroicons/react/16/solid";
import { BellSlashIcon, LockClosedIcon } from "@heroicons/react/24/outline";
import { FolderIcon } from "@heroicons/react/24/solid";

import { CountBadge } from "@/components/common/count_badge";
import { RailUnreadDot } from "@/components/common/rail_unread_dot";

function GuideLine({ level }: { level: number }) {
  return (
    <svg
      aria-hidden="true"
      className="absolute pointer-events-none"
      data-tree-guide="vertical"
      fill="none"
      style={{
        left: `${level * 16 + 8}px`,
        top: "-2px",
        height: "calc(100% + 4px)",
      }}
      width={2}
      xmlns="http://www.w3.org/2000/svg"
    >
      <line
        stroke="var(--border-primary)"
        strokeWidth={1.5}
        x1={0.75}
        x2={0.75}
        y1={0}
        y2="100%"
      />
    </svg>
  );
}

export function SidebarFolderRow({
  label,
  color,
  is_collapsed,
  selected,
  depth,
  has_children,
  is_expanded,
  is_locked_closed,
  show_lock_badge,
  muted_label,
  guide_trail,
  guide_has_next = false,
  unread_count,
  expand_label,
  collapse_label,
  drag_over = false,
  button_ref,
  on_click,
  on_toggle_expanded,
  on_drag_enter,
  on_drag_leave,
  on_drag_over,
  on_drop,
}: Omit<SidebarFolderRowViewProps, "locale">) {
  const indent = is_collapsed ? 0 : depth * 16;
  const row_inset = indent > 0 ? indent + 4 : 0;
  const lock_badge = show_lock_badge ?? is_locked_closed;
  const button_class = [
    "sidebar-nav-btn group relative w-full flex items-center",
    is_collapsed ? "justify-center" : "gap-2.5",
    "rounded-[10px]",
    is_collapsed && "px-0",
    "h-8 text-[14px]",
    selected && "sidebar-active",
    is_collapsed && selected && "sidebar-selected",
    drag_over && "ring-2 ring-brand/60 bg-brand/10",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {!is_collapsed && depth > 0 && (
        <>
          {Array.from(
            { length: depth - 1 },
            (_, level) =>
              guide_trail?.[level + 1] && (
                <GuideLine key={`guide-${level}`} level={level} />
              ),
          )}
          {guide_has_next && <GuideLine level={depth - 1} />}
          <svg
            aria-hidden="true"
            className="absolute pointer-events-none"
            data-tree-guide="elbow"
            fill="none"
            height={35}
            style={{ left: `${(depth - 1) * 16 + 8}px`, top: "-2px" }}
            width={13}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d={
                guide_has_next
                  ? "M0.75 8 Q 0.75 18 8.75 18 H 12"
                  : "M0.75 0 V 10 Q 0.75 18 8.75 18 H 12"
              }
              stroke="var(--border-primary)"
              strokeLinecap="round"
              strokeWidth={1.5}
            />
          </svg>
        </>
      )}
      <button
        ref={button_ref}
        className={button_class}
        data-rail-tip={is_collapsed ? label : undefined}
        style={{
          zIndex: 1,
          marginInlineStart: is_collapsed ? undefined : `${row_inset}px`,
          width: is_collapsed ? undefined : `calc(100% - ${row_inset}px)`,
          paddingInlineStart: is_collapsed
            ? undefined
            : `${has_children ? 18 : 10}px`,
          paddingInlineEnd: is_collapsed ? undefined : "10px",
          color: selected ? "var(--text-primary)" : "var(--text-secondary)",
          backgroundColor:
            !drag_over && is_collapsed && selected
              ? "var(--aster-selected)"
              : undefined,
        }}
        type="button"
        onClick={on_click}
        onDragEnter={on_drag_enter}
        onDragLeave={on_drag_leave}
        onDragOver={on_drag_over}
        onDrop={on_drop}
      >
        {!is_collapsed && has_children && (
          <span
            aria-expanded={is_expanded}
            aria-label={is_expanded ? collapse_label : expand_label}
            className="absolute start-0 top-1/2 -translate-y-1/2 p-0.5 rounded opacity-70 transition-opacity hover:opacity-100 focus-visible:opacity-100"
            role="button"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              on_toggle_expanded();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.stopPropagation();
                on_toggle_expanded();
              }
            }}
          >
            {is_expanded ? (
              <ChevronDownIcon className="w-3 h-3" />
            ) : (
              <ChevronRightIcon className="w-3 h-3 rtl:-scale-x-100" />
            )}
          </span>
        )}
        <div className="relative">
          <FolderIcon
            className={is_collapsed ? "w-5 h-5" : "w-4 h-4"}
            style={{ color }}
          />
          {lock_badge && (
            <LockClosedIcon className="absolute -bottom-0.5 -end-0.5 w-2.5 h-2.5 p-0.5 rounded-full text-icon-active bg-surf-secondary" />
          )}
        </div>
        {is_collapsed && !is_locked_closed && (
          <RailUnreadDot count={unread_count} label={label} />
        )}
        {!is_collapsed && (
          <>
            <span className="flex-1 text-start truncate">{label}</span>
            {muted_label && (
              <BellSlashIcon
                aria-hidden={false}
                aria-label={muted_label}
                className="w-3.5 h-3.5 shrink-0 text-icon-muted"
                data-folder-muted="true"
                role="img"
                title={muted_label}
              />
            )}
            {is_locked_closed ? (
              <LockClosedIcon className="w-3 h-3 ms-1 text-icon-muted" />
            ) : (
              <CountBadge count={unread_count} is_active={selected} />
            )}
          </>
        )}
      </button>
    </>
  );
}
