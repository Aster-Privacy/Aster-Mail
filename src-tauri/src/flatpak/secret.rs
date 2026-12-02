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
use std::future::Future;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{mpsc, Mutex, OnceLock};
use std::time::{Duration, Instant};

use oo7::Keyring;
use tokio::runtime::Runtime;
use tokio::sync::OnceCell;

const PORTAL_TIMEOUT: Duration = Duration::from_secs(60);
const PORTAL_STALL_BACKOFF: Duration = Duration::from_secs(120);
const APP_DATA_DIR: &str = "com.astermail.mail";
const NATIVE_MARKER_DIR: &str = "secret_service_entries";
const ABSENT_DBUS_ERRORS: [&str; 4] = [
    "org.freedesktop.DBus.Error.ServiceUnknown",
    "org.freedesktop.DBus.Error.NameHasNoOwner",
    "org.freedesktop.DBus.Error.UnknownInterface",
    "org.freedesktop.DBus.Error.UnknownMethod",
];

static PORTAL_ABSENT: AtomicBool = AtomicBool::new(false);
static PORTAL_STALLED_AT: Mutex<Option<Instant>> = Mutex::new(None);

#[derive(Debug, Clone, PartialEq, Eq)]
pub(crate) enum Lookup {
    Found(String),
    Missing,
    Failed(String),
}

pub(crate) trait SecretStore {
    fn get(&self) -> Lookup;
    fn set(&self, value: &str) -> Result<(), String>;
    fn delete(&self) -> Result<(), String>;
    fn holds_data(&self) -> bool;
    fn release(&self);
}

pub(crate) fn resolve_read(
    first: Lookup,
    first_holds_data: bool,
    second: impl FnOnce() -> Lookup,
    second_holds_data: bool,
) -> Result<Option<String>, String> {
    let first_error = match first {
        Lookup::Found(value) => return Ok(Some(value)),
        Lookup::Missing => None,
        Lookup::Failed(error) => Some(error),
    };
    let second_error = match second() {
        Lookup::Found(value) => return Ok(Some(value)),
        Lookup::Missing => None,
        Lookup::Failed(error) => Some(error),
    };

    match (first_error, second_error) {
        (Some(error), _) if first_holds_data => Err(error),
        (_, Some(error)) if second_holds_data => Err(error),
        _ => Ok(None),
    }
}

pub(crate) fn resolve_delete(results: Vec<(Result<(), String>, bool)>) -> Result<(), String> {
    let failures: Vec<String> = results
        .into_iter()
        .filter_map(|(result, held)| match result {
            Err(error) if held => Some(error),
            _ => None,
        })
        .collect();

    if failures.is_empty() {
        Ok(())
    } else {
        Err(failures.join("; "))
    }
}

pub(crate) fn read_secret(
    portal: &impl SecretStore,
    native: &impl SecretStore,
    legacy: &impl SecretStore,
) -> Result<Option<String>, String> {
    let found = if native.holds_data() {
        let first = native.get();

        resolve_read(first, true, || portal.get(), portal.holds_data())?
    } else {
        let first = portal.get();
        let portal_holds_data = portal.holds_data();

        resolve_read(first, portal_holds_data, || native.get(), false)?
    };

    match found {
        Some(value) => Ok(Some(value)),
        None => match legacy.get() {
            Lookup::Found(value) => Ok(Some(value)),
            Lookup::Missing => Ok(None),
            Lookup::Failed(error) => Err(error),
        },
    }
}

pub(crate) fn write_secret(
    portal: &impl SecretStore,
    native: &impl SecretStore,
    legacy: &impl SecretStore,
    value: &str,
) -> Result<(), String> {
    match portal.set(value) {
        Ok(()) => {
            if native.holds_data() {
                native.release();
            }
        }
        Err(portal_error) => native.set(value).map_err(|native_error| {
            format!("secret portal: {portal_error}; secret service: {native_error}")
        })?,
    }
    legacy.release();
    Ok(())
}

pub(crate) fn delete_secret(
    portal: &impl SecretStore,
    native: &impl SecretStore,
    legacy: &impl SecretStore,
) -> Result<(), String> {
    let portal_held = portal.holds_data();
    let native_held = native.holds_data();
    let portal_result = portal.delete();
    let native_result = native.delete();
    let legacy_result = legacy.delete();

    resolve_delete(vec![
        (portal_result, portal_held),
        (native_result, native_held),
        (legacy_result, true),
    ])
}

fn is_absent_dbus_error(name: &str) -> bool {
    ABSENT_DBUS_ERRORS.contains(&name)
}

fn is_absent_zbus_error(error: &oo7::zbus::Error) -> bool {
    match error {
        oo7::zbus::Error::MethodError(name, _, _) => is_absent_dbus_error(name.as_str()),
        oo7::zbus::Error::FDO(error) => matches!(
            **error,
            oo7::zbus::fdo::Error::ServiceUnknown(_)
                | oo7::zbus::fdo::Error::NameHasNoOwner(_)
                | oo7::zbus::fdo::Error::UnknownInterface(_)
                | oo7::zbus::fdo::Error::UnknownMethod(_)
        ),
        _ => false,
    }
}

pub(crate) fn is_portal_absent(error: &oo7::Error) -> bool {
    let oo7::Error::File(error) = error else {
        return false;
    };

    match &**error {
        oo7::file::Error::Portal(oo7::ashpd::Error::PortalNotFound(_)) => true,
        oo7::file::Error::Portal(oo7::ashpd::Error::Zbus(error)) => is_absent_zbus_error(error),
        _ => false,
    }
}

pub(crate) fn portal_keyring_paths(data_dir: &Path) -> [PathBuf; 2] {
    let keyrings = data_dir.join("keyrings");

    [
        keyrings.join("default.keyring"),
        keyrings.join("v1").join("default.keyring"),
    ]
}

pub(crate) fn native_service(service: &str) -> String {
    format!("{}/{}", super::APP_ID, service)
}

pub(crate) fn marker_file_name(service: &str, user: &str) -> String {
    let clean = |value: &str| -> String {
        value
            .chars()
            .map(|c| {
                if c.is_ascii_alphanumeric() || c == '.' || c == '-' || c == '_' {
                    c
                } else {
                    '_'
                }
            })
            .collect()
    };

    format!("{}__{}", clean(service), clean(user))
}

fn portal_stalled() -> bool {
    let Ok(stalled_at) = PORTAL_STALLED_AT.lock() else {
        return false;
    };

    stalled_at.is_some_and(|at| at.elapsed() < PORTAL_STALL_BACKOFF)
}

fn mark_portal_stalled() {
    if let Ok(mut stalled_at) = PORTAL_STALLED_AT.lock() {
        *stalled_at = Some(Instant::now());
    }
}

fn runtime() -> Result<&'static Runtime, String> {
    static RUNTIME: OnceLock<Result<Runtime, String>> = OnceLock::new();

    RUNTIME
        .get_or_init(|| {
            tokio::runtime::Builder::new_multi_thread()
                .worker_threads(1)
                .thread_name("aster-secret-portal")
                .enable_all()
                .build()
                .map_err(|e| e.to_string())
        })
        .as_ref()
        .map_err(|e| e.clone())
}

fn block_on<T, F>(future: F, on_timeout: fn()) -> Result<T, String>
where
    T: Send + 'static,
    F: Future<Output = Result<T, String>> + Send + 'static,
{
    let (tx, rx) = mpsc::sync_channel(1);

    runtime()?.spawn(async move {
        let result = match tokio::time::timeout(PORTAL_TIMEOUT, future).await {
            Ok(result) => result,
            Err(_) => {
                on_timeout();
                Err("secret storage timed out".to_string())
            }
        };
        let _ = tx.send(result);
    });

    rx.recv()
        .map_err(|_| "secret storage task stopped".to_string())?
}

fn run<T, F>(future: F) -> Result<T, String>
where
    T: Send + 'static,
    F: Future<Output = Result<T, String>> + Send + 'static,
{
    if PORTAL_ABSENT.load(Ordering::Relaxed) {
        return Err("secret portal is not available".to_string());
    }
    if portal_stalled() {
        return Err("secret portal is not responding".to_string());
    }

    block_on(future, mark_portal_stalled)
}

async fn keyring() -> Result<&'static Keyring, String> {
    static KEYRING: OnceCell<Keyring> = OnceCell::const_new();

    KEYRING
        .get_or_try_init(|| async {
            Keyring::sandboxed().await.map_err(|e| {
                if is_portal_absent(&e) {
                    PORTAL_ABSENT.store(true, Ordering::Relaxed);
                }
                e.to_string()
            })
        })
        .await
}

fn attributes<'a>(service: &'a str, user: &'a str) -> [(&'static str, &'a str); 2] {
    [("service", service), ("username", user)]
}

pub fn get(service: &str, user: &str) -> Result<Option<String>, String> {
    let (service, user) = (service.to_string(), user.to_string());

    run(async move {
        let items = keyring()
            .await?
            .search_items(&attributes(&service, &user))
            .await
            .map_err(|e| e.to_string())?;
        let Some(item) = items.first() else {
            return Ok(None);
        };
        let secret = item.secret().await.map_err(|e| e.to_string())?;

        std::str::from_utf8(secret.as_bytes())
            .map(|value| Some(value.to_string()))
            .map_err(|_| "stored secret is not valid UTF-8".to_string())
    })
}

pub fn set(service: &str, user: &str, value: &str) -> Result<(), String> {
    let (service, user, value) = (service.to_string(), user.to_string(), value.to_string());

    run(async move {
        keyring()
            .await?
            .create_item(
                &format!("Aster Mail ({user})"),
                &attributes(&service, &user),
                value.as_str(),
                true,
            )
            .await
            .map_err(|e| e.to_string())
    })
}

pub fn delete(service: &str, user: &str) -> Result<(), String> {
    let (service, user) = (service.to_string(), user.to_string());

    run(async move {
        keyring()
            .await?
            .delete(&attributes(&service, &user))
            .await
            .map_err(|e| e.to_string())
    })
}

pub struct PortalStore {
    service: String,
    user: String,
}

impl SecretStore for PortalStore {
    fn get(&self) -> Lookup {
        match get(&self.service, &self.user) {
            Ok(Some(value)) => Lookup::Found(value),
            Ok(None) => Lookup::Missing,
            Err(error) => Lookup::Failed(error),
        }
    }

    fn set(&self, value: &str) -> Result<(), String> {
        set(&self.service, &self.user, value)
    }

    fn delete(&self) -> Result<(), String> {
        delete(&self.service, &self.user)
    }

    fn holds_data(&self) -> bool {
        dirs::data_dir().is_some_and(|dir| portal_keyring_paths(&dir).iter().any(|p| p.exists()))
    }

    fn release(&self) {}
}

pub struct NativeStore {
    entry: Result<keyring::Entry, String>,
    marker: Option<PathBuf>,
}

impl NativeStore {
    fn new(service: &str, user: &str) -> Self {
        let marker = dirs::data_local_dir().map(|dir| {
            dir.join(APP_DATA_DIR)
                .join(NATIVE_MARKER_DIR)
                .join(marker_file_name(service, user))
        });

        Self {
            entry: keyring::Entry::new(&native_service(service), user).map_err(|e| e.to_string()),
            marker,
        }
    }

    fn write_marker(&self) {
        let Some(path) = &self.marker else {
            return;
        };
        let result = path
            .parent()
            .map_or(Ok(()), std::fs::create_dir_all)
            .and_then(|()| std::fs::write(path, b""));

        if let Err(error) = result {
            tracing::warn!("secret service fallback marker could not be saved: {}", error);
        }
    }

    fn clear_marker(&self) {
        if let Some(path) = &self.marker {
            let _ = std::fs::remove_file(path);
        }
    }
}

impl SecretStore for NativeStore {
    fn get(&self) -> Lookup {
        let entry = match &self.entry {
            Ok(entry) => entry,
            Err(error) => return Lookup::Failed(error.clone()),
        };

        match entry.get_password() {
            Ok(value) => Lookup::Found(value),
            Err(keyring::Error::NoEntry) => Lookup::Missing,
            Err(error) => Lookup::Failed(error.to_string()),
        }
    }

    fn set(&self, value: &str) -> Result<(), String> {
        let entry = self.entry.as_ref().map_err(|e| e.clone())?;

        entry.set_password(value).map_err(|e| e.to_string())?;
        self.write_marker();
        Ok(())
    }

    fn delete(&self) -> Result<(), String> {
        let entry = self.entry.as_ref().map_err(|e| e.clone())?;

        match entry.delete_credential() {
            Ok(()) | Err(keyring::Error::NoEntry) => {
                self.clear_marker();
                Ok(())
            }
            Err(error) => Err(error.to_string()),
        }
    }

    fn holds_data(&self) -> bool {
        self.marker.as_ref().is_some_and(|path| path.exists())
    }

    fn release(&self) {
        let _ = self.delete();
        self.clear_marker();
    }
}

async fn host_keyring() -> Result<&'static Keyring, String> {
    static HOST_KEYRING: OnceCell<Keyring> = OnceCell::const_new();

    HOST_KEYRING
        .get_or_try_init(|| async { Keyring::host().await.map_err(|e| e.to_string()) })
        .await
}

async fn legacy_items(service: &str, user: &str) -> Option<Vec<oo7::Item>> {
    let items = host_keyring()
        .await
        .ok()?
        .search_items(&attributes(service, user))
        .await
        .ok()?;
    let mut matched = Vec::new();

    for item in items {
        let written_by_portal_fallback = item
            .attributes()
            .await
            .map(|attributes| !attributes.contains_key("application"))
            .unwrap_or(false);

        if written_by_portal_fallback {
            matched.push(item);
        }
    }

    Some(matched)
}

pub struct LegacyHostStore {
    service: String,
    user: String,
}

impl SecretStore for LegacyHostStore {
    fn get(&self) -> Lookup {
        let (service, user) = (self.service.clone(), self.user.clone());
        let result = block_on(
            async move {
                let Some(items) = legacy_items(&service, &user).await else {
                    return Ok(None);
                };
                let Some(item) = items.first() else {
                    return Ok(None);
                };
                if item.is_locked().await.unwrap_or(false) {
                    item.unlock().await.map_err(|e| e.to_string())?;
                }
                let secret = item.secret().await.map_err(|e| e.to_string())?;

                std::str::from_utf8(secret.as_bytes())
                    .map(|value| Some(value.to_string()))
                    .map_err(|_| "stored secret is not valid UTF-8".to_string())
            },
            || {},
        );

        match result {
            Ok(Some(value)) => Lookup::Found(value),
            Ok(None) => Lookup::Missing,
            Err(error) => Lookup::Failed(error),
        }
    }

    fn set(&self, _value: &str) -> Result<(), String> {
        Err("the host secret service is read only here".to_string())
    }

    fn delete(&self) -> Result<(), String> {
        let (service, user) = (self.service.clone(), self.user.clone());

        block_on(
            async move {
                for item in legacy_items(&service, &user).await.unwrap_or_default() {
                    item.delete().await.map_err(|e| e.to_string())?;
                }
                Ok(())
            },
            || {},
        )
    }

    fn holds_data(&self) -> bool {
        false
    }

    fn release(&self) {
        let _ = self.delete();
    }
}

fn store_error(message: String) -> keyring::Error {
    keyring::Error::PlatformFailure(message.into())
}

pub enum Entry {
    Native(keyring::Entry),
    Sandboxed {
        portal: PortalStore,
        native: NativeStore,
        legacy: LegacyHostStore,
    },
}

impl Entry {
    pub fn new(service: &str, user: &str) -> keyring::Result<Self> {
        if super::is_flatpak() {
            return Ok(Self::Sandboxed {
                portal: PortalStore {
                    service: service.to_string(),
                    user: user.to_string(),
                },
                native: NativeStore::new(service, user),
                legacy: LegacyHostStore {
                    service: service.to_string(),
                    user: user.to_string(),
                },
            });
        }

        keyring::Entry::new(service, user).map(Self::Native)
    }

    pub fn get_password(&self) -> keyring::Result<String> {
        match self {
            Self::Native(entry) => entry.get_password(),
            Self::Sandboxed {
                portal,
                native,
                legacy,
            } => match read_secret(portal, native, legacy) {
                Ok(Some(value)) => Ok(value),
                Ok(None) => Err(keyring::Error::NoEntry),
                Err(error) => Err(store_error(error)),
            },
        }
    }

    pub fn set_password(&self, value: &str) -> keyring::Result<()> {
        match self {
            Self::Native(entry) => entry.set_password(value),
            Self::Sandboxed {
                portal,
                native,
                legacy,
            } => write_secret(portal, native, legacy, value).map_err(store_error),
        }
    }

    pub fn delete_credential(&self) -> keyring::Result<()> {
        match self {
            Self::Native(entry) => entry.delete_credential(),
            Self::Sandboxed {
                portal,
                native,
                legacy,
            } => delete_secret(portal, native, legacy).map_err(store_error),
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::cell::{Cell, RefCell};
    use std::rc::Rc;

    #[derive(Default)]
    struct Backend {
        value: RefCell<Option<String>>,
        reachable: Cell<bool>,
        holds: Cell<bool>,
        reads: Cell<usize>,
    }

    impl Backend {
        fn up() -> Rc<Self> {
            let backend = Self::default();
            backend.reachable.set(true);
            Rc::new(backend)
        }

        fn down() -> Rc<Self> {
            Rc::new(Self::default())
        }
    }

    struct FakePortal(Rc<Backend>);
    struct FakeNative(Rc<Backend>);

    impl SecretStore for FakePortal {
        fn get(&self) -> Lookup {
            self.0.reads.set(self.0.reads.get() + 1);
            if !self.0.reachable.get() {
                return Lookup::Failed("portal down".to_string());
            }
            self.0
                .value
                .borrow()
                .clone()
                .map_or(Lookup::Missing, Lookup::Found)
        }

        fn set(&self, value: &str) -> Result<(), String> {
            if !self.0.reachable.get() {
                return Err("portal down".to_string());
            }
            *self.0.value.borrow_mut() = Some(value.to_string());
            self.0.holds.set(true);
            Ok(())
        }

        fn delete(&self) -> Result<(), String> {
            if !self.0.reachable.get() {
                return Err("portal down".to_string());
            }
            *self.0.value.borrow_mut() = None;
            Ok(())
        }

        fn holds_data(&self) -> bool {
            self.0.holds.get()
        }

        fn release(&self) {}
    }

    impl SecretStore for FakeNative {
        fn get(&self) -> Lookup {
            self.0.reads.set(self.0.reads.get() + 1);
            if !self.0.reachable.get() {
                return Lookup::Failed("native down".to_string());
            }
            self.0
                .value
                .borrow()
                .clone()
                .map_or(Lookup::Missing, Lookup::Found)
        }

        fn set(&self, value: &str) -> Result<(), String> {
            if !self.0.reachable.get() {
                return Err("native down".to_string());
            }
            *self.0.value.borrow_mut() = Some(value.to_string());
            self.0.holds.set(true);
            Ok(())
        }

        fn delete(&self) -> Result<(), String> {
            if !self.0.reachable.get() {
                return Err("native down".to_string());
            }
            *self.0.value.borrow_mut() = None;
            self.0.holds.set(false);
            Ok(())
        }

        fn holds_data(&self) -> bool {
            self.0.holds.get()
        }

        fn release(&self) {
            let _ = self.delete();
            self.0.holds.set(false);
        }
    }

    struct FakeLegacy(Rc<Backend>);

    impl SecretStore for FakeLegacy {
        fn get(&self) -> Lookup {
            self.0.reads.set(self.0.reads.get() + 1);
            if !self.0.reachable.get() {
                return Lookup::Missing;
            }
            self.0
                .value
                .borrow()
                .clone()
                .map_or(Lookup::Missing, Lookup::Found)
        }

        fn set(&self, _value: &str) -> Result<(), String> {
            Err("read only".to_string())
        }

        fn delete(&self) -> Result<(), String> {
            if self.0.reachable.get() {
                *self.0.value.borrow_mut() = None;
            }
            Ok(())
        }

        fn holds_data(&self) -> bool {
            false
        }

        fn release(&self) {
            let _ = self.delete();
        }
    }

    fn stores(portal: &Rc<Backend>, native: &Rc<Backend>) -> (FakePortal, FakeNative, FakeLegacy) {
        with_legacy(portal, native, &Backend::down())
    }

    fn with_legacy(
        portal: &Rc<Backend>,
        native: &Rc<Backend>,
        legacy: &Rc<Backend>,
    ) -> (FakePortal, FakeNative, FakeLegacy) {
        (
            FakePortal(portal.clone()),
            FakeNative(native.clone()),
            FakeLegacy(legacy.clone()),
        )
    }

    #[test]
    fn key_from_the_old_host_fallback_is_still_found() {
        let (portal, native, legacy) = (Backend::down(), Backend::up(), Backend::up());
        *legacy.value.borrow_mut() = Some("legacy".to_string());
        let (p, n, l) = with_legacy(&portal, &native, &legacy);

        assert_eq!(read_secret(&p, &n, &l), Ok(Some("legacy".to_string())));
    }

    #[test]
    fn old_host_fallback_key_moves_on_the_next_write() {
        let (portal, native, legacy) = (Backend::down(), Backend::up(), Backend::up());
        *legacy.value.borrow_mut() = Some("legacy".to_string());
        let (p, n, l) = with_legacy(&portal, &native, &legacy);

        assert_eq!(write_secret(&p, &n, &l, "legacy"), Ok(()));
        assert!(legacy.value.borrow().is_none());
        assert_eq!(read_secret(&p, &n, &l), Ok(Some("legacy".to_string())));
    }

    #[test]
    fn old_host_fallback_key_is_not_consulted_when_a_newer_key_exists() {
        let (portal, native, legacy) = (Backend::up(), Backend::up(), Backend::up());
        *portal.value.borrow_mut() = Some("portal".to_string());
        portal.holds.set(true);
        *legacy.value.borrow_mut() = Some("legacy".to_string());
        let (p, n, l) = with_legacy(&portal, &native, &legacy);

        assert_eq!(read_secret(&p, &n, &l), Ok(Some("portal".to_string())));
        assert_eq!(legacy.reads.get(), 0);
    }

    #[test]
    fn delete_clears_the_old_host_fallback_key() {
        let (portal, native, legacy) = (Backend::up(), Backend::up(), Backend::up());
        *legacy.value.borrow_mut() = Some("legacy".to_string());
        let (p, n, l) = with_legacy(&portal, &native, &legacy);

        assert_eq!(delete_secret(&p, &n, &l), Ok(()));
        assert_eq!(read_secret(&p, &n, &l), Ok(None));
    }

    #[test]
    fn portal_value_wins_without_asking_the_secret_service() {
        let (portal, native) = (Backend::up(), Backend::up());
        *portal.value.borrow_mut() = Some("portal".to_string());
        portal.holds.set(true);
        let (p, n, l) = stores(&portal, &native);

        assert_eq!(read_secret(&p, &n, &l), Ok(Some("portal".to_string())));
        assert_eq!(native.reads.get(), 0);
    }

    #[test]
    fn missing_portal_with_empty_secret_service_reads_as_no_key() {
        let (portal, native) = (Backend::down(), Backend::up());
        let (p, n, l) = stores(&portal, &native);

        assert_eq!(read_secret(&p, &n, &l), Ok(None));
    }

    #[test]
    fn missing_portal_and_blocked_secret_service_reads_as_no_key() {
        let (portal, native) = (Backend::down(), Backend::down());
        let (p, n, l) = stores(&portal, &native);

        assert_eq!(read_secret(&p, &n, &l), Ok(None));
    }

    #[test]
    fn working_portal_without_secret_service_keeps_no_key_semantics() {
        let (portal, native) = (Backend::up(), Backend::down());
        let (p, n, l) = stores(&portal, &native);

        assert_eq!(read_secret(&p, &n, &l), Ok(None));
    }

    #[test]
    fn unreadable_portal_keyring_is_reported_instead_of_missing() {
        let (portal, native) = (Backend::down(), Backend::up());
        portal.holds.set(true);
        let (p, n, l) = stores(&portal, &native);

        assert_eq!(read_secret(&p, &n, &l), Err("portal down".to_string()));
    }

    #[test]
    fn secret_service_value_is_found_when_the_portal_has_none() {
        let (portal, native) = (Backend::up(), Backend::up());
        *native.value.borrow_mut() = Some("native".to_string());
        let (p, n, l) = stores(&portal, &native);

        assert_eq!(read_secret(&p, &n, &l), Ok(Some("native".to_string())));
    }

    #[test]
    fn fallback_write_is_read_back_after_a_restart() {
        let (portal, native) = (Backend::down(), Backend::up());
        let (p, n, l) = stores(&portal, &native);

        assert_eq!(read_secret(&p, &n, &l), Ok(None));
        assert_eq!(write_secret(&p, &n, &l, "key"), Ok(()));
        drop((p, n, l));

        let (p, n, l) = stores(&portal, &native);
        assert_eq!(read_secret(&p, &n, &l), Ok(Some("key".to_string())));
        assert_eq!(portal.reads.get(), 1);
    }

    #[test]
    fn fallback_value_survives_the_portal_starting_to_work() {
        let (portal, native) = (Backend::down(), Backend::up());
        let (p, n, l) = stores(&portal, &native);
        write_secret(&p, &n, &l, "key").unwrap();

        portal.reachable.set(true);
        assert_eq!(read_secret(&p, &n, &l), Ok(Some("key".to_string())));
    }

    #[test]
    fn blocked_secret_service_holding_the_key_is_reported_instead_of_missing() {
        let (portal, native) = (Backend::down(), Backend::up());
        let (p, n, l) = stores(&portal, &native);
        write_secret(&p, &n, &l, "key").unwrap();

        native.reachable.set(false);
        portal.reachable.set(true);
        assert_eq!(read_secret(&p, &n, &l), Err("native down".to_string()));
    }

    #[test]
    fn fallback_value_wins_over_an_older_portal_value() {
        let (portal, native) = (Backend::up(), Backend::up());
        let (p, n, l) = stores(&portal, &native);
        write_secret(&p, &n, &l, "old").unwrap();

        portal.reachable.set(false);
        write_secret(&p, &n, &l, "new").unwrap();
        portal.reachable.set(true);

        assert_eq!(read_secret(&p, &n, &l), Ok(Some("new".to_string())));
    }

    #[test]
    fn portal_write_releases_the_fallback_copy() {
        let (portal, native) = (Backend::down(), Backend::up());
        let (p, n, l) = stores(&portal, &native);
        write_secret(&p, &n, &l, "old").unwrap();

        portal.reachable.set(true);
        write_secret(&p, &n, &l, "new").unwrap();

        assert!(native.value.borrow().is_none());
        assert!(!native.holds.get());
        assert_eq!(read_secret(&p, &n, &l), Ok(Some("new".to_string())));
    }

    #[test]
    fn write_fails_when_both_stores_fail() {
        let (portal, native) = (Backend::down(), Backend::down());
        let (p, n, l) = stores(&portal, &native);
        let error = write_secret(&p, &n, &l, "key").unwrap_err();

        assert!(error.contains("portal down"));
        assert!(error.contains("native down"));
    }

    #[test]
    fn delete_clears_both_stores() {
        let (portal, native) = (Backend::up(), Backend::up());
        *portal.value.borrow_mut() = Some("a".to_string());
        portal.holds.set(true);
        *native.value.borrow_mut() = Some("b".to_string());
        native.holds.set(true);
        let (p, n, l) = stores(&portal, &native);

        assert_eq!(delete_secret(&p, &n, &l), Ok(()));
        assert!(portal.value.borrow().is_none());
        assert!(native.value.borrow().is_none());
        assert_eq!(read_secret(&p, &n, &l), Ok(None));
    }

    #[test]
    fn delete_ignores_an_unreachable_store_that_holds_nothing() {
        let (portal, native) = (Backend::down(), Backend::up());
        let (p, n, l) = stores(&portal, &native);
        write_secret(&p, &n, &l, "key").unwrap();

        assert_eq!(delete_secret(&p, &n, &l), Ok(()));
        assert_eq!(read_secret(&p, &n, &l), Ok(None));
    }

    #[test]
    fn delete_reports_an_unreachable_store_that_may_hold_the_key() {
        let (portal, native) = (Backend::down(), Backend::up());
        portal.holds.set(true);
        let (p, n, l) = stores(&portal, &native);

        assert_eq!(delete_secret(&p, &n, &l), Err("portal down".to_string()));
    }

    #[test]
    fn resolve_read_prefers_the_first_found_value() {
        assert_eq!(
            resolve_read(Lookup::Found("a".into()), true, || Lookup::Found("b".into()), true),
            Ok(Some("a".to_string()))
        );
        assert_eq!(
            resolve_read(Lookup::Failed("x".into()), true, || Lookup::Found("b".into()), false),
            Ok(Some("b".to_string()))
        );
        assert_eq!(
            resolve_read(Lookup::Missing, false, || Lookup::Failed("y".into()), true),
            Err("y".to_string())
        );
        assert_eq!(
            resolve_read(Lookup::Missing, false, || Lookup::Missing, false),
            Ok(None)
        );
    }

    #[test]
    fn missing_portal_is_detected() {
        let not_found = oo7::Error::File(Box::new(oo7::file::Error::Portal(
            oo7::ashpd::Error::PortalNotFound(
                oo7::zbus::names::OwnedInterfaceName::try_from("org.freedesktop.portal.Secret")
                    .unwrap(),
            ),
        )));
        let no_response =
            oo7::Error::File(Box::new(oo7::file::Error::Portal(oo7::ashpd::Error::NoResponse)));
        let service_unknown = oo7::Error::File(Box::new(oo7::file::Error::Portal(
            oo7::ashpd::Error::Zbus(oo7::zbus::Error::FDO(Box::new(
                oo7::zbus::fdo::Error::ServiceUnknown("gone".to_string()),
            ))),
        )));

        assert!(is_portal_absent(&not_found));
        assert!(is_portal_absent(&service_unknown));
        assert!(!is_portal_absent(&no_response));
    }

    #[test]
    fn fallback_entries_use_their_own_service_name() {
        assert_eq!(
            native_service("com.astermail.mail"),
            "org.astermail.Mail/com.astermail.mail"
        );
        assert_eq!(
            marker_file_name("org/x y", "device-identity-wrap-v1"),
            "org_x_y__device-identity-wrap-v1"
        );
    }

    #[test]
    fn portal_keyring_paths_match_the_portal_file_backend() {
        let [legacy, current] = portal_keyring_paths(Path::new("/data"));

        assert_eq!(legacy, Path::new("/data/keyrings/default.keyring"));
        assert_eq!(current, Path::new("/data/keyrings/v1/default.keyring"));
    }
}
