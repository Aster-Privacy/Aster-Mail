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
interface QuoteCheckRowProps {
  message: string;
  action?: string;
  on_action?: () => void;
}

export function QuoteCheckRow({
  message,
  action,
  on_action,
}: QuoteCheckRowProps) {
  return (
    <div className="px-4 pb-2 flex flex-wrap items-center gap-x-2 gap-y-1">
      <span
        className="text-xs min-w-0 [overflow-wrap:anywhere]"
        role="status"
        style={{ color: "var(--text-tertiary)" }}
      >
        {message}
      </span>
      {action && on_action && (
        <button
          className="text-xs underline text-txt-secondary transition-colors hover:text-txt-primary"
          type="button"
          onClick={on_action}
        >
          {action}
        </button>
      )}
    </div>
  );
}
