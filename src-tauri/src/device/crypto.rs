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
use base64::engine::general_purpose::URL_SAFE_NO_PAD;
use base64::Engine as _;
use chacha20poly1305::aead::{Aead, Payload};
use chacha20poly1305::{KeyInit, XChaCha20Poly1305, XNonce};
use ed25519_dalek::{Signer, SigningKey};
use hkdf::Hkdf;
#[cfg(not(all(unix, not(target_os = "macos"))))]
use keyring::Entry;
use ml_kem::array::Array;
use ml_kem::kem::Decapsulate;
use ml_kem::{Ciphertext, EncodedSizeUser, KemCore, MlKem768};
use rand::rand_core::UnwrapErr;
use rand::rngs::SysRng;
use rand_core::{OsRng, RngCore};
use serde::{Deserialize, Serialize};
use sha2::Sha256;
use std::collections::HashMap;
use uuid::Uuid;
use x25519_dalek::{PublicKey as XPublicKey, StaticSecret};
use zeroize::{Zeroize, Zeroizing, ZeroizeOnDrop};

#[cfg(all(unix, not(target_os = "macos")))]
use crate::flatpak::secret::Entry;

const KEYRING_SERVICE: &str = "com.astermail.mail";
const KEYRING_WRAP_USER: &str = "device-identity-wrap-v1";
const KEYRING_IDENTITY_USER: &str = "device_identity";
const MAGIC_ID: &[u8; 8] = b"ASTERID\x01";
const MAGIC_PP: &[u8; 8] = b"ASTERPP\x01";
const MAGIC_AUTH: &[u8; 8] = b"ASTERAU\x01";
const MAGIC_REFRESH: &[u8; 8] = b"ASTERRT\x01";
const MAGIC_PL: &[u8; 8] = b"ASTERPL\x01";
const MAGIC_LS: &[u8; 8] = b"ASTERLS\x01";
#[cfg(windows)]
const MAGIC_DP: &[u8; 8] = b"ASTERDP\x01";
#[cfg(windows)]
const DPAPI_ENTROPY: &[u8] = b"com.astermail.mail/device-wrap-v1";
const WRAP_SEALED_MAGICS: [&[u8; 8]; 6] =
    [MAGIC_ID, MAGIC_PP, MAGIC_AUTH, MAGIC_REFRESH, MAGIC_PL, MAGIC_LS];
const PROTECTED_WRAP_KEY_FILE_NAME: &str = "device_wrap.dpapi";
const LOCAL_SECRET_MAX_BYTES: usize = 4096;
const PIN_LOCKED_ERROR: &str = "passphrase_pin_locked";
const KEYCHAIN_UNAVAILABLE_ERROR: &str = "keychain_unavailable";
const KEYCHAIN_STORE_FAILED_ERROR: &str = "keychain_store_failed";
const IDENTITY_FILE_NAME: &str = "device_identity.bin";
const UNREADABLE_IDENTITY_FILE_NAME: &str = "device_identity.unreadable.bin";
const MACHINE_NAME_MAX_CHARS: usize = 64;
const MACHINE_NAME_FALLBACK: &str = "Aster Mail desktop";
const REFRESH_FILE_NAME: &str = "auth_refresh.bin";
const REFRESH_ACCOUNT_ID_MAX_LEN: usize = 128;
const KEYRING_AUTH_ACCESS_USER: &str = "auth-access-token-v1";
const KEYRING_AUTH_CSRF_USER: &str = "auth-csrf-v1";
const AUTH_SLOT_ACCESS: &str = "access_token";
const AUTH_SLOT_CSRF: &str = "csrf";
const AUTH_VALUE_MAX_BYTES: usize = 8192;

type MlKemDecapKey = <MlKem768 as KemCore>::DecapsulationKey;
type MlKemEncapKey = <MlKem768 as KemCore>::EncapsulationKey;

#[derive(Serialize, Deserialize, Zeroize, ZeroizeOnDrop)]
struct StoredIdentity {
    #[zeroize(skip)]
    device_id: Option<Uuid>,
    ed25519_sk_bytes: [u8; 32],
    mlkem_sk_bytes: Vec<u8>,
    mlkem_pk_bytes: Vec<u8>,
    x25519_sk_bytes: [u8; 32],
}

pub struct DeviceIdentity {
    pub device_id: Option<Uuid>,
    pub ed25519_signing_key: SigningKey,
    pub mlkem_decaps_key: MlKemDecapKey,
    pub mlkem_encaps_key_bytes: Vec<u8>,
    pub x25519_static_secret: StaticSecret,
    pub x25519_public_bytes: [u8; 32],
}

#[derive(Serialize)]
pub struct DevicePubkeys {
    pub device_id: Option<String>,
    pub ed25519_pk: String,
    pub mlkem_pk: String,
    pub x25519_pk: String,
    pub machine_name: String,
}

fn identity_file_path() -> Result<std::path::PathBuf, String> {
    let data_dir = dirs::data_local_dir()
        .ok_or_else(|| "cannot resolve local data directory".to_string())?;
    let app_dir = data_dir.join("com.astermail.mail");

    std::fs::create_dir_all(&app_dir).map_err(|e| e.to_string())?;
    Ok(app_dir.join(IDENTITY_FILE_NAME))
}

fn passphrase_file_path() -> Result<std::path::PathBuf, String> {
    let data_dir = dirs::data_local_dir()
        .ok_or_else(|| "cannot resolve local data directory".to_string())?;
    let app_dir = data_dir.join("com.astermail.mail");

    std::fs::create_dir_all(&app_dir).map_err(|e| e.to_string())?;
    Ok(app_dir.join("device_passphrase.bin"))
}

fn passphrase_file_name_for(device_id: Uuid) -> String {
    format!("device_passphrase_{}.bin", device_id.as_simple())
}

fn passphrase_file_path_for(device_id: Uuid) -> Result<std::path::PathBuf, String> {
    let legacy = passphrase_file_path()?;
    let dir = legacy
        .parent()
        .ok_or_else(|| "cannot resolve passphrase directory".to_string())?;
    Ok(dir.join(passphrase_file_name_for(device_id)))
}

fn is_passphrase_file_name(name: &str) -> bool {
    name.starts_with("device_passphrase") && name.ends_with(".bin")
}

fn delete_all_passphrase_files() -> bool {
    let Ok(legacy) = passphrase_file_path() else {
        return true;
    };
    let Some(dir) = legacy.parent() else {
        return true;
    };
    delete_passphrase_files_in(dir)
}

fn delete_passphrase_files_in(dir: &std::path::Path) -> bool {
    let Ok(entries) = std::fs::read_dir(dir) else {
        return !dir.exists();
    };
    let mut removed = true;

    for entry in entries.flatten() {
        let name = entry.file_name();
        if is_passphrase_file_name(&name.to_string_lossy()) {
            removed &= secure_delete_file(&entry.path());
        }
    }
    removed
}

fn require_removed(removed: bool) -> Result<(), String> {
    if !removed {
        return Err("device files could not be removed".to_string());
    }
    Ok(())
}

fn parse_device_id(device_id: Option<String>) -> Result<Option<Uuid>, String> {
    match device_id {
        Some(raw) => Uuid::parse_str(&raw).map(Some).map_err(|e| e.to_string()),
        None => Ok(None),
    }
}

fn resolve_passphrase_device(device_id: Option<String>) -> Result<Option<Uuid>, String> {
    if let Some(parsed) = parse_device_id(device_id)? {
        return Ok(Some(parsed));
    }
    Ok(load_stored()?.and_then(|stored| stored.device_id))
}

fn wrap_key_file_path() -> Result<std::path::PathBuf, String> {
    let data_dir = dirs::data_local_dir()
        .ok_or_else(|| "cannot resolve local data directory".to_string())?;
    let app_dir = data_dir.join("com.astermail.mail");

    std::fs::create_dir_all(&app_dir).map_err(|e| e.to_string())?;
    Ok(app_dir.join("device_wrap.key"))
}

fn aead_seal(wrap_key: &[u8; 32], magic: &[u8; 8], plaintext: &[u8]) -> Result<Vec<u8>, String> {
    let mut nonce_bytes = [0u8; 24];
    OsRng.fill_bytes(&mut nonce_bytes);
    let cipher = XChaCha20Poly1305::new(wrap_key.into());
    let nonce = &XNonce::from(nonce_bytes);
    let ct = cipher
        .encrypt(nonce, Payload { msg: plaintext, aad: magic })
        .map_err(|e| format!("aead seal: {:?}", e))?;
    let mut out = Vec::with_capacity(8 + 24 + ct.len());
    out.extend_from_slice(magic);
    out.extend_from_slice(&nonce_bytes);
    out.extend_from_slice(&ct);
    Ok(out)
}

fn aead_open(wrap_key: &[u8; 32], magic: &[u8; 8], data: &[u8]) -> Result<Vec<u8>, String> {
    if data.len() < 8 + 24 + 16 || &data[..8] != magic {
        return Err("aead open: bad header".to_string());
    }
    let nonce = &XNonce::try_from(&data[8..32])
        .map_err(|_| "aead open: bad nonce".to_string())?;
    let ct = &data[32..];
    let cipher = XChaCha20Poly1305::new(wrap_key.into());
    cipher
        .decrypt(nonce, Payload { msg: ct, aad: magic })
        .map_err(|e| format!("aead open: {:?}", e))
}

type WrapKey = Zeroizing<[u8; 32]>;

fn wrap_key_from_bytes(bytes: &[u8], wrong_size: &str) -> Result<WrapKey, String> {
    if bytes.len() != 32 {
        return Err(wrong_size.to_string());
    }
    let mut key = Zeroizing::new([0u8; 32]);
    key.copy_from_slice(bytes);
    Ok(key)
}

enum KeyringRead {
    Found(WrapKey),
    Missing,
    Refused(String),
    Failed(String),
}

fn keyring_wrap_key_read() -> KeyringRead {
    let entry = match Entry::new(KEYRING_SERVICE, KEYRING_WRAP_USER) {
        Ok(entry) => entry,
        Err(e) => return KeyringRead::Failed(format!("keyring init: {}", e)),
    };
    match entry.get_password() {
        Ok(encoded) => {
            let encoded = Zeroizing::new(encoded);
            let Ok(bytes) = URL_SAFE_NO_PAD.decode(encoded.as_bytes()).map(Zeroizing::new) else {
                return KeyringRead::Failed("wrap key is not valid base64".to_string());
            };
            match wrap_key_from_bytes(&bytes, "wrap key wrong size") {
                Ok(key) => KeyringRead::Found(key),
                Err(e) => KeyringRead::Failed(e),
            }
        }
        Err(e) => classify_keyring_read_error(e),
    }
}

fn classify_keyring_read_error(error: keyring::Error) -> KeyringRead {
    match error {
        keyring::Error::NoEntry => KeyringRead::Missing,
        e @ keyring::Error::NoStorageAccess(_) => {
            KeyringRead::Refused(format!("keyring get wrap: {}", e))
        }
        e => KeyringRead::Failed(format!("keyring get wrap: {}", e)),
    }
}

fn keyring_wrap_key_store(key: &[u8; 32]) -> Result<(), String> {
    let entry = Entry::new(KEYRING_SERVICE, KEYRING_WRAP_USER)
        .map_err(|e| format!("keyring init: {}", e))?;
    entry
        .set_password(&URL_SAFE_NO_PAD.encode(key))
        .map_err(|e| format!("keyring set wrap: {}", e))
}

fn wrap_key_file_load() -> Result<Option<WrapKey>, String> {
    let path = wrap_key_file_path()?;

    if !path.exists() {
        return Ok(None);
    }

    let data = Zeroizing::new(std::fs::read(&path).map_err(|e| e.to_string())?);
    wrap_key_from_bytes(&data, "wrap key file wrong size").map(Some)
}

fn wrap_key_file_delete() {
    if let Ok(path) = wrap_key_file_path() {
        secure_delete_file(&path);
    }
}

fn file_is_sealed_with_wrap_key(path: &std::path::Path) -> bool {
    use std::io::Read;

    let mut header = [0u8; 8];
    let Ok(mut file) = std::fs::File::open(path) else {
        return false;
    };
    if file.read_exact(&mut header).is_err() {
        return false;
    }
    WRAP_SEALED_MAGICS.iter().any(|magic| **magic == header)
}

fn directory_holds_sealed_state(dir: &std::path::Path) -> bool {
    let Ok(entries) = std::fs::read_dir(dir) else {
        return dir.exists();
    };
    entries
        .flatten()
        .any(|entry| entry.path().is_file() && file_is_sealed_with_wrap_key(&entry.path()))
}

fn protected_wrap_key_file_path() -> Result<std::path::PathBuf, String> {
    let legacy = wrap_key_file_path()?;
    Ok(legacy.with_file_name(PROTECTED_WRAP_KEY_FILE_NAME))
}

#[cfg(windows)]
fn dpapi_blob(data: &[u8]) -> Result<windows::Win32::Security::Cryptography::CRYPT_INTEGER_BLOB, String> {
    let len = u32::try_from(data.len()).map_err(|_| "data protection input too large".to_string())?;
    Ok(windows::Win32::Security::Cryptography::CRYPT_INTEGER_BLOB {
        cbData: len,
        pbData: data.as_ptr() as *mut u8,
    })
}

#[cfg(windows)]
fn dpapi_take_output(
    out: windows::Win32::Security::Cryptography::CRYPT_INTEGER_BLOB,
) -> Zeroizing<Vec<u8>> {
    use windows::Win32::Foundation::{LocalFree, HLOCAL};

    if out.pbData.is_null() {
        return Zeroizing::new(Vec::new());
    }
    let bytes = unsafe { std::slice::from_raw_parts_mut(out.pbData, out.cbData as usize) };
    let copy = Zeroizing::new(bytes.to_vec());

    bytes.zeroize();
    unsafe {
        LocalFree(Some(HLOCAL(out.pbData as *mut core::ffi::c_void)));
    }
    copy
}

#[cfg(windows)]
fn dpapi_protect(plaintext: &[u8]) -> Result<Vec<u8>, String> {
    use windows::Win32::Security::Cryptography::{
        CryptProtectData, CRYPTPROTECT_UI_FORBIDDEN, CRYPT_INTEGER_BLOB,
    };

    let input = dpapi_blob(plaintext)?;
    let entropy = dpapi_blob(DPAPI_ENTROPY)?;
    let mut out = CRYPT_INTEGER_BLOB::default();

    unsafe {
        CryptProtectData(
            &input,
            windows::core::PCWSTR::null(),
            Some(&entropy),
            None,
            None,
            CRYPTPROTECT_UI_FORBIDDEN,
            &mut out,
        )
    }
    .map_err(|e| format!("Windows data protection could not seal the key: {}", e))?;

    Ok(dpapi_take_output(out).to_vec())
}

#[cfg(windows)]
fn dpapi_unprotect(sealed: &[u8]) -> Result<Zeroizing<Vec<u8>>, String> {
    use windows::Win32::Security::Cryptography::{
        CryptUnprotectData, CRYPTPROTECT_UI_FORBIDDEN, CRYPT_INTEGER_BLOB,
    };

    let input = dpapi_blob(sealed)?;
    let entropy = dpapi_blob(DPAPI_ENTROPY)?;
    let mut out = CRYPT_INTEGER_BLOB::default();

    unsafe {
        CryptUnprotectData(
            &input,
            None,
            Some(&entropy),
            None,
            None,
            CRYPTPROTECT_UI_FORBIDDEN,
            &mut out,
        )
    }
    .map_err(|e| format!("Windows data protection could not open the key: {}", e))?;

    Ok(dpapi_take_output(out))
}

#[cfg(windows)]
fn protected_wrap_key_store_at(path: &std::path::Path, key: &[u8; 32]) -> Result<(), String> {
    let sealed = dpapi_protect(key)?;
    let mut blob = Vec::with_capacity(MAGIC_DP.len() + sealed.len());

    blob.extend_from_slice(MAGIC_DP);
    blob.extend_from_slice(&sealed);
    atomic_write(path, &blob)
}

#[cfg(windows)]
fn protected_wrap_key_load_at(path: &std::path::Path) -> Result<Option<WrapKey>, String> {
    if !path.exists() {
        return Ok(None);
    }
    let data = std::fs::read(path).map_err(|e| e.to_string())?;

    if data.len() <= MAGIC_DP.len() || &data[..MAGIC_DP.len()] != MAGIC_DP {
        return Err("the protected wrap key file is damaged".to_string());
    }
    let plaintext = dpapi_unprotect(&data[MAGIC_DP.len()..])?;

    wrap_key_from_bytes(&plaintext, "protected wrap key wrong size").map(Some)
}

trait WrapKeyStores {
    fn keyring_load(&self) -> KeyringRead;
    fn keyring_store(&self, key: &[u8; 32]) -> Result<(), String>;
    fn protected_supported(&self) -> bool;
    fn protected_load(&self) -> Result<Option<WrapKey>, String>;
    fn protected_store(&self, key: &[u8; 32]) -> Result<(), String>;
    fn legacy_load(&self) -> Option<WrapKey>;
    fn legacy_retire(&self);
    fn legacy_restrict(&self);
    fn sealed_state_present(&self) -> bool;
}

struct SystemWrapKeyStores;

impl WrapKeyStores for SystemWrapKeyStores {
    fn keyring_load(&self) -> KeyringRead {
        keyring_wrap_key_read()
    }

    fn keyring_store(&self, key: &[u8; 32]) -> Result<(), String> {
        keyring_wrap_key_store(key)
    }

    fn protected_supported(&self) -> bool {
        cfg!(windows)
    }

    #[cfg(windows)]
    fn protected_load(&self) -> Result<Option<WrapKey>, String> {
        protected_wrap_key_load_at(&protected_wrap_key_file_path()?)
    }

    #[cfg(not(windows))]
    fn protected_load(&self) -> Result<Option<WrapKey>, String> {
        Ok(None)
    }

    #[cfg(windows)]
    fn protected_store(&self, key: &[u8; 32]) -> Result<(), String> {
        protected_wrap_key_store_at(&protected_wrap_key_file_path()?, key)
    }

    #[cfg(not(windows))]
    fn protected_store(&self, _key: &[u8; 32]) -> Result<(), String> {
        Err("no protected key file on this platform".to_string())
    }

    fn legacy_load(&self) -> Option<WrapKey> {
        wrap_key_file_load().ok().flatten()
    }

    fn legacy_retire(&self) {
        wrap_key_file_delete();
    }

    fn legacy_restrict(&self) {
        if let Ok(path) = wrap_key_file_path() {
            restrict_legacy_file(&path);
        }
    }

    fn sealed_state_present(&self) -> bool {
        match identity_file_path() {
            Ok(path) => path.parent().map(directory_holds_sealed_state).unwrap_or(true),
            Err(_) => true,
        }
    }
}

fn persist_new_wrap_key<S: WrapKeyStores>(stores: &S, key: &[u8; 32]) -> Result<(), String> {
    let keyring_error = match stores.keyring_store(key) {
        Ok(()) => return Ok(()),
        Err(e) => e,
    };

    if !stores.protected_supported() {
        return Err(keyring_error);
    }
    match stores.protected_store(key) {
        Ok(()) => {
            tracing::warn!(
                "device wrap key is protected by Windows data protection because Credential Manager refused it: {}",
                keyring_error
            );
            Ok(())
        }
        Err(e) => Err(format!("{}; {}", keyring_error, e)),
    }
}

fn stored_copy_confirmed<S: WrapKeyStores>(stores: &S, key: &[u8; 32]) -> bool {
    if let KeyringRead::Found(stored) = stores.keyring_load() {
        if stored[..] == key[..] {
            return true;
        }
    }

    matches!(stores.protected_load(), Ok(Some(stored)) if stored[..] == key[..])
}

fn retire_legacy_copy_of<S: WrapKeyStores>(stores: &S, key: &[u8; 32]) {
    match stores.legacy_load() {
        Some(file_key) if file_key[..] == key[..] => stores.legacy_retire(),
        Some(_) => {
            tracing::warn!(
                "device wrap key file differs from the stored copy and was left in place"
            );
            stores.legacy_restrict();
        }
        None => {}
    }
}

fn adopt_legacy_wrap_key<S: WrapKeyStores>(stores: &S) -> Option<WrapKey> {
    let key = stores.legacy_load()?;

    match persist_new_wrap_key(stores, &key) {
        Ok(()) if stored_copy_confirmed(stores, &key) => stores.legacy_retire(),
        Ok(()) => {
            tracing::warn!(
                "device wrap key remains on disk because the stored copy could not be confirmed"
            );
            stores.legacy_restrict();
        }
        Err(e) => {
            tracing::warn!(
                "device wrap key remains on disk because the system keychain is unavailable: {}",
                e
            );
            stores.legacy_restrict();
        }
    }

    Some(key)
}

fn find_wrap_key<S: WrapKeyStores>(stores: &S) -> Result<(Option<WrapKey>, KeyringRead), String> {
    let read = match stores.keyring_load() {
        KeyringRead::Found(key) => {
            retire_legacy_copy_of(stores, &key);
            return Ok((Some(key), KeyringRead::Missing));
        }
        other => other,
    };

    if let Some(key) = stores
        .protected_load()
        .map_err(|e| protected_key_unreadable_error(&e))?
    {
        retire_legacy_copy_of(stores, &key);
        return Ok((Some(key), read));
    }

    Ok((adopt_legacy_wrap_key(stores), read))
}

fn select_wrap_key<S: WrapKeyStores>(stores: &S) -> Result<Option<WrapKey>, String> {
    match find_wrap_key(stores)? {
        (Some(key), _) => Ok(Some(key)),
        (None, KeyringRead::Refused(e) | KeyringRead::Failed(e)) => {
            Err(keychain_unavailable_error(&e))
        }
        (None, _) => Ok(None),
    }
}

fn select_or_create_wrap_key<S: WrapKeyStores>(stores: &S) -> Result<WrapKey, String> {
    match find_wrap_key(stores)? {
        (Some(key), _) => return Ok(key),
        (None, KeyringRead::Refused(e))
            if !stores.protected_supported() || stores.sealed_state_present() =>
        {
            return Err(keychain_unavailable_error(&e));
        }
        (None, KeyringRead::Failed(e)) => return Err(keychain_unavailable_error(&e)),
        (None, KeyringRead::Missing) if stores.sealed_state_present() => {
            return Err(keychain_unavailable_error(SEALED_STATE_WITHOUT_WRAP_KEY));
        }
        (None, _) => {}
    }

    let mut key = Zeroizing::new([0u8; 32]);
    OsRng.fill_bytes(&mut key[..]);

    persist_new_wrap_key(stores, &key).map_err(|e| keychain_store_failed_error(&e))?;
    confirm_new_wrap_key(stores, &key).map_err(|e| keychain_store_failed_error(&e))?;

    Ok(key)
}

const SEALED_STATE_WITHOUT_WRAP_KEY: &str =
    "the key that protects this device's saved sign-in is missing from the system keychain";

fn confirm_new_wrap_key<S: WrapKeyStores>(stores: &S, key: &[u8; 32]) -> Result<(), String> {
    if stored_copy_confirmed(stores, key) {
        return Ok(());
    }

    let unconfirmed = "the system keychain accepted the device key but did not return it".to_string();

    if !stores.protected_supported() {
        return Err(unconfirmed);
    }
    stores
        .protected_store(key)
        .map_err(|e| format!("{}; {}", unconfirmed, e))?;

    if stored_copy_confirmed(stores, key) {
        Ok(())
    } else {
        Err(unconfirmed)
    }
}

type WrapKeyCache = std::sync::Mutex<Option<WrapKey>>;

static WRAP_KEY_CACHE: WrapKeyCache = std::sync::Mutex::new(None);

fn lock_wrap_key_cache(cache: &WrapKeyCache) -> std::sync::MutexGuard<'_, Option<WrapKey>> {
    cache.lock().unwrap_or_else(|poisoned| poisoned.into_inner())
}

fn copy_wrap_key(key: &WrapKey) -> WrapKey {
    Zeroizing::new(**key)
}

fn cached_wrap_key_or<F>(cache: &WrapKeyCache, load: F) -> Result<Option<WrapKey>, String>
where
    F: FnOnce() -> Result<Option<WrapKey>, String>,
{
    let mut guard = lock_wrap_key_cache(cache);
    if let Some(key) = guard.as_ref() {
        return Ok(Some(copy_wrap_key(key)));
    }
    let loaded = load()?;
    if let Some(key) = loaded.as_ref() {
        *guard = Some(copy_wrap_key(key));
    }
    Ok(loaded)
}

fn cached_wrap_key_or_create<F>(cache: &WrapKeyCache, create: F) -> Result<WrapKey, String>
where
    F: FnOnce() -> Result<WrapKey, String>,
{
    let mut guard = lock_wrap_key_cache(cache);
    if let Some(key) = guard.as_ref() {
        return Ok(copy_wrap_key(key));
    }
    let key = create()?;
    *guard = Some(copy_wrap_key(&key));
    Ok(key)
}

fn clear_wrap_key_cache(cache: &WrapKeyCache) {
    *lock_wrap_key_cache(cache) = None;
}

fn wrap_key_load() -> Result<Option<WrapKey>, String> {
    cached_wrap_key_or(&WRAP_KEY_CACHE, || select_wrap_key(&SystemWrapKeyStores))
}

#[cfg(windows)]
fn keychain_unavailable_error(cause: &str) -> String {
    format!(
        "{}: Windows Credential Manager could not be read in this session, so this device's keys cannot be unlocked: {}. Your existing keys were left untouched. Sign in to Windows with the account that set up Aster Mail, in a normal desktop session, and try again. If this keeps happening, ask your administrator whether a policy blocks Credential Manager.",
        KEYCHAIN_UNAVAILABLE_ERROR, cause
    )
}

#[cfg(not(windows))]
fn keychain_unavailable_error(cause: &str) -> String {
    format!(
        "{}: the system keychain could not be read, so this device's keys cannot be unlocked: {}. Your existing keys were left untouched. Unlock the system keychain and try again.",
        KEYCHAIN_UNAVAILABLE_ERROR, cause
    )
}

#[cfg(windows)]
fn protected_key_unreadable_error(cause: &str) -> String {
    format!(
        "{}: Windows data protection could not unlock this device's keys: {}. Your existing keys were left untouched. Sign in to Windows with the account that set up Aster Mail and try again. If an administrator reset your Windows password, sign out of Aster Mail on this device and sign in again.",
        KEYCHAIN_UNAVAILABLE_ERROR, cause
    )
}

#[cfg(not(windows))]
fn protected_key_unreadable_error(cause: &str) -> String {
    keychain_unavailable_error(cause)
}

#[cfg(windows)]
fn keychain_store_failed_error(cause: &str) -> String {
    format!(
        "{}: Windows refused to store this device's keys, so Aster Mail cannot protect them: {}. Both Credential Manager and Windows data protection failed. Sign in to Windows with your own account in a normal desktop session, not over a remote shell or as another user, then try again.",
        KEYCHAIN_STORE_FAILED_ERROR, cause
    )
}

#[cfg(not(windows))]
fn keychain_store_failed_error(cause: &str) -> String {
    format!(
        "{}: secure key storage is unavailable, so Aster Mail cannot protect this device's keys: {}. Turn on your system keychain (Keychain on macOS, or a Secret Service provider such as GNOME Keyring or KeePassXC on Linux), then try again.",
        KEYCHAIN_STORE_FAILED_ERROR, cause
    )
}

fn wrap_key_load_or_create() -> Result<WrapKey, String> {
    cached_wrap_key_or_create(&WRAP_KEY_CACHE, || {
        select_or_create_wrap_key(&SystemWrapKeyStores)
    })
}

fn keyring_delete(user: &str) -> Result<(), String> {
    let entry = match Entry::new(KEYRING_SERVICE, user) {
        Ok(entry) => entry,
        Err(_) => return Ok(()),
    };
    match entry.delete_credential() {
        Ok(()) => Ok(()),
        Err(keyring::Error::NoEntry) => Ok(()),
        Err(e) => Err(format!("keyring delete {}: {}", user, e)),
    }
}

fn wrap_key_delete() -> Result<(), String> {
    clear_wrap_key_cache(&WRAP_KEY_CACHE);
    wrap_key_file_delete();
    if let Ok(path) = protected_wrap_key_file_path() {
        secure_delete_file(&path);
    }
    keyring_delete(KEYRING_WRAP_USER)
}

fn auth_slot_ids(slot: &str) -> Result<(&'static str, &'static str), String> {
    match slot {
        AUTH_SLOT_ACCESS => Ok((KEYRING_AUTH_ACCESS_USER, "auth_access.bin")),
        AUTH_SLOT_CSRF => Ok((KEYRING_AUTH_CSRF_USER, "auth_csrf.bin")),
        _ => Err("unknown auth slot".to_string()),
    }
}

fn auth_file_path(file_name: &str) -> Result<std::path::PathBuf, String> {
    let data_dir = dirs::data_local_dir()
        .ok_or_else(|| "cannot resolve local data directory".to_string())?;
    let app_dir = data_dir.join("com.astermail.mail");

    std::fs::create_dir_all(&app_dir).map_err(|e| e.to_string())?;
    Ok(app_dir.join(file_name))
}

type AuthCache = std::sync::Mutex<Vec<(&'static str, Zeroizing<String>)>>;

static AUTH_CACHE: AuthCache = std::sync::Mutex::new(Vec::new());

fn lock_auth_cache(
    cache: &AuthCache,
) -> std::sync::MutexGuard<'_, Vec<(&'static str, Zeroizing<String>)>> {
    cache.lock().unwrap_or_else(|poisoned| poisoned.into_inner())
}

fn auth_cache_put(cache: &AuthCache, keyring_user: &'static str, value: &str) {
    let mut guard = lock_auth_cache(cache);
    guard.retain(|(user, _)| *user != keyring_user);
    guard.push((keyring_user, Zeroizing::new(value.to_string())));
}

fn auth_cache_clear(cache: &AuthCache) {
    lock_auth_cache(cache).clear();
}

fn auth_read_cached<F>(
    cache: &AuthCache,
    keyring_user: &'static str,
    load: F,
) -> Result<Option<String>, String>
where
    F: FnOnce() -> Result<Option<String>, String>,
{
    let mut guard = lock_auth_cache(cache);
    if let Some((_, value)) = guard.iter().find(|(user, _)| *user == keyring_user) {
        return Ok(Some(value.to_string()));
    }
    let loaded = load()?;
    if let Some(value) = loaded.as_ref() {
        guard.push((keyring_user, Zeroizing::new(value.clone())));
    }
    Ok(loaded)
}

fn auth_store_write(slot: &str, value: &str) -> Result<(), String> {
    let (keyring_user, file_name) = auth_slot_ids(slot)?;

    if let Ok(entry) = Entry::new(KEYRING_SERVICE, keyring_user) {
        if entry.set_password(value).is_ok() {
            if let Ok(path) = auth_file_path(file_name) {
                secure_delete_file(&path);
            }

            auth_cache_put(&AUTH_CACHE, keyring_user, value);
            return Ok(());
        }
    }

    let wrap_key = wrap_key_load_or_create()?;
    let blob = aead_seal(&wrap_key, MAGIC_AUTH, value.as_bytes())?;
    let path = auth_file_path(file_name)?;

    atomic_write(&path, &blob)?;
    let _ = keyring_delete(keyring_user);

    auth_cache_put(&AUTH_CACHE, keyring_user, value);
    Ok(())
}

fn auth_store_read_uncached(
    keyring_user: &'static str,
    file_name: &'static str,
) -> Result<Option<String>, String> {
    if let Ok(entry) = Entry::new(KEYRING_SERVICE, keyring_user) {
        if let Ok(value) = entry.get_password() {
            return Ok(Some(value));
        }
    }

    let path = auth_file_path(file_name)?;

    if !path.exists() {
        return Ok(None);
    }
    let blob = std::fs::read(&path).map_err(|e| e.to_string())?;
    let wrap_key = match wrap_key_load()? {
        Some(key) => key,
        None => return Ok(None),
    };
    let plaintext = Zeroizing::new(aead_open(&wrap_key, MAGIC_AUTH, &blob)?);

    match std::str::from_utf8(&plaintext) {
        Ok(value) => Ok(Some(value.to_string())),
        Err(_) => Ok(None),
    }
}

fn auth_store_read(slot: &str) -> Result<Option<String>, String> {
    let (keyring_user, file_name) = auth_slot_ids(slot)?;

    auth_read_cached(&AUTH_CACHE, keyring_user, || {
        auth_store_read_uncached(keyring_user, file_name)
    })
}

fn auth_store_clear_all() -> bool {
    auth_cache_clear(&AUTH_CACHE);
    let mut removed = true;

    for slot in [AUTH_SLOT_ACCESS, AUTH_SLOT_CSRF] {
        if let Ok((keyring_user, file_name)) = auth_slot_ids(slot) {
            let _ = keyring_delete(keyring_user);

            if let Ok(path) = auth_file_path(file_name) {
                removed &= secure_delete_file(&path);
            }
        }
    }
    removed
}

static REFRESH_STORE_LOCK: std::sync::Mutex<()> = std::sync::Mutex::new(());

fn valid_refresh_account_id(account_id: &str) -> bool {
    !account_id.is_empty()
        && account_id.len() <= REFRESH_ACCOUNT_ID_MAX_LEN
        && account_id
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || b == b'-' || b == b'_')
}

fn refresh_map_seal(
    wrap_key: &[u8; 32],
    map: &HashMap<String, String>,
) -> Result<Vec<u8>, String> {
    let serialized = Zeroizing::new(serde_json::to_vec(map).map_err(|e| e.to_string())?);

    aead_seal(wrap_key, MAGIC_REFRESH, &serialized)
}

fn refresh_map_open(wrap_key: &[u8; 32], blob: &[u8]) -> Result<HashMap<String, String>, String> {
    let plaintext = Zeroizing::new(aead_open(wrap_key, MAGIC_REFRESH, blob)?);

    serde_json::from_slice(&plaintext).map_err(|e| e.to_string())
}

fn zeroize_refresh_map(map: &mut HashMap<String, String>) {
    for (_, mut value) in map.drain() {
        value.zeroize();
    }
}

fn refresh_store_load_at(
    path: &std::path::Path,
    wrap_key: &[u8; 32],
) -> Result<HashMap<String, String>, String> {
    if !path.exists() {
        return Ok(HashMap::new());
    }
    let blob = std::fs::read(path).map_err(|e| e.to_string())?;

    refresh_map_open(wrap_key, &blob)
}

fn refresh_store_save_at(
    path: &std::path::Path,
    wrap_key: &[u8; 32],
    map: &HashMap<String, String>,
) -> Result<(), String> {
    if map.is_empty() {
        if !secure_delete_file(path) {
            return Err("stored session file could not be removed".to_string());
        }

        return Ok(());
    }
    let blob = refresh_map_seal(wrap_key, map)?;

    atomic_write(path, &blob)
}

fn refresh_store_put(
    path: &std::path::Path,
    wrap_key: &[u8; 32],
    account_id: String,
    value: String,
) -> Result<(), String> {
    let mut map = refresh_store_load_at(path, wrap_key)?;

    if let Some(mut previous) = map.insert(account_id, value) {
        previous.zeroize();
    }
    let result = refresh_store_save_at(path, wrap_key, &map);

    zeroize_refresh_map(&mut map);
    result
}

fn refresh_store_read(
    path: &std::path::Path,
    wrap_key: &[u8; 32],
    account_id: &str,
) -> Result<Option<String>, String> {
    let mut map = refresh_store_load_at(path, wrap_key)?;
    let value = map.remove(account_id);

    zeroize_refresh_map(&mut map);
    Ok(value)
}

fn refresh_store_ids(path: &std::path::Path, wrap_key: &[u8; 32]) -> Result<Vec<String>, String> {
    let mut map = refresh_store_load_at(path, wrap_key)?;
    let mut ids: Vec<String> = map.keys().cloned().collect();

    ids.sort();
    zeroize_refresh_map(&mut map);
    Ok(ids)
}

fn refresh_store_drop(
    path: &std::path::Path,
    wrap_key: &[u8; 32],
    account_id: &str,
) -> Result<(), String> {
    let mut map = refresh_store_load_at(path, wrap_key)?;
    let result = match map.remove(account_id) {
        Some(mut removed) => {
            removed.zeroize();
            refresh_store_save_at(path, wrap_key, &map)
        }
        None => Ok(()),
    };

    zeroize_refresh_map(&mut map);
    result
}

const MAX_SECURE_OVERWRITE_BYTES: u64 = 1024 * 1024;

fn secure_overwrite_file(path: &std::path::Path) {
    use std::io::{Seek, SeekFrom, Write as _};

    let Ok(meta) = std::fs::metadata(path) else {
        return;
    };
    let len = meta.len();

    if len == 0 || len > MAX_SECURE_OVERWRITE_BYTES {
        return;
    }

    let Ok(mut f) = std::fs::OpenOptions::new().write(true).open(path) else {
        return;
    };
    let mut buf = Zeroizing::new(vec![0u8; len as usize]);

    for pass in 0..2 {
        if pass == 0 {
            OsRng.fill_bytes(buf.as_mut_slice());
        } else {
            buf.iter_mut().for_each(|b| *b = 0);
        }
        if f.seek(SeekFrom::Start(0)).is_err() || f.write_all(&buf).is_err() {
            return;
        }
        let _ = f.flush();
    }

    let _ = f.sync_all();
}

fn secure_delete_file(path: &std::path::Path) -> bool {
    secure_overwrite_file(path);
    let _ = std::fs::remove_file(path);
    !path.exists()
}

fn atomic_write(path: &std::path::Path, data: &[u8]) -> Result<(), String> {
    use std::io::Write as _;
    let tmp = path.with_extension("tmp");
    {
        let mut f = std::fs::File::create(&tmp).map_err(|e| e.to_string())?;
        if let Err(e) = set_file_permissions_restrictive(&tmp) {
            drop(f);
            let _ = std::fs::remove_file(&tmp);
            return Err(e);
        }
        f.write_all(data).map_err(|e| e.to_string())?;
        f.sync_all().map_err(|e| e.to_string())?;
    }
    let previous = path.with_extension("old");

    if previous.exists() {
        let _ = std::fs::remove_file(&previous);
    }

    let kept_previous = path.exists() && std::fs::hard_link(path, &previous).is_ok();

    if let Err(e) = std::fs::rename(&tmp, path) {
        if kept_previous {
            let _ = std::fs::remove_file(&previous);
        }
        let _ = std::fs::remove_file(&tmp);

        return Err(e.to_string());
    }

    if kept_previous {
        secure_delete_file(&previous);
    }

    Ok(())
}

fn open_sealed_identity(wrap_key: &[u8; 32], data: &[u8]) -> Result<StoredIdentity, String> {
    let plaintext = Zeroizing::new(aead_open(wrap_key, MAGIC_ID, data)?);
    serde_json::from_slice(&plaintext).map_err(|e| format!("identity decode: {}", e))
}

fn parse_legacy_identity(data: &[u8]) -> Result<StoredIdentity, String> {
    let bytes = Zeroizing::new(
        URL_SAFE_NO_PAD
            .decode(data)
            .map_err(|e| format!("legacy identity decode: {}", e))?,
    );
    serde_json::from_slice(&bytes).map_err(|e| format!("legacy identity decode: {}", e))
}

fn unreadable_identity_path(identity_path: &std::path::Path) -> std::path::PathBuf {
    identity_path.with_file_name(UNREADABLE_IDENTITY_FILE_NAME)
}

fn move_identity_aside(path: &std::path::Path) -> std::io::Result<std::path::PathBuf> {
    let backup = unreadable_identity_path(path);

    if backup.exists() {
        secure_delete_file(&backup);
    }
    std::fs::rename(path, &backup)?;
    Ok(backup)
}

fn set_aside_unreadable_identity(path: &std::path::Path, reason: &str) -> Result<(), String> {
    move_identity_aside(path).map_err(|e| {
        format!(
            "device identity is unreadable ({}) and could not be set aside: {}",
            reason, e
        )
    })?;

    auth_store_clear_all();
    delete_all_passphrase_files();
    tracing::warn!("device identity was unreadable and has been replaced: {}", reason);
    crate::boot_guard::log_line(&format!(
        "device identity was unreadable and was set aside, a new one will be created: {}",
        reason
    ));
    Ok(())
}

fn load_stored() -> Result<Option<StoredIdentity>, String> {
    let path = identity_file_path()?;

    if !path.exists() {
        let entry = Entry::new(KEYRING_SERVICE, KEYRING_IDENTITY_USER).ok();
        if let Some(entry) = entry {
            if let Ok(s) = entry.get_password() {
                if let Ok(bytes) = URL_SAFE_NO_PAD.decode(s.as_bytes()).map(Zeroizing::new) {
                    if let Ok(stored) = serde_json::from_slice::<StoredIdentity>(&bytes) {
                        match save_stored(&stored) {
                            Ok(()) => {
                                let _ = entry.delete_credential();
                            }
                            Err(e) => {
                                tracing::warn!("identity keychain-to-file migration deferred: {}", e);
                            }
                        }
                        return Ok(Some(stored));
                    }
                }
            }
        }
        return Ok(None);
    }

    let data = std::fs::read(&path).map_err(|e| e.to_string())?;

    if data.len() >= 8 && &data[..8] == MAGIC_ID {
        match wrap_key_load()? {
            None => {
                tracing::warn!(
                    "device identity is unreadable: the wrap key is absent from the system keychain"
                );
                return Err(keychain_unavailable_error(SEALED_STATE_WITHOUT_WRAP_KEY));
            }
            Some(wrap_key) => {
                return match open_sealed_identity(&wrap_key, &data) {
                    Ok(stored) => Ok(Some(stored)),
                    Err(e) => {
                        set_aside_unreadable_identity(&path, &e)?;
                        Ok(None)
                    }
                };
            }
        }
    }

    let stored = match parse_legacy_identity(&data) {
        Ok(stored) => stored,
        Err(e) => {
            set_aside_unreadable_identity(&path, &e)?;
            return Ok(None);
        }
    };
    if let Err(e) = save_stored(&stored) {
        tracing::warn!("identity legacy-to-v2 migration deferred: {}", e);
        restrict_legacy_file(&path);
    }
    Ok(Some(stored))
}

#[cfg(windows)]
const CREATE_NO_WINDOW: u32 = 0x0800_0000;

#[cfg(windows)]
fn system32_tool(name: &str) -> std::path::PathBuf {
    std::env::var_os("SystemRoot")
        .map(std::path::PathBuf::from)
        .filter(|root| root.is_absolute())
        .unwrap_or_else(|| std::path::PathBuf::from("C:\\Windows"))
        .join("System32")
        .join(name)
}

#[cfg(any(windows, test))]
fn parse_account_sid(output: &str) -> Option<String> {
    let sid = output.trim().rsplit(',').next()?.trim().trim_matches('"');
    let well_formed = sid.starts_with("S-1-")
        && sid.len() <= 184
        && sid[2..]
            .split('-')
            .all(|part| !part.is_empty() && part.bytes().all(|b| b.is_ascii_digit()));

    well_formed.then(|| sid.to_string())
}

#[cfg(windows)]
fn current_account_sid() -> Option<&'static str> {
    use std::os::windows::process::CommandExt;
    static SID: std::sync::OnceLock<Option<String>> = std::sync::OnceLock::new();

    SID.get_or_init(|| {
        let out = std::process::Command::new(system32_tool("whoami.exe"))
            .args(["/user", "/fo", "csv", "/nh"])
            .creation_flags(CREATE_NO_WINDOW)
            .output()
            .ok()?;

        if !out.status.success() {
            return None;
        }
        parse_account_sid(&String::from_utf8_lossy(&out.stdout))
    })
    .as_deref()
}

#[cfg(windows)]
fn grant_only(path: &std::path::Path, trustee: &str) -> Result<(), String> {
    use std::os::windows::process::CommandExt;
    let out = std::process::Command::new(system32_tool("icacls.exe"))
        .arg(path)
        .args(["/inheritance:r", "/grant:r"])
        .arg(format!("{}:(F)", trustee))
        .creation_flags(CREATE_NO_WINDOW)
        .output()
        .map_err(|e| format!("icacls could not run: {}", e))?;

    if out.status.success() {
        return Ok(());
    }
    Err(format!(
        "{} {}",
        String::from_utf8_lossy(&out.stdout).trim(),
        String::from_utf8_lossy(&out.stderr).trim()
    )
    .trim()
    .to_string())
}

#[cfg(windows)]
fn restrict_to_current_account(path: &std::path::Path) -> Result<(), String> {
    let mut failure = "the current account could not be resolved".to_string();

    if let Some(sid) = current_account_sid() {
        match grant_only(path, &format!("*{}", sid)) {
            Ok(()) => return Ok(()),
            Err(e) => failure = e,
        }
    }

    let user = whoami::username()
        .unwrap_or_else(|_| std::env::var("USERNAME").unwrap_or_default());

    if !user.is_empty() {
        match grant_only(path, &user) {
            Ok(()) => return Ok(()),
            Err(e) => failure = e,
        }
    }

    Err(format!(
        "could not restrict {} to the current account: {}",
        path.display(),
        failure
    ))
}

fn set_file_permissions_restrictive(path: &std::path::Path) -> Result<(), String> {
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        std::fs::set_permissions(path, std::fs::Permissions::from_mode(0o600))
            .map_err(|e| format!("could not restrict {}: {}", path.display(), e))?;
    }
    #[cfg(windows)]
    restrict_to_current_account(path)?;
    #[cfg(not(any(unix, windows)))]
    let _ = path;
    Ok(())
}

fn restrict_legacy_file(path: &std::path::Path) {
    if let Err(e) = set_file_permissions_restrictive(path) {
        tracing::warn!("{}", e);
    }
}

fn save_stored(stored: &StoredIdentity) -> Result<(), String> {
    let path = identity_file_path()?;
    let json = Zeroizing::new(serde_json::to_vec(stored).map_err(|e| e.to_string())?);
    let wrap_key = wrap_key_load_or_create()?;
    let blob = aead_seal(&wrap_key, MAGIC_ID, &json)?;
    atomic_write(&path, &blob)?;
    Ok(())
}

fn identity_from_stored(stored: StoredIdentity) -> Result<DeviceIdentity, String> {
    let ed25519_signing_key = SigningKey::from_bytes(&stored.ed25519_sk_bytes);
    let mlkem_decaps_key = MlKemDecapKey::from_bytes(
        &ml_kem::Encoded::<MlKemDecapKey>::try_from(stored.mlkem_sk_bytes.as_slice())
            .map_err(|e| e.to_string())?,
    );
    let x25519_static_secret = StaticSecret::from(stored.x25519_sk_bytes);
    let x25519_public_bytes = *XPublicKey::from(&x25519_static_secret).as_bytes();
    let mlkem_encaps_key_bytes = stored.mlkem_pk_bytes.clone();
    let device_id = stored.device_id;
    Ok(DeviceIdentity {
        device_id,
        ed25519_signing_key,
        mlkem_decaps_key,
        mlkem_encaps_key_bytes,
        x25519_static_secret,
        x25519_public_bytes,
    })
}

pub fn get_or_create_device_identity() -> Result<DeviceIdentity, String> {
    if let Some(stored) = load_stored()? {
        return identity_from_stored(stored);
    }

    let ed25519_signing_key = SigningKey::generate(&mut UnwrapErr(SysRng));
    let ed25519_sk_bytes = ed25519_signing_key.to_bytes();

    let (dk, ek): (MlKemDecapKey, MlKemEncapKey) = MlKem768::generate(&mut OsRng);
    let mlkem_sk_bytes = dk.as_bytes().to_vec();
    let mlkem_pk_bytes = ek.as_bytes().to_vec();

    let x25519_static_secret = StaticSecret::random_from_rng(&mut UnwrapErr(SysRng));
    let x25519_sk_bytes: [u8; 32] = x25519_static_secret.to_bytes();
    let x25519_public_bytes = *XPublicKey::from(&x25519_static_secret).as_bytes();

    let stored = StoredIdentity {
        device_id: None,
        ed25519_sk_bytes,
        mlkem_sk_bytes: mlkem_sk_bytes.clone(),
        mlkem_pk_bytes: mlkem_pk_bytes.clone(),
        x25519_sk_bytes,
    };
    save_stored(&stored)?;

    Ok(DeviceIdentity {
        device_id: None,
        ed25519_signing_key,
        mlkem_decaps_key: dk,
        mlkem_encaps_key_bytes: mlkem_pk_bytes,
        x25519_static_secret,
        x25519_public_bytes,
    })
}

fn b64url(bytes: &[u8]) -> String {
    URL_SAFE_NO_PAD.encode(bytes)
}

fn b64url_decode(s: &str) -> Result<Vec<u8>, String> {
    URL_SAFE_NO_PAD
        .decode(s.as_bytes())
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub fn device_get_pubkeys() -> Result<DevicePubkeys, String> {
    let id = get_or_create_device_identity().inspect_err(|e| {
        tracing::warn!("device keys could not be prepared: {}", e);
        crate::boot_guard::log_line(&format!("device keys could not be prepared: {}", e));
    })?;
    let ed25519_pk = b64url(id.ed25519_signing_key.verifying_key().as_bytes());
    let mlkem_pk = b64url(&id.mlkem_encaps_key_bytes);
    let x25519_pk = b64url(&id.x25519_public_bytes);
    Ok(DevicePubkeys {
        device_id: id.device_id.map(|u| u.to_string()),
        ed25519_pk,
        mlkem_pk,
        x25519_pk,
        machine_name: device_machine_name(),
    })
}

fn device_machine_name() -> String {
    [whoami::devicename().ok(), whoami::hostname().ok()]
        .into_iter()
        .flatten()
        .find_map(|candidate| clean_machine_name(&candidate))
        .unwrap_or_else(|| MACHINE_NAME_FALLBACK.to_string())
}

fn clean_machine_name(raw: &str) -> Option<String> {
    let collapsed = raw
        .chars()
        .map(|c| if c.is_control() { ' ' } else { c })
        .collect::<String>()
        .split_whitespace()
        .collect::<Vec<_>>()
        .join(" ");
    let clipped: String = collapsed.chars().take(MACHINE_NAME_MAX_CHARS).collect();
    let trimmed = clipped.trim();

    if trimmed.is_empty() {
        None
    } else {
        Some(trimmed.to_string())
    }
}

#[tauri::command]
pub fn device_set_id(window: tauri::WebviewWindow, device_id: String) -> Result<(), String> {
    require_primary_webview(&window)?;
    let parsed = Uuid::parse_str(&device_id).map_err(|e| e.to_string())?;
    let mut stored = load_stored()?.ok_or_else(|| "no device identity".to_string())?;

    if let Some(previous) = stored.device_id.filter(|previous| *previous != parsed) {
        let legacy = passphrase_file_path()?;

        if let Some(dir) = legacy.parent() {
            let _ = scope_legacy_passphrase_to(dir, previous);
        }
    }
    stored.device_id = Some(parsed);
    save_stored(&stored)
}

fn scope_legacy_passphrase_to(dir: &std::path::Path, owner: Uuid) -> Result<(), String> {
    let legacy = dir.join("device_passphrase.bin");

    if !legacy.exists() {
        return Ok(());
    }
    let scoped = dir.join(passphrase_file_name_for(owner));

    if scoped.exists() {
        return Ok(());
    }
    std::fs::rename(&legacy, &scoped).map_err(|e| e.to_string())
}

const DEVICE_LOGIN_NONCE_LEN: usize = 32;
const DEVICE_LOGIN_SIGNATURE_CONTEXT: &[u8] = b"astermail-device-login-v2\0";

fn challenge_signing_input(nonce: &[u8], signature_version: Option<u8>) -> Result<Vec<u8>, String> {
    if nonce.len() != DEVICE_LOGIN_NONCE_LEN {
        return Err("invalid challenge".to_string());
    }

    match signature_version {
        None => super::challenge::device_challenge_message(nonce),
        Some(2) => Ok([DEVICE_LOGIN_SIGNATURE_CONTEXT, nonce].concat()),
        Some(_) => Err("unsupported challenge version".to_string()),
    }
}

#[tauri::command]
pub fn device_sign_challenge(
    window: tauri::WebviewWindow,
    nonce_b64: String,
    signature_version: Option<u8>,
) -> Result<String, String> {
    require_primary_webview(&window)?;
    let nonce = b64url_decode(&nonce_b64)?;
    let input = challenge_signing_input(&nonce, signature_version)?;
    let id = get_or_create_device_identity()?;
    let sig = id.ed25519_signing_key.sign(&input);
    Ok(b64url(&sig.to_bytes()))
}

const ENROLL_INFO_V2: &[u8] = b"astermail-device-enroll-v2";
const ENVELOPE_V2_MAGIC: &[u8; 4] = b"AEV2";
const ENVELOPE_EPH_LEN: usize = 32;
const ENVELOPE_MLKEM_CT_LEN: usize = 1088;
const ENVELOPE_NONCE_LEN: usize = 24;
const ENVELOPE_HEADER_LEN: usize = ENVELOPE_EPH_LEN + ENVELOPE_MLKEM_CT_LEN + ENVELOPE_NONCE_LEN;
const ENVELOPE_TAG_LEN: usize = 16;

fn envelope_v2_transcript(id: &DeviceIdentity, eph_pk: &[u8], mlkem_ct: &[u8]) -> [u8; 32] {
    use sha2::Digest;

    let mut hasher = Sha256::new();
    hasher.update(ENROLL_INFO_V2);
    hasher.update(ENVELOPE_V2_MAGIC);
    hasher.update(id.ed25519_signing_key.verifying_key().as_bytes());
    hasher.update(&id.mlkem_encaps_key_bytes);
    hasher.update(id.x25519_public_bytes);
    hasher.update(eph_pk);
    hasher.update(mlkem_ct);
    hasher.finalize().into()
}

struct OpenedEnvelope {
    plaintext: Zeroizing<Vec<u8>>,
    shared_secrets: Zeroizing<[u8; 64]>,
}

fn open_device_envelope(data: &[u8], id: &DeviceIdentity) -> Result<OpenedEnvelope, String> {
    let body = data
        .strip_prefix(ENVELOPE_V2_MAGIC.as_slice())
        .ok_or_else(|| "unsupported envelope version".to_string())?;
    if body.len() < ENVELOPE_HEADER_LEN + ENVELOPE_TAG_LEN {
        return Err("envelope too short".to_string());
    }
    let eph_bytes: [u8; ENVELOPE_EPH_LEN] =
        body[..ENVELOPE_EPH_LEN].try_into().map_err(|_| "slice")?;
    let mlkem_ct_bytes = &body[ENVELOPE_EPH_LEN..ENVELOPE_EPH_LEN + ENVELOPE_MLKEM_CT_LEN];
    let nonce_bytes: [u8; ENVELOPE_NONCE_LEN] = body
        [ENVELOPE_EPH_LEN + ENVELOPE_MLKEM_CT_LEN..ENVELOPE_HEADER_LEN]
        .try_into()
        .map_err(|_| "slice")?;
    let ciphertext = &body[ENVELOPE_HEADER_LEN..];
    let transcript = envelope_v2_transcript(id, &eph_bytes, mlkem_ct_bytes);

    let ct: Ciphertext<MlKem768> =
        Array::try_from(mlkem_ct_bytes).map_err(|e: _| format!("ct size: {:?}", e))?;
    let mut ss_pq = id
        .mlkem_decaps_key
        .decapsulate(&ct)
        .map_err(|e| format!("mlkem decaps: {:?}", e))?;
    let ss_cl = id
        .x25519_static_secret
        .diffie_hellman(&XPublicKey::from(eph_bytes));

    let mut ikm = Zeroizing::new([0u8; 64]);
    ikm[..32].copy_from_slice(ss_pq.as_slice());
    ikm[32..].copy_from_slice(ss_cl.as_bytes());
    ss_pq.zeroize();
    drop(ss_cl);

    let mut info = Vec::with_capacity(ENROLL_INFO_V2.len() + 32);
    info.extend_from_slice(ENROLL_INFO_V2);
    info.extend_from_slice(&transcript);
    let mut shared_key = Zeroizing::new([0u8; 32]);
    Hkdf::<Sha256>::new(Some(&nonce_bytes), ikm.as_slice())
        .expand(&info, shared_key.as_mut_slice())
        .map_err(|e| e.to_string())?;

    let cipher = XChaCha20Poly1305::new((&*shared_key).into());
    let xnonce = &XNonce::from(nonce_bytes);
    let mut aad = Vec::with_capacity(ENVELOPE_V2_MAGIC.len() + transcript.len());
    aad.extend_from_slice(ENVELOPE_V2_MAGIC);
    aad.extend_from_slice(&transcript);
    let opened = cipher.decrypt(xnonce, Payload { msg: ciphertext, aad: &aad });
    let plaintext = opened
        .map(Zeroizing::new)
        .map_err(|e| format!("decrypt: {:?}", e))?;
    Ok(OpenedEnvelope { plaintext, shared_secrets: ikm })
}

const LINK_PROOF_LABEL: &[u8] = b"astermail-device-link-proof-v1";
const LINK_PROOF_KDF_ITERATIONS: u32 = 600_000;
const LINK_PROOF_SECRET_LEN: usize = 32;
const LINK_PROOF_CODE_LEN: usize = 16;
const LINK_PROOF_CODE_ALPHABET: &str = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const LINK_CODE_LEN: usize = 8;
const LINK_PROOF_MISMATCH_ERROR: &str = "device_link_proof_mismatch";

#[derive(Deserialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum LinkProof {
    Secret { link_code: String, secret: String },
    Code { link_code: String, code: String },
}

fn normalized_link_code(raw: &str) -> Option<String> {
    let code: String = raw
        .chars()
        .filter(char::is_ascii_alphanumeric)
        .collect::<String>()
        .to_ascii_uppercase();
    (code.len() == LINK_CODE_LEN).then_some(code)
}

fn normalized_proof_code(raw: &str) -> Option<Zeroizing<String>> {
    let code = Zeroizing::new(
        raw.chars()
            .filter(|c| !c.is_whitespace() && *c != '-')
            .collect::<String>()
            .to_ascii_uppercase(),
    );
    let valid = code.len() == LINK_PROOF_CODE_LEN
        && code.chars().all(|c| LINK_PROOF_CODE_ALPHABET.contains(c));
    valid.then_some(code)
}

fn link_proof_mac(key: &[u8], parts: &[&[u8]]) -> Option<[u8; 32]> {
    use hmac::{Hmac, KeyInit as _, Mac};

    let mut mac = <Hmac<Sha256>>::new_from_slice(key).ok()?;
    for part in parts {
        mac.update(part);
    }
    Some(mac.finalize().into_bytes().into())
}

fn expected_link_nonce(
    data: &[u8],
    opened: &OpenedEnvelope,
    id: &DeviceIdentity,
    proof: &LinkProof,
) -> Option<[u8; 32]> {
    use sha2::Digest;

    let body = data.strip_prefix(ENVELOPE_V2_MAGIC.as_slice())?;
    let eph_pk = body.get(..ENVELOPE_EPH_LEN)?;
    let mlkem_ct = body.get(ENVELOPE_EPH_LEN..ENVELOPE_EPH_LEN + ENVELOPE_MLKEM_CT_LEN)?;
    let transcript = envelope_v2_transcript(id, eph_pk, mlkem_ct);
    let link_code = match proof {
        LinkProof::Secret { link_code, .. } | LinkProof::Code { link_code, .. } => {
            normalized_link_code(link_code)?
        }
    };

    let mut hasher = Sha256::new();
    hasher.update(LINK_PROOF_LABEL);
    hasher.update([0u8]);
    hasher.update(link_code.as_bytes());
    hasher.update(id.ed25519_signing_key.verifying_key().as_bytes());
    hasher.update(&id.mlkem_encaps_key_bytes);
    hasher.update(id.x25519_public_bytes);
    let salt: [u8; 32] = hasher.finalize().into();

    let mut key = Zeroizing::new([0u8; 32]);
    match proof {
        LinkProof::Secret { secret, .. } => {
            let secret = Zeroizing::new(b64url_decode(secret).ok()?);
            if secret.len() != LINK_PROOF_SECRET_LEN {
                return None;
            }
            *key = link_proof_mac(&secret, &[&salt])?;
        }
        LinkProof::Code { code, .. } => {
            let code = normalized_proof_code(code)?;
            pbkdf2::pbkdf2_hmac::<Sha256>(
                code.as_bytes(),
                &salt,
                LINK_PROOF_KDF_ITERATIONS,
                key.as_mut_slice(),
            );
        }
    }

    let payload = link_proof_mac(
        opened.shared_secrets.as_slice(),
        &[LINK_PROOF_LABEL, &[2u8], &opened.plaintext],
    )?;
    link_proof_mac(
        key.as_slice(),
        &[LINK_PROOF_LABEL, &[1u8], link_code.as_bytes(), &transcript, &payload],
    )
}

fn check_link_proof(
    data: &[u8],
    opened: &OpenedEnvelope,
    id: &DeviceIdentity,
    proof: &LinkProof,
) -> Result<(), String> {
    use subtle::ConstantTimeEq;

    let nonce_start = ENVELOPE_V2_MAGIC.len() + ENVELOPE_EPH_LEN + ENVELOPE_MLKEM_CT_LEN;
    let matches = expected_link_nonce(data, opened, id, proof)
        .zip(data.get(nonce_start..nonce_start + ENVELOPE_NONCE_LEN))
        .is_some_and(|(expected, nonce)| {
            bool::from(expected[..ENVELOPE_NONCE_LEN].ct_eq(nonce))
        });
    if matches {
        Ok(())
    } else {
        Err(LINK_PROOF_MISMATCH_ERROR.to_string())
    }
}

fn is_local_app_url(url: &tauri::Url, allow_dev_hosts: bool) -> bool {
    let host = url.host_str().unwrap_or("");
    match url.scheme() {
        "tauri" => host == "localhost",
        "http" | "https" => {
            host == "tauri.localhost"
                || (allow_dev_hosts && matches!(host, "127.0.0.1" | "localhost"))
        }
        _ => false,
    }
}

fn require_primary_webview(window: &tauri::WebviewWindow) -> Result<(), String> {
    if window.label() != "main" {
        return Err("command not available in this window".to_string());
    }
    let url = window
        .url()
        .map_err(|_| "command not available in this window".to_string())?;
    if !is_local_app_url(&url, cfg!(debug_assertions)) {
        return Err("command not available on this page".to_string());
    }
    Ok(())
}

fn store_envelope_passphrase(
    data: &[u8],
    id: &DeviceIdentity,
    link_proof: Option<&LinkProof>,
    path: impl FnOnce() -> Result<std::path::PathBuf, String>,
    wrap_key: impl FnOnce() -> Result<WrapKey, String>,
) -> Result<(), String> {
    let opened = open_device_envelope(data, id)?;
    if let Some(proof) = link_proof {
        check_link_proof(data, &opened, id, proof)?;
    }

    let path = path()?;
    let wrap_key = wrap_key()?;
    let blob = aead_seal(&wrap_key, MAGIC_PP, &opened.plaintext)?;
    atomic_write(&path, &blob)
}

#[tauri::command]
pub fn device_unseal_vault_envelope(
    window: tauri::WebviewWindow,
    envelope_b64: String,
    device_id: Option<String>,
    link_proof: Option<LinkProof>,
) -> Result<(), String> {
    require_primary_webview(&window)?;
    let target_device = resolve_passphrase_device(device_id)?;
    let data = b64url_decode(&envelope_b64)?;
    let id = get_or_create_device_identity()?;
    store_envelope_passphrase(
        &data,
        &id,
        link_proof.as_ref(),
        || match target_device {
            Some(id) => passphrase_file_path_for(id),
            None => passphrase_file_path(),
        },
        wrap_key_load_or_create,
    )?;

    Ok(())
}

fn reseal_legacy_passphrase(path: &std::path::Path, raw: &[u8]) {
    let wrap_key = match wrap_key_load_or_create() {
        Ok(key) => key,
        Err(e) => {
            tracing::warn!("stored passphrase stays unencrypted on disk: {}", e);
            restrict_legacy_file(path);
            return;
        }
    };
    let blob = match aead_seal(&wrap_key, MAGIC_PP, raw) {
        Ok(blob) => blob,
        Err(e) => {
            tracing::warn!("stored passphrase could not be sealed: {}", e);
            return;
        }
    };
    if let Err(e) = atomic_write(path, &blob) {
        tracing::warn!("stored passphrase could not be rewritten: {}", e);
    }
}

fn is_pin_sealed_blob(data: &[u8]) -> bool {
    data.len() >= 8 && &data[..8] == MAGIC_PL
}

fn pin_sealed_blob(wrap_key: Option<&[u8; 32]>, record: &[u8]) -> Result<Vec<u8>, String> {
    match wrap_key {
        Some(key) => aead_seal(key, MAGIC_PL, record),
        None => Ok(MAGIC_PL.to_vec()),
    }
}

fn pin_seal_passphrase_file(
    path: &std::path::Path,
    wrap_key: Option<&[u8; 32]>,
    record: &[u8],
) -> Result<bool, String> {
    if !path.exists() {
        return Ok(false);
    }
    let blob = pin_sealed_blob(wrap_key, record)?;
    atomic_write(path, &blob)?;
    Ok(true)
}

fn pin_restore_passphrase_file(
    path: &std::path::Path,
    wrap_key: &[u8; 32],
    raw: &[u8],
) -> Result<bool, String> {
    let Ok(data) = std::fs::read(path) else {
        return Ok(false);
    };
    if !is_pin_sealed_blob(&data) {
        return Ok(false);
    }
    let blob = aead_seal(wrap_key, MAGIC_PP, raw)?;
    atomic_write(path, &blob)?;
    Ok(true)
}

fn read_passphrase_file(path: &std::path::Path) -> Result<Option<String>, String> {
    let data = Zeroizing::new(std::fs::read(path).map_err(|e| e.to_string())?);

    if is_pin_sealed_blob(&data) {
        return Err(PIN_LOCKED_ERROR.to_string());
    }

    if data.len() >= 8 && &data[..8] == MAGIC_PP {
        match wrap_key_load()? {
            None => {
                tracing::warn!(
                    "stored passphrase is unreadable: the wrap key is absent from the system keychain"
                );
                return Ok(None);
            }
            Some(wrap_key) => {
                let plaintext = Zeroizing::new(aead_open(&wrap_key, MAGIC_PP, &data)?);
                return Ok(Some(b64url(&plaintext)));
            }
        }
    }

    let text = std::str::from_utf8(&data)
        .map_err(|_| "stored passphrase is not valid text".to_string())?;
    let raw = Zeroizing::new(
        b64url_decode(text).map_err(|_| "stored passphrase is not valid base64".to_string())?,
    );
    reseal_legacy_passphrase(path, &raw);
    Ok(Some(text.to_string()))
}

fn locate_passphrase_file(
    device_id: Option<String>,
) -> Result<Option<std::path::PathBuf>, String> {
    let requested = parse_device_id(device_id)?;
    let stored_device = load_stored()?.and_then(|stored| stored.device_id);
    let target = requested.or(stored_device);

    if let Some(id) = target {
        let scoped = passphrase_file_path_for(id)?;
        if scoped.exists() {
            return Ok(Some(scoped));
        }
    }

    let legacy = passphrase_file_path()?;
    if !legacy.exists() {
        return Ok(None);
    }

    let legacy_belongs_to_target = match (requested, stored_device) {
        (Some(wanted), Some(owner)) => wanted == owner,
        _ => true,
    };
    if !legacy_belongs_to_target {
        return Ok(None);
    }

    if let Some(id) = target {
        let scoped = passphrase_file_path_for(id)?;
        if std::fs::rename(&legacy, &scoped).is_ok() {
            return Ok(Some(scoped));
        }
    }

    Ok(Some(legacy))
}

#[tauri::command]
pub fn device_get_stored_passphrase(
    window: tauri::WebviewWindow,
    device_id: Option<String>,
) -> Result<Option<String>, String> {
    require_primary_webview(&window)?;
    let Some(path) = locate_passphrase_file(device_id)? else {
        return Ok(None);
    };

    read_passphrase_file(&path)
}

#[tauri::command]
pub fn device_pin_seal_stored_passphrase(
    window: tauri::WebviewWindow,
    device_id: String,
    record: String,
) -> Result<bool, String> {
    require_primary_webview(&window)?;
    let Some(path) = locate_passphrase_file(Some(device_id))? else {
        return Ok(false);
    };
    let wrap_key = wrap_key_load_or_create().ok();

    pin_seal_passphrase_file(&path, wrap_key.as_deref(), record.as_bytes())
}

#[tauri::command]
pub fn device_pin_restore_stored_passphrase(
    window: tauri::WebviewWindow,
    device_id: String,
    passphrase_b64: String,
) -> Result<bool, String> {
    require_primary_webview(&window)?;
    let Some(path) = locate_passphrase_file(Some(device_id))? else {
        return Ok(false);
    };
    let raw = Zeroizing::new(b64url_decode(&passphrase_b64)?);
    let wrap_key = wrap_key_load_or_create()?;

    pin_restore_passphrase_file(&path, &wrap_key, &raw)
}

fn seal_local_secret(wrap_key: &[u8; 32], value: &[u8]) -> Result<Vec<u8>, String> {
    if value.is_empty() || value.len() > LOCAL_SECRET_MAX_BYTES {
        return Err("invalid local secret".to_string());
    }

    aead_seal(wrap_key, MAGIC_LS, value)
}

fn open_local_secret(wrap_key: &[u8; 32], sealed: &[u8]) -> Result<Vec<u8>, String> {
    if sealed.len() > 8 + 24 + 16 + LOCAL_SECRET_MAX_BYTES {
        return Err("invalid local secret".to_string());
    }

    aead_open(wrap_key, MAGIC_LS, sealed)
}

#[tauri::command]
pub fn device_seal_local_secret(
    window: tauri::WebviewWindow,
    value_b64: String,
) -> Result<String, String> {
    require_primary_webview(&window)?;
    let value = Zeroizing::new(b64url_decode(&value_b64)?);
    let wrap_key = wrap_key_load_or_create()?;

    Ok(b64url(&seal_local_secret(&wrap_key, &value)?))
}

#[tauri::command]
pub fn device_open_local_secret(
    window: tauri::WebviewWindow,
    sealed_b64: String,
) -> Result<Option<String>, String> {
    require_primary_webview(&window)?;
    let sealed = b64url_decode(&sealed_b64)?;
    let wrap_key = wrap_key_load()?
        .ok_or_else(|| "stored sessions could not be unlocked".to_string())?;
    let value = Zeroizing::new(open_local_secret(&wrap_key, &sealed)?);

    Ok(Some(b64url(&value)))
}

#[tauri::command]
pub fn device_auth_store_set(
    window: tauri::WebviewWindow,
    slot: String,
    value: String,
) -> Result<(), String> {
    require_primary_webview(&window)?;

    if value.is_empty() || value.len() > AUTH_VALUE_MAX_BYTES {
        return Err("invalid auth value".to_string());
    }

    auth_store_write(&slot, &value)
}

#[tauri::command]
pub fn device_auth_store_get(
    window: tauri::WebviewWindow,
    slot: String,
) -> Result<Option<String>, String> {
    require_primary_webview(&window)?;
    auth_store_read(&slot)
}

#[tauri::command]
pub fn device_auth_store_clear(window: tauri::WebviewWindow) -> Result<(), String> {
    require_primary_webview(&window)?;
    require_removed(auth_store_clear_all())
}

#[tauri::command]
pub fn device_refresh_token_set(
    window: tauri::WebviewWindow,
    account_id: String,
    value: String,
) -> Result<(), String> {
    require_primary_webview(&window)?;

    if !valid_refresh_account_id(&account_id) {
        return Err("invalid account".to_string());
    }
    if value.is_empty() || value.len() > AUTH_VALUE_MAX_BYTES {
        return Err("invalid auth value".to_string());
    }

    let _guard = REFRESH_STORE_LOCK.lock().map_err(|e| e.to_string())?;
    let path = auth_file_path(REFRESH_FILE_NAME)?;
    let wrap_key = if path.exists() {
        wrap_key_load()?.ok_or_else(|| "stored sessions could not be unlocked".to_string())?
    } else {
        wrap_key_load_or_create()?
    };

    refresh_store_put(&path, &wrap_key, account_id, value)
}

#[tauri::command]
pub fn device_refresh_token_get(
    window: tauri::WebviewWindow,
    account_id: String,
) -> Result<Option<String>, String> {
    require_primary_webview(&window)?;

    if !valid_refresh_account_id(&account_id) {
        return Err("invalid account".to_string());
    }

    let _guard = REFRESH_STORE_LOCK.lock().map_err(|e| e.to_string())?;
    let path = auth_file_path(REFRESH_FILE_NAME)?;

    if !path.exists() {
        return Ok(None);
    }
    let wrap_key = wrap_key_load()?
        .ok_or_else(|| "stored sessions could not be unlocked".to_string())?;

    refresh_store_read(&path, &wrap_key, &account_id)
}

#[tauri::command]
pub fn device_refresh_token_ids(window: tauri::WebviewWindow) -> Result<Vec<String>, String> {
    require_primary_webview(&window)?;

    let _guard = REFRESH_STORE_LOCK.lock().map_err(|e| e.to_string())?;
    let path = auth_file_path(REFRESH_FILE_NAME)?;

    if !path.exists() {
        return Ok(Vec::new());
    }
    let wrap_key = wrap_key_load()?
        .ok_or_else(|| "stored sessions could not be unlocked".to_string())?;

    refresh_store_ids(&path, &wrap_key)
}

#[tauri::command]
pub fn device_refresh_token_remove(
    window: tauri::WebviewWindow,
    account_id: String,
) -> Result<(), String> {
    require_primary_webview(&window)?;

    if !valid_refresh_account_id(&account_id) {
        return Err("invalid account".to_string());
    }

    let _guard = REFRESH_STORE_LOCK.lock().map_err(|e| e.to_string())?;
    let path = auth_file_path(REFRESH_FILE_NAME)?;

    if !path.exists() {
        return Ok(());
    }
    let wrap_key = wrap_key_load()?
        .ok_or_else(|| "stored sessions could not be unlocked".to_string())?;

    refresh_store_drop(&path, &wrap_key, &account_id)
}

#[tauri::command]
pub fn device_refresh_token_clear(window: tauri::WebviewWindow) -> Result<(), String> {
    require_primary_webview(&window)?;

    let _guard = REFRESH_STORE_LOCK.lock().map_err(|e| e.to_string())?;

    if !secure_delete_file(&auth_file_path(REFRESH_FILE_NAME)?) {
        return Err("stored session file could not be removed".to_string());
    }
    Ok(())
}

#[tauri::command]
pub fn device_forget_account(
    window: tauri::WebviewWindow,
    device_id: String,
) -> Result<(), String> {
    require_primary_webview(&window)?;
    let parsed = Uuid::parse_str(&device_id).map_err(|e| e.to_string())?;

    let mut removed = true;

    if let Ok(path) = passphrase_file_path_for(parsed) {
        removed &= secure_delete_file(&path);
    }
    if let Some(mut stored) = load_stored()? {
        if stored.device_id == Some(parsed) {
            if let Ok(path) = passphrase_file_path() {
                removed &= secure_delete_file(&path);
            }
            stored.device_id = None;
            save_stored(&stored)?;
        }
    }
    require_removed(removed)
}

#[tauri::command]
pub fn device_clear_session(window: tauri::WebviewWindow) -> Result<(), String> {
    require_primary_webview(&window)?;
    let mut removed = auth_store_clear_all();

    removed &= delete_all_passphrase_files();

    if let Some(mut stored) = load_stored()? {
        stored.device_id = None;
        save_stored(&stored)?;
    }
    require_removed(removed)
}

#[tauri::command]
pub fn device_clear_identity(window: tauri::WebviewWindow) -> Result<(), String> {
    require_primary_webview(&window)?;

    let mut removed = auth_store_clear_all();

    removed &= delete_all_passphrase_files();

    if let Ok(path) = identity_file_path() {
        removed &= secure_delete_file(&path);
        removed &= secure_delete_file(&unreadable_identity_path(&path));
    }
    let _ = keyring_delete(KEYRING_IDENTITY_USER);
    let _ = wrap_key_delete();
    require_removed(removed)
}

#[derive(Serialize)]
pub struct ProxyResponse {
    pub status: u16,
    pub body: String,
    pub headers: HashMap<String, String>,
}

#[cfg(target_os = "windows")]
pub(crate) const DESKTOP_USER_AGENT: &str = "AsterMail-Desktop/1.0 (Windows; Tauri)";
#[cfg(target_os = "macos")]
pub(crate) const DESKTOP_USER_AGENT: &str = "AsterMail-Desktop/1.0 (macOS; Tauri)";
#[cfg(all(unix, not(target_os = "macos")))]
pub(crate) const DESKTOP_USER_AGENT: &str = "AsterMail-Desktop/1.0 (Linux; Tauri)";

const DEVICE_FORWARDED_HEADERS: &[&str] = &[
    "content-type",
    "authorization",
    "x-csrf-token",
    "x-folder-unlock",
    "x-aster-client-level",
    "x-aster-vault-level",
    "x-aster-device-id",
];

fn is_device_header_allowed(name: &str) -> bool {
    let n = name.to_ascii_lowercase();
    DEVICE_FORWARDED_HEADERS.contains(&n.as_str())
}

const ALLOWED_HTTPS_SUFFIXES: &[&str] = &[".astermail.org"];
const ALLOWED_HTTPS_EXACT: &[&str] = &["astermail.org"];

fn is_device_http_host_allowed(host: &str) -> bool {
    ALLOWED_HTTPS_EXACT.iter().any(|h| *h == host)
        || ALLOWED_HTTPS_SUFFIXES.iter().any(|s| host.ends_with(s))
}

#[tauri::command]
pub async fn device_http_request(
    url: String,
    method: String,
    body: Option<String>,
    headers: Option<HashMap<String, String>>,
) -> Result<ProxyResponse, String> {
    const MAX_REQUEST_BODY_SIZE: usize = 100 * 1024 * 1024;
    const LARGE_BODY_THRESHOLD: usize = 1024 * 1024;
    const LARGE_BODY_TIMEOUT: std::time::Duration = std::time::Duration::from_secs(900);

    let parsed_url = reqwest::Url::parse(&url).map_err(|e| format!("invalid url: {e}"))?;
    let scheme = parsed_url.scheme().to_ascii_lowercase();

    if scheme != "https" {
        return Err("device_http_request requires https".to_string());
    }

    let raw_host = parsed_url.host_str().unwrap_or("").to_ascii_lowercase();
    let host = raw_host.trim_end_matches('.');

    if host.is_empty() {
        return Err("url has no host".to_string());
    }

    if host.ends_with(".onion") {
        return Err("onion hosts not supported".to_string());
    }

    if !is_device_http_host_allowed(host) {
        return Err("host not in device_http_request allowlist".to_string());
    }

    if let Some(b) = &body {
        if b.len() > MAX_REQUEST_BODY_SIZE {
            return Err(format!(
                "request body too large: {} bytes exceeds 100MB limit",
                b.len()
            ));
        }
    }

    let client = crate::http_client::shared_pinned_client()?;
    let mut req = match method.to_uppercase().as_str() {
        "GET" => client.get(parsed_url.clone()),
        "POST" => client.post(parsed_url.clone()),
        "PUT" => client.put(parsed_url.clone()),
        "PATCH" => client.patch(parsed_url.clone()),
        "DELETE" => client.delete(parsed_url.clone()),
        "HEAD" => client.head(parsed_url.clone()),
        _ => return Err(format!("unsupported method: {}", method)),
    };

    req = req.header("user-agent", DESKTOP_USER_AGENT);
    req = req.header("x-aster-client", "tauri-desktop");
    req = req.header("origin", "https://tauri.localhost");
    req = req.header("referer", "https://tauri.localhost/");

    const MAX_CALLER_HEADERS: usize = 32;
    if let Some(h) = headers {
        if h.len() > MAX_CALLER_HEADERS {
            return Err(format!(
                "too many headers: {} exceeds limit of {}",
                h.len(),
                MAX_CALLER_HEADERS
            ));
        }
        for (k, v) in h {
            if !is_device_header_allowed(&k) {
                continue;
            }
            if v.bytes().any(|b| b == b'\r' || b == b'\n') {
                return Err("header value contains invalid characters".to_string());
            }
            req = req.header(&k, &v);
        }
    }

    if let Some(b) = body {
        if b.len() > LARGE_BODY_THRESHOLD {
            req = req.timeout(LARGE_BODY_TIMEOUT);
        }
        req = req.body(b);
    }

    let resp = req.send().await.map_err(|e| e.to_string())?;
    let status = resp.status().as_u16();
    let resp_headers: HashMap<String, String> = resp
        .headers()
        .iter()
        .filter(|(k, _)| {
            let name = k.as_str().to_ascii_lowercase();
            name != "set-cookie" && name != "set-cookie2"
        })
        .filter_map(|(k, v)| v.to_str().ok().map(|val| (k.to_string(), val.to_string())))
        .collect();
    let resp_bytes = resp.bytes().await.map_err(|e| e.to_string())?;
    let resp_body = base64::Engine::encode(
        &base64::engine::general_purpose::STANDARD,
        &resp_bytes,
    );

    Ok(ProxyResponse {
        status,
        body: resp_body,
        headers: resp_headers,
    })
}

const MAX_PBKDF2_BITS: u32 = 4096;

fn hkdf_max_bits(hash: &str) -> Result<u32, String> {
    match hash.to_uppercase().as_str() {
        "SHA-256" => Ok(255 * 32 * 8),
        "SHA-512" => Ok(255 * 64 * 8),
        _ => Err(format!("unsupported hash: {}", hash)),
    }
}

#[tauri::command]
pub fn crypto_pbkdf2(
    password: Vec<u8>,
    salt: Vec<u8>,
    iterations: u32,
    hash: String,
    bits: u32,
) -> Result<Vec<u8>, String> {
    if iterations == 0 {
        return Err("iterations must be greater than 0".to_string());
    }
    if bits == 0 || bits % 8 != 0 {
        return Err(format!("bits must be a non-zero multiple of 8, got {}", bits));
    }
    if iterations > 2_000_000 {
        return Err(format!("iterations {} exceeds maximum of 2000000", iterations));
    }
    if bits > MAX_PBKDF2_BITS {
        return Err(format!("bits {} exceeds maximum of {}", bits, MAX_PBKDF2_BITS));
    }
    let dk_len = (bits / 8) as usize;
    let mut dk = vec![0u8; dk_len];

    match hash.to_uppercase().as_str() {
        "SHA-256" => {
            pbkdf2::pbkdf2_hmac::<sha2::Sha256>(&password, &salt, iterations, &mut dk);
        }
        "SHA-384" => {
            pbkdf2::pbkdf2_hmac::<sha2::Sha384>(&password, &salt, iterations, &mut dk);
        }
        "SHA-512" => {
            pbkdf2::pbkdf2_hmac::<sha2::Sha512>(&password, &salt, iterations, &mut dk);
        }
        _ => return Err(format!("unsupported hash: {}", hash)),
    }

    Ok(dk)
}

#[tauri::command]
pub fn crypto_hkdf(
    key_material: Vec<u8>,
    salt: Vec<u8>,
    info: Vec<u8>,
    hash: String,
    bits: u32,
) -> Result<Vec<u8>, String> {
    if bits == 0 || bits % 8 != 0 {
        return Err(format!("bits must be a non-zero multiple of 8, got {}", bits));
    }
    let max_bits = hkdf_max_bits(&hash)?;
    if bits > max_bits {
        return Err(format!("bits {} exceeds maximum of {} for {}", bits, max_bits, hash));
    }
    let dk_len = (bits / 8) as usize;
    let mut okm = vec![0u8; dk_len];
    let salt_ref = if salt.is_empty() { None } else { Some(salt.as_slice()) };

    match hash.to_uppercase().as_str() {
        "SHA-256" => {
            let hk = Hkdf::<Sha256>::new(salt_ref, &key_material);
            hk.expand(&info, &mut okm)
                .map_err(|e| e.to_string())?;
        }
        "SHA-512" => {
            let hk = Hkdf::<sha2::Sha512>::new(salt_ref, &key_material);
            hk.expand(&info, &mut okm)
                .map_err(|e| e.to_string())?;
        }
        _ => return Err(format!("unsupported hash: {}", hash)),
    }

    Ok(okm)
}

#[tauri::command]
pub fn crypto_aes_gcm_encrypt(
    key: Vec<u8>,
    iv: Vec<u8>,
    data: Vec<u8>,
    aad: Option<Vec<u8>>,
) -> Result<Vec<u8>, String> {
    use aes_gcm::{Aes256Gcm, KeyInit, Nonce, aead::{Aead, Payload}};
    if iv.len() != 12 {
        return Err("aes-gcm iv must be 12 bytes".to_string());
    }
    let cipher = Aes256Gcm::new_from_slice(&key).map_err(|e| e.to_string())?;
    let nonce = &Nonce::try_from(iv.as_slice())
        .map_err(|_| "aes-gcm iv must be 12 bytes".to_string())?;
    let aad = aad.unwrap_or_default();
    cipher
        .encrypt(nonce, Payload { msg: &data, aad: &aad })
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub fn crypto_aes_gcm_decrypt(
    key: Vec<u8>,
    iv: Vec<u8>,
    data: Vec<u8>,
    aad: Option<Vec<u8>>,
) -> Result<Vec<u8>, String> {
    use aes_gcm::{Aes256Gcm, KeyInit, Nonce, aead::{Aead, Payload}};
    if iv.len() != 12 {
        return Err("aes-gcm iv must be 12 bytes".to_string());
    }
    let cipher = Aes256Gcm::new_from_slice(&key).map_err(|e| e.to_string())?;
    let nonce = &Nonce::try_from(iv.as_slice())
        .map_err(|_| "aes-gcm iv must be 12 bytes".to_string())?;
    let aad = aad.unwrap_or_default();
    cipher
        .decrypt(nonce, Payload { msg: &data, aad: &aad })
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub fn crypto_hmac_sign(
    key: Vec<u8>,
    data: Vec<u8>,
) -> Result<Vec<u8>, String> {
    use hmac::digest::KeyInit;
    use hmac::Mac as _;
    let mut mac: hmac::Hmac<sha2::Sha256> =
        KeyInit::new_from_slice(&key).map_err(|e| e.to_string())?;
    mac.update(&data);
    Ok(mac.finalize().into_bytes().to_vec())
}

const GUARD_SEAL_VERSION: u8 = 0x01;
const GUARD_SEAL_EPH_LEN: usize = 32;
const GUARD_SEAL_MLKEM_CT_LEN: usize = 1088;
const GUARD_SEAL_NONCE_LEN: usize = 12;
const GUARD_SEAL_TAG_LEN: usize = 16;
const GUARD_SEAL_HEADER_LEN: usize =
    1 + GUARD_SEAL_EPH_LEN + GUARD_SEAL_MLKEM_CT_LEN + GUARD_SEAL_NONCE_LEN;
const GUARD_SEAL_SALT: &[u8] = b"aster-guard-context-v1";

fn guard_seal_key(
    x25519_shared: &[u8],
    mlkem_shared: &[u8],
    eph: &[u8],
    mlkem_ct: &[u8],
    aad: &[u8],
) -> Result<Zeroizing<[u8; 32]>, String> {
    let mut ikm = Zeroizing::new(Vec::with_capacity(64));
    ikm.extend_from_slice(x25519_shared);
    ikm.extend_from_slice(mlkem_shared);
    let mut info = Vec::with_capacity(eph.len() + mlkem_ct.len() + aad.len());
    info.extend_from_slice(eph);
    info.extend_from_slice(mlkem_ct);
    info.extend_from_slice(aad);
    let mut key = Zeroizing::new([0u8; 32]);
    Hkdf::<Sha256>::new(Some(GUARD_SEAL_SALT), ikm.as_slice())
        .expand(&info, key.as_mut_slice())
        .map_err(|_| "guard seal key".to_string())?;
    Ok(key)
}

fn open_guard_seal(
    data: &[u8],
    aad: &[u8],
    id: &DeviceIdentity,
) -> Result<Zeroizing<Vec<u8>>, String> {
    use aes_gcm::{aead::{Aead, Payload}, Aes256Gcm, KeyInit as _, Nonce};
    if data.len() < GUARD_SEAL_HEADER_LEN + GUARD_SEAL_TAG_LEN {
        return Err("guard seal too short".to_string());
    }
    if data[0] != GUARD_SEAL_VERSION {
        return Err("guard seal version".to_string());
    }
    let eph_end = 1 + GUARD_SEAL_EPH_LEN;
    let ct_end = eph_end + GUARD_SEAL_MLKEM_CT_LEN;
    let eph_bytes: [u8; GUARD_SEAL_EPH_LEN] =
        data[1..eph_end].try_into().map_err(|_| "guard seal".to_string())?;
    let mlkem_ct_bytes = &data[eph_end..ct_end];
    let nonce_bytes = &data[ct_end..GUARD_SEAL_HEADER_LEN];
    let ciphertext = &data[GUARD_SEAL_HEADER_LEN..];

    let ct: Ciphertext<MlKem768> =
        Array::try_from(mlkem_ct_bytes).map_err(|_| "guard seal".to_string())?;
    let mut ss_pq = id
        .mlkem_decaps_key
        .decapsulate(&ct)
        .map_err(|_| "guard seal".to_string())?;
    let ss_cl = id
        .x25519_static_secret
        .diffie_hellman(&XPublicKey::from(eph_bytes));
    let key = guard_seal_key(
        ss_cl.as_bytes(),
        ss_pq.as_slice(),
        &eph_bytes,
        mlkem_ct_bytes,
        aad,
    );
    ss_pq.zeroize();
    drop(ss_cl);
    let key = key?;

    let cipher = Aes256Gcm::new_from_slice(key.as_slice()).map_err(|_| "guard seal".to_string())?;
    let nonce = Nonce::try_from(nonce_bytes).map_err(|_| "guard seal".to_string())?;
    cipher
        .decrypt(&nonce, Payload { msg: ciphertext, aad })
        .map(Zeroizing::new)
        .map_err(|_| "guard seal open failed".to_string())
}

const GUARD_CODE_SECRET_DOMAIN: &[u8] = b"aster-guard-code-secret-v1";

fn guard_seal_aad_allowed(aad: &[u8]) -> bool {
    aad.len() == GUARD_SEAL_SALT.len() + 32 && aad.starts_with(GUARD_SEAL_SALT)
        || aad.len() == GUARD_CODE_SECRET_DOMAIN.len() + 16
            && aad.starts_with(GUARD_CODE_SECRET_DOMAIN)
}

#[tauri::command]
pub fn device_open_guard_seal(
    window: tauri::WebviewWindow,
    sealed_b64: String,
    aad_b64: String,
) -> Result<String, String> {
    require_primary_webview(&window)?;
    let data = b64url_decode(&sealed_b64).map_err(|_| "guard seal".to_string())?;
    let aad = b64url_decode(&aad_b64).map_err(|_| "guard seal".to_string())?;
    if !guard_seal_aad_allowed(&aad) {
        return Err("guard seal".to_string());
    }
    let id = get_or_create_device_identity()?;
    let plaintext = open_guard_seal(&data, &aad, &id)?;
    Ok(b64url(&plaintext))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn guard_seal_aad_only_accepts_guard_shapes() {
        let mut context = GUARD_SEAL_SALT.to_vec();
        context.extend_from_slice(&[1u8; 32]);
        assert!(guard_seal_aad_allowed(&context));
        let mut code = GUARD_CODE_SECRET_DOMAIN.to_vec();
        code.extend_from_slice(&[2u8; 16]);
        assert!(guard_seal_aad_allowed(&code));
        assert!(!guard_seal_aad_allowed(&context[..context.len() - 1]));
        assert!(!guard_seal_aad_allowed(&code[..code.len() - 1]));
        assert!(!guard_seal_aad_allowed(b""));
        let mut other = b"aster-device-envelope-v1".to_vec();
        other.extend_from_slice(&[3u8; 16]);
        assert!(!guard_seal_aad_allowed(&other));
        let mut wrong_len_code = GUARD_CODE_SECRET_DOMAIN.to_vec();
        wrong_len_code.extend_from_slice(&[2u8; 32]);
        assert!(!guard_seal_aad_allowed(&wrong_len_code));
    }

    fn guard_test_identity() -> DeviceIdentity {
        let (dk, ek): (MlKemDecapKey, MlKemEncapKey) = MlKem768::generate(&mut OsRng);
        let x25519_static_secret = StaticSecret::random_from_rng(&mut UnwrapErr(SysRng));
        DeviceIdentity {
            device_id: None,
            ed25519_signing_key: SigningKey::from_bytes(&[7u8; 32]),
            mlkem_decaps_key: dk,
            mlkem_encaps_key_bytes: ek.as_bytes().to_vec(),
            x25519_public_bytes: *XPublicKey::from(&x25519_static_secret).as_bytes(),
            x25519_static_secret,
        }
    }

    fn guard_test_seal(id: &DeviceIdentity, plaintext: &[u8], aad: &[u8]) -> Vec<u8> {
        use aes_gcm::{aead::{Aead, Payload}, Aes256Gcm, KeyInit as _, Nonce};
        use ml_kem::kem::Encapsulate;
        let encoded =
            ml_kem::Encoded::<MlKemEncapKey>::try_from(id.mlkem_encaps_key_bytes.as_slice()).unwrap();
        let ek = MlKemEncapKey::from_bytes(&encoded);
        let (ct, ss_pq) = ek.encapsulate(&mut OsRng).unwrap();
        let eph_secret = StaticSecret::random_from_rng(&mut UnwrapErr(SysRng));
        let eph = *XPublicKey::from(&eph_secret).as_bytes();
        let ss_cl = eph_secret.diffie_hellman(&XPublicKey::from(id.x25519_public_bytes));
        let key = guard_seal_key(ss_cl.as_bytes(), ss_pq.as_slice(), &eph, ct.as_slice(), aad).unwrap();
        let nonce_bytes = [9u8; GUARD_SEAL_NONCE_LEN];
        let cipher = Aes256Gcm::new_from_slice(key.as_slice()).unwrap();
        let sealed = cipher
            .encrypt(&Nonce::try_from(&nonce_bytes[..]).unwrap(), Payload { msg: plaintext, aad })
            .unwrap();
        let mut out = vec![GUARD_SEAL_VERSION];
        out.extend_from_slice(&eph);
        out.extend_from_slice(ct.as_slice());
        out.extend_from_slice(&nonce_bytes);
        out.extend_from_slice(&sealed);
        out
    }

    #[test]
    fn guard_seal_open_round_trip() {
        let id = guard_test_identity();
        let aad = b"aster-guard-code-secret-v1-test".to_vec();
        let sealed = guard_test_seal(&id, b"guard code secret", &aad);
        let opened = open_guard_seal(&sealed, &aad, &id).unwrap();
        assert_eq!(opened.as_slice(), b"guard code secret");
    }

    #[test]
    fn guard_seal_rejects_tampering() {
        let id = guard_test_identity();
        let aad = b"aad".to_vec();
        let sealed = guard_test_seal(&id, b"secret", &aad);
        assert!(open_guard_seal(&sealed, b"other", &id).is_err());
        let mut wrong_version = sealed.clone();
        wrong_version[0] = 0x02;
        assert!(open_guard_seal(&wrong_version, &aad, &id).is_err());
        assert!(open_guard_seal(&sealed[..GUARD_SEAL_HEADER_LEN], &aad, &id).is_err());
        let other = guard_test_identity();
        assert!(open_guard_seal(&sealed, &aad, &other).is_err());
    }

    fn envelope_vector() -> HashMap<String, String> {
        include_str!("../../../src/lib/crypto/device_envelope_vector.txt")
            .lines()
            .filter_map(|line| line.split_once('='))
            .map(|(key, value)| (key.to_string(), value.trim().to_string()))
            .collect()
    }

    fn vector_identity(vector: &HashMap<String, String>, ed25519_seed: u8) -> DeviceIdentity {
        let decaps = b64url_decode(&vector["mlkem_decaps"]).unwrap();
        let encoded = ml_kem::Encoded::<MlKemDecapKey>::try_from(decaps.as_slice()).unwrap();
        let scalar: [u8; 32] = b64url_decode(&vector["x25519_scalar"]).unwrap().try_into().unwrap();
        let x25519_static_secret = StaticSecret::from(scalar);
        DeviceIdentity {
            device_id: None,
            ed25519_signing_key: SigningKey::from_bytes(&[ed25519_seed; 32]),
            mlkem_decaps_key: MlKemDecapKey::from_bytes(&encoded),
            mlkem_encaps_key_bytes: b64url_decode(&vector["mlkem_pk"]).unwrap(),
            x25519_public_bytes: *XPublicKey::from(&x25519_static_secret).as_bytes(),
            x25519_static_secret,
        }
    }

    #[test]
    fn device_envelope_vector_keys_match() {
        let vector = envelope_vector();
        let id = vector_identity(&vector, 0x11);
        assert_eq!(b64url(&id.x25519_public_bytes), vector["x25519_pk"]);
        assert_eq!(
            b64url(id.ed25519_signing_key.verifying_key().as_bytes()),
            vector["ed25519_pk"]
        );
    }

    #[test]
    fn opens_only_the_shared_v2_vector() {
        let vector = envelope_vector();
        let id = vector_identity(&vector, 0x11);
        let v1 = b64url_decode(&vector["envelope"]).unwrap();
        assert!(open_device_envelope(&v1, &id).is_err());
        let v2 = b64url_decode(&vector["envelope_v2"]).unwrap();
        let opened = open_device_envelope(&v2, &id).unwrap().plaintext;
        assert_eq!(opened.as_slice(), vector["plaintext"].as_bytes());
    }

    #[test]
    fn v2_envelope_is_bound_to_the_device_signing_key() {
        let vector = envelope_vector();
        let other = vector_identity(&vector, 0x12);
        let v2 = b64url_decode(&vector["envelope_v2"]).unwrap();
        assert!(open_device_envelope(&v2, &other).is_err());
        let v1 = b64url_decode(&vector["envelope"]).unwrap();
        assert!(open_device_envelope(&v1, &other).is_err());
    }

    #[test]
    fn v2_envelope_rejects_a_stripped_version_header() {
        let vector = envelope_vector();
        let id = vector_identity(&vector, 0x11);
        let v2 = b64url_decode(&vector["envelope_v2"]).unwrap();
        assert!(open_device_envelope(&v2[ENVELOPE_V2_MAGIC.len()..], &id).is_err());
    }

    #[test]
    fn v2_envelope_rejects_tampering() {
        let vector = envelope_vector();
        let id = vector_identity(&vector, 0x11);
        let v2 = b64url_decode(&vector["envelope_v2"]).unwrap();
        for index in [4, 4 + ENVELOPE_EPH_LEN, 4 + ENVELOPE_HEADER_LEN - 1, v2.len() - 1] {
            let mut tampered = v2.clone();
            tampered[index] ^= 1;
            assert!(open_device_envelope(&tampered, &id).is_err(), "byte {index}");
        }
    }

    fn link_proof(vector: &HashMap<String, String>, kind: &str) -> LinkProof {
        let link_code = vector["link_code"].clone();
        match kind {
            "secret" => LinkProof::Secret { link_code, secret: vector["proof_secret"].clone() },
            _ => LinkProof::Code { link_code, code: vector["proof_code"].clone() },
        }
    }

    fn check_vector_proof(
        vector: &HashMap<String, String>,
        envelope: &str,
        id: &DeviceIdentity,
        proof: &LinkProof,
    ) -> Result<(), String> {
        let data = b64url_decode(&vector[envelope]).unwrap();
        let opened = open_device_envelope(&data, &vector_identity(vector, 0x11)).unwrap();
        check_link_proof(&data, &opened, id, proof)
    }

    #[test]
    fn link_proof_matches_the_shared_vectors() {
        let vector = envelope_vector();
        let id = vector_identity(&vector, 0x11);
        for kind in ["code", "secret"] {
            let envelope = format!("envelope_v2_proof_{kind}");
            let data = b64url_decode(&vector[&envelope]).unwrap();
            let opened = open_device_envelope(&data, &id).unwrap();
            assert_eq!(opened.plaintext.as_slice(), vector["plaintext"].as_bytes());
            let proof = link_proof(&vector, kind);
            assert_eq!(check_link_proof(&data, &opened, &id, &proof), Ok(()), "{kind}");
        }
    }

    #[test]
    fn link_proof_refuses_an_envelope_without_one() {
        let vector = envelope_vector();
        let id = vector_identity(&vector, 0x11);
        for kind in ["code", "secret"] {
            let proof = link_proof(&vector, kind);
            assert_eq!(
                check_vector_proof(&vector, "envelope_v2", &id, &proof),
                Err(LINK_PROOF_MISMATCH_ERROR.to_string())
            );
        }
        let code = link_proof(&vector, "code");
        assert!(check_vector_proof(&vector, "envelope_v2_proof_secret", &id, &code).is_err());
        let secret = link_proof(&vector, "secret");
        assert!(check_vector_proof(&vector, "envelope_v2_proof_code", &id, &secret).is_err());
    }

    #[test]
    fn link_proof_is_bound_to_the_code_request_payload_and_device() {
        let vector = envelope_vector();
        let id = vector_identity(&vector, 0x11);
        let envelope = "envelope_v2_proof_code";
        let code = |link_code: &str, code: &str| LinkProof::Code {
            link_code: link_code.to_string(),
            code: code.to_string(),
        };
        let accepted = code("abcd-2345", " abcd-efgh-jklm-npqr ");
        assert_eq!(check_vector_proof(&vector, envelope, &id, &accepted), Ok(()));
        for proof in [
            code("ABCD2345", "ABCDEFGHJKLMNPQS"),
            code("ABCD2346", "ABCDEFGHJKLMNPQR"),
            code("ABCD2345", "ABCDEFGHJKLMNPQ"),
            code("ABCD2345", "ABCDEFGHJKLMNPQ0"),
            code("ABCD2345", ""),
            code("ABCD", "ABCDEFGHJKLMNPQR"),
        ] {
            assert!(check_vector_proof(&vector, envelope, &id, &proof).is_err());
        }
        let proof = link_proof(&vector, "code");
        let other = vector_identity(&vector, 0x12);
        assert!(check_vector_proof(&vector, envelope, &other, &proof).is_err());
        let data = b64url_decode(&vector[envelope]).unwrap();
        let mut opened = open_device_envelope(&data, &id).unwrap();
        assert!(check_link_proof(&data[..1000], &opened, &id, &proof).is_err());
        for index in [0, 32] {
            opened.shared_secrets[index] ^= 1;
            assert!(check_link_proof(&data, &opened, &id, &proof).is_err());
            opened.shared_secrets[index] ^= 1;
        }
        assert_eq!(check_link_proof(&data, &opened, &id, &proof), Ok(()));
        opened.plaintext = Zeroizing::new(b"another passphrase".to_vec());
        assert!(check_link_proof(&data, &opened, &id, &proof).is_err());
    }

    #[test]
    fn nothing_is_stored_unless_the_link_proof_matches() {
        use sha2::Digest;

        let vector = envelope_vector();
        let id = vector_identity(&vector, 0x11);
        let dir = std::env::temp_dir().join(format!("aster_link_proof_{}", Uuid::new_v4().as_simple()));
        std::fs::create_dir_all(&dir).unwrap();
        let path = dir.join("passphrase");
        let wrap_key: [u8; 32] = Sha256::digest(Uuid::new_v4().as_bytes()).into();
        let store = |envelope: &str, proof: Option<&LinkProof>| {
            store_envelope_passphrase(
                &b64url_decode(&vector[envelope]).unwrap(),
                &id,
                proof,
                || Ok(path.clone()),
                || Ok(Zeroizing::new(wrap_key)),
            )
        };
        let code = link_proof(&vector, "code");
        let secret = link_proof(&vector, "secret");
        let wrong = LinkProof::Code {
            link_code: vector["link_code"].clone(),
            code: "WWWWWWWWWWWWWWWW".to_string(),
        };
        for (envelope, proof) in [
            ("envelope_v2", &code),
            ("envelope_v2", &secret),
            ("envelope_v2_proof_code", &wrong),
            ("envelope_v2_proof_code", &secret),
            ("envelope_v2_proof_secret", &code),
        ] {
            assert_eq!(store(envelope, Some(proof)), Err(LINK_PROOF_MISMATCH_ERROR.to_string()));
            assert_eq!(std::fs::read_dir(&dir).unwrap().count(), 0, "{envelope}");
        }
        for (envelope, proof) in [
            ("envelope_v2_proof_code", Some(&code)),
            ("envelope_v2_proof_secret", Some(&secret)),
            ("envelope_v2", None),
        ] {
            assert_eq!(store(envelope, proof), Ok(()));
            let stored = aead_open(&wrap_key, MAGIC_PP, &std::fs::read(&path).unwrap()).unwrap();
            assert_eq!(stored, vector["plaintext"].as_bytes());
            std::fs::remove_file(&path).unwrap();
        }
        std::fs::remove_dir_all(&dir).unwrap();
    }

    #[test]
    fn link_proof_reads_the_page_arguments() {
        let secret: LinkProof = serde_json::from_str(
            r#"{"kind":"secret","link_code":"ABCD2345","secret":"AA"}"#,
        )
        .unwrap();
        assert!(matches!(secret, LinkProof::Secret { .. }));
        let code: LinkProof =
            serde_json::from_str(r#"{"kind":"code","link_code":"ABCD2345","code":"AA"}"#).unwrap();
        assert!(matches!(code, LinkProof::Code { .. }));
        assert!(serde_json::from_str::<LinkProof>(r#"{"kind":"skipped"}"#).is_err());
    }

    #[test]
    fn device_envelope_rejects_short_input() {
        let vector = envelope_vector();
        let id = vector_identity(&vector, 0x11);
        let v2 = b64url_decode(&vector["envelope_v2"]).unwrap();
        assert!(open_device_envelope(&v2[..4 + ENVELOPE_HEADER_LEN + 15], &id).is_err());
        assert!(open_device_envelope(&[], &id).is_err());
    }

    #[test]
    fn web_app_request_headers_are_forwarded() {
        for name in [
            "Content-Type",
            "Authorization",
            "X-CSRF-Token",
            "X-Folder-Unlock",
            "X-Aster-Client-Level",
            "X-Aster-Vault-Level",
            "X-Aster-Device-Id",
        ] {
            assert!(is_device_header_allowed(name), "{name}");
            assert!(is_device_header_allowed(&name.to_ascii_lowercase()), "{name}");
        }
    }

    #[test]
    fn other_request_headers_are_dropped() {
        for name in [
            "X-Aster-Client",
            "X-Aster-Other",
            "Cookie",
            "Origin",
            "Referer",
            "Host",
            "User-Agent",
            "X-Forwarded-For",
        ] {
            assert!(!is_device_header_allowed(name), "{name}");
        }
    }

    #[test]
    fn local_app_urls_are_accepted() {
        for url in ["tauri://localhost/", "http://tauri.localhost/", "https://tauri.localhost/mail"] {
            assert!(is_local_app_url(&tauri::Url::parse(url).unwrap(), false), "{url}");
        }
    }

    #[test]
    fn remote_and_dev_urls_are_rejected_in_release() {
        for url in [
            "https://hooks.stripe.com/",
            "https://evil.astermail.org/",
            "https://tauri.localhost.evil.com/",
            "tauri://evil/",
            "http://127.0.0.1:1420/",
            "about:blank",
        ] {
            assert!(!is_local_app_url(&tauri::Url::parse(url).unwrap(), false), "{url}");
        }
        assert!(is_local_app_url(&tauri::Url::parse("http://127.0.0.1:1420/").unwrap(), true));
    }

    #[test]
    fn kdf_output_limits() {
        assert_eq!(hkdf_max_bits("SHA-256").unwrap(), 65_280);
        assert_eq!(hkdf_max_bits("sha-512").unwrap(), 130_560);
        assert!(hkdf_max_bits("SHA-1").is_err());
        assert!(crypto_pbkdf2(b"pw".to_vec(), b"salt".to_vec(), 1, "SHA-256".into(), 4104).is_err());
        assert_eq!(crypto_pbkdf2(b"pw".to_vec(), b"salt".to_vec(), 1, "SHA-256".into(), 256).unwrap().len(), 32);
        assert!(crypto_hkdf(vec![1; 32], vec![], vec![], "SHA-256".into(), 65_288).is_err());
        assert_eq!(crypto_hkdf(vec![1; 32], vec![], vec![], "SHA-256".into(), 512).unwrap().len(), 64);
    }

    fn test_key(seed: u8) -> [u8; 32] {
        [seed; 32]
    }

    fn fresh_key() -> [u8; 32] {
        rand::random()
    }

    fn scratch_path(name: &str) -> std::path::PathBuf {
        let mut path = std::env::temp_dir();
        path.push(format!("aster_device_crypto_test_{}_{}", std::process::id(), name));
        let _ = std::fs::remove_file(&path);
        path
    }

    const OWNED_DOMAINS: &[&str] = &["astermail.org"];

    fn ends_with_owned_domain(entry: &str) -> bool {
        let entry = entry.trim_start_matches('.');
        OWNED_DOMAINS
            .iter()
            .any(|domain| entry == *domain || entry.ends_with(&format!(".{domain}")))
    }

    #[test]
    fn device_http_allowlist_rejects_unowned_astermail_com_hosts() {
        for host in [
            "astermail.com",
            "app.astermail.com",
            "evil.astermail.com",
            "astermail.org.astermail.com",
            "evilastermail.org",
            "astermail.org.example.com",
        ] {
            assert!(!is_device_http_host_allowed(host), "{host}");
        }
    }

    #[test]
    fn device_http_allowlist_keeps_owned_hosts() {
        for host in ["astermail.org", "app.astermail.org", "mail.astermail.org"] {
            assert!(is_device_http_host_allowed(host), "{host}");
        }
    }

    #[test]
    fn device_http_allowlist_entries_are_all_owned_domains() {
        for entry in ALLOWED_HTTPS_SUFFIXES.iter().chain(ALLOWED_HTTPS_EXACT) {
            assert!(ends_with_owned_domain(entry), "{entry}");
            assert!(!entry.ends_with("astermail.com"), "{entry}");
        }
        for suffix in ALLOWED_HTTPS_SUFFIXES {
            assert!(suffix.starts_with('.'), "{suffix}");
        }
    }

    #[tokio::test]
    async fn device_http_request_refuses_astermail_com_before_connecting() {
        for url in [
            "https://astermail.com/api/health",
            "https://app.astermail.com/api/health",
            "https://evil.astermail.com/api/health",
            "https://APP.ASTERMAIL.COM./api/health",
        ] {
            let result = device_http_request(url.to_string(), "GET".to_string(), None, None).await;
            assert_eq!(
                result.err().as_deref(),
                Some("host not in device_http_request allowlist"),
                "{url}"
            );
        }
    }

    #[test]
    fn aead_round_trips_under_the_same_key_and_magic() {
        let key = test_key(7);
        let sealed = aead_seal(&key, MAGIC_PP, b"correct horse battery staple").unwrap();

        assert_eq!(&sealed[..8], MAGIC_PP);
        assert_eq!(
            aead_open(&key, MAGIC_PP, &sealed).unwrap(),
            b"correct horse battery staple"
        );
    }

    #[test]
    fn aead_seal_is_randomized_per_call() {
        let key = test_key(7);
        let first = aead_seal(&key, MAGIC_ID, b"same plaintext").unwrap();
        let second = aead_seal(&key, MAGIC_ID, b"same plaintext").unwrap();

        assert_ne!(first, second);
    }

    #[test]
    fn aead_open_rejects_the_wrong_key() {
        let sealed = aead_seal(&test_key(1), MAGIC_PP, b"secret").unwrap();

        assert!(aead_open(&test_key(2), MAGIC_PP, &sealed).is_err());
    }

    fn sample_identity_json() -> Vec<u8> {
        serde_json::to_vec(&StoredIdentity {
            device_id: None,
            ed25519_sk_bytes: [7u8; 32],
            mlkem_sk_bytes: vec![1, 2, 3],
            mlkem_pk_bytes: vec![4, 5, 6],
            x25519_sk_bytes: [9u8; 32],
        })
        .unwrap()
    }

    #[test]
    fn sealed_identity_opens_under_its_own_key() {
        let key = test_key(11);
        let sealed = aead_seal(&key, MAGIC_ID, &sample_identity_json()).unwrap();
        let stored = open_sealed_identity(&key, &sealed).unwrap();

        assert_eq!(stored.ed25519_sk_bytes, [7u8; 32]);
        assert_eq!(stored.mlkem_pk_bytes, vec![4, 5, 6]);
    }

    #[test]
    fn sealed_identity_under_another_key_is_reported_unreadable() {
        let sealed = aead_seal(&test_key(12), MAGIC_ID, &sample_identity_json()).unwrap();

        assert!(open_sealed_identity(&test_key(13), &sealed).is_err());
    }

    #[test]
    fn sealed_garbage_is_reported_unreadable() {
        let key = test_key(14);
        let sealed = aead_seal(&key, MAGIC_ID, b"not an identity").unwrap();

        assert!(open_sealed_identity(&key, &sealed).is_err());
    }

    #[test]
    fn legacy_identity_parses_and_garbage_is_unreadable() {
        let encoded = URL_SAFE_NO_PAD.encode(sample_identity_json());

        assert!(parse_legacy_identity(encoded.as_bytes()).is_ok());
        assert!(parse_legacy_identity(b"%%%not base64%%%").is_err());
        assert!(parse_legacy_identity(URL_SAFE_NO_PAD.encode(b"{}").as_bytes()).is_err());
    }

    #[test]
    fn unreadable_identity_is_set_aside_next_to_the_original() {
        let dir = scratch_path("set_aside");
        std::fs::create_dir_all(&dir).unwrap();
        let path = dir.join(IDENTITY_FILE_NAME);
        let backup = dir.join(UNREADABLE_IDENTITY_FILE_NAME);
        std::fs::write(&backup, b"older").unwrap();
        std::fs::write(&path, b"current").unwrap();

        assert_eq!(move_identity_aside(&path).unwrap(), backup);
        assert!(!path.exists());
        assert_eq!(std::fs::read(&backup).unwrap(), b"current");
        assert!(move_identity_aside(&path).is_err());

        let _ = std::fs::remove_dir_all(&dir);
    }

    #[test]
    fn keychain_errors_start_with_a_stable_code() {
        let prefix = format!("{}: ", KEYCHAIN_UNAVAILABLE_ERROR);

        assert!(keychain_unavailable_error("cause").starts_with(&prefix));
    }

    #[test]
    fn machine_name_is_cleaned_and_clipped() {
        assert_eq!(clean_machine_name("  example-host \n"), Some("example-host".to_string()));
        assert_eq!(clean_machine_name("a\tb\u{7}c"), Some("a b c".to_string()));
        assert_eq!(clean_machine_name("a \n\n  b"), Some("a b".to_string()));
        assert_eq!(clean_machine_name("   "), None);
        assert_eq!(clean_machine_name("\u{7}\u{0}"), None);
        assert_eq!(clean_machine_name(""), None);

        for unit in ["x", "é", "名"] {
            let raw = unit.repeat(MACHINE_NAME_MAX_CHARS * 3);
            let cleaned = clean_machine_name(&raw).unwrap();
            assert_eq!(cleaned.chars().count(), MACHINE_NAME_MAX_CHARS, "{unit}");
        }

        let edge = format!("{} tail", "x".repeat(MACHINE_NAME_MAX_CHARS - 1));
        let cleaned = clean_machine_name(&edge).unwrap();
        assert_eq!(cleaned, cleaned.trim());
        assert!(cleaned.chars().count() <= MACHINE_NAME_MAX_CHARS);
    }

    #[test]
    fn machine_name_always_meets_the_server_limits() {
        let name = device_machine_name();

        assert!(!name.trim().is_empty());
        assert!(name.chars().count() <= MACHINE_NAME_MAX_CHARS);
    }

    #[test]
    fn local_secret_round_trips_under_its_own_magic() {
        let key = fresh_key();
        let sealed = seal_local_secret(&key, b"inner ciphertext").unwrap();

        assert_eq!(&sealed[..8], MAGIC_LS);
        assert_eq!(open_local_secret(&key, &sealed).unwrap(), b"inner ciphertext");
    }

    #[test]
    fn local_secret_does_not_open_other_sealed_blobs() {
        let key = fresh_key();
        let passphrase_blob = aead_seal(&key, MAGIC_PP, b"secret").unwrap();
        let local_blob = seal_local_secret(&key, b"secret").unwrap();

        assert!(open_local_secret(&key, &passphrase_blob).is_err());
        assert!(aead_open(&key, MAGIC_PP, &local_blob).is_err());
        assert!(aead_open(&key, MAGIC_AUTH, &local_blob).is_err());
    }

    #[test]
    fn local_secret_rejects_the_wrong_key_and_tampering() {
        let key = fresh_key();
        let sealed = seal_local_secret(&key, b"secret").unwrap();
        let mut tampered = sealed.clone();
        let last = tampered.len() - 1;
        tampered[last] ^= 1;

        assert!(open_local_secret(&fresh_key(), &sealed).is_err());
        assert!(open_local_secret(&key, &tampered).is_err());
        assert!(open_local_secret(&key, &sealed[..40]).is_err());
    }

    #[test]
    fn local_secret_rejects_empty_and_oversized_values() {
        let key = fresh_key();

        assert!(seal_local_secret(&key, b"").is_err());
        assert!(seal_local_secret(&key, &vec![1u8; LOCAL_SECRET_MAX_BYTES + 1]).is_err());
        assert!(seal_local_secret(&key, &vec![1u8; LOCAL_SECRET_MAX_BYTES]).is_ok());
        assert!(open_local_secret(&key, &vec![0u8; 8 + 24 + 16 + LOCAL_SECRET_MAX_BYTES + 1]).is_err());
    }

    #[test]
    fn aead_open_rejects_a_mismatched_magic() {
        let key = test_key(3);
        let sealed = aead_seal(&key, MAGIC_ID, b"secret").unwrap();

        assert!(aead_open(&key, MAGIC_PP, &sealed).is_err());
    }

    #[test]
    fn aead_open_rejects_tampered_ciphertext() {
        let key = test_key(4);
        let mut sealed = aead_seal(&key, MAGIC_PP, b"secret").unwrap();
        let last = sealed.len() - 1;
        sealed[last] ^= 0xff;

        assert!(aead_open(&key, MAGIC_PP, &sealed).is_err());
    }

    #[test]
    fn aead_open_rejects_a_truncated_blob() {
        let key = test_key(5);
        let sealed = aead_seal(&key, MAGIC_PP, b"secret").unwrap();

        assert!(aead_open(&key, MAGIC_PP, &sealed[..30]).is_err());
    }

    #[test]
    fn legacy_plaintext_passphrase_is_distinguishable_from_a_sealed_blob() {
        let sealed = aead_seal(&test_key(6), MAGIC_PP, b"secret").unwrap();
        let legacy = b64url(b"secret").into_bytes();

        assert!(sealed.len() >= 8 && &sealed[..8] == MAGIC_PP);
        assert!(legacy.len() < 8 || &legacy[..8] != MAGIC_PP);
    }

    #[test]
    fn pin_sealed_blob_is_distinct_from_a_readable_passphrase() {
        let key = test_key(13);
        let sealed = pin_sealed_blob(Some(&key), b"record").unwrap();
        let marker = pin_sealed_blob(None, b"record").unwrap();
        let readable = aead_seal(&key, MAGIC_PP, b"secret").unwrap();

        assert!(is_pin_sealed_blob(&sealed));
        assert!(is_pin_sealed_blob(&marker));
        assert!(!is_pin_sealed_blob(&readable));
        assert!(!is_pin_sealed_blob(b64url(b"secret").as_bytes()));
        assert!(aead_open(&key, MAGIC_PP, &sealed).is_err());
        assert_eq!(aead_open(&key, MAGIC_PL, &sealed).unwrap(), b"record");
    }

    #[test]
    fn pin_seal_replaces_a_readable_passphrase_file() {
        let path = scratch_path("pin_seal_readable");
        let key = test_key(14);
        let passphrase = b"correct horse battery staple";

        atomic_write(&path, &aead_seal(&key, MAGIC_PP, passphrase).unwrap()).unwrap();
        assert!(pin_seal_passphrase_file(&path, Some(&key), b"record").unwrap());

        let after = std::fs::read(&path).unwrap();

        assert!(is_pin_sealed_blob(&after));
        assert!(aead_open(&key, MAGIC_PP, &after).is_err());
        assert_eq!(
            read_passphrase_file(&path).unwrap_err(),
            PIN_LOCKED_ERROR.to_string()
        );

        let _ = std::fs::remove_file(&path);
    }

    #[test]
    fn pin_seal_replaces_a_legacy_plaintext_file() {
        let path = scratch_path("pin_seal_legacy");
        let legacy = b64url(b"legacy passphrase");

        atomic_write(&path, legacy.as_bytes()).unwrap();
        assert!(pin_seal_passphrase_file(&path, None, b"").unwrap());

        let after = std::fs::read(&path).unwrap();

        assert!(is_pin_sealed_blob(&after));
        assert!(!after.windows(legacy.len()).any(|w| w == legacy.as_bytes()));

        let _ = std::fs::remove_file(&path);
    }

    #[test]
    fn pin_seal_does_not_create_a_missing_file() {
        let path = scratch_path("pin_seal_missing");

        assert!(!pin_seal_passphrase_file(&path, Some(&test_key(15)), b"record").unwrap());
        assert!(!path.exists());
    }

    #[test]
    fn pin_restore_brings_back_a_readable_passphrase() {
        let path = scratch_path("pin_restore");
        let key = test_key(16);

        atomic_write(&path, &pin_sealed_blob(Some(&key), b"record").unwrap()).unwrap();
        assert!(pin_restore_passphrase_file(&path, &key, b"restored").unwrap());

        let after = std::fs::read(&path).unwrap();

        assert!(!is_pin_sealed_blob(&after));
        assert_eq!(aead_open(&key, MAGIC_PP, &after).unwrap(), b"restored");

        let _ = std::fs::remove_file(&path);
    }

    #[test]
    fn pin_restore_leaves_a_readable_or_missing_file_alone() {
        let path = scratch_path("pin_restore_readable");
        let key = test_key(17);
        let original = aead_seal(&key, MAGIC_PP, b"current").unwrap();

        atomic_write(&path, &original).unwrap();
        assert!(!pin_restore_passphrase_file(&path, &key, b"other").unwrap());
        assert_eq!(std::fs::read(&path).unwrap(), original);
        assert!(!pin_restore_passphrase_file(&scratch_path("pin_restore_none"), &key, b"x").unwrap());

        let _ = std::fs::remove_file(&path);
    }

    #[test]
    fn b64url_round_trips_without_padding() {
        let raw = [0u8, 1, 2, 250, 251, 252, 253];
        let encoded = b64url(&raw);

        assert!(!encoded.contains('='));
        assert!(!encoded.contains('+'));
        assert!(!encoded.contains('/'));
        assert_eq!(b64url_decode(&encoded).unwrap(), raw);
    }

    #[test]
    fn atomic_write_replaces_content_without_leaving_the_old_bytes() {
        let path = scratch_path("atomic");
        let old = vec![0xABu8; 512];
        let new = vec![0xCDu8; 512];

        atomic_write(&path, &old).unwrap();
        assert_eq!(std::fs::read(&path).unwrap(), old);

        atomic_write(&path, &new).unwrap();
        let after = std::fs::read(&path).unwrap();

        assert_eq!(after, new);
        assert!(!after.windows(8).any(|w| w == [0xAB; 8]));
        assert!(!path.with_extension("tmp").exists());

        let _ = std::fs::remove_file(&path);
    }

    #[test]
    fn atomic_write_leaves_the_live_file_intact_when_a_stale_link_exists() {
        let path = scratch_path("stale_link");
        let live = vec![0x11u8; 256];
        let next = vec![0x22u8; 256];

        atomic_write(&path, &live).unwrap();
        std::fs::hard_link(&path, path.with_extension("old")).unwrap();

        atomic_write(&path, &next).unwrap();

        assert_eq!(std::fs::read(&path).unwrap(), next);
        assert!(!path.with_extension("old").exists());
        assert!(!path.with_extension("tmp").exists());

        let _ = std::fs::remove_file(&path);
    }

    #[test]
    fn atomic_write_cleans_up_when_the_replace_fails() {
        let path = scratch_path("replace_fails");
        let live = vec![0x33u8; 256];

        atomic_write(&path, &live).unwrap();
        std::fs::remove_file(&path).unwrap();
        std::fs::create_dir_all(&path).unwrap();
        std::fs::write(path.join("child"), b"x").unwrap();

        assert!(atomic_write(&path, &[0x44u8; 256]).is_err());
        assert!(path.is_dir());
        assert!(!path.with_extension("tmp").exists());
        assert!(!path.with_extension("old").exists());

        let _ = std::fs::remove_dir_all(&path);
    }

    #[test]
    fn secure_delete_file_removes_the_file() {
        let path = scratch_path("delete");
        std::fs::write(&path, vec![0x42u8; 256]).unwrap();

        secure_delete_file(&path);

        assert!(!path.exists());
    }

    #[test]
    fn passphrase_cleanup_reports_an_entry_it_could_not_remove() {
        let dir = scratch_path("cleanup");
        let stuck = dir.join("device_passphrase_stuck.bin");
        let normal = dir.join("device_passphrase.bin");
        std::fs::create_dir_all(stuck.join("child")).unwrap();
        std::fs::write(&normal, b"value").unwrap();

        assert!(!delete_passphrase_files_in(&dir));
        assert!(!normal.exists());

        std::fs::remove_dir_all(&stuck).unwrap();
        assert!(delete_passphrase_files_in(&dir));
        assert!(require_removed(false).is_err());
        assert!(require_removed(true).is_ok());

        let _ = std::fs::remove_dir_all(&dir);
    }

    #[test]
    fn secure_overwrite_file_clears_the_original_bytes_in_place() {
        let path = scratch_path("overwrite");
        std::fs::write(&path, vec![0x42u8; 256]).unwrap();

        secure_overwrite_file(&path);
        let after = std::fs::read(&path).unwrap();

        assert_eq!(after.len(), 256);
        assert!(after.iter().all(|b| *b == 0));

        let _ = std::fs::remove_file(&path);
    }

    #[test]
    fn secure_overwrite_file_is_a_no_op_on_a_missing_file() {
        secure_overwrite_file(&scratch_path("absent"));
    }

    #[test]
    fn set_file_permissions_restrictive_succeeds_on_a_real_file() {
        let path = scratch_path("perms");
        std::fs::write(&path, b"x").unwrap();

        set_file_permissions_restrictive(&path).unwrap();

        assert_eq!(std::fs::read(&path).unwrap(), b"x");

        let _ = std::fs::remove_file(&path);
    }

    #[test]
    fn scoped_passphrase_files_are_per_device_and_match_the_cleanup_filter() {
        let a = Uuid::new_v4();
        let b = Uuid::new_v4();
        let name_a = passphrase_file_name_for(a);
        let name_b = passphrase_file_name_for(b);

        assert_ne!(name_a, name_b);
        assert!(is_passphrase_file_name(&name_a));
        assert!(is_passphrase_file_name("device_passphrase.bin"));
        assert!(!is_passphrase_file_name("device_identity.bin"));
        assert!(!is_passphrase_file_name("device_wrap.key"));
        assert!(!is_passphrase_file_name("auth_access.bin"));
    }

    #[test]
    fn parse_device_id_accepts_absent_and_valid_ids_only() {
        assert_eq!(parse_device_id(None).unwrap(), None);
        let id = Uuid::new_v4();
        assert_eq!(parse_device_id(Some(id.to_string())).unwrap(), Some(id));
        assert!(parse_device_id(Some("not-a-uuid".to_string())).is_err());
    }

    #[test]
    fn the_three_device_secrets_use_distinct_file_names() {
        let identity = identity_file_path().unwrap();
        let passphrase = passphrase_file_path().unwrap();
        let wrap = wrap_key_file_path().unwrap();

        assert_ne!(identity, passphrase);
        assert_ne!(identity, wrap);
        assert_ne!(passphrase, wrap);
    }

    #[test]
    fn auth_slots_map_to_distinct_storage_ids() {
        let (access_user, access_file) = auth_slot_ids(AUTH_SLOT_ACCESS).unwrap();
        let (csrf_user, csrf_file) = auth_slot_ids(AUTH_SLOT_CSRF).unwrap();

        assert_ne!(access_user, csrf_user);
        assert_ne!(access_file, csrf_file);
        assert!(auth_slot_ids("refresh_token").is_err());
    }

    #[test]
    fn auth_slot_files_are_distinct_from_the_device_secret_files() {
        let access = auth_file_path(auth_slot_ids(AUTH_SLOT_ACCESS).unwrap().1).unwrap();
        let csrf = auth_file_path(auth_slot_ids(AUTH_SLOT_CSRF).unwrap().1).unwrap();

        assert_ne!(access, csrf);
        assert_ne!(access, identity_file_path().unwrap());
        assert_ne!(access, passphrase_file_path().unwrap());
        assert_ne!(access, wrap_key_file_path().unwrap());
        assert_ne!(csrf, wrap_key_file_path().unwrap());
    }

    #[test]
    fn refresh_account_ids_are_validated() {
        assert!(valid_refresh_account_id("3f2b0c1e-9d8a-4b7c-a6e5-0123456789ab"));
        assert!(valid_refresh_account_id("account_1"));
        assert!(!valid_refresh_account_id(""));
        assert!(!valid_refresh_account_id("../auth_access"));
        assert!(!valid_refresh_account_id("a b"));
        assert!(!valid_refresh_account_id(&"a".repeat(REFRESH_ACCOUNT_ID_MAX_LEN + 1)));
    }

    #[test]
    fn refresh_map_round_trips_and_is_domain_separated() {
        let key = test_key(11);
        let mut map = HashMap::new();

        map.insert("account-a".to_string(), "refresh-a".to_string());
        map.insert("account-b".to_string(), "refresh-b".to_string());
        let sealed = refresh_map_seal(&key, &map).unwrap();

        assert_eq!(refresh_map_open(&key, &sealed).unwrap(), map);
        assert!(aead_open(&key, MAGIC_AUTH, &sealed).is_err());
        assert!(refresh_map_open(&test_key(12), &sealed).is_err());
        assert!(refresh_map_open(&key, &aead_seal(&key, MAGIC_AUTH, b"{}").unwrap()).is_err());
    }

    #[test]
    fn refresh_store_keeps_other_accounts_when_one_is_added() {
        let path = scratch_path("refresh_keep_others");
        let key = fresh_key();

        refresh_store_put(&path, &key, "account-a".to_string(), "refresh-a".to_string()).unwrap();
        refresh_store_put(&path, &key, "account-b".to_string(), "refresh-b".to_string()).unwrap();
        refresh_store_put(&path, &key, "account-c".to_string(), "refresh-c".to_string()).unwrap();

        assert_eq!(refresh_store_read(&path, &key, "account-a").unwrap().as_deref(), Some("refresh-a"));
        assert_eq!(refresh_store_read(&path, &key, "account-b").unwrap().as_deref(), Some("refresh-b"));
        assert_eq!(refresh_store_read(&path, &key, "account-c").unwrap().as_deref(), Some("refresh-c"));
        let _ = std::fs::remove_file(&path);
    }

    #[test]
    fn refresh_store_lists_stored_accounts_without_changing_them() {
        let path = scratch_path("refresh_list_ids");
        let key = fresh_key();

        assert!(refresh_store_ids(&path, &key).unwrap().is_empty());

        refresh_store_put(&path, &key, "account-b".to_string(), "refresh-b".to_string()).unwrap();
        refresh_store_put(&path, &key, "account-a".to_string(), "refresh-a".to_string()).unwrap();

        assert_eq!(refresh_store_ids(&path, &key).unwrap(), vec!["account-a", "account-b"]);
        assert!(refresh_store_ids(&path, &fresh_key()).is_err());
        assert_eq!(refresh_store_read(&path, &key, "account-b").unwrap().as_deref(), Some("refresh-b"));
        let _ = std::fs::remove_file(&path);
    }

    #[test]
    fn refresh_store_write_never_replaces_a_file_it_cannot_open() {
        let path = scratch_path("refresh_unreadable_put");
        let key = fresh_key();

        refresh_store_put(&path, &key, "account-a".to_string(), "refresh-a".to_string()).unwrap();
        let before = std::fs::read(&path).unwrap();

        assert!(refresh_store_put(&path, &fresh_key(), "account-b".to_string(), "refresh-b".to_string()).is_err());
        assert_eq!(std::fs::read(&path).unwrap(), before);
        assert_eq!(refresh_store_read(&path, &key, "account-a").unwrap().as_deref(), Some("refresh-a"));
        let _ = std::fs::remove_file(&path);
    }

    #[test]
    fn refresh_store_remove_never_deletes_a_file_it_cannot_open() {
        let path = scratch_path("refresh_unreadable_drop");
        let key = fresh_key();

        refresh_store_put(&path, &key, "account-a".to_string(), "refresh-a".to_string()).unwrap();
        refresh_store_put(&path, &key, "account-b".to_string(), "refresh-b".to_string()).unwrap();

        assert!(refresh_store_drop(&path, &fresh_key(), "account-a").is_err());
        assert!(path.exists());
        assert_eq!(refresh_store_read(&path, &key, "account-b").unwrap().as_deref(), Some("refresh-b"));
        let _ = std::fs::remove_file(&path);
    }

    #[test]
    fn legacy_passphrase_stays_with_its_account_when_another_pairs() {
        let dir = std::env::temp_dir().join(format!("aster_legacy_pp_{}", Uuid::new_v4().as_simple()));
        std::fs::create_dir_all(&dir).unwrap();
        let owner = Uuid::new_v4();

        std::fs::write(dir.join("device_passphrase.bin"), b"first").unwrap();
        scope_legacy_passphrase_to(&dir, owner).unwrap();

        assert!(!dir.join("device_passphrase.bin").exists());
        assert_eq!(std::fs::read(dir.join(passphrase_file_name_for(owner))).unwrap(), b"first");

        std::fs::write(dir.join("device_passphrase.bin"), b"stale").unwrap();
        scope_legacy_passphrase_to(&dir, owner).unwrap();

        assert_eq!(std::fs::read(dir.join(passphrase_file_name_for(owner))).unwrap(), b"first");
        let _ = std::fs::remove_dir_all(&dir);
    }

    #[test]
    fn refresh_store_remove_affects_only_that_account() {
        let path = scratch_path("refresh_drop_one");
        let key = fresh_key();

        refresh_store_put(&path, &key, "account-a".to_string(), "refresh-a".to_string()).unwrap();
        refresh_store_put(&path, &key, "account-b".to_string(), "refresh-b".to_string()).unwrap();
        refresh_store_drop(&path, &key, "account-a").unwrap();

        assert_eq!(refresh_store_read(&path, &key, "account-a").unwrap(), None);
        assert_eq!(refresh_store_read(&path, &key, "account-b").unwrap().as_deref(), Some("refresh-b"));
        refresh_store_drop(&path, &key, "account-b").unwrap();
        assert!(!path.exists());
    }

    #[test]
    fn refresh_file_is_distinct_from_the_other_device_files() {
        let refresh = auth_file_path(REFRESH_FILE_NAME).unwrap();
        let access = auth_file_path(auth_slot_ids(AUTH_SLOT_ACCESS).unwrap().1).unwrap();
        let csrf = auth_file_path(auth_slot_ids(AUTH_SLOT_CSRF).unwrap().1).unwrap();

        assert_ne!(refresh, access);
        assert_ne!(refresh, csrf);
        assert_ne!(refresh, identity_file_path().unwrap());
        assert_ne!(refresh, passphrase_file_path().unwrap());
        assert_ne!(refresh, wrap_key_file_path().unwrap());
        assert!(!is_passphrase_file_name(REFRESH_FILE_NAME));
    }

    #[test]
    fn auth_blobs_do_not_open_under_another_domain() {
        let key = test_key(9);
        let sealed = aead_seal(&key, MAGIC_AUTH, b"header.payload.signature").unwrap();

        assert_eq!(
            aead_open(&key, MAGIC_AUTH, &sealed).unwrap(),
            b"header.payload.signature"
        );
        assert!(aead_open(&key, MAGIC_ID, &sealed).is_err());
        assert!(aead_open(&key, MAGIC_PP, &sealed).is_err());
    }

    #[test]
    fn aes_gcm_commands_bind_the_additional_data() {
        let key = test_key(3).to_vec();
        let iv = vec![5u8; 12];
        let aad = b"ratchet header".to_vec();
        let sealed =
            crypto_aes_gcm_encrypt(key.clone(), iv.clone(), b"hello".to_vec(), Some(aad.clone()))
                .unwrap();

        assert_eq!(
            crypto_aes_gcm_decrypt(key.clone(), iv.clone(), sealed.clone(), Some(aad)).unwrap(),
            b"hello"
        );
        assert!(crypto_aes_gcm_decrypt(key.clone(), iv.clone(), sealed.clone(), None).is_err());
        assert!(
            crypto_aes_gcm_decrypt(key, iv, sealed, Some(b"other header".to_vec())).is_err()
        );
    }

    #[test]
    fn aes_gcm_commands_treat_absent_and_empty_additional_data_alike() {
        let key = test_key(4).to_vec();
        let iv = vec![6u8; 12];
        let sealed = crypto_aes_gcm_encrypt(key.clone(), iv.clone(), b"hi".to_vec(), None).unwrap();

        assert_eq!(
            crypto_aes_gcm_decrypt(key, iv, sealed, Some(Vec::new())).unwrap(),
            b"hi"
        );
    }
}

#[cfg(test)]
mod challenge_signing_tests {
    use super::*;

    fn fresh_nonce() -> [u8; DEVICE_LOGIN_NONCE_LEN] {
        rand::random()
    }

    fn fresh_bytes(len: usize) -> Vec<u8> {
        (0..len).map(|_| rand::random::<u8>()).collect()
    }

    #[test]
    fn refuses_anything_that_is_not_a_login_nonce() {
        for len in [0usize, 31, 33, 64, 1024] {
            assert!(challenge_signing_input(&fresh_bytes(len), Some(2)).is_err());
            assert!(challenge_signing_input(&fresh_bytes(len), None).is_err());
        }
    }

    #[test]
    fn binds_the_login_context_when_the_server_asks_for_it() {
        let nonce = fresh_nonce();
        let input = challenge_signing_input(&nonce, Some(2)).unwrap();
        assert!(input.starts_with(DEVICE_LOGIN_SIGNATURE_CONTEXT));
        assert!(input.ends_with(&nonce));
        assert_eq!(input.len(), DEVICE_LOGIN_SIGNATURE_CONTEXT.len() + nonce.len());
    }

    #[test]
    fn never_signs_the_bare_nonce() {
        let nonce = fresh_nonce();
        assert!(challenge_signing_input(&nonce, Some(1)).is_err());
        assert_ne!(challenge_signing_input(&nonce, None).unwrap(), nonce.to_vec());
        assert_ne!(challenge_signing_input(&nonce, Some(2)).unwrap(), nonce.to_vec());
    }

    #[test]
    fn uses_the_labeled_challenge_when_the_server_names_no_version() {
        let nonce = fresh_nonce();
        assert_eq!(
            challenge_signing_input(&nonce, None).unwrap(),
            super::super::challenge::device_challenge_message(&nonce).unwrap()
        );
    }

    #[test]
    fn signs_the_bytes_the_server_verifies_without_a_version() {
        let nonce = fresh_nonce();
        assert_eq!(
            challenge_signing_input(&nonce, None).unwrap(),
            [b"aster-device-challenge-v1".as_slice(), nonce.as_slice()].concat()
        );
    }

    #[test]
    fn signs_the_bytes_the_server_verifies_for_version_two() {
        let nonce = fresh_nonce();
        assert_eq!(
            challenge_signing_input(&nonce, Some(2)).unwrap(),
            [b"astermail-device-login-v2\0".as_slice(), nonce.as_slice()].concat()
        );
    }

    #[test]
    fn refuses_an_unknown_version() {
        assert!(challenge_signing_input(&fresh_nonce(), Some(3)).is_err());
    }
}

#[cfg(test)]
mod file_restriction_tests {
    use super::*;

    #[test]
    fn reads_the_account_sid_from_the_last_field() {
        assert_eq!(
            parse_account_sid("\"desk\\sam\",\"S-1-5-21-1-2-3-1001\"\r\n").as_deref(),
            Some("S-1-5-21-1-2-3-1001")
        );
        assert_eq!(
            parse_account_sid("\"a,b\",\"S-1-5-18\"").as_deref(),
            Some("S-1-5-18")
        );
    }

    #[test]
    fn refuses_output_that_is_not_a_sid() {
        for bad in [
            "",
            "\"sam\"",
            "\"sam\",\"S-1-\"",
            "\"sam\",\"S-1-5-x\"",
            "\"sam\",\"Everyone:(F)\"",
            "\"sam\",\"S-1-5-21 /grant x\"",
        ] {
            assert!(parse_account_sid(bad).is_none(), "{bad}");
        }
    }

    #[test]
    fn fails_when_the_file_cannot_be_restricted() {
        let missing = std::env::temp_dir()
            .join(format!("aster_absent_{}", std::process::id()))
            .join("none.bin");

        assert!(set_file_permissions_restrictive(&missing).is_err());
    }
}

#[cfg(test)]
mod wrap_key_handling_tests {
    use super::*;
    use std::any::TypeId;

    fn loaded_type<T: 'static>(_: fn() -> Result<Option<T>, String>) -> TypeId {
        TypeId::of::<T>()
    }

    fn adopted_type<T: 'static>(_: fn() -> Option<T>) -> TypeId {
        TypeId::of::<T>()
    }

    fn created_type<T: 'static>(_: fn() -> Result<T, String>) -> TypeId {
        TypeId::of::<T>()
    }

    fn command_output_type<A, B, C, D, T: 'static>(
        _: fn(A, B, C, D) -> Result<T, String>,
    ) -> TypeId {
        TypeId::of::<T>()
    }

    fn scratch_file(name: &str, contents: &[u8]) -> std::path::PathBuf {
        let path = std::env::temp_dir().join(format!(
            "aster_wrap_key_handling_{}_{}",
            std::process::id(),
            name
        ));
        std::fs::write(&path, contents).unwrap();
        path
    }

    #[test]
    fn every_wrap_key_loader_returns_a_key_cleared_on_drop() {
        let cleared = TypeId::of::<Zeroizing<[u8; 32]>>();

        assert_eq!(
            adopted_type(|| match keyring_wrap_key_read() {
                KeyringRead::Found(key) => Some(key),
                _ => None,
            }),
            cleared,
            "keyring_wrap_key_read"
        );
        assert_eq!(
            loaded_type(|| SystemWrapKeyStores.protected_load()),
            cleared,
            "protected_load"
        );
        assert_eq!(loaded_type(wrap_key_file_load), cleared, "wrap_key_file_load");
        assert_eq!(loaded_type(wrap_key_load), cleared, "wrap_key_load");
        assert_eq!(
            adopted_type(|| adopt_legacy_wrap_key(&SystemWrapKeyStores)),
            cleared,
            "adopt_legacy_wrap_key"
        );
        assert_eq!(created_type(wrap_key_load_or_create), cleared, "wrap_key_load_or_create");
    }

    #[test]
    fn unsealing_a_vault_envelope_returns_nothing_to_the_page() {
        assert_eq!(
            command_output_type(device_unseal_vault_envelope),
            TypeId::of::<()>()
        );
    }

    #[test]
    fn a_malformed_legacy_passphrase_reports_no_decoder_detail() {
        let path = scratch_file("bad_base64", b"abc!secret");
        let result = read_passphrase_file(&path);
        let _ = std::fs::remove_file(&path);

        assert_eq!(result.unwrap_err(), "stored passphrase is not valid base64");
    }

    #[test]
    fn a_non_text_legacy_passphrase_reports_no_decoder_detail() {
        let path = scratch_file("bad_text", &[0x61, 0xff, 0xfe, 0x62]);
        let result = read_passphrase_file(&path);
        let _ = std::fs::remove_file(&path);

        assert_eq!(result.unwrap_err(), "stored passphrase is not valid text");
    }
}

#[cfg(test)]
mod wrap_key_bytes_tests {
    use super::*;

    #[test]
    fn copies_a_full_length_key() {
        let key = wrap_key_from_bytes(&[7u8; 32], "wrong size").unwrap();

        assert_eq!(*key, [7u8; 32]);
    }

    #[test]
    fn refuses_a_key_of_the_wrong_length() {
        assert_eq!(
            wrap_key_from_bytes(&[7u8; 31], "wrong size").unwrap_err(),
            "wrong size"
        );
        assert_eq!(
            wrap_key_from_bytes(&[7u8; 33], "wrong size").unwrap_err(),
            "wrong size"
        );
    }
}

#[cfg(test)]
mod wrap_key_fallback_tests {
    use super::*;
    use std::cell::{Cell, RefCell};

    const REFUSED: &str = "keyring get wrap: Windows ERROR_NO_SUCH_LOGON_SESSION";
    const STORE_REFUSED: &str = "keyring set wrap: Windows ERROR_NO_SUCH_LOGON_SESSION";

    #[derive(Clone, Copy, PartialEq)]
    enum KeyringMode {
        Working,
        WriteRefused,
        Refused,
        Broken,
        WriteLost,
    }

    enum ProtectedMode {
        Memory,
        Unsupported,
        Failing,
        Unreadable,
        #[cfg(windows)]
        Dpapi(std::path::PathBuf),
    }

    struct FakeStores {
        keyring_mode: KeyringMode,
        keyring: RefCell<Option<[u8; 32]>>,
        protected_mode: ProtectedMode,
        protected: RefCell<Option<[u8; 32]>>,
        legacy: RefCell<Option<[u8; 32]>>,
        legacy_restricted: Cell<bool>,
        sealed_state: bool,
    }

    impl FakeStores {
        fn new(keyring_mode: KeyringMode, protected_mode: ProtectedMode) -> Self {
            Self {
                keyring_mode,
                keyring: RefCell::new(None),
                protected_mode,
                protected: RefCell::new(None),
                legacy: RefCell::new(None),
                legacy_restricted: Cell::new(false),
                sealed_state: false,
            }
        }
    }

    impl WrapKeyStores for FakeStores {
        fn keyring_load(&self) -> KeyringRead {
            match self.keyring_mode {
                KeyringMode::Working | KeyringMode::WriteRefused | KeyringMode::WriteLost => {
                    match *self.keyring.borrow() {
                        Some(key) => KeyringRead::Found(Zeroizing::new(key)),
                        None => KeyringRead::Missing,
                    }
                }
                KeyringMode::Refused => KeyringRead::Refused(REFUSED.to_string()),
                KeyringMode::Broken => KeyringRead::Failed(
                    "keyring get wrap: Platform secure storage failure".to_string(),
                ),
            }
        }

        fn keyring_store(&self, key: &[u8; 32]) -> Result<(), String> {
            match self.keyring_mode {
                KeyringMode::Working => {
                    *self.keyring.borrow_mut() = Some(*key);
                    Ok(())
                }
                KeyringMode::WriteLost => Ok(()),
                _ => Err(STORE_REFUSED.to_string()),
            }
        }

        fn protected_supported(&self) -> bool {
            !matches!(self.protected_mode, ProtectedMode::Unsupported)
        }

        fn protected_load(&self) -> Result<Option<WrapKey>, String> {
            match &self.protected_mode {
                ProtectedMode::Memory => Ok(self.protected.borrow().map(Zeroizing::new)),
                ProtectedMode::Unsupported | ProtectedMode::Failing => Ok(None),
                ProtectedMode::Unreadable => {
                    Err("the protected wrap key file is damaged".to_string())
                }
                #[cfg(windows)]
                ProtectedMode::Dpapi(path) => protected_wrap_key_load_at(path),
            }
        }

        fn protected_store(&self, key: &[u8; 32]) -> Result<(), String> {
            match &self.protected_mode {
                ProtectedMode::Memory => {
                    *self.protected.borrow_mut() = Some(*key);
                    Ok(())
                }
                ProtectedMode::Unsupported => {
                    Err("no protected key file on this platform".to_string())
                }
                ProtectedMode::Failing | ProtectedMode::Unreadable => {
                    Err("Windows data protection could not seal the key: access denied".to_string())
                }
                #[cfg(windows)]
                ProtectedMode::Dpapi(path) => protected_wrap_key_store_at(path, key),
            }
        }

        fn legacy_load(&self) -> Option<WrapKey> {
            self.legacy.borrow().map(Zeroizing::new)
        }

        fn legacy_retire(&self) {
            *self.legacy.borrow_mut() = None;
        }

        fn legacy_restrict(&self) {
            self.legacy_restricted.set(true);
        }

        fn sealed_state_present(&self) -> bool {
            self.sealed_state
        }
    }

    #[test]
    fn a_working_keyring_keeps_the_key_and_skips_the_protected_file() {
        let stores = FakeStores::new(KeyringMode::Working, ProtectedMode::Memory);
        let created = select_or_create_wrap_key(&stores).unwrap();

        assert_eq!(*stores.keyring.borrow(), Some(*created));
        assert!(stores.protected.borrow().is_none());
        assert_eq!(*select_wrap_key(&stores).unwrap().unwrap(), *created);
    }

    #[test]
    fn a_refused_keyring_write_falls_back_to_the_protected_file() {
        let stores = FakeStores::new(KeyringMode::WriteRefused, ProtectedMode::Memory);
        let created = select_or_create_wrap_key(&stores).unwrap();

        assert!(stores.keyring.borrow().is_none());
        assert_eq!(*stores.protected.borrow(), Some(*created));
        assert_eq!(*select_wrap_key(&stores).unwrap().unwrap(), *created);
        assert_eq!(*select_or_create_wrap_key(&stores).unwrap(), *created);
    }

    #[test]
    fn a_refused_keyring_read_on_a_fresh_device_creates_a_protected_key() {
        let stores = FakeStores::new(KeyringMode::Refused, ProtectedMode::Memory);
        let created = select_or_create_wrap_key(&stores).unwrap();

        assert_eq!(*stores.protected.borrow(), Some(*created));
        assert_eq!(*select_wrap_key(&stores).unwrap().unwrap(), *created);
    }

    #[test]
    fn a_refused_keyring_read_never_replaces_a_key_that_sealed_files_need() {
        let mut stores = FakeStores::new(KeyringMode::Refused, ProtectedMode::Memory);
        stores.sealed_state = true;
        let err = select_or_create_wrap_key(&stores).unwrap_err();

        assert!(err.starts_with(KEYCHAIN_UNAVAILABLE_ERROR), "{err}");
        assert!(err.contains("ERROR_NO_SUCH_LOGON_SESSION"), "{err}");
        assert!(stores.protected.borrow().is_none());
    }

    #[test]
    fn a_missing_keyring_entry_never_replaces_a_key_that_sealed_files_need() {
        let mut stores = FakeStores::new(KeyringMode::Working, ProtectedMode::Memory);
        stores.sealed_state = true;
        let err = select_or_create_wrap_key(&stores).unwrap_err();

        assert!(err.starts_with(KEYCHAIN_UNAVAILABLE_ERROR), "{err}");
        assert!(stores.keyring.borrow().is_none());
        assert!(stores.protected.borrow().is_none());
    }

    #[test]
    fn a_new_key_the_keyring_drops_is_kept_in_the_protected_file() {
        let stores = FakeStores::new(KeyringMode::WriteLost, ProtectedMode::Memory);
        let created = select_or_create_wrap_key(&stores).unwrap();

        assert_eq!(*stores.protected.borrow(), Some(*created));
        assert_eq!(*select_wrap_key(&stores).unwrap().unwrap(), *created);
    }

    #[test]
    fn a_new_key_the_keyring_drops_is_never_used_without_another_store() {
        let stores = FakeStores::new(KeyringMode::WriteLost, ProtectedMode::Unsupported);
        let err = select_or_create_wrap_key(&stores).unwrap_err();

        assert!(err.starts_with(KEYCHAIN_STORE_FAILED_ERROR), "{err}");
    }

    #[test]
    fn a_broken_keyring_read_never_creates_a_key() {
        let stores = FakeStores::new(KeyringMode::Broken, ProtectedMode::Memory);
        let err = select_or_create_wrap_key(&stores).unwrap_err();

        assert!(err.starts_with(KEYCHAIN_UNAVAILABLE_ERROR), "{err}");
        assert!(stores.protected.borrow().is_none());
    }

    #[test]
    fn both_stores_failing_reports_store_failed_with_both_causes() {
        let stores = FakeStores::new(KeyringMode::WriteRefused, ProtectedMode::Failing);
        let err = select_or_create_wrap_key(&stores).unwrap_err();

        assert!(err.starts_with(KEYCHAIN_STORE_FAILED_ERROR), "{err}");
        assert!(err.contains("ERROR_NO_SUCH_LOGON_SESSION"), "{err}");
        assert!(err.contains("Windows data protection could not seal the key"), "{err}");
    }

    #[test]
    fn platforms_without_a_protected_file_keep_the_keyring_only_behavior() {
        let stores = FakeStores::new(KeyringMode::WriteRefused, ProtectedMode::Unsupported);
        let err = select_or_create_wrap_key(&stores).unwrap_err();

        assert!(err.starts_with(KEYCHAIN_STORE_FAILED_ERROR), "{err}");
        assert!(stores.protected.borrow().is_none());

        let refused = FakeStores::new(KeyringMode::Refused, ProtectedMode::Unsupported);
        let err = select_or_create_wrap_key(&refused).unwrap_err();

        assert!(err.starts_with(KEYCHAIN_UNAVAILABLE_ERROR), "{err}");
    }

    #[test]
    fn the_keyring_key_wins_over_the_protected_file() {
        let stores = FakeStores::new(KeyringMode::Working, ProtectedMode::Memory);
        *stores.keyring.borrow_mut() = Some([1u8; 32]);
        *stores.protected.borrow_mut() = Some([2u8; 32]);

        assert_eq!(*select_wrap_key(&stores).unwrap().unwrap(), [1u8; 32]);
    }

    #[test]
    fn the_protected_file_wins_over_the_legacy_file() {
        let stores = FakeStores::new(KeyringMode::Refused, ProtectedMode::Memory);
        *stores.protected.borrow_mut() = Some([2u8; 32]);
        *stores.legacy.borrow_mut() = Some([3u8; 32]);

        assert_eq!(*select_wrap_key(&stores).unwrap().unwrap(), [2u8; 32]);
        assert_eq!(*stores.legacy.borrow(), Some([3u8; 32]));
    }

    #[test]
    fn an_unreadable_protected_file_is_never_overwritten() {
        let stores = FakeStores::new(KeyringMode::Working, ProtectedMode::Unreadable);
        let err = select_or_create_wrap_key(&stores).unwrap_err();

        assert!(err.starts_with(KEYCHAIN_UNAVAILABLE_ERROR), "{err}");
        assert!(stores.keyring.borrow().is_none());
        assert!(select_wrap_key(&stores).is_err());
    }

    #[test]
    fn a_legacy_key_moves_into_the_protected_file_when_the_keyring_refuses() {
        let stores = FakeStores::new(KeyringMode::Refused, ProtectedMode::Memory);
        *stores.legacy.borrow_mut() = Some([3u8; 32]);

        assert_eq!(*select_wrap_key(&stores).unwrap().unwrap(), [3u8; 32]);
        assert_eq!(*stores.protected.borrow(), Some([3u8; 32]));
        assert!(stores.legacy.borrow().is_none());
        assert!(!stores.legacy_restricted.get());
    }

    #[test]
    fn a_legacy_key_stays_restricted_when_no_store_accepts_it() {
        let stores = FakeStores::new(KeyringMode::Refused, ProtectedMode::Failing);
        *stores.legacy.borrow_mut() = Some([3u8; 32]);

        assert_eq!(*select_or_create_wrap_key(&stores).unwrap(), [3u8; 32]);
        assert_eq!(*stores.legacy.borrow(), Some([3u8; 32]));
        assert!(stores.legacy_restricted.get());
    }

    #[test]
    fn a_legacy_key_moves_into_the_keyring_once_the_copy_reads_back() {
        let stores = FakeStores::new(KeyringMode::Working, ProtectedMode::Unsupported);
        *stores.legacy.borrow_mut() = Some([3u8; 32]);

        assert_eq!(*select_wrap_key(&stores).unwrap().unwrap(), [3u8; 32]);
        assert_eq!(*stores.keyring.borrow(), Some([3u8; 32]));
        assert!(stores.legacy.borrow().is_none());
        assert!(!stores.legacy_restricted.get());
    }

    #[test]
    fn a_legacy_key_stays_when_the_keyring_write_cannot_be_read_back() {
        let stores = FakeStores::new(KeyringMode::WriteLost, ProtectedMode::Unsupported);
        *stores.legacy.borrow_mut() = Some([3u8; 32]);

        assert_eq!(*select_wrap_key(&stores).unwrap().unwrap(), [3u8; 32]);
        assert_eq!(*stores.legacy.borrow(), Some([3u8; 32]));
        assert!(stores.legacy_restricted.get());
        assert_eq!(*select_or_create_wrap_key(&stores).unwrap(), [3u8; 32]);
        assert_eq!(*stores.legacy.borrow(), Some([3u8; 32]));
    }

    #[test]
    fn a_leftover_legacy_file_is_removed_when_the_keyring_holds_the_same_key() {
        let stores = FakeStores::new(KeyringMode::Working, ProtectedMode::Memory);
        *stores.keyring.borrow_mut() = Some([3u8; 32]);
        *stores.legacy.borrow_mut() = Some([3u8; 32]);

        assert_eq!(*select_wrap_key(&stores).unwrap().unwrap(), [3u8; 32]);
        assert!(stores.legacy.borrow().is_none());
    }

    #[test]
    fn a_leftover_legacy_file_with_another_key_is_kept_and_restricted() {
        let stores = FakeStores::new(KeyringMode::Working, ProtectedMode::Memory);
        *stores.keyring.borrow_mut() = Some([1u8; 32]);
        *stores.legacy.borrow_mut() = Some([3u8; 32]);

        assert_eq!(*select_wrap_key(&stores).unwrap().unwrap(), [1u8; 32]);
        assert_eq!(*stores.legacy.borrow(), Some([3u8; 32]));
        assert!(stores.legacy_restricted.get());
    }

    #[test]
    fn a_leftover_legacy_file_is_removed_when_the_protected_file_holds_the_same_key() {
        let stores = FakeStores::new(KeyringMode::Refused, ProtectedMode::Memory);
        *stores.protected.borrow_mut() = Some([3u8; 32]);
        *stores.legacy.borrow_mut() = Some([3u8; 32]);

        assert_eq!(*select_wrap_key(&stores).unwrap().unwrap(), [3u8; 32]);
        assert!(stores.legacy.borrow().is_none());
    }

    #[test]
    fn loading_with_no_key_anywhere_depends_on_whether_the_keyring_answered() {
        let readable = FakeStores::new(KeyringMode::Working, ProtectedMode::Memory);
        assert!(select_wrap_key(&readable).unwrap().is_none());

        let refused = FakeStores::new(KeyringMode::Refused, ProtectedMode::Memory);
        let err = select_wrap_key(&refused).unwrap_err();
        assert!(err.starts_with(KEYCHAIN_UNAVAILABLE_ERROR), "{err}");
    }

    #[test]
    fn keyring_errors_are_classified_by_kind() {
        assert!(matches!(
            classify_keyring_read_error(keyring::Error::NoEntry),
            KeyringRead::Missing
        ));
        assert!(matches!(
            classify_keyring_read_error(keyring::Error::NoStorageAccess(Box::new(
                std::io::Error::other("Windows ERROR_NO_SUCH_LOGON_SESSION")
            ))),
            KeyringRead::Refused(_)
        ));
        assert!(matches!(
            classify_keyring_read_error(keyring::Error::PlatformFailure(Box::new(
                std::io::Error::other("Windows ERROR_ACCESS_DENIED")
            ))),
            KeyringRead::Failed(_)
        ));
    }

    #[test]
    fn only_wrap_sealed_files_count_as_sealed_state() {
        let dir = std::env::temp_dir().join(format!("aster_sealed_state_{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&dir);
        std::fs::create_dir_all(&dir).unwrap();

        std::fs::write(dir.join("settings.json"), b"{}").unwrap();
        assert!(!directory_holds_sealed_state(&dir));

        let mut sealed = MAGIC_REFRESH.to_vec();
        sealed.extend_from_slice(&[0u8; 48]);
        std::fs::write(dir.join(REFRESH_FILE_NAME), &sealed).unwrap();
        assert!(directory_holds_sealed_state(&dir));

        std::fs::remove_dir_all(&dir).unwrap();
    }

    #[test]
    fn the_protected_file_has_its_own_name() {
        let protected = protected_wrap_key_file_path().unwrap();

        assert_ne!(protected, wrap_key_file_path().unwrap());
        assert_ne!(protected, identity_file_path().unwrap());
        assert_eq!(protected.parent(), wrap_key_file_path().unwrap().parent());
    }

    #[cfg(windows)]
    fn dpapi_scratch_path(name: &str) -> std::path::PathBuf {
        std::env::temp_dir().join(format!("aster_dpapi_test_{}_{}", std::process::id(), name))
    }

    #[cfg(windows)]
    #[test]
    fn windows_dpapi_round_trips_and_hides_the_key() {
        let key = [0x5au8; 32];
        let sealed = dpapi_protect(&key).unwrap();

        assert!(sealed.len() > key.len());
        assert!(!sealed.windows(key.len()).any(|w| w == key));
        assert_eq!(&dpapi_unprotect(&sealed).unwrap()[..], &key[..]);
    }

    #[cfg(windows)]
    #[test]
    fn windows_dpapi_refuses_a_tampered_blob() {
        let mut sealed = dpapi_protect(&[0x11u8; 32]).unwrap();
        let last = sealed.len() - 1;
        sealed[last] ^= 0xff;

        assert!(dpapi_unprotect(&sealed).is_err());
    }

    #[cfg(windows)]
    #[test]
    fn windows_forced_no_storage_access_uses_the_real_dpapi_file() {
        let path = dpapi_scratch_path("forced_refusal.dpapi");
        let _ = std::fs::remove_file(&path);

        let first_run = FakeStores::new(KeyringMode::Refused, ProtectedMode::Dpapi(path.clone()));
        let created = select_or_create_wrap_key(&first_run).unwrap();
        let on_disk = std::fs::read(&path).unwrap();

        assert_eq!(&on_disk[..MAGIC_DP.len()], MAGIC_DP);
        assert!(!on_disk.windows(32).any(|w| w == &created[..]));
        assert!(first_run.keyring.borrow().is_none());

        let next_run = FakeStores::new(KeyringMode::Refused, ProtectedMode::Dpapi(path.clone()));
        assert_eq!(*select_wrap_key(&next_run).unwrap().unwrap(), *created);
        assert_eq!(*select_or_create_wrap_key(&next_run).unwrap(), *created);

        let sealed = aead_seal(&created, MAGIC_REFRESH, b"refresh token").unwrap();
        let reopened = select_wrap_key(&next_run).unwrap().unwrap();
        assert_eq!(aead_open(&reopened, MAGIC_REFRESH, &sealed).unwrap(), b"refresh token");

        std::fs::remove_file(&path).unwrap();
    }

    #[cfg(windows)]
    #[test]
    fn windows_a_damaged_dpapi_file_is_reported_and_kept() {
        let path = dpapi_scratch_path("damaged.dpapi");
        std::fs::write(&path, b"not a protected key").unwrap();

        let stores = FakeStores::new(KeyringMode::Refused, ProtectedMode::Dpapi(path.clone()));
        let err = select_or_create_wrap_key(&stores).unwrap_err();

        assert!(err.starts_with(KEYCHAIN_UNAVAILABLE_ERROR), "{err}");
        assert_eq!(std::fs::read(&path).unwrap(), b"not a protected key");

        std::fs::remove_file(&path).unwrap();
    }
}

#[cfg(test)]
mod keyring_cache_tests {
    use super::*;
    use std::cell::Cell;

    #[test]
    fn a_loaded_wrap_key_is_read_from_the_store_once() {
        let cache: WrapKeyCache = std::sync::Mutex::new(None);
        let reads = Cell::new(0);
        let load = || {
            reads.set(reads.get() + 1);
            Ok(Some(Zeroizing::new([9u8; 32])))
        };

        assert_eq!(*cached_wrap_key_or(&cache, load).unwrap().unwrap(), [9u8; 32]);
        assert_eq!(*cached_wrap_key_or(&cache, load).unwrap().unwrap(), [9u8; 32]);
        assert_eq!(*cached_wrap_key_or(&cache, load).unwrap().unwrap(), [9u8; 32]);
        assert_eq!(reads.get(), 1);
    }

    #[test]
    fn a_missing_or_refused_wrap_key_is_asked_for_again() {
        let cache: WrapKeyCache = std::sync::Mutex::new(None);
        let reads = Cell::new(0);

        let missing = cached_wrap_key_or(&cache, || {
            reads.set(reads.get() + 1);
            Ok(None)
        });
        assert!(missing.unwrap().is_none());

        let refused = cached_wrap_key_or(&cache, || {
            reads.set(reads.get() + 1);
            Err("locked".to_string())
        });
        assert_eq!(refused.unwrap_err(), "locked");

        let unlocked = cached_wrap_key_or(&cache, || {
            reads.set(reads.get() + 1);
            Ok(Some(Zeroizing::new([4u8; 32])))
        });
        assert_eq!(*unlocked.unwrap().unwrap(), [4u8; 32]);
        assert_eq!(reads.get(), 3);
    }

    #[test]
    fn a_created_wrap_key_is_served_to_later_loads() {
        let cache: WrapKeyCache = std::sync::Mutex::new(None);
        let created = cached_wrap_key_or_create(&cache, || Ok(Zeroizing::new([5u8; 32]))).unwrap();

        let again = cached_wrap_key_or_create(&cache, || Err("must not run".to_string())).unwrap();
        let loaded = cached_wrap_key_or(&cache, || Err("must not run".to_string()));

        assert_eq!(*created, [5u8; 32]);
        assert_eq!(*again, [5u8; 32]);
        assert_eq!(*loaded.unwrap().unwrap(), [5u8; 32]);
    }

    #[test]
    fn a_failed_create_leaves_the_cache_empty() {
        let cache: WrapKeyCache = std::sync::Mutex::new(None);

        assert!(cached_wrap_key_or_create(&cache, || Err("denied".to_string())).is_err());
        assert!(lock_wrap_key_cache(&cache).is_none());
    }

    #[test]
    fn clearing_the_wrap_key_cache_forces_a_fresh_read() {
        let cache: WrapKeyCache = std::sync::Mutex::new(None);
        let reads = Cell::new(0);
        let load = || {
            reads.set(reads.get() + 1);
            Ok(Some(Zeroizing::new([1u8; 32])))
        };

        cached_wrap_key_or(&cache, load).unwrap();
        clear_wrap_key_cache(&cache);
        assert!(lock_wrap_key_cache(&cache).is_none());
        cached_wrap_key_or(&cache, load).unwrap();

        assert_eq!(reads.get(), 2);
    }

    #[test]
    fn an_auth_value_is_read_from_the_store_once_per_slot() {
        let cache: AuthCache = std::sync::Mutex::new(Vec::new());
        let reads = Cell::new(0);
        let load_for = |value: &'static str| {
            let reads = &reads;
            move || {
                reads.set(reads.get() + 1);
                Ok(Some(value.to_string()))
            }
        };

        for _ in 0..3 {
            let access = auth_read_cached(&cache, KEYRING_AUTH_ACCESS_USER, load_for("a")).unwrap();
            assert_eq!(access.as_deref(), Some("a"));
        }
        for _ in 0..3 {
            let csrf = auth_read_cached(&cache, KEYRING_AUTH_CSRF_USER, load_for("c")).unwrap();
            assert_eq!(csrf.as_deref(), Some("c"));
        }
        assert_eq!(reads.get(), 2);
    }

    #[test]
    fn an_empty_or_failed_auth_read_is_not_cached() {
        let cache: AuthCache = std::sync::Mutex::new(Vec::new());

        assert!(auth_read_cached(&cache, KEYRING_AUTH_ACCESS_USER, || Ok(None))
            .unwrap()
            .is_none());
        assert!(auth_read_cached(&cache, KEYRING_AUTH_ACCESS_USER, || Err("locked".to_string()))
            .is_err());
        assert!(lock_auth_cache(&cache).is_empty());
    }

    #[test]
    fn a_written_auth_value_replaces_the_cached_one() {
        let cache: AuthCache = std::sync::Mutex::new(Vec::new());

        auth_cache_put(&cache, KEYRING_AUTH_ACCESS_USER, "old");
        auth_cache_put(&cache, KEYRING_AUTH_ACCESS_USER, "new");

        let read = auth_read_cached(&cache, KEYRING_AUTH_ACCESS_USER, || {
            Err("must not run".to_string())
        });
        assert_eq!(read.unwrap().as_deref(), Some("new"));
        assert_eq!(lock_auth_cache(&cache).len(), 1);
    }

    #[test]
    fn clearing_the_auth_cache_forces_a_fresh_read() {
        let cache: AuthCache = std::sync::Mutex::new(Vec::new());

        auth_cache_put(&cache, KEYRING_AUTH_ACCESS_USER, "a");
        auth_cache_put(&cache, KEYRING_AUTH_CSRF_USER, "c");
        auth_cache_clear(&cache);

        let read = auth_read_cached(&cache, KEYRING_AUTH_ACCESS_USER, || Ok(None));
        assert!(read.unwrap().is_none());
        assert!(lock_auth_cache(&cache).is_empty());
    }
}
