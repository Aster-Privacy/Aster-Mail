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
import { Fragment, useEffect, useRef } from "react";
import { Navigate, useLocation } from "react-router-dom";

import { use_auth } from "@/contexts/auth_context";
import { use_preferences } from "@/contexts/preferences_context";
import { FullPageLoader } from "@/components/common/full_page_loader";
import { take_support_return } from "@/lib/support_return";
import { set_view_cache_owner } from "@/lib/view_cache";
import { SUSPENDED_PATH, use_suspension_state } from "@/lib/suspension_state";

function dispatch_app_ready() {
  window.dispatchEvent(new CustomEvent("astermail:app-ready"));
}

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const {
    current_account_id,
    is_authenticated,
    is_loading,
    is_completing_registration,
  } = use_auth();
  const { is_loading: preferences_loading } = use_preferences();
  const location = useLocation();
  const dispatched = useRef(false);
  const suspension_state = use_suspension_state();

  const is_ready = !is_loading && (!is_authenticated || !preferences_loading);

  if (!is_loading) {
    set_view_cache_owner(is_authenticated ? current_account_id : null);
  }

  useEffect(() => {
    if (!is_ready || !is_authenticated) return;

    const support_return = take_support_return();

    if (support_return) window.location.replace(support_return);
  }, [is_ready, is_authenticated]);

  useEffect(() => {
    if (is_ready && !dispatched.current) {
      dispatched.current = true;
      dispatch_app_ready();
    }
  }, [is_ready]);

  if (is_loading || (is_authenticated && preferences_loading)) {
    return <FullPageLoader />;
  }

  if (!is_authenticated) {
    if (is_completing_registration) {
      return <FullPageLoader />;
    }

    const next_path = encodeURIComponent(
      location.pathname + location.search + location.hash,
    );

    return (
      <Navigate
        replace
        state={{ from: location }}
        to={"/sign-in?next=" + next_path}
      />
    );
  }

  if (suspension_state === "suspended") {
    return <Navigate replace to={SUSPENDED_PATH} />;
  }

  return <Fragment key={current_account_id}>{children}</Fragment>;
}
