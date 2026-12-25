//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
use std::cmp::Ordering;

use chrono::{DateTime, Duration, Utc};
use pgp::composed::{SignedKeyDetails, SignedPublicKey, SignedPublicSubKey, SignedSecretKey};
use pgp::crypto::ecc_curve::ECCCurve;
use pgp::crypto::public_key::PublicKeyAlgorithm;
use pgp::packet::{Signature, SignatureType, SubpacketData};
use pgp::types::{EcdhPublicParams, PublicKeyTrait, PublicParams, Tag};

use crate::error::RecipientKeyProblem;

const CLOCK_SKEW_SECONDS: i64 = 300;

const MAX_USER_IDS: usize = 128;
const MAX_SUBKEYS: usize = 64;
const MAX_KEY_SIGNATURES: usize = 4096;

const CERTIFICATION_TYPES: [SignatureType; 4] = [
    SignatureType::CertGeneric,
    SignatureType::CertPersona,
    SignatureType::CertCasual,
    SignatureType::CertPositive,
];

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum SubkeyState {
    Usable,
    Expired,
    NotYetValid,
    Unusable,
}

pub(crate) fn newest_signature<'a>(
    signatures: impl Iterator<Item = &'a Signature>,
) -> Option<&'a Signature> {
    signatures.max_by_key(|s| s.created().copied())
}

pub(crate) fn binding_expires_at(
    sub: &SignedPublicSubKey,
    binding: &Signature,
) -> Option<DateTime<Utc>> {
    binding
        .key_expiration_time()
        .filter(|duration| !duration.is_zero())
        .map(|duration| *PublicKeyTrait::created_at(&sub.key) + *duration)
}

pub(crate) fn all_signatures(spk: &SignedPublicKey) -> impl Iterator<Item = &Signature> {
    let details = &spk.details;
    details
        .revocation_signatures
        .iter()
        .chain(details.direct_signatures.iter())
        .chain(details.users.iter().flat_map(|u| u.signatures.iter()))
        .chain(
            details
                .user_attributes
                .iter()
                .flat_map(|u| u.signatures.iter()),
        )
        .chain(spk.public_subkeys.iter().flat_map(|s| s.signatures.iter()))
}

pub(crate) fn key_revocations(spk: &SignedPublicKey) -> impl Iterator<Item = &Signature> {
    all_signatures(spk).filter(move |s| {
        matches!(s.typ(), SignatureType::KeyRevocation) && s.verify_key(&spk.primary_key).is_ok()
    })
}

pub(crate) fn primary_revoked(spk: &SignedPublicKey) -> bool {
    key_revocations(spk).next().is_some()
}

fn details_signature_count(details: &SignedKeyDetails) -> usize {
    details.revocation_signatures.len()
        + details.direct_signatures.len()
        + details
            .users
            .iter()
            .map(|u| u.signatures.len())
            .sum::<usize>()
        + details
            .user_attributes
            .iter()
            .map(|u| u.signatures.len())
            .sum::<usize>()
}

fn shape_within_limits(
    details: &SignedKeyDetails,
    subkeys: usize,
    subkey_signatures: usize,
) -> bool {
    details.users.len() + details.user_attributes.len() <= MAX_USER_IDS
        && subkeys <= MAX_SUBKEYS
        && details_signature_count(details) + subkey_signatures <= MAX_KEY_SIGNATURES
}

pub(crate) fn public_key_within_limits(spk: &SignedPublicKey) -> bool {
    shape_within_limits(
        &spk.details,
        spk.public_subkeys.len(),
        spk.public_subkeys.iter().map(|s| s.signatures.len()).sum(),
    )
}

pub(crate) fn secret_key_within_limits(ssk: &SignedSecretKey) -> bool {
    let public_signatures: usize = ssk.public_subkeys.iter().map(|s| s.signatures.len()).sum();
    let secret_signatures: usize = ssk.secret_subkeys.iter().map(|s| s.signatures.len()).sum();
    shape_within_limits(
        &ssk.details,
        ssk.public_subkeys.len() + ssk.secret_subkeys.len(),
        public_signatures + secret_signatures,
    )
}

fn created_in_future(created: &DateTime<Utc>, now: DateTime<Utc>) -> bool {
    *created > now + Duration::seconds(CLOCK_SKEW_SECONDS)
}

fn earliest(a: Option<DateTime<Utc>>, b: Option<DateTime<Utc>>) -> Option<DateTime<Utc>> {
    match (a, b) {
        (Some(a), Some(b)) => Some(a.min(b)),
        (a, b) => a.or(b),
    }
}

fn certified_signatures<'a>(
    spk: &'a SignedPublicKey,
    sub: &'a SignedPublicSubKey,
    typ: SignatureType,
) -> impl Iterator<Item = &'a Signature> {
    sub.signatures
        .iter()
        .filter(move |s| s.typ() == typ)
        .filter(move |s| s.verify_key_binding(&spk.primary_key, &sub.key).is_ok())
}

fn subkey_is_revoked(spk: &SignedPublicKey, sub: &SignedPublicSubKey) -> bool {
    certified_signatures(spk, sub, SignatureType::SubkeyRevocation)
        .next()
        .is_some()
}

fn is_encryption_only_algorithm(sub: &SignedPublicSubKey) -> bool {
    matches!(
        PublicKeyTrait::algorithm(&sub.key),
        PublicKeyAlgorithm::ECDH
            | PublicKeyAlgorithm::Elgamal
            | PublicKeyAlgorithm::X25519
            | PublicKeyAlgorithm::X448
    )
}

fn has_key_flags(binding: &Signature) -> bool {
    binding
        .config
        .hashed_subpackets()
        .any(|p| matches!(p.data, SubpacketData::KeyFlags(_)))
}

pub(crate) fn binding_allows_encryption(sub: &SignedPublicSubKey, binding: &Signature) -> bool {
    if !has_key_flags(binding) {
        return is_encryption_only_algorithm(sub);
    }
    let flags = binding.key_flags();
    flags.encrypt_comms() || flags.encrypt_storage()
}

fn encryption_binding<'a>(
    spk: &'a SignedPublicKey,
    sub: &'a SignedPublicSubKey,
) -> Option<&'a Signature> {
    if !PublicKeyTrait::is_encryption_key(&sub.key) || subkey_is_revoked(spk, sub) {
        return None;
    }
    let binding = newest_signature(certified_signatures(spk, sub, SignatureType::SubkeyBinding))?;
    binding_allows_encryption(sub, binding).then_some(binding)
}

fn subkey_algo_is_supported(sub: &SignedPublicSubKey) -> bool {
    match sub.key.public_params() {
        PublicParams::ECDH(EcdhPublicParams::Known { curve, .. }) => matches!(
            curve,
            ECCCurve::Curve25519 | ECCCurve::P256 | ECCCurve::P384 | ECCCurve::P521
        ),
        PublicParams::ECDH(EcdhPublicParams::Unsupported { .. }) => false,
        _ => true,
    }
}

pub(crate) fn signature_expired(signature: &Signature, now: DateTime<Utc>) -> bool {
    match (signature.created(), signature.signature_expiration_time()) {
        (Some(signed_at), Some(duration)) if !duration.is_zero() => *signed_at + *duration <= now,
        _ => false,
    }
}

fn binding_state(sub: &SignedPublicSubKey, binding: &Signature, now: DateTime<Utc>) -> SubkeyState {
    let Some(signed_at) = binding.created() else {
        return SubkeyState::Unusable;
    };
    if created_in_future(PublicKeyTrait::created_at(&sub.key), now)
        || created_in_future(signed_at, now)
    {
        return SubkeyState::NotYetValid;
    }
    let key_expired = binding_expires_at(sub, binding)
        .map(|expiry| expiry <= now)
        .unwrap_or(false);
    if signature_expired(binding, now) || key_expired {
        SubkeyState::Expired
    } else {
        SubkeyState::Usable
    }
}

pub(crate) fn binding_usable(
    sub: &SignedPublicSubKey,
    binding: &Signature,
    now: DateTime<Utc>,
) -> bool {
    matches!(binding_state(sub, binding, now), SubkeyState::Usable)
}

fn subkey_state(
    spk: &SignedPublicKey,
    sub: &SignedPublicSubKey,
    now: DateTime<Utc>,
) -> SubkeyState {
    if !subkey_algo_is_supported(sub) {
        return SubkeyState::Unusable;
    }
    match encryption_binding(spk, sub) {
        Some(binding) => binding_state(sub, binding, now),
        None => SubkeyState::Unusable,
    }
}

pub(crate) fn verified_self_certifications(
    spk: &SignedPublicKey,
) -> impl Iterator<Item = &Signature> {
    let primary = &spk.primary_key;
    spk.details.users.iter().flat_map(move |user| {
        user.signatures.iter().filter(move |s| {
            CERTIFICATION_TYPES.contains(&s.typ())
                && s.verify_certification(primary, Tag::UserId, &user.id)
                    .is_ok()
        })
    })
}

fn self_signature_expires_at(
    spk: &SignedPublicKey,
    signature: &Signature,
) -> Option<DateTime<Utc>> {
    signature
        .key_expiration_time()
        .filter(|duration| !duration.is_zero())
        .map(|duration| *PublicKeyTrait::created_at(&spk.primary_key) + *duration)
}

pub(crate) fn verified_direct_signatures(
    spk: &SignedPublicKey,
) -> impl Iterator<Item = &Signature> {
    spk.details
        .direct_signatures
        .iter()
        .filter(move |s| s.typ() == SignatureType::Key && s.verify_key(&spk.primary_key).is_ok())
}

fn earliest_claimed_expiry(spk: &SignedPublicKey) -> Option<DateTime<Utc>> {
    spk.details
        .users
        .iter()
        .flat_map(|user| user.signatures.iter())
        .filter(|s| CERTIFICATION_TYPES.contains(&s.typ()))
        .filter_map(|s| self_signature_expires_at(spk, s))
        .min()
}

pub(crate) fn primary_expires_at(spk: &SignedPublicKey) -> Option<DateTime<Utc>> {
    let direct = newest_signature(verified_direct_signatures(spk))
        .and_then(|s| self_signature_expires_at(spk, s));
    match newest_signature(verified_self_certifications(spk)) {
        Some(certification) => earliest(self_signature_expires_at(spk, certification), direct),
        None => earliest(direct, earliest_claimed_expiry(spk)),
    }
}

pub(crate) fn primary_may_sign(spk: &SignedPublicKey) -> bool {
    let candidates = newest_signature(verified_self_certifications(spk))
        .into_iter()
        .chain(newest_signature(verified_direct_signatures(spk)))
        .filter(|s| has_key_flags(s));
    newest_signature(candidates)
        .map(|s| s.key_flags().sign())
        .unwrap_or(true)
}

fn primary_problem(spk: &SignedPublicKey, now: DateTime<Utc>) -> Option<RecipientKeyProblem> {
    if primary_revoked(spk) {
        return Some(RecipientKeyProblem::Revoked);
    }
    if created_in_future(PublicKeyTrait::created_at(&spk.primary_key), now) {
        return Some(RecipientKeyProblem::NotYetValid);
    }
    if primary_expires_at(spk)
        .map(|expiry| expiry <= now)
        .unwrap_or(false)
    {
        return Some(RecipientKeyProblem::Expired);
    }
    None
}

fn preferred<'a>(a: &'a SignedPublicSubKey, b: &'a SignedPublicSubKey) -> &'a SignedPublicSubKey {
    let by_age = PublicKeyTrait::created_at(&a.key).cmp(PublicKeyTrait::created_at(&b.key));
    let by_fingerprint = || {
        PublicKeyTrait::fingerprint(&b.key)
            .as_bytes()
            .cmp(PublicKeyTrait::fingerprint(&a.key).as_bytes())
    };
    match by_age.then_with(by_fingerprint) {
        Ordering::Less => b,
        _ => a,
    }
}

fn subkeys_in_state(
    spk: &SignedPublicKey,
    now: DateTime<Utc>,
    wanted: impl Fn(SubkeyState) -> bool,
) -> Vec<&SignedPublicSubKey> {
    spk.public_subkeys
        .iter()
        .filter(|s| wanted(subkey_state(spk, s, now)))
        .collect()
}

fn newest_subkey(subkeys: Vec<&SignedPublicSubKey>) -> Option<&SignedPublicSubKey> {
    subkeys.into_iter().reduce(preferred)
}

pub(crate) fn select_encryption_subkey_at(
    spk: &SignedPublicKey,
    now: DateTime<Utc>,
) -> Result<&SignedPublicSubKey, RecipientKeyProblem> {
    if let Some(problem) = primary_problem(spk, now) {
        return Err(problem);
    }
    let states: Vec<SubkeyState> = spk
        .public_subkeys
        .iter()
        .map(|s| subkey_state(spk, s, now))
        .collect();
    if let Some(sub) = newest_subkey(subkeys_in_state(spk, now, |s| s == SubkeyState::Usable)) {
        return Ok(sub);
    }
    if states.contains(&SubkeyState::Expired) {
        Err(RecipientKeyProblem::Expired)
    } else if states.contains(&SubkeyState::NotYetValid) {
        Err(RecipientKeyProblem::NotYetValid)
    } else {
        Err(RecipientKeyProblem::NoEncryptionSubkey)
    }
}

pub(crate) fn select_encryption_subkey(
    spk: &SignedPublicKey,
) -> Result<&SignedPublicSubKey, RecipientKeyProblem> {
    select_encryption_subkey_at(spk, Utc::now())
}

fn newest_key_timestamp(spk: &SignedPublicKey) -> DateTime<Utc> {
    let primary = *PublicKeyTrait::created_at(&spk.primary_key);
    let subkeys = spk.public_subkeys.iter().flat_map(|sub| {
        std::iter::once(*PublicKeyTrait::created_at(&sub.key)).chain(
            certified_signatures(spk, sub, SignatureType::SubkeyBinding)
                .filter_map(|s| s.created().copied()),
        )
    });
    let certifications = verified_self_certifications(spk).filter_map(|s| s.created().copied());
    subkeys
        .chain(certifications)
        .fold(primary, |newest, at| newest.max(at))
}

pub(crate) fn own_key_evaluation_time(spk: &SignedPublicKey, now: DateTime<Utc>) -> DateTime<Utc> {
    now.max(newest_key_timestamp(spk))
}

pub(crate) fn select_own_encryption_subkey_at(
    spk: &SignedPublicKey,
    now: DateTime<Utc>,
) -> Result<&SignedPublicSubKey, RecipientKeyProblem> {
    match select_encryption_subkey_at(spk, now) {
        Err(RecipientKeyProblem::NotYetValid) => {
            select_encryption_subkey_at(spk, own_key_evaluation_time(spk, now))
        }
        other => other,
    }
}

pub(crate) fn select_own_encryption_subkey(
    spk: &SignedPublicKey,
) -> Result<&SignedPublicSubKey, RecipientKeyProblem> {
    select_own_encryption_subkey_at(spk, Utc::now())
}

pub(crate) fn primary_is_own_sole_encryption_key(spk: &SignedPublicKey) -> bool {
    let now = Utc::now();
    primary_is_sole_encryption_key_at(spk, now)
        || primary_is_sole_encryption_key_at(spk, own_key_evaluation_time(spk, now))
}

pub(crate) fn has_own_encryption_key(spk: &SignedPublicKey) -> bool {
    select_own_encryption_subkey(spk).is_ok() || primary_is_own_sole_encryption_key(spk)
}

fn claims_encryption_without_verification(sub: &SignedPublicSubKey) -> bool {
    if !PublicKeyTrait::is_encryption_key(&sub.key) {
        return false;
    }
    let bindings = sub
        .signatures
        .iter()
        .filter(|s| s.typ() == SignatureType::SubkeyBinding);
    newest_signature(bindings).is_some_and(|binding| binding_allows_encryption(sub, binding))
}

pub(crate) fn has_unsupported_encryption_subkey(spk: &SignedPublicKey) -> bool {
    spk.public_subkeys
        .iter()
        .filter(|s| !subkey_algo_is_supported(s))
        .any(|s| {
            let verifiable = certified_signatures(spk, s, SignatureType::SubkeyBinding)
                .next()
                .is_some();
            if verifiable {
                encryption_binding(spk, s).is_some()
            } else {
                !subkey_is_revoked(spk, s) && claims_encryption_without_verification(s)
            }
        })
}

fn primary_allows_encryption(spk: &SignedPublicKey) -> bool {
    if !PublicKeyTrait::is_encryption_key(&spk.primary_key) {
        return false;
    }
    let Some(certification) = newest_signature(verified_self_certifications(spk)) else {
        return false;
    };
    if !has_key_flags(certification) {
        return matches!(
            PublicKeyTrait::algorithm(&spk.primary_key),
            PublicKeyAlgorithm::RSAEncrypt | PublicKeyAlgorithm::Elgamal
        );
    }
    let flags = certification.key_flags();
    flags.encrypt_comms() || flags.encrypt_storage()
}

pub(crate) fn primary_is_sole_encryption_key_at(spk: &SignedPublicKey, now: DateTime<Utc>) -> bool {
    primary_problem(spk, now).is_none()
        && subkeys_in_state(spk, now, |s| s != SubkeyState::Unusable).is_empty()
        && primary_allows_encryption(spk)
}

#[cfg(test)]
pub(crate) fn primary_is_sole_encryption_key(spk: &SignedPublicKey) -> bool {
    primary_is_sole_encryption_key_at(spk, Utc::now())
}

pub(crate) fn has_encryption_capable_subkey(spk: &SignedPublicKey) -> bool {
    !subkeys_in_state(spk, Utc::now(), |s| s != SubkeyState::Unusable).is_empty()
}

pub(crate) fn has_valid_encryption_subkey(spk: &SignedPublicKey) -> bool {
    select_encryption_subkey(spk).is_ok()
}

pub(crate) fn encryption_expires_at(spk: &SignedPublicKey) -> Option<DateTime<Utc>> {
    let now = Utc::now();
    let sub = select_encryption_subkey_at(spk, now)
        .ok()
        .or_else(|| newest_subkey(subkeys_in_state(spk, now, |s| s != SubkeyState::Unusable)))?;
    let subkey_expiry = encryption_binding(spk, sub).and_then(|b| binding_expires_at(sub, b));
    earliest(primary_expires_at(spk), subkey_expiry)
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::keys::generate_keypair;

    fn public(name: &str) -> SignedPublicKey {
        generate_keypair(name, &format!("{name}@example.com"))
            .unwrap()
            .secret_key()
            .clone()
            .into()
    }

    #[test]
    fn a_subkey_the_primary_key_certified_is_selected() {
        let owner = public("owner");
        assert!(select_encryption_subkey(&owner).is_ok());
        assert!(has_valid_encryption_subkey(&owner));
    }

    #[test]
    fn a_subkey_certified_by_another_key_is_never_selected() {
        let mut owner = public("owner");
        owner.public_subkeys = public("other").public_subkeys;
        assert_eq!(
            select_encryption_subkey(&owner).err(),
            Some(RecipientKeyProblem::NoEncryptionSubkey)
        );
        assert!(!has_encryption_capable_subkey(&owner));
        assert!(!has_valid_encryption_subkey(&owner));
    }

    #[test]
    fn a_key_created_in_the_future_is_reported_as_not_yet_valid() {
        let owner = public("owner");
        let created = *PublicKeyTrait::created_at(&owner.primary_key);
        assert_eq!(
            select_encryption_subkey_at(&owner, created - Duration::hours(1)).err(),
            Some(RecipientKeyProblem::NotYetValid)
        );
        assert!(select_encryption_subkey_at(&owner, created - Duration::seconds(60)).is_ok());
    }

    fn future_owner(ahead: Duration) -> SignedPublicKey {
        crate::external_key::test_support::build(
            pgp::composed::KeyType::EdDSALegacy,
            Some(pgp::composed::KeyType::ECDH(ECCCurve::Curve25519)),
            None,
            Some(Utc::now() + ahead),
        )
        .into()
    }

    #[test]
    fn an_own_key_from_a_fast_device_clock_is_still_selected() {
        let owner = future_owner(Duration::hours(9));
        assert_eq!(
            select_encryption_subkey(&owner).err(),
            Some(RecipientKeyProblem::NotYetValid)
        );
        assert!(select_own_encryption_subkey(&owner).is_ok());
        assert!(has_own_encryption_key(&owner));
    }

    #[test]
    fn own_key_selection_still_refuses_a_revoked_or_unusable_key() {
        let mut owner = future_owner(Duration::hours(2));
        owner.public_subkeys = public("other").public_subkeys;
        assert_eq!(
            select_own_encryption_subkey(&owner).err(),
            Some(RecipientKeyProblem::NoEncryptionSubkey)
        );
        assert!(!has_own_encryption_key(&owner));
    }

    #[test]
    fn own_key_selection_matches_recipient_selection_for_a_current_key() {
        let owner = public("owner");
        assert_eq!(
            select_own_encryption_subkey(&owner)
                .ok()
                .map(|s| s.key.fingerprint()),
            select_encryption_subkey(&owner)
                .ok()
                .map(|s| s.key.fingerprint())
        );
    }

    fn primary_only(can_encrypt: bool) -> SignedPublicKey {
        use pgp::composed::{KeyType, SecretKeyParamsBuilder};
        use rand::rngs::OsRng;
        SecretKeyParamsBuilder::default()
            .key_type(KeyType::Rsa(2048))
            .can_sign(true)
            .can_encrypt(can_encrypt)
            .primary_user_id("owner <owner@example.com>".into())
            .build()
            .unwrap()
            .generate(OsRng)
            .unwrap()
            .sign(OsRng, String::new)
            .unwrap()
            .into()
    }

    #[test]
    fn a_primary_key_flagged_for_encryption_is_the_sole_encryption_key() {
        let owner = primary_only(true);
        assert_eq!(
            select_encryption_subkey(&owner).err(),
            Some(RecipientKeyProblem::NoEncryptionSubkey)
        );
        assert!(primary_is_sole_encryption_key(&owner));
    }

    #[test]
    fn a_primary_key_without_the_encryption_flag_is_never_used() {
        assert!(!primary_is_sole_encryption_key(&primary_only(false)));
    }

    #[test]
    fn a_key_with_an_encryption_subkey_never_uses_its_primary() {
        assert!(!primary_is_sole_encryption_key(&public("owner")));
    }

    fn owner_pair() -> (pgp::composed::SignedSecretKey, SignedPublicKey) {
        let secret = generate_keypair("owner", "owner@example.com")
            .unwrap()
            .secret_key()
            .clone();
        let public = secret.clone().into();
        (secret, public)
    }

    fn signature_config(
        typ: SignatureType,
        secret: &pgp::composed::SignedSecretKey,
        created: DateTime<Utc>,
        extra: Vec<pgp::packet::Subpacket>,
    ) -> pgp::packet::SignatureConfig {
        use chrono::SubsecRound;
        use pgp::packet::{SignatureConfig, Subpacket};
        let mut config = SignatureConfig::v4(
            typ,
            secret.algorithm(),
            pgp::crypto::hash::HashAlgorithm::SHA2_256,
        );
        config.hashed_subpackets = vec![
            Subpacket::regular(SubpacketData::SignatureCreationTime(
                created.trunc_subsecs(0),
            )),
            Subpacket::regular(SubpacketData::IssuerFingerprint(secret.fingerprint())),
        ];
        config.hashed_subpackets.extend(extra);
        config.unhashed_subpackets =
            vec![Subpacket::regular(SubpacketData::Issuer(secret.key_id()))];
        config
    }

    fn certification(
        secret: &pgp::composed::SignedSecretKey,
        public: &SignedPublicKey,
        created: DateTime<Utc>,
        extra: Vec<pgp::packet::Subpacket>,
    ) -> Signature {
        signature_config(SignatureType::CertPositive, secret, created, extra)
            .sign_certification(
                secret,
                String::new,
                Tag::UserId,
                &public.details.users[0].id,
            )
            .unwrap()
    }

    fn revocation(secret: &pgp::composed::SignedSecretKey, public: &SignedPublicKey) -> Signature {
        signature_config(SignatureType::KeyRevocation, secret, Utc::now(), Vec::new())
            .sign_key(secret, String::new, &public.primary_key)
            .unwrap()
    }

    fn key_flags(value: u8) -> pgp::packet::Subpacket {
        pgp::packet::Subpacket::regular(SubpacketData::KeyFlags(vec![value].into()))
    }

    fn key_lifetime(lifetime: Duration) -> pgp::packet::Subpacket {
        pgp::packet::Subpacket::regular(SubpacketData::KeyExpirationTime(lifetime))
    }

    #[test]
    fn only_certified_bindings_move_the_own_key_evaluation_time() {
        let (secret, mut owner) = owner_pair();
        let (other, _) = owner_pair();
        let now = Utc::now() + Duration::hours(1);
        let ahead = now + Duration::hours(9);
        let binding_by = |signer: &pgp::composed::SignedSecretKey, sub: &SignedPublicSubKey| {
            signature_config(SignatureType::SubkeyBinding, signer, ahead, Vec::new())
                .sign_key_binding(signer, String::new, &sub.key)
                .unwrap()
        };

        let foreign = binding_by(&other, &owner.public_subkeys[0]);
        owner.public_subkeys[0].signatures.push(foreign);
        assert_eq!(own_key_evaluation_time(&owner, now), now);

        let certified = binding_by(&secret, &owner.public_subkeys[0]);
        let certified_at = *certified.created().unwrap();
        owner.public_subkeys[0].signatures.push(certified);
        assert_eq!(own_key_evaluation_time(&owner, now), certified_at);
    }

    #[test]
    fn a_revocation_stored_with_a_user_id_revokes_the_key() {
        let (secret, mut owner) = owner_pair();
        assert!(!primary_revoked(&owner));
        let signature = revocation(&secret, &owner);
        owner.details.users[0].signatures.push(signature);
        assert!(primary_revoked(&owner));
        assert_eq!(
            select_encryption_subkey(&owner).err(),
            Some(RecipientKeyProblem::Revoked)
        );
    }

    #[test]
    fn a_revocation_stored_with_a_subkey_revokes_the_key() {
        let (secret, mut owner) = owner_pair();
        let signature = revocation(&secret, &owner);
        owner.public_subkeys[0].signatures.push(signature);
        assert!(primary_revoked(&owner));
    }

    #[test]
    fn a_revocation_made_by_another_key_is_ignored() {
        let (_, mut owner) = owner_pair();
        let other = generate_keypair("other", "other@example.com")
            .unwrap()
            .secret_key()
            .clone();
        let signature = revocation(&other, &owner);
        owner.details.users[0].signatures.push(signature.clone());
        owner.details.revocation_signatures.push(signature);
        assert!(!primary_revoked(&owner));
    }

    #[test]
    fn the_newest_certification_decides_whether_the_primary_signs() {
        let (secret, mut owner) = owner_pair();
        assert!(primary_may_sign(&owner));

        let older = certification(
            &secret,
            &owner,
            Utc::now() - Duration::days(1),
            vec![key_flags(0x01)],
        );
        owner.details.users[0].signatures.push(older);
        assert!(primary_may_sign(&owner));

        let newer = certification(
            &secret,
            &owner,
            Utc::now() + Duration::seconds(5),
            vec![key_flags(0x01)],
        );
        owner.details.users[0].signatures.push(newer);
        assert!(!primary_may_sign(&owner));
    }

    #[test]
    fn an_older_certification_cannot_restore_the_signing_flag() {
        let (secret, mut owner) = owner_pair();
        let newer = certification(
            &secret,
            &owner,
            Utc::now() + Duration::seconds(5),
            vec![key_flags(0x01)],
        );
        let older = certification(
            &secret,
            &owner,
            Utc::now() - Duration::days(1),
            vec![key_flags(0x03)],
        );
        owner.details.users[0].signatures = vec![newer, older];
        assert!(!primary_may_sign(&owner));
    }

    #[test]
    fn the_newest_certification_decides_the_expiry() {
        let (secret, mut owner) = owner_pair();
        assert_eq!(primary_expires_at(&owner), None);
        let created = *PublicKeyTrait::created_at(&owner.primary_key);

        let newer = certification(
            &secret,
            &owner,
            Utc::now() + Duration::seconds(5),
            vec![key_lifetime(Duration::hours(1))],
        );
        owner.details.users[0].signatures.push(newer);
        assert_eq!(
            primary_expires_at(&owner),
            Some(created + Duration::hours(1))
        );

        let older = certification(
            &secret,
            &owner,
            Utc::now() - Duration::days(1),
            vec![key_lifetime(Duration::days(3650))],
        );
        owner.details.users[0].signatures.push(older);
        assert_eq!(
            primary_expires_at(&owner),
            Some(created + Duration::hours(1))
        );
    }

    #[test]
    fn a_key_without_a_verified_certification_keeps_the_earliest_claimed_expiry() {
        let (_, mut owner) = owner_pair();
        let other = generate_keypair("other", "other@example.com")
            .unwrap()
            .secret_key()
            .clone();
        let created = *PublicKeyTrait::created_at(&owner.primary_key);
        let short = certification(
            &other,
            &owner,
            Utc::now(),
            vec![key_lifetime(Duration::hours(1))],
        );
        let long = certification(
            &other,
            &owner,
            Utc::now(),
            vec![key_lifetime(Duration::days(3650))],
        );
        owner.details.users[0].signatures = vec![long, short];
        assert_eq!(
            primary_expires_at(&owner),
            Some(created + Duration::hours(1))
        );
    }

    #[test]
    fn certificates_beyond_the_size_limits_are_refused() {
        let owner = public("owner");
        assert!(public_key_within_limits(&owner));

        let mut many_users = owner.clone();
        let user = many_users.details.users[0].clone();
        many_users.details.users = vec![user; MAX_USER_IDS + 1];
        assert!(!public_key_within_limits(&many_users));

        let mut many_subkeys = owner.clone();
        let subkey = many_subkeys.public_subkeys[0].clone();
        many_subkeys.public_subkeys = vec![subkey; MAX_SUBKEYS + 1];
        assert!(!public_key_within_limits(&many_subkeys));

        let mut many_signatures = owner;
        let signature = many_signatures.details.users[0].signatures[0].clone();
        many_signatures.details.users[0].signatures = vec![signature; MAX_KEY_SIGNATURES + 1];
        assert!(!public_key_within_limits(&many_signatures));
    }

    #[test]
    fn the_preferred_subkey_does_not_depend_on_packet_order() {
        let first = public("first");
        let second = public("second");
        let a = &first.public_subkeys[0];
        let b = &second.public_subkeys[0];
        assert!(std::ptr::eq(preferred(a, b), preferred(b, a)));
    }
}
