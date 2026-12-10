// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.

import type {
  BlockMode,
  DecryptedBlockedSender,
} from "@/services/api/blocked_senders";

import { useCallback, useEffect, useRef, useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { use_i18n } from "@/lib/i18n/context";
import { show_toast } from "@/components/toast/simple_toast";
import {
  DEFAULT_BLOCK_MODE,
  get_default_block_mode,
  set_blocked_sender_mode,
  set_default_block_mode,
} from "@/services/api/blocked_senders";

interface BlockModeSelectProps {
  value: BlockMode;
  aria_label: string;
  disabled?: boolean;
  variant: "option" | "status";
  class_name?: string;
  on_change: (mode: BlockMode) => void;
}

export function BlockModeSelect({
  value,
  aria_label,
  disabled,
  variant,
  class_name,
  on_change,
}: BlockModeSelectProps) {
  const { t } = use_i18n();
  const block_label =
    variant === "option"
      ? t("settings.block_mode_block")
      : t("settings.blocked_mode_block_label");
  const spam_label =
    variant === "option"
      ? t("settings.block_mode_spam")
      : t("settings.blocked_mode_spam_label");

  return (
    <Select
      disabled={disabled}
      value={value}
      onValueChange={(next) => {
        if (next === "block" || next === "spam") on_change(next);
      }}
    >
      <SelectTrigger aria-label={aria_label} className={class_name}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="block">{block_label}</SelectItem>
        <SelectItem value="spam">{spam_label}</SelectItem>
      </SelectContent>
    </Select>
  );
}

export function use_default_block_mode() {
  const { t } = use_i18n();
  const [default_mode, set_default_mode] =
    useState<BlockMode>(DEFAULT_BLOCK_MODE);
  const [is_saving, set_is_saving] = useState(false);

  useEffect(() => {
    let cancelled = false;

    void get_default_block_mode().then((mode) => {
      if (!cancelled) set_default_mode(mode);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const change_default_mode = useCallback(
    async (mode: BlockMode) => {
      const previous = default_mode;

      set_default_mode(mode);
      set_is_saving(true);
      const result = await set_default_block_mode(mode).catch(() => null);

      set_is_saving(false);
      if (!result || result.error || !result.data) {
        set_default_mode(previous);
        show_toast(t("common.something_went_wrong_try_again"), "error");

        return;
      }
      set_default_mode(result.data);
      show_toast(t("settings.block_mode_updated"), "success");
    },
    [default_mode, t],
  );

  return { default_mode, change_default_mode, is_saving };
}

export function use_change_entry_mode(
  set_entries: (
    update: (prev: DecryptedBlockedSender[]) => DecryptedBlockedSender[],
  ) => void,
) {
  const { t } = use_i18n();
  const pending = useRef<Set<string>>(new Set());

  return useCallback(
    async (entry: DecryptedBlockedSender, mode: BlockMode) => {
      if (entry.mode === mode || pending.current.has(entry.id)) return;
      pending.current.add(entry.id);

      const apply = (next: BlockMode) =>
        set_entries((prev) =>
          prev.map((item) =>
            item.id === entry.id ? { ...item, mode: next } : item,
          ),
        );

      apply(mode);
      const result = await set_blocked_sender_mode(
        entry.sender_token,
        mode,
      ).catch(() => null);

      pending.current.delete(entry.id);
      if (!result || result.error || !result.data) {
        apply(entry.mode);
        show_toast(t("common.something_went_wrong_try_again"), "error");

        return;
      }
      apply(result.data);
      show_toast(t("settings.block_mode_updated"), "success");
    },
    [set_entries, t],
  );
}
