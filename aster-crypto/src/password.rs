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
use argon2::password_hash::SaltString;
use argon2::{Argon2, Params, PasswordHash, PasswordHasher, PasswordVerifier, Version};
use rand::rngs::OsRng;
use zeroize::Zeroizing;

use crate::error::{CryptoError, Result};

pub const ARGON2_MEMORY_COST: u32 = 131072;
pub const ARGON2_TIME_COST: u32 = 3;
pub const ARGON2_PARALLELISM: u32 = 4;

pub fn hash_password(password: Zeroizing<String>) -> Result<String> {
    let salt = SaltString::generate(&mut OsRng);

    let params = Params::new(
        ARGON2_MEMORY_COST,
        ARGON2_TIME_COST,
        ARGON2_PARALLELISM,
        None,
    )
    .map_err(|e| CryptoError::PasswordHashing(e.to_string()))?;

    let argon2 = Argon2::new(argon2::Algorithm::Argon2id, Version::V0x13, params);

    let hash = argon2
        .hash_password(password.as_bytes(), &salt)
        .map_err(|e| CryptoError::PasswordHashing(e.to_string()))?;

    Ok(hash.to_string())
}

fn hash_within_policy(hash: &PasswordHash) -> bool {
    let Ok(params) = Params::try_from(hash) else {
        return false;
    };
    hash.algorithm == argon2::ARGON2ID_IDENT
        && hash.version == Some(u32::from(Version::V0x13))
        && params.m_cost() <= ARGON2_MEMORY_COST
        && params.t_cost() <= ARGON2_TIME_COST
        && params.p_cost() <= ARGON2_PARALLELISM
}

pub fn verify_password(password: Zeroizing<String>, hash: &str) -> Result<bool> {
    let parsed_hash =
        PasswordHash::new(hash).map_err(|e| CryptoError::PasswordHashing(e.to_string()))?;

    if !hash_within_policy(&parsed_hash) {
        return Err(CryptoError::PasswordHashing(
            "unsupported hash parameters".into(),
        ));
    }

    let params = Params::new(
        ARGON2_MEMORY_COST,
        ARGON2_TIME_COST,
        ARGON2_PARALLELISM,
        None,
    )
    .map_err(|e| CryptoError::PasswordHashing(e.to_string()))?;

    let argon2 = Argon2::new(argon2::Algorithm::Argon2id, Version::V0x13, params);

    match argon2.verify_password(password.as_bytes(), &parsed_hash) {
        Ok(()) => Ok(true),
        Err(argon2::password_hash::Error::Password) => Ok(false),
        Err(e) => Err(CryptoError::PasswordHashing(e.to_string())),
    }
}

pub fn derive_key(
    password: Zeroizing<String>,
    salt: &[u8],
    key_len: usize,
) -> Result<Zeroizing<Vec<u8>>> {
    if salt.len() < 16 {
        return Err(CryptoError::KeyDerivation("salt too short".into()));
    }
    let params = Params::new(
        ARGON2_MEMORY_COST,
        ARGON2_TIME_COST,
        ARGON2_PARALLELISM,
        Some(key_len),
    )
    .map_err(|e| CryptoError::KeyDerivation(e.to_string()))?;

    let argon2 = Argon2::new(argon2::Algorithm::Argon2id, Version::V0x13, params);

    let mut output = Zeroizing::new(vec![0u8; key_len]);
    argon2
        .hash_password_into(password.as_bytes(), salt, &mut output)
        .map_err(|e| CryptoError::KeyDerivation(e.to_string()))?;

    Ok(output)
}

pub fn generate_salt() -> [u8; 32] {
    let mut salt = [0u8; 32];
    rand::RngCore::fill_bytes(&mut OsRng, &mut salt);
    salt
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_hash_and_verify() {
        let password = Zeroizing::new("correct horse battery staple".to_string());
        let hash = hash_password(password.clone()).unwrap();

        assert!(verify_password(password, &hash).unwrap());
        assert!(!verify_password(Zeroizing::new("wrong password".to_string()), &hash).unwrap());
    }

    #[test]
    fn test_different_passwords_different_hashes() {
        let hash1 = hash_password(Zeroizing::new("password1".to_string())).unwrap();
        let hash2 = hash_password(Zeroizing::new("password2".to_string())).unwrap();

        assert_ne!(hash1, hash2);
    }

    #[test]
    fn test_same_password_different_hashes() {
        let password = Zeroizing::new("same_password".to_string());
        let hash1 = hash_password(password.clone()).unwrap();
        let hash2 = hash_password(password.clone()).unwrap();

        assert_ne!(hash1, hash2);

        assert!(verify_password(password.clone(), &hash1).unwrap());
        assert!(verify_password(password, &hash2).unwrap());
    }

    fn sample_hash() -> String {
        hash_password(Zeroizing::new("policy test".to_string())).unwrap()
    }

    fn verify_sample(hash: &str) -> Result<bool> {
        verify_password(Zeroizing::new("policy test".to_string()), hash)
    }

    #[test]
    fn a_hash_with_larger_memory_cost_is_refused() {
        let hash = sample_hash().replace("m=131072", "m=4194303");
        assert!(verify_sample(&hash).is_err());
    }

    #[test]
    fn a_hash_with_more_passes_is_refused() {
        let hash = sample_hash().replace("t=3", "t=4000000");
        assert!(verify_sample(&hash).is_err());
    }

    #[test]
    fn a_hash_from_another_variant_is_refused() {
        let hash = sample_hash().replace("$argon2id$", "$argon2i$");
        assert!(verify_sample(&hash).is_err());
    }

    #[test]
    fn test_derive_key() {
        let password = Zeroizing::new("key derivation test".to_string());
        let salt = generate_salt();

        let key1 = derive_key(password.clone(), &salt, 32).unwrap();
        let key2 = derive_key(password, &salt, 32).unwrap();

        assert_eq!(*key1, *key2);
        assert_eq!(key1.len(), 32);
    }

    #[test]
    fn test_derive_key_different_salts() {
        let password = Zeroizing::new("key derivation test".to_string());
        let salt1 = generate_salt();
        let salt2 = generate_salt();

        let key1 = derive_key(password.clone(), &salt1, 32).unwrap();
        let key2 = derive_key(password, &salt2, 32).unwrap();

        assert_ne!(*key1, *key2);
    }
}
