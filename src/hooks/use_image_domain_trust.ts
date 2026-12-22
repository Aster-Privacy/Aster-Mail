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
import type { PhishingLevel } from "@/lib/phishing_analyzer";
import type { SenderTrust } from "@/lib/sender_trust";
import type { DecryptedThreadMessage } from "@/types/thread";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

import { show_toast } from "@/components/toast/simple_toast";
import { use_preferences } from "@/contexts/preferences_context";
import { use_i18n } from "@/lib/i18n/context";
import { ignore_error } from "@/lib/ignore_error";
import { analyze_email_content } from "@/lib/phishing_analyzer";
import {
  grant_remote_content,
  NO_REMOTE_CONTENT_GRANTS,
  track_active_grants,
} from "@/lib/remote_content_grants";
import { effective_remote_image_mode } from "@/lib/remote_content_policy";
import {
  decide_image_domain,
  MAX_TRUSTED_IMAGE_DOMAINS,
} from "@/lib/trusted_image_domains";
import {
  has_contact_index,
  subscribe_contact_index,
} from "@/services/contact_email_index";

interface ContentVerdict {
  content_key: string;
  level: PhishingLevel;
}

export interface ImageDomainTrust {
  offered_domain: string | null;
  loads_images: boolean;
}

export function use_image_domain_trust(
  message: DecryptedThreadMessage,
  sender_trust: SenderTrust | null,
  lockdown_active: boolean,
  is_body_visible: boolean,
): ImageDomainTrust {
  const { preferences } = use_preferences();
  const contacts_ready = useSyncExternalStore(
    subscribe_contact_index,
    has_contact_index,
  );
  const [verdict, set_verdict] = useState<ContentVerdict | null>(null);
  const { id, html_content = "", body, sender_name, sender_email } = message;
  const content_key = useMemo(
    () => JSON.stringify([id, html_content, body, sender_name, sender_email]),
    [id, html_content, body, sender_name, sender_email],
  );
  const { candidate, domain, loads_images } = decide_image_domain({
    message,
    sender_trust,
    contacts_ready,
    content_verdict:
      verdict?.content_key === content_key ? verdict.level : null,
    image_mode: effective_remote_image_mode(preferences),
    lockdown_active,
    trusted_domains: preferences.trusted_image_domains,
  });
  const needs_verdict = is_body_visible && candidate !== null;

  useEffect(() => {
    if (!needs_verdict) return;

    let cancelled = false;

    analyze_email_content(html_content, body, sender_name, sender_email, true)
      .then(({ level }) => {
        if (!cancelled) set_verdict({ content_key, level });
      })
      .catch((caught) =>
        ignore_error("hooks/use_image_domain_trust:analyze", caught),
      );

    return () => {
      cancelled = true;
    };
  }, [
    needs_verdict,
    content_key,
    html_content,
    body,
    sender_name,
    sender_email,
  ]);

  useEffect(() => {
    if (!loads_images) return;

    return track_active_grants(
      grant_remote_content(NO_REMOTE_CONTENT_GRANTS, id, ["image"]),
    );
  }, [loads_images, id]);

  return useMemo(
    () => ({ offered_domain: loads_images ? null : domain, loads_images }),
    [domain, loads_images],
  );
}

export function use_trust_image_domain(): (domain: string) => void {
  const { preferences, update_preference } = use_preferences();
  const { t } = use_i18n();

  return useCallback(
    (domain) => {
      const domains = preferences.trusted_image_domains;

      if (domains.includes(domain)) return;
      if (domains.length >= MAX_TRUSTED_IMAGE_DOMAINS) {
        show_toast(
          t("settings.trusted_image_domains_full", {
            max: MAX_TRUSTED_IMAGE_DOMAINS,
          }),
          "error",
        );

        return;
      }
      update_preference("trusted_image_domains", [...domains, domain], true);
    },
    [preferences.trusted_image_domains, update_preference, t],
  );
}

export function use_untrust_image_domain(): (domain: string) => void {
  const { preferences, update_preference } = use_preferences();

  return useCallback(
    (domain) =>
      update_preference(
        "trusted_image_domains",
        preferences.trusted_image_domains.filter((item) => item !== domain),
        true,
      ),
    [preferences.trusted_image_domains, update_preference],
  );
}
