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
import { SectionSpinner } from "@/components/ui/section_spinner";
import { useEffect, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { ShieldCheckIcon } from "@heroicons/react/24/solid";
import { Island, IslandRow, IslandSection } from "@aster/ui";

import {
  list_trusted_devices,
  revoke_trusted_device,
  revoke_all_trusted_devices,
  TrustedDeviceItem,
} from "@/services/api/trusted_devices";
import { show_toast } from "@/components/toast/simple_toast";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import {
  peek_view_cache,
  use_cached_view,
  use_remember_view,
} from "@/lib/view_cache";
import { use_i18n } from "@/lib/i18n/context";
import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { format_date_short, format_timestamp_smart } from "@/utils/date_format";

type Translate = ReturnType<typeof use_i18n>["t"];

function parse_date(iso: string): Date | null {
  const date = new Date(iso);

  return Number.isNaN(date.getTime()) ? null : date;
}

function format_last_used(t: Translate, iso: string): string {
  const date = parse_date(iso);

  if (!date) return iso;

  return format_timestamp_smart(date, undefined, t);
}

function format_expiry(iso: string): string {
  const date = parse_date(iso);

  if (!date) return iso;

  return format_date_short(date, undefined, true);
}

export function TrustedDevicesSection() {
  const { t } = use_i18n();
  const cached_devices =
    use_cached_view<TrustedDeviceItem[]>("signed_in_devices");
  const [devices, set_devices] = useState<TrustedDeviceItem[]>(
    () => cached_devices ?? [],
  );
  const [is_loading, set_is_loading] = useState(!cached_devices);
  const [error, set_error] = useState<string | null>(null);

  use_remember_view("signed_in_devices", devices, !is_loading && !error);
  const [busy_id, set_busy_id] = useState<string | null>(null);
  const [revoke_all_busy, set_revoke_all_busy] = useState(false);
  const [confirm_revoke_id, set_confirm_revoke_id] = useState<string | null>(
    null,
  );
  const [confirm_revoke_all, set_confirm_revoke_all] = useState(false);

  const load = useCallback(async () => {
    set_is_loading(peek_view_cache("signed_in_devices") === undefined);
    set_error(null);
    const res = await list_trusted_devices();

    if (res.error) {
      set_error(res.error);
      set_is_loading(false);

      return;
    }
    set_devices(res.data?.devices ?? []);
    set_is_loading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handle_revoke = async (id: string) => {
    set_confirm_revoke_id(null);
    set_busy_id(id);
    const res = await revoke_trusted_device(id);

    set_busy_id(null);
    if (res.error) {
      show_toast(res.error, "error");

      return;
    }
    set_devices((prev) => prev.filter((d) => d.id !== id));
    show_toast(t("settings.trusted_2fa_revoked_toast"), "success");
  };

  const handle_revoke_all = async () => {
    set_confirm_revoke_all(false);
    set_revoke_all_busy(true);
    const res = await revoke_all_trusted_devices();

    set_revoke_all_busy(false);
    if (res.error) {
      show_toast(res.error, "error");

      return;
    }
    set_devices([]);
    show_toast(t("settings.trusted_2fa_revoked_all_toast"), "success");
  };

  return (
    <>
      <IslandSection
        bare
        description={t("settings.trusted_2fa_description")}
        icon={<ShieldCheckIcon />}
        title={t("settings.trusted_2fa_title")}
      >
        {is_loading ? (
          <SectionSpinner />
        ) : error ? (
          <LoadFailedNotice on_retry={load} />
        ) : devices.length === 0 ? (
          <Island className="text-center" padding="lg">
            <ShieldCheckIcon className="w-8 h-8 text-txt-muted mx-auto mb-2" />
            <p className="text-sm text-txt-muted">
              {t("settings.trusted_2fa_empty")}
            </p>
          </Island>
        ) : (
          <>
            <Island>
              {devices.map((d) => (
                <IslandRow
                  key={d.id}
                  description={
                    <>
                      <span className="block">
                        {t("settings.trusted_2fa_last_used", {
                          when: format_last_used(t, d.last_used_at),
                        })}
                        {". "}
                        {t("settings.trusted_2fa_expires", {
                          when: format_expiry(d.expires_at),
                        })}
                      </span>
                      {d.ip_snippet ? (
                        <span className="block truncate">{d.ip_snippet}</span>
                      ) : null}
                    </>
                  }
                  label={d.label}
                  layout="stacked"
                  trailing={
                    <Button
                      disabled={busy_id === d.id}
                      is_loading={busy_id === d.id}
                      variant="outline"
                      onClick={() => set_confirm_revoke_id(d.id)}
                    >
                      {t("settings.trusted_2fa_revoke")}
                    </Button>
                  }
                />
              ))}
            </Island>

            <div>
              <Button
                disabled={revoke_all_busy}
                is_loading={revoke_all_busy}
                variant="outline"
                onClick={() => set_confirm_revoke_all(true)}
              >
                {t("settings.trusted_2fa_revoke_all")}
              </Button>
            </div>
          </>
        )}
      </IslandSection>

      <ConfirmationModal
        cancel_text={t("common.cancel")}
        confirm_text={t("settings.trusted_2fa_revoke")}
        is_open={confirm_revoke_id !== null}
        message={t("settings.trusted_2fa_revoke_confirm")}
        on_cancel={() => set_confirm_revoke_id(null)}
        on_confirm={() => {
          if (confirm_revoke_id) void handle_revoke(confirm_revoke_id);
        }}
        title={t("settings.trusted_2fa_title")}
        variant="danger"
      />

      <ConfirmationModal
        cancel_text={t("common.cancel")}
        confirm_text={t("settings.trusted_2fa_revoke_all")}
        is_open={confirm_revoke_all}
        message={t("settings.trusted_2fa_revoke_all_confirm")}
        on_cancel={() => set_confirm_revoke_all(false)}
        on_confirm={() => void handle_revoke_all()}
        title={t("settings.trusted_2fa_title")}
        variant="danger"
      />
    </>
  );
}
