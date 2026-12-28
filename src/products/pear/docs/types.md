---
title: Values and types
description: The basic types of data in Pear, and how to convert one type to a different type.
keywords: [Nat, Int, Float, Bool, String, Text, Bytes, Unit, number, integer, conversion, cast, alias, u64, i64, Never]
---

Each value has a type. The type tells you which values are possible and what you can do with them.

| Type | Contents | Example |
| --- | --- | --- |
| `Nat` | A whole number that is 0 or more | `42` |
| `Int` | A whole number that can be less than 0 | `-7` |
| `Float` | A number with a decimal point | `1.25` |
| `Bool` | `true` or `false` | `true` |
| `String` | Text | `"pear"` |
| `Bytes` | A sequence of bytes | `"pear".bytes()` |
| `Unit` | No useful value | `()` |

`Text` is a different name for `String`. The two names have the same meaning.

For groups of values, read [Collections](/collections). To make your own type, read [Classes](/classes).

## Whole numbers

A number without a sign is a `Nat`. A `Nat` uses 64 bits. It can be from 0 to 18,446,744,073,709,551,615.

An `Int` also uses 64 bits. It can be from −9,223,372,036,854,775,808 to 9,223,372,036,854,775,807.

```pear title="whole.pr"
let pears = 12
let temperature = -4
let large = 1_000_000

print(pears)
print(temperature)
print(large)
```

```output
12
-4
1000000
```

You can put underscores between digits to make a number easy to read. The suffix `n`, as in `42n`, also makes a `Nat`.

Use `0x` for hexadecimal numbers. For example, `0xFF` is 255. See [Unicode code points](/text#unicode-code-points).

Use `Int` when the result of a subtraction can be less than 0. A `Nat` that goes below 0 stops the program.

```pear title="difference.pr"
let first: Int = 3
print(first - 10)
```

```output
-7
```

## Decimal numbers

A `Float` has a decimal point or an exponent. Computers cannot keep all decimal numbers exactly.

```pear title="decimal.pr"
print(1.25 + 0.5)
print(2.5e3)
print(0.1 + 0.2)
```

```output
1.75
2500
0.30000000000000004
```

For money, use a `Nat` that counts the smallest unit, such as cents.

## True and false

A `Bool` is `true` or `false`. A comparison gives a `Bool`.

```pear title="truth.pr"
let grams = 250
let heavy = grams > 200
print(heavy)
print(not heavy)
```

```output
true
false
```

A number or a string is not a condition. Write the full comparison, such as `count > 0`.

## Convert between types

Pear does not mix number types. You must convert the value.

```pear title="mix.pr"
let count = 3
let price = 1.5
print(count * price)
```

```error
P101  mix.pr:3:7
print(count * price)
      ^^^^^^^^^^^^^
Operator `*` is not defined for Nat and Float.
```

These methods convert values. A conversion that is not always possible gives a [result](/errors). You must handle its error.

| From | Method | Result |
| --- | --- | --- |
| `Nat` | `to_int()` | `Int`, or an error |
| `Int` | `to_nat()` | `Nat`, or an error |
| `String` | `to_int()`, `to_nat()`, `to_bool()` | The value, or an error |
| `Bool` | `to_int()`, `to_nat()` | `0` or `1` |
| `Nat`, `Int`, `Bool` | `to_string()` | `String` |

```pear title="convert.pr"
let answer = try "42".to_nat()
print(answer + 1)

match "many".to_nat() {
  Ok(n) => print(n)
  Err(_) => print("This is not a number")
}
```

```output
43
This is not a number
```

The [values module](/std/values) has the full list of methods.

## Give a type a new name

`type` gives a short name to a type. The new name and the old name are the same type.

```pear title="alias.pr"
type Cents = Nat
type Item = (String, Cents)

let item: Item = ("Anjou", 30)
print(item[1])
```

```output
30
```

To make a type with a rule, such as "from 0 to 100", use a [refinement type](/refinements).

## No value

A function that gives no result has the type `Unit`. The value of this type is `()`. You usually do not write it.

```pear title="unit.pr"
fn greet(name: String) {
  print("Hello, " + name)
}

greet("Sam")
```

```output
Hello, Sam
```

`Never` is the type of an operation that does not come back. You can see it in a message from the compiler.
