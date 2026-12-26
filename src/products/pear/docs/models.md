---
title: Models and proofs
description: Tell Pear to examine each possible state of a process.
keywords: [model, always, proof, verification, model checking, safety, invariant, implies, violation, proved, incomplete, liveness]
---

A test examines one example. A model examines each possible example. Use a model for a rule that must always be true.

## Write a rule

This quiz has a rule: a person who completes the quiz has a score of 80 or more.

```pear check title="quiz.pr"
type Score = Int{ 0 <= self <= 100 }

state Quiz {
  start Answering
  Answering on Submit(s: Score) -> Scored(s)
  Scored(s) on Continue if s >= 80 -> Completed(s)
}

model PassMark for Quiz {
  always Completed(s) implies s >= 80
}
```

```output
__main__.PassMark: proved, 123 states
Complete finite safety search. This does not prove liveness.
```

`model` gives the rule a name and connects it to a state machine. Read `always` as "in each state, this is true". Read `implies` as "if the left side is true, the right side must be true".

Pear started at `Answering`. It tried each score from 0 to 100 and each event. It found 123 states, and the rule was true in all of them. The result is `proved`.

The proof is part of the check. `pear check`, `pear run`, and `pear compile` all do it.

## See a rule that is not true

Change the guard from 80 to 79.

```pear check exit=1 title="mistake.pr"
type Score = Int{ 0 <= self <= 100 }

state Quiz {
  start Answering
  Answering on Submit(s: Score) -> Scored(s)
  Scored(s) on Continue if s >= 79 -> Completed(s)
}

model PassMark for Quiz {
  always Completed(s) implies s >= 80
}
```

```error
__main__.PassMark: violation, 124 states
Answering → Submit(79) -> Scored(79) → Continue() -> Completed(79)
A reachable state violates an always property.
```

Pear shows you the steps to the problem: submit a score of 79, then continue. A test with the scores 42 and 86 would not find this mistake.

## The three results

| Result | Meaning | Does the program run? |
| --- | --- | --- |
| `proved` | The rule is true in each state. | Yes |
| `violation` | The rule is not true. Pear shows the steps. | No |
| `incomplete` | Pear could not examine all the states. | No |

## Give Pear a set that has an end

Pear must be able to try each value. An `Int` has too many values. Use a [refinement type](/refinements) with a lower limit and an upper limit.

```pear check exit=1 title="large.pr"
state Jar {
  start Empty
  Empty on Fill(grams: Nat) -> Full(grams)
}

model HasContents for Jar {
  always Full(grams) implies grams > 0
}
```

```error
__main__.HasContents: incomplete, 0 states
0 Empty (unreachable)
0 Full (unreachable)
No finite model domain for Nat.
```

These types are permitted for the data of an event:

- `Bool`
- `Unit`
- a refinement of `Int` or `Nat` with two limits

Write the two limits, even for a `Nat`. For example, write `Nat{ 0 <= self <= 4 }`.

## What you can write in a rule

A rule and a guard can use:

- comparisons, whole-number arithmetic, `and`, `or`, `not`, and `implies`
- `if` and `match`
- calls to functions that use only these items

A rule and a guard cannot use loops, functions that call themselves, `Float` values, collections, or [effects](/effects).

## Do not use the same function in the guard and in the rule

If the guard and the rule both use a function `passed`, a mistake in `passed` changes the two of them. The proof then stays correct, but the program is incorrect. Write the limit again in the rule, as in the examples on this page.

## A proof does not tell you that the work ends

A model tells you that nothing bad occurs. It does not tell you that something good occurs. If the guard is always false, no person can complete the quiz, but the rule is still true.

```pear check title="never.pr"
type Score = Int{ 0 <= self <= 100 }

state Quiz {
  start Answering
  Answering on Submit(s: Score) -> Scored(s)
  Scored(s) on Continue if s > 100 -> Completed(s)
}

model PassMark for Quiz {
  always Completed(s) implies s >= 80
}
```

```output
__main__.PassMark: proved, 102 states
0 Completed (unreachable)
Complete finite safety search; 0 Completed (unreachable). This does not prove liveness.
```

Look at the number of states. Here, it is 102, not 123. To see the number for each step, use `pear check --json`. The [JSON output](/json-output#proofs) shows `Completed` with the number 0.

## Change the limit

Pear examines 100,000 states at most. Use `--proof-limit` to change this number. A model with more states needs more time.

```sh
pear check quiz.pr --proof-limit 500000
```
