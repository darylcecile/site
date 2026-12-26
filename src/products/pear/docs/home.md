---
title: Pear
description: Pear is a small programming language. The compiler checks your rules before your program runs.
---

## Start small

A Pear program can be one line. You do not need a project file or a main function. Add functions when you need them.

```pear title="fruit.pr"
fn total(count: Nat, price: Nat) -> Nat {
  count * price
}

print("Fresh pears")
print(total(count: 4, price: 30))
```

```output
Fresh pears
120
```

## Own your data

Each value has one owner. When you give a value away, you cannot use it again. The compiler finds the mistake.

```pear title="basket.pr"
fn sell(take basket: List[String]) -> Nat {
  len(basket)
}

let basket = ["Anjou", "Bosc"]
print(sell(take basket))
print(len(basket))
```

```error
P201  basket.pr:7:11
print(len(basket))
          ^^^^^^
`basket` may already have been taken.
P201  basket.pr:7:11
print(len(basket))
          ^^^^^^
`basket` may already have been taken.
```

## Handle errors

A function tells you how it can fail. You must handle the error before you can use the result.

```pear title="weight.pr"
class TooHeavy {
  construct(grams: Nat) {}
}

fn weigh(grams: Nat) -> Nat fails TooHeavy {
  if grams > 500 { return Err(TooHeavy(grams)) }
  grams
}

match weigh(620) {
  Ok(grams) => print(grams)
  Err(problem) => print("Too heavy: " + problem.grams.to_string() + " g")
}
```

```output
Too heavy: 620 g
```

## Set limits

A type can include a rule. Here, a score is always between 0 and 100. An incorrect score does not compile.

```pear title="score.pr"
type Score = Int{ 0 <= self <= 100 }

fn show(score: Score) {
  print(score)
}

show(86)
show(120)
```

```error
P104  score.pr:8:6
show(120)
     ^^^
Expected __main__.Score. Found Nat.
Rule: score.pr:1.
Replace with:
match Score.check(120) { Ok(value) => value, Err(reason) => { /* handle refinement failure */ } }
```

## Prove it

A model describes a rule for a process. Pear examines each possible state and shows you the steps that break the rule.

```pear check exit=1 title="quiz.pr"
type Score = Int{ 0 <= self <= 100 }

state Quiz {
  start Answering
  Answering on Submit(s: Score) -> Scored(s)
  Scored(s) on Finish if s >= 79 -> Passed(s)
}

model PassMark for Quiz {
  always Passed(s) implies s >= 80
}
```

```error
__main__.PassMark: violation, 124 states
Answering → Submit(79) -> Scored(79) → Finish() -> Passed(79)
A reachable state violates an always property.
```
