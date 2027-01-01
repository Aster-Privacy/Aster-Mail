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
import { Component, ReactNode, useState } from "react";
import {
  ChunkRecoveryFallbackView,
  ComposeErrorFallbackView,
  EmailErrorFallbackView,
  Button,
  Island,
  IslandRow,
} from "@aster/ui";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/solid";

import { FullPageLoader } from "@/components/common/full_page_loader";
import { MessagePage } from "@/components/common/message_page";
import { copy_text_or_throw } from "@/utils/copy_text";
import { show_toast } from "@/components/toast/simple_toast";
import { open_external } from "@/utils/open_link";
import { use_i18n } from "@/lib/i18n/context";
import {
  error_message_of,
  is_chunk_load_error,
  trigger_chunk_recovery,
} from "@/lib/chunk_recovery";
import { error_kind, report_client_error } from "@/services/error_reporter";
import { hard_flush_and_reload } from "@/lib/version_check";
import { status_page_url } from "@/lib/site_hosts";

const RENDER_ERROR_FEATURE = "react_render";

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  reset_key?: unknown;
  on_error?: (error: Error, error_info: React.ErrorInfo) => void;
}

interface ErrorBoundaryState {
  has_error: boolean;
  error: Error | null;
  is_recovering: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { has_error: false, error: null, is_recovering: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { has_error: true, error, is_recovering: false };
  }

  componentDidCatch(error: Error, error_info: React.ErrorInfo): void {
    if (is_chunk_load_error(error_message_of(error))) {
      if (trigger_chunk_recovery()) this.setState({ is_recovering: true });
    } else {
      report_client_error({
        feature: RENDER_ERROR_FEATURE,
        error_code: error_kind(error),
      });
    }

    this.props.on_error?.(error, error_info);
  }

  componentDidUpdate(previous_props: ErrorBoundaryProps): void {
    if (
      this.state.has_error &&
      !this.state.is_recovering &&
      !Object.is(previous_props.reset_key, this.props.reset_key)
    ) {
      this.setState({ has_error: false, error: null, is_recovering: false });
    }
  }

  render(): ReactNode {
    if (this.state.has_error) {
      if (this.state.is_recovering) {
        return <ChunkRecoveryFallback />;
      }

      if (this.props.fallback !== undefined) {
        return this.props.fallback;
      }

      const error = this.state.error;

      return <ErrorBoundaryFallback error={error} />;
    }

    return this.props.children;
  }
}

function load_fresh_copy(): void {
  if (navigator.onLine === false) {
    window.location.reload();

    return;
  }
  void hard_flush_and_reload();
}

function ErrorBoundaryFallback({ error }: { error: Error | null }) {
  const { t } = use_i18n();
  const [is_open, set_is_open] = useState(false);
  const [is_restarting, set_is_restarting] = useState(false);
  const error_text = [error?.message, error?.stack]
    .filter(Boolean)
    .join("\n\n");

  const handle_copy = async () => {
    try {
      await copy_text_or_throw(error_text);
      show_toast(t("common.error_copied_to_clipboard"), "success");
    } catch (error) {
      if (import.meta.env.DEV) console.error(error);
      show_toast(t("common.failed_to_copy"), "error");
    }
  };

  const restart = () => {
    set_is_restarting(true);
    load_fresh_copy();
  };

  if (is_restarting) return <FullPageLoader />;

  return (
    <MessagePage
      is_contained
      description={t("common.error_page_body")}
      title={t("common.something_went_wrong")}
    >
      <Button className="w-full" size="xl" variant="depth" onClick={restart}>
        {t("common.try_again")}
      </Button>
      <Button
        className="w-full"
        size="xl"
        variant="secondary"
        onClick={() => open_external(status_page_url())}
      >
        {t("common.view_status")}
      </Button>
      {error_text && (
        <Island className="mt-3 text-start">
          <IslandRow
            label={t("common.error_details")}
            trailing={
              is_open ? (
                <ChevronUpIcon className="h-4 w-4 text-txt-muted" />
              ) : (
                <ChevronDownIcon className="h-4 w-4 text-txt-muted" />
              )
            }
            on_press={() => set_is_open((open) => !open)}
          />
          {is_open && (
            <div className="p-4">
              <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-words font-mono text-xs text-txt-secondary">
                {error_text}
              </pre>
              <Button
                className="mt-3 w-full"
                size="md"
                variant="secondary"
                onClick={() => void handle_copy()}
              >
                {t("common.copy")}
              </Button>
            </div>
          )}
        </Island>
      )}
    </MessagePage>
  );
}

interface EmailErrorFallbackProps {
  on_retry?: () => void;
}

export function EmailErrorFallback({ on_retry }: EmailErrorFallbackProps) {
  const { t } = use_i18n();

  return (
    <EmailErrorFallbackView
      description={t("common.email_render_error")}
      retry_label={t("common.try_again")}
      title={t("common.unable_to_display_email")}
      on_retry={on_retry}
    />
  );
}

export function ComposeErrorFallback() {
  const { t } = use_i18n();

  return (
    <ComposeErrorFallbackView
      description={t("common.composer_load_error")}
      title={t("common.unable_to_load_composer")}
    />
  );
}

function ChunkRecoveryFallback() {
  const { t } = use_i18n();

  return <ChunkRecoveryFallbackView label={t("common.loading")} />;
}
