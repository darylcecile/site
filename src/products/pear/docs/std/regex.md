---
title: std.regex
description: Find a pattern in text.
keywords: [regex, regular expression, regexp, pattern, match, capture, search, validate, RegexError, unicode]
---

```pear signature
import std.regex as regex
```

A regular expression is a pattern for text. Use one to find a date, a code, or a word.

## Functions

```pear signature
fn compile(pattern: String) -> Regex fails RegexError
fn is_match(regex: Regex, text: String) -> Bool
fn captures(regex: Regex, text: String) -> List[Capture] fails RegexError
```

| Function | Result |
| --- | --- |
| `compile` | Reads the pattern. An incorrect pattern is an error. |
| `is_match` | `true` if the pattern is in the text |
| `captures` | The first match and its groups. The list is empty if there is no match. |

## Look for a pattern

```pear title="code.pr"
import std.regex as regex

let code = try regex.compile("^[A-Z]{2}-\\d+$")

print(regex.is_match(code, "PR-204"))
print(regex.is_match(code, "pear"))
```

```output
true
false
```

This is how to read the pattern:

| Part | Meaning |
| --- | --- |
| `^` | The start of the text |
| `[A-Z]{2}` | Two capital letters |
| `-` | A hyphen |
| `\\d+` | One or more digits |
| `$` | The end of the text |

> [!NOTE]
> In Pear text, write `\\` for each `\` of the pattern.

Without `^` and `$`, the pattern can be at any location in the text.

## Get a part of the text

Put parentheses around a part to make a group. The item 0 is the full match. The groups start at 1.

```pear title="groups.pr"
import std.regex as regex

let date = try regex.compile("(\\d{4})-(\\d{2})")
let found = try regex.captures(date, "Harvest: 2025-09")

if len(found) > 0 {
  print(found[0].text)
  print(found[1].text)
  print(found[2].text)
}
```

```output
2025-09
2025
09
```

A `Capture` has these fields:

| Field | Contents |
| --- | --- |
| `matched: Bool` | `false` if this group was not a part of the match |
| `text: String` | The text of the group |
| `begin: Nat` | The position of the first character |
| `end: Nat` | The position after the last character |

## Pattern syntax

| Pattern | Matches |
| --- | --- |
| `.` | One character, but not a new line |
| `[abc]`, `[a-z]` | One of these characters |
| `[^abc]` | One character that is not in the group |
| `\d`, `\w`, `\s` | A digit, a word character, a space |
| `\D`, `\W`, `\S` | The opposite |
| `\n`, `\r`, `\t` | A new line, a return, a tab |
| `a\|b` | `a` or `b` |
| `(…)` | A group that you can read |
| `(?:…)` | A group that you do not read |
| `*`, `+`, `?` | Zero or more, one or more, zero or one |
| `{3}`, `{2,4}`, `{2,}` | Three times, two to four times, two or more times |
| `^`, `$` | The start, the end |
| `\b`, `\B` | The edge of a word, not the edge of a word |

## Options

Put an option at the start of the pattern.

| Option | Result |
| --- | --- |
| `(?i)` | Capital letters and small letters are the same |
| `(?m)` | `^` and `$` operate on each line |
| `(?s)` | `.` also matches a new line |

Write `(?i:…)` to use an option in one part only. Write `(?-i)` to stop it.

```pear title="case.pr"
import std.regex as regex

let word = try regex.compile("(?i)\\bpear\\b")
print(regex.is_match(word, "A green Pear"))
```

```output
true
```

## Letters of all languages

`\p{…}` matches a type of character. `\P{…}` matches the opposite.

| Pattern | Matches |
| --- | --- |
| `\p{L}`, `\p{Lu}`, `\p{Ll}` | A letter, a capital letter, a small letter |
| `\p{N}`, `\p{Nd}` | A number, a decimal digit |
| `\p{M}` | A mark on a letter |
| `\p{P}` | Punctuation |
| `\p{S}` | A symbol |
| `\p{Z}` | A separator, such as a space |
| `\p{C}` | A control character |

```pear title="names.pr"
import std.regex as regex

let name = try regex.compile("^\\p{L}+$")
print(regex.is_match(name, "José"))
```

```output
true
```

Pear uses Unicode 15.0.0.

## Look before and after

A look group examines the text, but it is not a part of the match.

| Pattern | Condition |
| --- | --- |
| `(?=…)` | This text is after the location |
| `(?!…)` | This text is not after the location |
| `(?<=…)` | This text is before the location |
| `(?<!…)` | This text is not before the location |

```pear title="price.pr"
import std.regex as regex

let price = try regex.compile("(?<=£)\\d+")
let found = try regex.captures(price, "Pears: £12")
print(found[0].text)
```

```output
12
```

A look group can examine 1 to 16 characters. It cannot contain groups, `|`, or repetition. Write `\d\d`, not `\d{2}`.

## Speed and limits

The time to find a match increases only with the length of the text. A pattern cannot make a program stop for a long time. For this reason, Pear does not have back references (`\1`) or lazy repetition (`*?`).

| Item | Maximum |
| --- | --- |
| Length of a pattern | 4096 bytes |
| Groups in groups | 32 |
| Number in `{…}` | 512 |
| States of the pattern | 512 |
| Groups that you can read | 16 |

Compile a pattern one time, before a loop.
