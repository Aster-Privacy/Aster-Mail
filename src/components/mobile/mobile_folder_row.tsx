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
import type { MobileDrawerFolderRowProps } from "@aster/ui";

import {
  BellSlashIcon,
  LockClosedIcon,
  LockOpenIcon,
} from "@heroicons/react/24/outline";
import { FolderIcon } from "@heroicons/react/24/solid";

import { SidebarNavButton } from "@/components/mobile/sidebar_nav_button";

const GUIDE_CLASS = "pointer-events-none absolute top-0 bottom-0 w-px";

export function MobileFolderRow({
  label,
  color,
  depth,
  guide_trail,
  guide_has_next = false,
  active,
  count,
  show_lock_toggle = false,
  lock_closed = false,
  muted_label,
  on_click,
  on_long_press,
  on_toggle_lock,
}: Omit<MobileDrawerFolderRowProps, "locale">) {
  const guide_style = (level: number) => ({
    left: `${level * 16 + 10}px`,
    backgroundColor: "var(--border-primary)",
  });

  return (
    <div className="relative" style={{ paddingInlineStart: depth * 16 }}>
      {depth > 0 && (
        <>
          {Array.from(
            { length: depth - 1 },
            (_, level) =>
              guide_trail?.[level + 1] && (
                <span
                  key={`guide-${level}`}
                  aria-hidden="true"
                  className={GUIDE_CLASS}
                  style={guide_style(level)}
                />
              ),
          )}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0"
            style={{
              left: `${(depth - 1) * 16 + 10}px`,
              height: "50%",
              width: "9px",
              borderLeft: "1px solid var(--border-primary)",
              borderBottom: "1px solid var(--border-primary)",
              borderBottomLeftRadius: "7px",
            }}
          />
          {guide_has_next && (
            <span
              aria-hidden="true"
              className={GUIDE_CLASS}
              style={guide_style(depth - 1)}
            />
          )}
        </>
      )}
      <SidebarNavButton
        active={active}
        count={count}
        icon={<FolderIcon className="h-5 w-5" style={{ color }} />}
        label={label}
        on_click={on_click}
        on_long_press={on_long_press}
        trailing={
          <>
            {muted_label && (
              <BellSlashIcon
                aria-hidden={false}
                aria-label={muted_label}
                className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                data-folder-muted="true"
                role="img"
                title={muted_label}
              />
            )}
            {show_lock_toggle && (
              <button
                className="flex h-7 w-7 items-center justify-center rounded-[8px] text-[var(--text-muted)] active:bg-[var(--bg-tertiary)]"
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  on_toggle_lock?.();
                }}
              >
                {lock_closed ? (
                  <LockClosedIcon className="h-4 w-4" />
                ) : (
                  <LockOpenIcon className="h-4 w-4" />
                )}
              </button>
            )}
          </>
        }
      />
    </div>
  );
}
