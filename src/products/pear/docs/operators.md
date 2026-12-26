---
title: Operators
description: Calculate, compare, and join conditions.
keywords: [arithmetic, precedence, comparison, and, or, not, implies, in, modulo, remainder, power, overflow, division]
---

An operator is a symbol that uses one or two values to make a new value.

## Arithmetic

| Operator | Operation | Example | Result |
| --- | --- | --- | --- |
| `+` | Add | `7 + 2` | `9` |
| `-` | Subtract | `7 - 2` | `5` |
| `*` | Multiply | `7 * 2` | `14` |
| `/` | Divide | `7 / 2` | `3` |
| `%` | Remainder | `7 % 2` | `1` |
| `**` | Power | `7 ** 2` | `49` |

The two values must have the same number type. Whole-number division removes the fraction.

```pear title="arithmetic.pr"
print(7 / 2)
print(7.0 / 2.0)

let below: Int = -7
print(below / 2)
print(below % 2)
```

```output
3
3.5
-3
-1
```

## Calculations that stop the program

These calculations have no correct result. Pear stops the program:

- a division by 0
- a result that is too large for its type
- a `Nat` that goes below 0

```pear run exit=4 title="below.pr"
fn left(pears: Nat, eaten: Nat) -> Nat {
  pears - eaten
}

print(left(3, 5))
```

```error
arithmetic overflow, zero divisor, or invalid numeric operation
```

You cannot handle this problem as an [error](/errors). Examine the values before you calculate, or use `Int`.

## Comparison

| Operator | Meaning |
| --- | --- |
| `==` | Equal |
| `!=` | Not equal |
| `<` and `<=` | Less than; less than or equal |
| `>` and `>=` | More than; more than or equal |
| `in` | Is a member of |

```pear title="compare.pr"
print("pear" == "pear")
print([1, 2] == [1, 2])
print("apple" < "pear")
print(3 in [1, 2, 3])
print("ear" in "pear")
```

```output
true
true
true
true
true
```

You can write two comparisons as one. This is useful for a range.

```pear title="range.pr"
let grams = 180
print(100 <= grams < 200)
```

```output
true
```

## Conditions

| Operator | The result is true when |
| --- | --- |
| `not a` | `a` is false |
| `a and b` | The two sides are true |
| `a or b` | One side, or the two sides, are true |
| `a implies b` | `a` is false, or `b` is true |

```pear title="logic.pr"
let ripe = true
let count = 0

print(ripe and count > 0)
print(ripe or count > 0)
print(count > 0 implies ripe)
```

```output
false
true
true
```

You can also write `!` for `not`, `&&` for `and`, and `||` for `or`.

Pear does not calculate the right side if the left side gives the answer. Thus this program does not divide by 0.

```pear title="stop.pr"
fn many(total: Nat, boxes: Nat) -> Bool {
  boxes != 0 and total / boxes > 10
}

print(many(100, 0))
```

```output
false
```

## Sequence of operations

Pear does the operations at the top of this table first.

| Level | Operators |
| --- | --- |
| 1 | `f(x)`, `a.b`, `a[i]`, `with` |
| 2 | `try`, `await`, `spawn` |
| 3 | `**`, and a sign before a number |
| 4 | `*`, `/`, `%` |
| 5 | `+`, `-` |
| 6 | `==`, `!=`, `<`, `<=`, `>`, `>=`, `in` |
| 7 | `not` |
| 8 | `and` |
| 9 | `or` |
| 10 | `implies` |

Operators at the same level go from left to right. But `**` and `implies` go from right to left.

```pear title="sequence.pr"
print(2 + 3 * 4)
print((2 + 3) * 4)
print(2 ** 3 ** 2)
print(-2 ** 2)
```

```output
14
20
512
-4
```

If the sequence is not clear to a reader, use parentheses.
