---
title: Conditions
description: Select what to do with if and match.
keywords: [if, else, match, pattern, guard, switch, case, branch, exhaustive, wildcard]
---

## Do something only if a condition is true

`if` examines a condition. If the condition is true, Pear runs the first block. If not, Pear runs the `else` block.

```pear title="stock.pr"
let count = 4

if count == 0 {
  print("No pears")
} else if count < 10 {
  print("Some pears")
} else {
  print("Many pears")
}
```

```output
Some pears
```

You do not have to write `else`. The condition must be a `Bool`. You do not need parentheses around it.

## Select a value with `if`

`if` can also give a value. In this case, you must write `else`. The two blocks must give the same type.

```pear title="unit.pr"
let count = 1
let word = if count == 1 { "pear" } else { "pears" }

print(count.to_string() + " " + word)
```

```output
1 pear
```

In a function that ends with `if`, write `return` before the `if`.

```pear title="label.pr"
fn label(grams: Nat) -> String {
  return if grams > 200 { "large" } else { "small" }
}

print(label(250))
```

```output
large
```

## Select from many alternatives with `match`

`match` compares a value with a list of patterns. Pear uses the first pattern that agrees.

```pear title="fruit.pr"
fn colour(fruit: String) -> String {
  match fruit {
    "pear" => "green"
    "plum" => "purple"
    _ => "unknown"
  }
}

print(colour("pear"))
print(colour("fig"))
```

```output
green
unknown
```

The pattern `_` agrees with each value. Put it last.

If one alternative has more than one step, use a block after `=>`.

## Give a name to a value

A name in a pattern agrees with each value. You can use the name after `=>`. Add `if` to make the pattern more exact.

```pear title="grade.pr"
fn grade(score: Nat) -> String {
  match score {
    100 => "perfect"
    n if n >= 80 => "passed with " + n.to_string()
    _ => "try again"
  }
}

print(grade(100))
print(grade(86))
print(grade(40))
```

```output
perfect
passed with 86
try again
```

## Match more than one value

Use a tuple to examine two values at the same time.

```pear title="pair.pr"
fn advice(ripe: Bool, count: Nat) -> String {
  match (ripe, count) {
    (_, 0) => "Buy some pears"
    (true, _) => "Eat a pear"
    _ => "Wait"
  }
}

print(advice(true, 0))
print(advice(true, 3))
print(advice(false, 3))
```

```output
Buy some pears
Eat a pear
Wait
```

## Match a result

A function that can fail gives `Ok` with a value or `Err` with an error. `match` is the usual procedure to handle the two.

```pear title="result.pr"
match "84".to_nat() {
  Ok(n) => print(n + 1)
  Err(_) => print("This is not a number")
}
```

```output
85
```

Read [Errors](/errors) for more examples.

## Include all the alternatives

A `match` must have a pattern for each possible value. If it does not, Pear gives you a diagnostic.

```pear title="missing.pr"
let ripe = true

match ripe {
  true => print("Eat it")
}
```

```error
P103  missing.pr:3:7
match ripe {
      ^^^^
Match is not exhaustive; missing false.
```
