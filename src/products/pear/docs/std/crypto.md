---
title: std.crypto
description: Make a hash, sign data, and get random bytes.
keywords: [sha256, hmac, hash, random, signature, webhook, checksum, digest, CryptoError, security]
---

```pear signature
import std.crypto as crypto
```

This module gives you basic tools. It has no function to hide data (encryption) or to store passwords.

## Functions

```pear signature
fn sha256(data: Bytes) -> Bytes fails CryptoError
fn hmac_sha256(key: Bytes, data: Bytes) -> Bytes fails CryptoError
fn random_bytes(count: Nat) -> Bytes fails CryptoError
fn constant_time_equal(left: Bytes, right: Bytes) -> Bool
```

| Function | Result |
| --- | --- |
| `sha256` | A hash of 32 bytes. The same data always gives the same hash. |
| `hmac_sha256` | A signature of 32 bytes. Only a person with the key can make it. |
| `random_bytes` | Bytes that no person can predict |
| `constant_time_equal` | `true` if the bytes are equal. The time does not show which byte is different. |

## Compare two hashes

```pear title="hash.pr"
import std.crypto as crypto

let saved = try crypto.sha256("green pear".bytes())
let received = try crypto.sha256("green pear".bytes())

print(len(saved))
print(saved == received)
```

```output
32
true
```

## Examine a signature

A service can sign its messages. Calculate the signature again and compare it.

```pear title="sign.pr"
import std.crypto as crypto

fn is_genuine(key: Bytes, message: String, signature: Bytes) -> Bool fails crypto.CryptoError {
  let expected = try crypto.hmac_sha256(key, message.bytes())
  crypto.constant_time_equal(expected, signature)
}

let key = "not-a-real-key".bytes()
let signature = try crypto.hmac_sha256(key, "order 7".bytes())

print(try is_genuine(key, "order 7", signature))
print(try is_genuine(key, "order 8", signature))
```

```output
true
false
```

> [!WARNING]
> Do not store a password as a `sha256` hash. An attacker can try many passwords quickly. Use a system that is made for passwords.

Always use `constant_time_equal` for a signature, not `==`. This module does not operate in WebAssembly.
