---
title: Refinement types
description: Put a rule in a type, such as "a number from 0 to 100".
keywords: [refinement, constraint, validation, range, check, self, dependent type, RefinementError]
---

An `Int` can be any whole number. But a score is always from 0 to 100. A refinement type puts this rule in the type.

```pear title="score.pr"
type Score = Int{ 0 <= self <= 100 }

fn passed(score: Score) -> Bool {
  score >= 80
}

print(passed(86))
```

```output
true
```

The rule is between braces. `self` is the value. All the functions that use a `Score` can depend on the rule. They do not have to examine the number again.

## Pear finds an incorrect value

If you write an incorrect value, the program does not compile.

```pear title="incorrect.pr"
type Score = Int{ 0 <= self <= 100 }

fn passed(score: Score) -> Bool {
  score >= 80
}

print(passed(104))
```

```error
P104  incorrect.pr:7:14
print(passed(104))
             ^^^
Expected __main__.Score. Found Nat.
Rule: incorrect.pr:1.
Replace with:
match Score.check(104) { Ok(value) => value, Err(reason) => { /* handle refinement failure */ } }
```

> [!CAUTION]
> Always give the rule a name with `type`. Pear 0.1.0 does not examine a rule that you write directly in a signature, such as `score: Int{ 0 <= self <= 100 }`.

## Examine a value from outside

Pear does not know a value that comes from a file or a user. Use `check` to examine it. The result is `Ok` with a `Score`, or `Err`.

```pear title="check.pr"
type Score = Int{ 0 <= self <= 100 }

fn show(score: Score) {
  print(score)
}

for input in [86, 104] {
  let number: Int = try input.to_int()

  match Score.check(number) {
    Ok(score) => show(score)
    Err(_) => print("This is not a score")
  }
}
```

```output
86
This is not a score
```

If you do not examine the value, Pear tells you.

```pear title="forgot.pr"
type Score = Int{ 0 <= self <= 100 }

fn passed(score: Score) -> Bool { score >= 80 }

fn test(number: Int) -> Bool {
  passed(number)
}
```

```error
P104  forgot.pr:6:10
  passed(number)
         ^^^^^^
Expected __main__.Score. Found Int.
Rule: forgot.pr:1.
Replace with:
match Score.check(number) { Ok(value) => value, Err(reason) => { /* handle refinement failure */ } }
```

## Change a value and keep the rule

Examine the new value, not only the quantity that you add.

```pear title="bonus.pr"
import std.data.{RefinementError}

type Score = Int{ 0 <= self <= 100 }

fn bonus(mut score: Score, points: Int) fails RefinementError {
  score = try Score.check(score + points)
}

var score: Score = 95

match bonus(mut score, 10) {
  Ok(_) => print("Added")
  Err(_) => print("The score is too high")
}

print(score)
```

```output
The score is too high
95
```

`check` fails before the assignment. Thus `score` keeps its initial value.

## Rules for other types

A rule can use each type that has the necessary operators.

```pear title="rules.pr"
type Name = String{ len(self) > 0 }
type Price = Nat{ self > 0 and self < 10_000 }
type Even = Nat{ self % 2 == 0 }

let price: Price = 30
let count: Even = 4
print(price + count)

match Name.check("") {
  Ok(name) => print(name)
  Err(_) => print("Write a name")
}
```

```output
34
Write a name
```

Pear can calculate a rule for a number that you write in the program. For text, use `check`.

## Use a score as a number

A `Score` is also an `Int`. You can give it to a function that has an `Int` parameter. But you cannot do this when the parameter is `mut`. The function could write an incorrect score.

```pear title="number.pr"
type Score = Int{ 0 <= self <= 100 }

fn double(n: Int) -> Int { n * 2 }

let score: Score = 40
print(double(score))
print((score + 0).to_string() + " points")
```

```output
80
40 points
```

The methods of `Int`, such as `to_string`, are not available on a `Score`. A calculation such as `score + 0` gives an `Int`, which has these methods.
