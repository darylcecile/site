---
title: Pear in 10 steps
description: A fast look at the full language, for persons who know a different language.
keywords: [quick start, overview, cheat sheet, tutorial, learn]
---

Each step shows one idea and a link to its full page.

## 1. Values and names

`let` makes a name that does not change. `var` makes a name that can change. Pear finds the type from the value.

```pear title="values.pr"
let fruit = "pear"
var count = 3
count += 1

print(fruit)
print(count)
```

```output
pear
4
```

Read more: [Variables](/variables) and [Values and types](/types).

## 2. Functions

A function gives the type of each parameter and of its result. The last expression is the result. You can use the name of a parameter in a call.

```pear title="functions.pr"
fn price(count: Nat, each: Nat = 30) -> Nat {
  count * each
}

print(price(4))
print(price(each: 25, count: 2))
```

```output
120
50
```

Read more: [Functions](/functions).

## 3. Decisions and loops

`if` and `match` can give a value. `for` does an action for each item.

```pear title="sizes.pr"
fn size(grams: Nat) -> String {
  match grams {
    0 => "no pear"
    n if n < 150 => "small"
    _ => "large"
  }
}

for grams in [0, 120, 250] {
  print(size(grams))
}
```

```output
no pear
small
large
```

Read more: [Conditions](/conditions) and [Loops](/loops).

## 4. Collections

Pear has lists, maps, sets, and tuples.

```pear title="collections.pr"
let weights = [120, 250, 180]
let prices = {"Anjou": 30, "Bosc": 35}

print(weights[0])
print(prices["Bosc"])
print(len(weights))
```

```output
120
35
3
```

Read more: [Collections](/collections).

## 5. Classes

A class holds data and methods. The parameters of `construct` are also the fields.

```pear title="classes.pr"
class Pear {
  construct(name: String, grams: Nat) {}

  fn heavy() -> Bool { grams > 200 }
}

let pear = Pear("Anjou", 250)
print(pear.name)
print(pear.heavy())
```

```output
Anjou
true
```

Read more: [Classes](/classes).

## 6. Ownership

A function reads its arguments. Use `mut` when a function changes an argument. Use `take` when a function keeps an argument.

```pear title="ownership.pr"
import std.data as data

fn add(mut basket: List[String], fruit: String) {
  basket = data.sort([basket[0], fruit])
}

var basket = ["Bosc"]
add(mut basket, "Anjou")
print(basket)
```

```output
[Anjou, Bosc]
```

Read more: [Ownership](/ownership).

## 7. Errors

`fails` declares an error. `match` handles the error. `try` sends the error to the caller.

```pear title="errors.pr"
class Empty {
  construct(message: String) {}
}

fn first(items: List[String]) -> String fails Empty {
  if len(items) == 0 { return Err(Empty("The list is empty")) }
  items[0] + ""
}

let none: List[String] = []
match first(none) {
  Ok(item) => print(item)
  Err(problem) => print(problem.message)
}
```

```output
The list is empty
```

Read more: [Errors](/errors).

## 8. Effects

`uses` tells you that a function needs something from outside. `provide` gives it. In a test, you can give a different one.

```pear title="effects.pr"
effect Clock {
  fn hour() -> Nat
}

class Fixed {
  construct(value: Nat) {}
  fn hour() -> Nat { value }
}

fn greeting() -> String uses Clock {
  return if Clock.hour() < 12 { "Good morning" } else { "Good afternoon" }
}

provide Clock = Fixed(9) {
  print(greeting())
}
```

```output
Good morning
```

Read more: [Effects](/effects).

## 9. Tasks

`spawn` starts a task. `await` gets its result. The `scope` block does not end before all its tasks end.

```pear title="tasks.pr"
fn square(n: Nat) -> Nat { n * n }

scope {
  let a = spawn square(6)
  let b = spawn square(7)
  print(await a + await b)
}
```

```output
85
```

Read more: [Tasks](/tasks).

## 10. Rules and proofs

A type can contain a rule. A state machine declares the permitted steps. A model tells Pear to examine each state.

```pear check title="ticket.pr"
type Seats = Nat{ 0 <= self <= 4 }

state Booking {
  start Open
  Open on Reserve(seats: Seats) -> Reserved(seats)
  Reserved(seats) on Pay if seats > 0 -> Paid(seats)
}

model NoEmptyTicket for Booking {
  always Paid(seats) implies seats > 0
}
```

```output
__main__.NoEmptyTicket: proved, 10 states
Complete finite safety search. This does not prove liveness.
```

Read more: [Refinement types](/refinements), [State machines](/state-machines), and [Models and proofs](/models).
