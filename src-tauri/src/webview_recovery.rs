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
use std::collections::VecDeque;
use std::sync::Mutex;
use std::time::{Duration, Instant};

use tauri::Manager;
use webkit2gtk::{WebProcessTerminationReason, WebViewExt};

const RECOVERY_WINDOW: Duration = Duration::from_secs(60);
const MAX_RECOVERIES_IN_WINDOW: usize = 3;

pub struct RecoveryLimiter {
    attempts: Mutex<VecDeque<Instant>>,
}

impl RecoveryLimiter {
    pub const fn new() -> Self {
        Self {
            attempts: Mutex::new(VecDeque::new()),
        }
    }

    pub fn allow(&self, now: Instant) -> bool {
        let mut attempts = self.attempts.lock().unwrap_or_else(|e| e.into_inner());
        while let Some(oldest) = attempts.front() {
            if now.saturating_duration_since(*oldest) >= RECOVERY_WINDOW {
                attempts.pop_front();
            } else {
                break;
            }
        }
        if attempts.len() >= MAX_RECOVERIES_IN_WINDOW {
            return false;
        }
        attempts.push_back(now);
        true
    }
}

pub fn describe(reason: &WebProcessTerminationReason) -> &'static str {
    match reason {
        WebProcessTerminationReason::Crashed => "crashed",
        WebProcessTerminationReason::ExceededMemoryLimit => "exceeded its memory limit",
        WebProcessTerminationReason::TerminatedByApi => "was terminated by the app",
        _ => "ended for an unknown reason",
    }
}

pub fn should_reload(reason: &WebProcessTerminationReason) -> bool {
    !matches!(reason, WebProcessTerminationReason::TerminatedByApi)
}

pub fn watch(window: &tauri::WebviewWindow) {
    let app = window.app_handle().clone();
    let result = window.with_webview(move |platform| {
        let limiter = std::sync::Arc::new(RecoveryLimiter::new());
        platform
            .inner()
            .connect_web_process_terminated(move |view, reason| {
                crate::boot_guard::log_line(&format!("web process {}", describe(&reason)));
                if !should_reload(&reason) || !limiter.allow(Instant::now()) {
                    return;
                }
                view.reload();
                crate::window_repaint::repaint_after_show(&app);
            });
    });
    if result.is_err() {
        crate::boot_guard::log_line("could not watch the web process");
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn allows_a_few_recoveries_then_stops() {
        let limiter = RecoveryLimiter::new();
        let start = Instant::now();
        for step in 0..MAX_RECOVERIES_IN_WINDOW {
            assert!(limiter.allow(start + Duration::from_secs(step as u64)));
        }
        assert!(!limiter.allow(start + Duration::from_secs(10)));
    }

    #[test]
    fn allows_again_after_the_window_passes() {
        let limiter = RecoveryLimiter::new();
        let start = Instant::now();
        for _ in 0..MAX_RECOVERIES_IN_WINDOW {
            assert!(limiter.allow(start));
        }
        assert!(!limiter.allow(start + Duration::from_secs(59)));
        assert!(limiter.allow(start + RECOVERY_WINDOW));
    }

    #[test]
    fn skips_terminations_the_app_asked_for() {
        assert!(!should_reload(&WebProcessTerminationReason::TerminatedByApi));
        assert!(should_reload(&WebProcessTerminationReason::Crashed));
        assert!(should_reload(&WebProcessTerminationReason::ExceededMemoryLimit));
    }
}
