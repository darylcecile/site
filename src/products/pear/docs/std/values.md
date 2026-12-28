---
title: Values
description: The functions that numbers, text, and Bool values always have.
keywords: [prelude, Int, Nat, Bool, String, to_string, split, trim, replace, clamp, print, log, len, methods, convert]
---

You do not import these functions. Write a point after the value, then the name of the function.

## Global functions

```pear signature
fn print(value)
fn log(value)
fn len(value) -> Nat
```

| Function | Result |
| --- | --- |
| `print` | Writes a value and a new line to the standard output |
| `log` | Does the same as `print` |
| `len` | Gives the number of items, characters, or bytes |

```pear title="len.pr"
print(len("pear"))
print(len([10, 20]))
```

```output
4
2
```

## Text

```pear signature
fn length() -> Nat
fn is_empty() -> Bool
fn contains(search: String) -> Bool
fn starts_with(prefix: String) -> Bool
fn ends_with(suffix: String) -> Bool
fn trim() -> String
fn replace(search: String, replacement: String) -> String
fn to_ascii_lowercase() -> String
fn to_ascii_uppercase() -> String
fn bytes() -> Bytes
fn codepoint_at(index: Nat) -> Nat fails DataError
fn codepoints() -> List[Nat]
fn String.from_codepoint(codepoint: Nat) -> String fails DataError
fn String.from_codepoints(codepoints: List[Nat]) -> String fails DataError
fn Bytes.from_list(values: List[Nat]) -> Bytes fails DataError
fn split(separator: String) -> List[String] fails DataError
fn repeated(count: Nat) -> String fails DataError
fn to_int() -> Int fails DataError
fn to_nat() -> Nat fails DataError
fn to_bool() -> Bool fails DataError
```

```pear title="text.pr"
let line = "  Anjou,Bosc,Bosc  "

let names = line.trim()
print(names.replace("Bosc", "Comice"))
print(try names.split(","))
print(names.starts_with("Anjou"))
print(try "ab".repeated(3))
```

```output
Anjou,Comice,Bosc
[Anjou, Bosc, Bosc]
true
ababab
```

- `replace` changes only the first match.
- `trim` removes spaces, tabs, and new lines from the two ends.
- `split` keeps empty parts. An empty separator is an error.
- `to_ascii_lowercase` and `to_ascii_uppercase` change only the letters A to Z.
- `to_int` and `to_nat` accept only digits, and a minus sign for `to_int`. They do not accept spaces.
- `to_bool` accepts only `true` and `false`.

Use [code points](/text#unicode-code-points) for Unicode characters. Use `Bytes.from_list` for numbers from 0 to 255.

```pear title="binary.pr"
import std.data as data

let bytes = try Bytes.from_list([66, 111, 115, 99])
print(try data.text(bytes))
```

```output
Bosc
```

## Numbers

`Int` and `Nat` have these functions. For a `Nat`, the parameters are also `Nat`.

```pear signature
fn is_zero() -> Bool
fn is_positive() -> Bool
fn is_even() -> Bool
fn is_odd() -> Bool
fn min(other: Int) -> Int
fn max(other: Int) -> Int
fn clamp(minimum: Int, maximum: Int) -> Int fails MathError
fn to_string() -> String
```

Two functions are different:

```pear signature
fn Int.is_negative() -> Bool
fn Int.to_nat() -> Nat fails DataError
fn Nat.to_int() -> Int fails DataError
```

```pear title="numbers.pr"
let score: Int = 130

print(score.is_even())
print(try score.clamp(0, 100))
print(score.to_string() + " points")
```

```output
true
100
130 points
```

`clamp` keeps a number between two limits. It is an error if the minimum is more than the maximum.

## Bool

```pear signature
fn negated() -> Bool
fn to_int() -> Int
fn to_nat() -> Nat
fn to_string() -> String
```

`true` becomes `1`. `false` becomes `0`.

## Use the errors

The error types are in modules. Import the type to write it after `fails`.

```pear title="errors.pr"
import std.data.{DataError}

fn double(text: String) -> Nat fails DataError {
  (try text.to_nat()) * 2
}

print(try double("21"))
```

```output
42
```

`MathError` is in `std.maths`.
