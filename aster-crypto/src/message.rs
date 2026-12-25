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
use std::io::Read;

use pgp::armor::{BlockType, Dearmor};
use pgp::composed::{
    decrypt_session_key, Deserializable, Edata, Esk, Message, PlainSessionKey, SignedSecretKey,
};
use pgp::crypto::aead::AeadAlgorithm;
use pgp::crypto::sym::SymmetricKeyAlgorithm;
use pgp::packet::{Data, PacketParser, PublicKeyEncryptedSessionKey, SymEncryptedProtectedData};
use pgp::types::{EskType, PkeskVersion, Tag};
use zeroize::Zeroizing;

pub const MAX_CIPHERTEXT_BYTES: usize = 16 * 1024 * 1024;
pub const MAX_SIGNATURE_PACKETS: usize = 32;

const INTEGRITY_CODE_BYTES: usize = 22;
const AEAD_TAG_BYTES: usize = 16;
const MAX_AEAD_CHUNK_SIZE_OCTET: u8 = 16;

fn is_signature_packet(tag: Tag) -> bool {
    matches!(tag, Tag::Signature | Tag::OnePassSignature)
}

fn signature_packets_within_cap(bytes: &[u8]) -> bool {
    PacketParser::new(bytes)
        .filter(|packet| matches!(packet, Ok(packet) if is_signature_packet(packet.tag())))
        .take(MAX_SIGNATURE_PACKETS + 1)
        .count()
        <= MAX_SIGNATURE_PACKETS
}

fn new_format_length(rest: &[u8]) -> Option<(usize, bool, &[u8])> {
    let (&first, after) = rest.split_first()?;
    match first {
        0..=191 => Some((usize::from(first), false, after)),
        192..=223 => {
            let (&second, after) = after.split_first()?;
            let len = ((usize::from(first) - 192) << 8) + 192 + usize::from(second);
            Some((len, false, after))
        }
        224..=254 => Some((1usize << (first & 0x1F), true, after)),
        255 => {
            if after.len() < 4 {
                return None;
            }
            let (len, after) = after.split_at(4);
            Some((be_length(len), false, after))
        }
    }
}

fn be_length(bytes: &[u8]) -> usize {
    bytes
        .iter()
        .fold(0usize, |acc, byte| (acc << 8) | usize::from(*byte))
}

fn old_format_length(first: u8, after: &[u8]) -> Option<(usize, &[u8])> {
    let width = match first & 0x03 {
        0 => 1,
        1 => 2,
        2 => 4,
        _ => return Some((after.len(), after)),
    };
    if after.len() < width {
        return None;
    }
    let (len, after) = after.split_at(width);
    Some((be_length(len), after))
}

pub(crate) fn packets_well_framed(mut rest: &[u8]) -> bool {
    while let Some((&first, after)) = rest.split_first() {
        if first & 0x80 == 0 {
            return true;
        }
        if first & 0x40 == 0 {
            let Some((len, body)) = old_format_length(first, after) else {
                return true;
            };
            if len > body.len() {
                return false;
            }
            rest = &body[len..];
            continue;
        }
        rest = after;
        loop {
            let Some((len, partial, body)) = new_format_length(rest) else {
                return true;
            };
            if len > body.len() {
                return false;
            }
            rest = &body[len..];
            if !partial {
                break;
            }
        }
    }
    true
}

fn armor_body(input: &[u8]) -> Option<Vec<u8>> {
    let mut dearmor = Dearmor::new(input);
    dearmor.read_header().ok()?;
    let mut bytes = Vec::new();
    let _ = dearmor
        .take(MAX_CIPHERTEXT_BYTES as u64 + 1)
        .read_to_end(&mut bytes);
    Some(bytes)
}

pub(crate) fn key_revocation_packets(input: &[u8]) -> Vec<pgp::packet::Signature> {
    let body = armor_body(input);
    let bytes = body.as_deref().unwrap_or(input);
    if !packets_well_framed(bytes) {
        return Vec::new();
    }
    PacketParser::new(bytes)
        .filter_map(|packet| match packet {
            Ok(pgp::packet::Packet::Signature(signature))
                if signature.typ() == pgp::packet::SignatureType::KeyRevocation =>
            {
                Some(signature)
            }
            _ => None,
        })
        .take(MAX_SIGNATURE_PACKETS)
        .collect()
}

pub(crate) fn signature_packet_count(input: &[u8]) -> usize {
    let body = armor_body(input);
    PacketParser::new(body.as_deref().unwrap_or(input))
        .filter(|packet| matches!(packet, Ok(pgp::packet::Packet::Signature(_))))
        .count()
}

pub(crate) fn input_well_framed(input: &[u8]) -> bool {
    match armor_body(input) {
        Some(body) => packets_well_framed(&body),
        None => packets_well_framed(input),
    }
}

fn is_message_block(typ: BlockType) -> bool {
    matches!(
        typ,
        BlockType::Message | BlockType::MultiPartMessage(_, _) | BlockType::File
    )
}

fn dearmored(input: &[u8]) -> Option<Vec<u8>> {
    let mut dearmor = Dearmor::new(input);
    dearmor.read_header().ok()?;
    if !is_message_block(dearmor.typ?) {
        return None;
    }
    let mut bytes = Vec::new();
    dearmor
        .take(MAX_CIPHERTEXT_BYTES as u64 + 1)
        .read_to_end(&mut bytes)
        .ok()?;
    (bytes.len() <= MAX_CIPHERTEXT_BYTES).then_some(bytes)
}

fn single_message(bytes: &[u8]) -> Option<Message> {
    if !packets_well_framed(bytes) || !signature_packets_within_cap(bytes) {
        return None;
    }
    let mut messages = Message::from_bytes_many(bytes);
    let first = messages.next()?.ok()?;
    match messages.next() {
        None => Some(first),
        Some(_) => None,
    }
}

pub(crate) fn parse_binary(bytes: &[u8]) -> Option<Message> {
    if !packets_well_framed(bytes) || !signature_packets_within_cap(bytes) {
        return None;
    }
    Message::from_bytes(bytes).ok()
}

pub(crate) fn parse_armored(input: &[u8]) -> Option<Message> {
    parse_binary(&dearmored(input)?)
}

fn encrypted_parts(msg: &Message) -> Option<(&[Esk], &SymEncryptedProtectedData)> {
    match msg {
        Message::Encrypted {
            esk,
            edata: Edata::SymEncryptedProtectedData(protected),
        } => Some((esk, protected)),
        Message::Signed {
            message: Some(inner),
            ..
        } => encrypted_parts(inner),
        _ => None,
    }
}

fn esk_type(pkesk: &PublicKeyEncryptedSessionKey) -> Option<EskType> {
    match pkesk.version() {
        PkeskVersion::V3 => Some(EskType::V3_4),
        PkeskVersion::V6 => Some(EskType::V6),
        PkeskVersion::Other(_) => None,
    }
}

fn session_key(
    pkesk: &PublicKeyEncryptedSessionKey,
    key: &SignedSecretKey,
    passphrase: &str,
) -> Option<PlainSessionKey> {
    let typ = esk_type(pkesk)?;
    let values = pkesk.values().ok()?;
    let unlock = || passphrase.to_string();
    if pkesk.match_identity(&key.primary_key) {
        return decrypt_session_key(&key.primary_key, unlock, values, typ).ok();
    }
    let subkey = key
        .secret_subkeys
        .iter()
        .find(|subkey| pkesk.match_identity(&subkey.key))?;
    decrypt_session_key(&subkey.key, unlock, values, typ).ok()
}

fn is_aes(sym_alg: SymmetricKeyAlgorithm) -> bool {
    matches!(
        sym_alg,
        SymmetricKeyAlgorithm::AES128
            | SymmetricKeyAlgorithm::AES192
            | SymmetricKeyAlgorithm::AES256
    )
}

fn block_cipher_body_well_formed(sym_alg: SymmetricKeyAlgorithm, body: &[u8]) -> bool {
    let block_size = sym_alg.block_size();
    block_size > 0 && body.len() >= block_size + 2 + INTEGRITY_CODE_BYTES
}

fn aead_body_well_formed(
    sym_alg: SymmetricKeyAlgorithm,
    aead: AeadAlgorithm,
    chunk_size: u8,
    body: &[u8],
) -> bool {
    if !is_aes(sym_alg)
        || !matches!(
            aead,
            AeadAlgorithm::Eax | AeadAlgorithm::Ocb | AeadAlgorithm::Gcm
        )
        || chunk_size > MAX_AEAD_CHUNK_SIZE_OCTET
        || body.len() < AEAD_TAG_BYTES
    {
        return false;
    }
    let chunk_and_tag = (1usize << (usize::from(chunk_size) + 6)) + AEAD_TAG_BYTES;
    let last_chunk = (body.len() - AEAD_TAG_BYTES) % chunk_and_tag;
    last_chunk == 0 || last_chunk >= AEAD_TAG_BYTES
}

fn plaintext_packets(
    protected: &SymEncryptedProtectedData,
    session_key: &PlainSessionKey,
) -> Option<Zeroizing<Vec<u8>>> {
    let packets = match (session_key, protected.data()) {
        (PlainSessionKey::V3_4 { sym_alg, key }, Data::V1 { data })
            if block_cipher_body_well_formed(*sym_alg, data) =>
        {
            protected.decrypt(key, Some(*sym_alg)).ok()?
        }
        (
            PlainSessionKey::V6 { key },
            Data::V2 {
                sym_alg,
                aead,
                chunk_size,
                data,
                ..
            },
        ) if aead_body_well_formed(*sym_alg, *aead, *chunk_size, data) => {
            protected.decrypt(key, None).ok()?
        }
        _ => return None,
    };
    Some(Zeroizing::new(packets))
}

pub(crate) fn open(msg: &Message, key: &SignedSecretKey, passphrase: &str) -> Option<Message> {
    let (esk, protected) = encrypted_parts(msg)?;
    esk.iter()
        .filter_map(|esk| match esk {
            Esk::PublicKeyEncryptedSessionKey(pkesk) => Some(pkesk),
            Esk::SymKeyEncryptedSessionKey(_) => None,
        })
        .find_map(|pkesk| {
            let session_key = session_key(pkesk, key, passphrase)?;
            let packets = plaintext_packets(protected, &session_key)?;
            single_message(&packets)
        })
}

#[cfg(test)]
pub(crate) mod fixtures {
    use pgp::composed::{Edata, Esk, Message, SignedPublicKey};
    use pgp::crypto::sym::SymmetricKeyAlgorithm;
    use pgp::packet::{PublicKeyEncryptedSessionKey, SymEncryptedData, SymEncryptedProtectedData};
    use pgp::ser::Serialize;
    use pgp::types::Version;
    use rand::rngs::OsRng;

    const CIPHER: SymmetricKeyAlgorithm = SymmetricKeyAlgorithm::AES256;

    pub fn literal_packets(text: &[u8]) -> Vec<u8> {
        Message::new_literal_bytes("", text).to_bytes().unwrap()
    }

    pub fn nested_one_pass_signatures(count: usize) -> Vec<u8> {
        let packet: [u8; 15] = [0xC4, 13, 3, 0, 10, 22, 1, 2, 3, 4, 5, 6, 7, 8, 0];
        packet.repeat(count)
    }

    fn sealed(spk: &SignedPublicKey, edata: Edata, session_key: &[u8]) -> Vec<u8> {
        let pkesk = PublicKeyEncryptedSessionKey::from_session_key_v3(
            OsRng,
            session_key,
            CIPHER,
            &spk.public_subkeys[0],
        )
        .unwrap();
        Message::Encrypted {
            esk: vec![Esk::PublicKeyEncryptedSessionKey(pkesk)],
            edata,
        }
        .to_bytes()
        .unwrap()
    }

    pub fn sealed_with_integrity(spk: &SignedPublicKey, packets: &[u8]) -> Vec<u8> {
        let session_key = CIPHER.new_session_key(OsRng);
        let protected =
            SymEncryptedProtectedData::encrypt_seipdv1(OsRng, CIPHER, &session_key, packets)
                .unwrap();
        sealed(
            spk,
            Edata::SymEncryptedProtectedData(protected),
            &session_key,
        )
    }

    pub fn sealed_without_integrity(spk: &SignedPublicKey, packets: &[u8]) -> Vec<u8> {
        let session_key = CIPHER.new_session_key(OsRng);
        let legacy = SymEncryptedData::from_slice(Version::New, packets).unwrap();
        sealed(spk, Edata::SymEncryptedData(legacy), &session_key)
    }
}

#[cfg(test)]
mod tests {
    use super::fixtures::*;
    use super::*;

    #[test]
    fn a_plain_literal_message_parses() {
        assert!(parse_binary(&literal_packets(b"hello")).is_some());
    }

    #[test]
    fn deeply_nested_signature_packets_are_refused() {
        let mut bytes = nested_one_pass_signatures(200_000);
        bytes.extend(literal_packets(b"hello"));
        assert!(parse_binary(&bytes).is_none());
    }

    #[test]
    fn a_packet_longer_than_its_input_is_refused() {
        assert!(!packets_well_framed(&[0xC6, 0xFF, 0x40, 0, 0, 0]));
        assert!(!packets_well_framed(&[0x9A, 0x40, 0, 0, 0]));
        assert!(!packets_well_framed(&[0xCB, 0xFE]));
        assert!(!packets_well_framed(&[0xC6, 0x03, 1, 2]));
        assert!(!packets_well_framed(&[0xCB, 0xE1, 1, 2, 0x05, 9]));
        assert!(!input_well_framed(&[0xC6, 0xFF, 0x40, 0, 0, 0]));
        assert!(parse_binary(&[0xC6, 0xFF, 0x40, 0, 0, 0]).is_none());
    }

    #[test]
    fn complete_packets_are_accepted() {
        assert!(packets_well_framed(&[]));
        assert!(packets_well_framed(&[0xC6, 0x03, 1, 2, 3]));
        assert!(packets_well_framed(&[0xC6, 0x01, 1, 0x98, 0x02, 1, 2]));
        assert!(packets_well_framed(&[0xCB, 0xE1, 1, 2, 0x01, 9]));
        assert!(packets_well_framed(&[0xA3, 1, 2, 3, 4]));
        assert!(packets_well_framed(&[0x99, 0x00, 0x02, 1, 2]));
    }

    #[test]
    fn generated_keys_and_messages_are_well_framed() {
        let pair = crate::keys::generate_keypair("owner", "owner@example.com").unwrap();
        let armored_key = pair.public_key_armored().unwrap();
        assert!(input_well_framed(armored_key.as_bytes()));
        let signed = crate::sign::sign_message(b"payload", &pair).unwrap();
        assert!(input_well_framed(&signed));
        let mut cut = armor_body(&signed).unwrap();
        cut.truncate(cut.len() - 1);
        assert!(!packets_well_framed(&cut));
    }

    #[test]
    fn a_short_block_cipher_body_is_refused() {
        let cipher = SymmetricKeyAlgorithm::AES256;
        assert!(!block_cipher_body_well_formed(cipher, &[0u8; 19]));
        assert!(!block_cipher_body_well_formed(cipher, &[0u8; 39]));
        assert!(block_cipher_body_well_formed(cipher, &[0u8; 40]));
        assert!(!block_cipher_body_well_formed(
            SymmetricKeyAlgorithm::Plaintext,
            &[0u8; 64]
        ));
    }

    #[test]
    fn a_short_block_cipher_body_does_not_decrypt() {
        for len in [19usize, 25, 39] {
            let mut packet = vec![1u8];
            packet.extend(vec![0u8; len]);
            let protected =
                SymEncryptedProtectedData::from_slice(Default::default(), &packet).unwrap();
            let session_key = PlainSessionKey::V3_4 {
                sym_alg: SymmetricKeyAlgorithm::AES256,
                key: vec![7u8; 32],
            };
            assert!(plaintext_packets(&protected, &session_key).is_none());
        }
    }

    fn aead_packet(sym_alg: u8, aead: u8, chunk_size: u8, body_len: usize) -> Vec<u8> {
        let mut packet = vec![2u8, sym_alg, aead, chunk_size];
        packet.extend([9u8; 32]);
        packet.extend(vec![0u8; body_len]);
        packet
    }

    fn aead_opens(packet: &[u8]) -> bool {
        let Ok(protected) = SymEncryptedProtectedData::from_slice(Default::default(), packet)
        else {
            return false;
        };
        let session_key = PlainSessionKey::V6 { key: vec![7u8; 32] };
        plaintext_packets(&protected, &session_key).is_some()
    }

    #[test]
    fn a_short_last_aead_chunk_does_not_decrypt() {
        for body_len in [0usize, 15, 17, 21, 31] {
            assert!(!aead_opens(&aead_packet(9, 2, 0, body_len)));
        }
    }

    #[test]
    fn an_unknown_aead_mode_does_not_decrypt() {
        for aead in [0u8, 4, 100, 255] {
            assert!(!aead_opens(&aead_packet(9, aead, 0, 64)));
        }
    }

    #[test]
    fn an_oversized_aead_chunk_size_does_not_decrypt() {
        for chunk_size in [17u8, 26, 58, 255] {
            assert!(!aead_opens(&aead_packet(9, 2, chunk_size, 64)));
        }
    }

    #[test]
    fn aead_body_lengths_are_checked_against_the_chunk_size() {
        let cipher = SymmetricKeyAlgorithm::AES256;
        let mode = AeadAlgorithm::Ocb;
        assert!(aead_body_well_formed(cipher, mode, 0, &[0u8; 16]));
        assert!(aead_body_well_formed(cipher, mode, 0, &[0u8; 32]));
        assert!(aead_body_well_formed(cipher, mode, 0, &[0u8; 96]));
        assert!(!aead_body_well_formed(cipher, mode, 0, &[0u8; 97]));
        assert!(aead_body_well_formed(cipher, mode, 0, &[0u8; 112]));
        assert!(!aead_body_well_formed(
            SymmetricKeyAlgorithm::Twofish,
            mode,
            0,
            &[0u8; 32]
        ));
    }

    #[test]
    fn signature_packets_at_the_cap_are_counted_not_refused() {
        let bytes = nested_one_pass_signatures(MAX_SIGNATURE_PACKETS);
        assert!(signature_packets_within_cap(&bytes));
        let bytes = nested_one_pass_signatures(MAX_SIGNATURE_PACKETS + 1);
        assert!(!signature_packets_within_cap(&bytes));
    }
}
