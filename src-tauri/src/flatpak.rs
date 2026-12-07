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
use std::sync::OnceLock;

pub const APP_ID: &str = "org.astermail.Mail";

pub fn is_flatpak() -> bool {
    static IS_FLATPAK: OnceLock<bool> = OnceLock::new();

    *IS_FLATPAK.get_or_init(|| std::path::Path::new("/.flatpak-info").exists())
}

pub fn apply_config(config: &mut tauri::Config) {
    if !is_flatpak() {
        return;
    }

    config.identifier = APP_ID.to_string();
    config.app.enable_gtk_app_id = true;
}

pub fn init<R: tauri::Runtime>() -> tauri::plugin::TauriPlugin<R> {
    let script = if is_flatpak() {
        "window.__ASTER_FLATPAK__ = true;"
    } else {
        ""
    };

    tauri::plugin::Builder::new("aster-flatpak")
        .js_init_script(script.to_string())
        .build()
}

pub mod fonts;

pub mod secret;

pub mod notification {
    use ashpd::desktop::notification::{Action, Notification, NotificationProxy};
    use futures_util::StreamExt;
    use tokio::sync::OnceCell;

    use crate::mail_notification::{self, NotificationOpen};

    const OPEN_ACTION: &str = "open";

    async fn proxy(app: &tauri::AppHandle) -> Result<&'static NotificationProxy, String> {
        static PROXY: OnceCell<NotificationProxy> = OnceCell::const_new();
        static LISTENER: OnceCell<()> = OnceCell::const_new();

        let proxy = PROXY
            .get_or_try_init(|| async { NotificationProxy::new().await.map_err(|e| e.to_string()) })
            .await?;

        LISTENER
            .get_or_try_init(|| async {
                let mut actions = proxy
                    .receive_action_invoked()
                    .await
                    .map_err(|e| e.to_string())?;
                let app = app.clone();

                tauri::async_runtime::spawn(async move {
                    while let Some(action) = actions.next().await {
                        handle_action(&app, &action);
                    }
                });

                Ok::<(), String>(())
            })
            .await?;

        Ok(proxy)
    }

    fn handle_action(app: &tauri::AppHandle, action: &Action) {
        if action.name() != OPEN_ACTION {
            return;
        }

        let open = action
            .parameter()
            .first()
            .and_then(|value| <&str>::try_from(&**value).ok())
            .and_then(mail_notification::parse_open_url)
            .unwrap_or(NotificationOpen { email_id: None });

        mail_notification::activate(app, open);
    }

    pub async fn show(
        app: &tauri::AppHandle,
        title: &str,
        body: &str,
        launch: &str,
    ) -> std::result::Result<(), String> {
        let proxy = proxy(app).await?;
        let id = mail_notification::PORTAL_SLOTS_IN_USE.next_id();
        let notification = Notification::new(title)
            .body(body)
            .default_action(OPEN_ACTION)
            .default_action_target(launch);

        proxy
            .add_notification(&id, notification)
            .await
            .map_err(|e| e.to_string())
    }

    pub async fn clear(app: &tauri::AppHandle) -> std::result::Result<(), String> {
        let proxy = proxy(app).await?;
        let ids = mail_notification::PORTAL_SLOTS_IN_USE.ids_to_remove();

        mail_notification::remove_portal_notifications(ids, |id| async move {
            proxy
                .remove_notification(&id)
                .await
                .map_err(|e| e.to_string())
        })
        .await
    }
}

pub mod open_uri {
    use std::fs::File;
    use std::os::fd::AsFd;
    use std::path::Path;

    use ashpd::desktop::open_uri::{OpenDirectoryRequest, OpenFileRequest};

    pub async fn open_file(path: &Path) -> std::result::Result<(), String> {
        let file = File::open(path).map_err(|e| e.to_string())?;

        OpenFileRequest::default()
            .ask(false)
            .send_file(&file.as_fd())
            .await
            .map(|_| ())
            .map_err(|e| e.to_string())
    }

    pub async fn reveal(path: &Path) -> std::result::Result<(), String> {
        let file = File::open(path).map_err(|e| e.to_string())?;

        OpenDirectoryRequest::default()
            .send(&file.as_fd())
            .await
            .map(|_| ())
            .map_err(|e| e.to_string())
    }
}
