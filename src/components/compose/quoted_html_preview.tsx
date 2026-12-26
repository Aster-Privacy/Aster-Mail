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
import { useEffect, useMemo, useRef } from "react";

import { sanitize_html } from "@/lib/html_sanitizer";
import { strip_unresolved_cid_references } from "@/lib/cid_resolver";
import {
  create_deferred_image_session,
  defer_proxied_images,
} from "@/lib/deferred_proxy_images";
import { get_image_proxy_url } from "@/lib/image_proxy";
import { should_defer_proxied_images } from "@/lib/image_proxy_grant";
import { contain_untrusted_html } from "@/lib/untrusted_sources";
import { resolve_remote_content_preferences } from "@/lib/remote_content_policy";
import { is_any_lockdown_active } from "@/services/lockdown_store";
import { use_lockdown_held } from "@/hooks/use_lockdown_held";
import { use_external_link } from "@/contexts/external_link_context";
import { use_preferences_optional } from "@/contexts/preferences_context";
import { resolve_content_blocking } from "@/components/email/resolve_content_blocking";
import { strip_style_blocks } from "@/utils/strip_style_blocks";
import { is_mailto_link, keep_safe_mailto_fields } from "@/lib/mailto_link";
import { use_quote_contrast } from "@/hooks/use_quote_contrast";

function scroll_to_anchor(container: HTMLElement, name: string): void {
  if (!name) return;

  const selector_value = CSS.escape(name);
  const anchor = container.querySelector(
    `[id="${selector_value}"], a[name="${selector_value}"]`,
  );

  anchor?.scrollIntoView({ block: "nearest" });
}

export function QuotedHtmlPreview({ html }: { html: string }) {
  const { handle_external_link } = use_external_link();
  const preferences = use_preferences_optional()?.preferences;
  const container_ref = useRef<HTMLDivElement>(null);
  const blocking = resolve_remote_content_preferences({
    load_remote_images: preferences?.load_remote_images ?? "never",
    block_external_content: preferences?.block_external_content ?? true,
    block_remote_images: preferences?.block_remote_images ?? true,
    block_remote_fonts: preferences?.block_remote_fonts ?? true,
    block_remote_css: preferences?.block_remote_css ?? true,
    block_tracking_pixels: preferences?.block_tracking_pixels ?? true,
    low_network_mode: preferences?.low_network_mode ?? false,
  });
  const block_remote_images = blocking.block_remote_images;
  const block_remote_fonts = blocking.block_remote_fonts;
  const block_remote_css = blocking.block_remote_css;
  const block_tracking_pixels = blocking.block_tracking_pixels;

  const lockdown_held = use_lockdown_held();

  const sanitized_html = useMemo(() => {
    const lockdown_mode = lockdown_held || is_any_lockdown_active();
    const content_blocking = resolve_content_blocking({
      lockdown_active: lockdown_mode,
      load_remote_content: false,
      preferences: {
        block_remote_images,
        block_remote_fonts,
        block_remote_css,
        block_tracking_pixels,
      },
    });

    const image_proxy_url = get_image_proxy_url();
    const contained = contain_untrusted_html(
      strip_unresolved_cid_references(
        sanitize_html(strip_style_blocks(html), {
          external_content_mode: lockdown_mode ? "never" : "always",
          lockdown_mode,
          image_proxy_url,
          content_blocking,
        }).html,
      ),
    );

    return should_defer_proxied_images()
      ? defer_proxied_images(contained, image_proxy_url)
      : contained;
  }, [
    html,
    block_remote_images,
    block_remote_fonts,
    block_remote_css,
    block_tracking_pixels,
    lockdown_held,
  ]);

  const repair_contrast = use_quote_contrast(container_ref, sanitized_html);

  useEffect(() => {
    const container = container_ref.current;

    if (!container || !should_defer_proxied_images()) return;

    const session = create_deferred_image_session(get_image_proxy_url());

    container.innerHTML = sanitized_html;
    session.hydrate(container);
    repair_contrast();

    return () => session.dispose();
  }, [sanitized_html, repair_contrast]);

  useEffect(() => {
    const container = container_ref.current;

    if (!container) return;

    const intercept = (event: MouseEvent) => {
      if (event.type === "auxclick" && event.button !== 1) return;

      const target = event.target as HTMLElement | null;
      const link = target?.closest("a, area");

      if (!link) return;
      const href = link.getAttribute("href") ?? "";

      if (!href) return;

      event.preventDefault();
      event.stopPropagation();

      if (href.startsWith("#")) {
        scroll_to_anchor(container, href.slice(1));

        return;
      }

      handle_external_link(
        is_mailto_link(href) ? keep_safe_mailto_fields(href) : href,
        undefined,
        link.textContent,
        link instanceof HTMLElement ? link : null,
      );
    };

    container.addEventListener("click", intercept);
    container.addEventListener("auxclick", intercept);

    return () => {
      container.removeEventListener("click", intercept);
      container.removeEventListener("auxclick", intercept);
    };
  }, [handle_external_link]);

  return (
    <div
      dangerouslySetInnerHTML={{ __html: sanitized_html }}
      ref={container_ref}
      data-selectable-region
      className="mt-2 py-3 px-4 rounded-md text-sm leading-relaxed overflow-y-auto max-h-[150px] bg-surf-tertiary text-txt-secondary"
      style={{
        wordBreak: "break-word",
        contain: "paint",
        isolation: "isolate",
        overflowX: "hidden",
      }}
      tabIndex={-1}
    />
  );
}
