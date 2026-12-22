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
import { marketing_url } from "@/lib/site_hosts";

export function EncryptionFlowBanner() {
  const { t } = use_i18n();

  return (
    <>
      <div className="flex min-h-[76px] select-none items-center px-6">
        <div className="flex items-center gap-2.5">
          <img
            src="/text_logo.png"
            alt="Aster"
            width={800}
            height={199}
            className="encryption_brand_wordmark w-auto shrink-0 object-contain"
            style={{
              height: "calc(28px * var(--font-scale, 1))",
              transform: "translateY(0px)",
            }}
            draggable={false}
          />
          <h2
            className="encryption_brand_title text-[30px] font-semibold leading-none tracking-[-0.02em] text-txt-primary"
            style={{ fontSize: "calc(30px * var(--font-scale, 1))" }}
          >
            {t("settings.encryption_title")}
          </h2>
        </div>
      </div>
      <div className="space-y-2 px-6 pb-5 pt-4">
        <h3 className="text-base font-semibold text-txt-primary">
          {t("settings.end_to_end_encryption")}
        </h3>
        <p className="text-sm leading-relaxed text-txt-secondary">
          {t("settings.encryption_banner_subtitle")}
        </p>
        <h3 className="pt-2 text-base font-semibold text-txt-primary">
          {t("settings.encryption_pq_heading")}
        </h3>
        <p className="text-sm leading-relaxed text-txt-secondary">
          {t("settings.encryption_pq_detail")}
        </p>
        <p className="text-sm leading-relaxed text-txt-secondary">
          {t("settings.encryption_pq_compatibility")}
        </p>
        <a
          className="inline-block pt-1 text-sm font-medium text-brand hover:underline focus-visible:underline"
          href={marketing_url(
            "/support/articles/security-encryption/how-encryption-works",
          )}
          rel="noopener noreferrer"
          target="_blank"
        >
          {t("common.learn_more")}
        </a>
      </div>
    </>
  );
}
