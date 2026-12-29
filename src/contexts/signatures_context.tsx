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
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  ReactNode,
  useMemo,
} from "react";

import { show_toast } from "@/components/toast/simple_toast";
import { use_auth } from "@/contexts/auth_context";
import { use_i18n } from "@/lib/i18n/context";
import { format_signature_html } from "@/lib/signature_html";
import { use_preferences } from "@/contexts/preferences_context";
import {
  list_signatures,
  get_default_signature,
  get_signature_for_alias as resolve_signature_for_alias,
  type DecryptedSignature,
} from "@/services/api/signatures";

interface SignaturesContextType {
  signatures: DecryptedSignature[];
  default_signature: DecryptedSignature | null;
  is_loading: boolean;
  supports_address_lists: boolean;
  reload_signatures: () => Promise<void>;
  get_signature_by_id: (id: string) => DecryptedSignature | undefined;
  get_formatted_signature: (signature: DecryptedSignature | null) => string;
  resolve_signature: (alias_id: string | null) => DecryptedSignature | null;
}

const SignaturesContext = createContext<SignaturesContextType | null>(null);

interface SignaturesProviderProps {
  children: ReactNode;
}

const LOAD_RETRY_DELAYS_MS = [2_000, 4_000, 8_000, 20_000, 45_000];
const INITIAL_LOAD_DELAY_MS = 1_000;

export function SignaturesProvider({ children }: SignaturesProviderProps) {
  const { vault, is_authenticated, is_completing_registration } = use_auth();
  const { preferences } = use_preferences();
  const [signatures, set_signatures] = useState<DecryptedSignature[]>([]);
  const [default_signature, set_default_signature] =
    useState<DecryptedSignature | null>(null);
  const [is_loading, set_is_loading] = useState(true);
  const [supports_address_lists, set_supports_address_lists] = useState(false);
  const load_generation_ref = useRef(0);
  const warned_signatures_ref = useRef(new Set<string>());
  const { t } = use_i18n();
  const t_ref = useRef(t);

  t_ref.current = t;

  const load_signatures = useCallback(async () => {
    const this_generation = ++load_generation_ref.current;

    if (!vault || !is_authenticated || is_completing_registration) {
      set_signatures([]);
      set_default_signature(null);
      set_supports_address_lists(false);
      set_is_loading(false);

      return;
    }

    set_is_loading(true);

    let list_loaded = false;
    let default_loaded = false;

    for (
      let attempt = 0;
      attempt <= LOAD_RETRY_DELAYS_MS.length;
      attempt += 1
    ) {
      try {
        const [list_response, default_response] = await Promise.all([
          list_loaded ? Promise.resolve(null) : list_signatures(),
          default_loaded ? Promise.resolve(null) : get_default_signature(),
        ]);

        if (this_generation !== load_generation_ref.current) return;

        if (list_response && !list_response.error) {
          list_loaded = true;

          if (list_response.data) {
            set_signatures(list_response.data.signatures);
            set_supports_address_lists(
              list_response.data.supports_address_lists,
            );
          }
        }

        if (default_response && !default_response.error) {
          default_loaded = true;
          const loaded_default = default_response.data ?? null;

          set_default_signature(loaded_default);
        }
      } catch {
        if (this_generation !== load_generation_ref.current) return;
      }

      if (list_loaded && default_loaded) break;

      if (attempt < LOAD_RETRY_DELAYS_MS.length) {
        await new Promise((resolve) => {
          setTimeout(resolve, LOAD_RETRY_DELAYS_MS[attempt]);
        });

        if (this_generation !== load_generation_ref.current) return;
      }
    }

    set_is_loading(false);
  }, [vault, is_authenticated, is_completing_registration]);

  useEffect(() => {
    const timer = setTimeout(load_signatures, INITIAL_LOAD_DELAY_MS);

    return () => clearTimeout(timer);
  }, [load_signatures]);

  const get_signature_by_id = useCallback(
    (id: string): DecryptedSignature | undefined => {
      return signatures.find((sig) => sig.id === id);
    },
    [signatures],
  );

  const get_formatted_signature = useCallback(
    (signature: DecryptedSignature | null): string => {
      if (
        signature?.has_unchanged_images &&
        !warned_signatures_ref.current.has(signature.id)
      ) {
        warned_signatures_ref.current.add(signature.id);
        queueMicrotask(() =>
          show_toast(
            t_ref.current("common.metadata_not_removed", {
              names: signature.name,
            }),
            "warning",
          ),
        );
      }

      return format_signature_html(
        signature,
        preferences.show_signature_separator !== false,
      );
    },
    [preferences.show_signature_separator],
  );

  const resolve_signature = useCallback(
    (alias_id: string | null): DecryptedSignature | null => {
      return resolve_signature_for_alias(alias_id, signatures);
    },
    [signatures],
  );

  const value = useMemo(
    () => ({
      signatures,
      default_signature,
      is_loading,
      supports_address_lists,
      reload_signatures: load_signatures,
      get_signature_by_id,
      get_formatted_signature,
      resolve_signature,
    }),
    [
      signatures,
      default_signature,
      is_loading,
      supports_address_lists,
      load_signatures,
      get_signature_by_id,
      get_formatted_signature,
      resolve_signature,
    ],
  );

  return (
    <SignaturesContext.Provider value={value}>
      {children}
    </SignaturesContext.Provider>
  );
}

export function use_optional_signatures(): SignaturesContextType | null {
  return useContext(SignaturesContext) ?? null;
}

export function use_signatures(): SignaturesContextType {
  const context = useContext(SignaturesContext);

  if (!context) {
    throw new Error("use_signatures must be used within SignaturesProvider");
  }

  return context;
}
