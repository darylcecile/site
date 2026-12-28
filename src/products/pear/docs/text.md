---
title: Text
description: Make, join, examine, and divide text.
keywords: [string, unicode, escape, concatenation, bytes, split, replace, trim, character, emoji]
---

Text is in double quotation marks. Its type is `String`.

```pear title="text.pr"
let fruit = "pear"
print(fruit)
print("A " + fruit + " a day")
```

```output
pear
A pear a day
```

Use `+` to join text. Convert a number with `to_string()`. For a [Secret](/std/secret), `+` adds only the label.

```pear title="join.pr"
let count = 3
print("I have " + count.to_string() + " pears")
```

```output
I have 3 pears
```

To join many parts in a loop, use [std.builder](/std/builder).

## Special characters

A backslash (`\`) starts a special character.

| Write | To get |
| --- | --- |
| `\"` | A quotation mark |
| `\\` | A backslash |
| `\n` | A new line |
| `\r` | A carriage return |
| `\t` | A tab |
| `\0` | The character with the number 0 |
| `\u{1F350}` | The character with that Unicode number |

```pear title="special.pr"
print("One\nTwo")
print("She said \"pear\"")
print("\u{1F350}")
```

```output
One
Two
She said "pear"
🍐
```

## Examine text

```pear title="examine.pr"
let name = "Anjou pear"

print(len(name))
print("pear" in name)
print(name.starts_with("An"))
print(name.ends_with("plum"))
print("".is_empty())
```

```output
10
true
true
false
true
```

## Get one character

Put a position in square brackets. The first position is 0. The result is also a `String`.

```pear title="character.pr"
let name = "Bosc"
print(name[0])
print(name[3])

for letter in "pear" {
  print(letter)
}
```

```output
B
c
p
e
a
r
```

> [!CAUTION]
> A position that is not in the text stops the program. Compare the position with `len` first.

Pear counts Unicode characters, not bytes. Some symbols that you see as one character contain more than one Unicode character.

## Unicode code points

A code point is the number of a Unicode character. `0x` starts a hexadecimal number.

```pear title="unicode.pr"
let fruit = try String.from_codepoint(0x1F350)
print(fruit)
print(try fruit.codepoint_at(0))
print("Hi".codepoints())
print(try String.from_codepoints([72, 105]))
```

```output
🍐
127824
[72, 105]
Hi
```

`codepoint_at` gives `DataError` for an incorrect position. To read all the numbers, call `codepoints()` once.

## Change text

A method does not change the initial text. It gives you new text.

```pear title="change.pr"
let input = "  Green Pear  "
let clean = input.trim()

print(clean)
print(clean.to_ascii_lowercase())
print(clean.to_ascii_uppercase())
print(clean.replace("Green", "Red"))
```

```output
Green Pear
green pear
GREEN PEAR
Red Pear
```

`replace` changes the first match only. The case methods change the letters A to Z only.

## Divide and repeat text

`split` and `repeated` can fail, thus you must handle the error. Here, `try` stops the program if there is an error.

```pear title="divide.pr"
let parts = try "anjou,bosc,comice".split(",")
print(parts)
print(parts[1])
print(try "-".repeated(10))
```

```output
[anjou, bosc, comice]
bosc
----------
```

## Text and bytes

A file or a network connection contains bytes. Text uses the UTF-8 code to become bytes.

```pear title="bytes.pr"
import std.data as data

let bytes = "pear".bytes()
print(bytes)
print(bytes[0])
print(len(bytes))

print(try data.text(bytes))
```

```output
70656172
112
4
pear
```

`print` shows bytes as hexadecimal numbers. `data.text` gives an error if the bytes are not correct UTF-8.

## Find a pattern

For complex searches, such as "three digits and then a letter", use the [regex module](/std/regex). The [values module](/std/values#text) has the full list of text methods.
