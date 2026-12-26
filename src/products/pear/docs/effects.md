---
title: Effects
description: Show what a function needs from outside, and supply it from the caller.
keywords: [effect, uses, provide, provider, dependency injection, interface, mock, side effect, IO, trait]
---

Some functions need something from outside the program, such as a file, a clock, or a price list. In Pear, this is an effect. The type of the function shows its effects.

Effects help you in two ways:

- You can read the first line of a function and know what it uses.
- You can give the function a different source in a test.

## Declare and use an effect

1. Declare the operations with `effect`.
2. Write `uses` and the effect name on a function that needs the operations.
3. Make a class that does the operations. This class is a provider.
4. Supply the provider with `provide`.

```pear title="price.pr"
effect Prices {
  fn cents(fruit: String) -> Nat
}

fn total(count: Nat) -> Nat uses Prices {
  count * Prices.cents("pear")
}

class Fixed {
  construct(amount: Nat) {}
  fn cents(fruit: String) -> Nat { amount }
}

provide Prices = Fixed(30) {
  print(total(4))
}
```

```output
120
```

`total` does not know where the price comes from. The caller makes that decision.

## Change the provider

The same function gives a different result with a different provider.

```pear title="providers.pr"
effect Prices {
  fn cents(fruit: String) -> Nat
}

fn total(count: Nat) -> Nat uses Prices {
  count * Prices.cents("pear")
}

class Fixed {
  construct(amount: Nat) {}
  fn cents(fruit: String) -> Nat { amount }
}

class PriceList {
  construct(prices: Map[String, Nat]) {}
  fn cents(fruit: String) -> Nat { prices[fruit] }
}

provide Prices = Fixed(1) {
  print(total(4))
}

provide Prices = PriceList({"pear": 35, "plum": 20}) {
  print(total(4))
}
```

```output
4
140
```

A provider operates in its block and in all the functions that the block calls. After the block, the earlier provider is active again.

## Supply each effect

Pear gives you a diagnostic if there is no provider.

```pear title="missing.pr"
effect Prices {
  fn cents(fruit: String) -> Nat
}

fn total(count: Nat) -> Nat uses Prices {
  count * Prices.cents("pear")
}

print(total(4))
```

```error
P301  missing.pr:9:7
print(total(4))
      ^^^^^^^^
Root call requires a provider for effect `__main__.Prices`.
```

## Include all the operations

A provider must have each operation of the effect. The parameters and the result must have the same types.

```pear title="incomplete.pr"
effect Prices {
  fn cents(fruit: String) -> Nat
}

class Empty {}

provide Prices = Empty() {
  print("Open")
}
```

```error
P300  incomplete.pr:7:18
provide Prices = Empty() {
                 ^^^^^^^
Provider __main__.Empty is missing operation `cents`.
```

## Effects with errors

An operation can fail. Write `fails` in the effect.

```pear title="fails.pr"
class NotSold {
  construct(message: String) {}
}

effect Prices {
  fn cents(fruit: String) -> Nat fails NotSold
}

class PearsOnly {
  fn cents(fruit: String) -> Nat fails NotSold {
    if fruit != "pear" { return Err(NotSold("We sell only pears")) }
    30
  }
}

fn total(fruit: String, count: Nat) -> Nat uses Prices fails NotSold {
  let each = try Prices.cents(fruit)
  each * count
}

provide Prices = PearsOnly() {
  match total("fig", 2) {
    Ok(cents) => print(cents)
    Err(problem) => print(problem.message)
  }
}
```

```output
We sell only pears
```

## When you must write `uses`

Pear finds the effects of a private function for you. An [exported](/modules) function must declare them. Write a comma between two effects, as in `uses Files, Prices`.

## The Files effect

The standard library has one effect: [`Files`](/std/files). It reads and writes files. Pear has a default provider for it, thus you can use it immediately.

```pear title="notes.pr"
import std.files.{Files, FileError}

fn save(text: String) uses Files fails FileError {
  try Files.write("notes.txt", text)
}

try save("Buy pears")
print(try Files.read("notes.txt"))
```

```output
Buy pears
```

In a test, you can supply [recorded results](/replay) as an alternative to real files.
