---
title: std.maths
description: Calculate roots, powers, angles, and round numbers.
keywords: [math, sqrt, pow, sin, cos, round, floor, ceil, abs, min, max, MathError, rounding]
---

```pear signature
import std.maths as maths
```

The name of the module is `maths`, with an `s`.

## Functions for all numbers

```pear signature
fn abs[T](value: T) -> T
fn min[T](left: T, right: T) -> T
fn max[T](left: T, right: T) -> T
```

`abs` removes the minus sign. `min` and `max` also operate on text.

## Functions for decimal numbers

```pear signature
fn sqrt(value: Float) -> Float fails MathError
fn pow(base: Float, exponent: Float) -> Float fails MathError
fn floor(value: Float) -> Float fails MathError
fn ceil(value: Float) -> Float fails MathError
fn round(value: Float) -> Float fails MathError
fn sin(value: Float) -> Float fails MathError
fn cos(value: Float) -> Float fails MathError
```

```pear title="maths.pr"
import std.maths as maths

print(maths.abs(-12))
print(try maths.sqrt(9.0))
print(try maths.pow(2.0, 10.0))
```

```output
12
3
1024
```

## Round a number

| Function | 2.5 | -2.5 |
| --- | --- | --- |
| `floor` | 2 | -3 |
| `ceil` | 3 | -2 |
| `round` | 3 | -3 |

```pear title="round.pr"
import std.maths as maths

print(try maths.floor(-2.5))
print(try maths.ceil(-2.5))
print(try maths.round(-2.5))
```

```output
-3
-2
-3
```

`round` gives the nearest full number. If the number is in the middle, it goes away from zero.

## Angles

`sin` and `cos` use radians. To convert degrees, multiply by 3.141592653589793 and divide by 180.

## Errors

A calculation without a real answer is an error.

```pear title="root.pr"
import std.maths as maths

match maths.sqrt(-1.0) {
  Ok(root) => print(root)
  Err(problem) => print(problem.message)
}
```

```output
numeric domain or range error
```
