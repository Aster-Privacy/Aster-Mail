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
import { useCallback, useEffect, useRef, useState } from "react";

const READY_TIMEOUT_MS = 15000;

interface SubmitWhenReadyOptions {
  is_ready: boolean;
  on_submit: () => void;
  on_timeout: () => void;
}

export function use_submit_when_ready({
  is_ready,
  on_submit,
  on_timeout,
}: SubmitWhenReadyOptions) {
  const [is_waiting, set_is_waiting] = useState(false);
  const submit_ref = useRef(on_submit);
  const timeout_ref = useRef(on_timeout);

  submit_ref.current = on_submit;
  timeout_ref.current = on_timeout;

  useEffect(() => {
    if (!is_waiting) {
      return;
    }

    if (is_ready) {
      set_is_waiting(false);
      submit_ref.current();

      return;
    }

    const timer = window.setTimeout(() => {
      set_is_waiting(false);
      timeout_ref.current();
    }, READY_TIMEOUT_MS);

    return () => window.clearTimeout(timer);
  }, [is_ready, is_waiting]);

  const submit = useCallback(() => {
    if (is_ready) {
      submit_ref.current();
    } else {
      set_is_waiting(true);
    }
  }, [is_ready]);

  return { is_waiting, submit };
}
