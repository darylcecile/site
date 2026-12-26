---
title: State machines
description: Declare the steps of a process, and permit only the correct sequence.
keywords: [state, start, on, transition, event, guard, workflow, typestate, stage, FSM]
---

Many processes have steps. You must answer a quiz before you get a score. You must pay before you get a ticket. A state machine declares the steps and the events that move between them.

```text
Answering ── Submit ──▶ Scored ── Continue ──▶ Completed
                                 (if passed)
```

This is the same process in Pear.

```pear title="quiz.pr"
type Score = Int{ 0 <= self <= 100 }

state Quiz {
  start Answering
  Answering on Submit(s: Score) -> Scored(s)
  Scored(s) on Continue if s >= 80 -> Completed(s)
}

let quiz = Quiz()
let scored = Submit(take quiz, 86)

match Continue(take scored) {
  Ok(completed) => print("You can continue")
  Err(same) => print("Try again")
}
```

```output
You can continue
```

## Read the rules

`start Answering` is the first step. Each other line is a rule. Read it from left to right.

| Part | Example | Meaning |
| --- | --- | --- |
| Step now | `Scored(s)` | The process is in this step. It holds the value `s`. |
| Event | `on Continue` | This event occurs. |
| Guard | `if s >= 80` | The condition must be true. You do not have to write a guard. |
| Next step | `-> Completed(s)` | The process goes to this step. |

## Use a state machine

1. Call the name of the machine to start. `Quiz()` gives you the first step.
2. Call the event as a function. Give it the step with `take`. Then give it the data for the event.
3. Use the result as the new step.

An event uses the old step. You cannot use it again. Thus a process is always in one step only.

An event without a guard gives the new step directly. An event with a guard gives a result:

- `Ok` contains the new step.
- `Err` contains the old step, because the guard was false.

```pear title="again.pr"
type Score = Int{ 0 <= self <= 100 }

state Quiz {
  start Answering
  Answering on Submit(s: Score) -> Scored(s)
  Scored(s) on Continue if s >= 80 -> Completed(s)
}

let scored = Submit(take Quiz(), 42)

match Continue(take scored) {
  Ok(completed) => print("You can continue")
  Err(same) => print(same)
}
```

```output
__main__.Quiz{__stage: Scored, __payload: (42)}
```

## Pear stops an incorrect sequence

You cannot continue before you submit a score. This is not an error during the program. The program does not compile.

```pear title="incorrect.pr"
type Score = Int{ 0 <= self <= 100 }

state Quiz {
  start Answering
  Answering on Submit(s: Score) -> Scored(s)
  Scored(s) on Continue if s >= 80 -> Completed(s)
}

let quiz = Quiz()
Continue(take quiz)
```

```error
P401  incorrect.pr:10:15
Continue(take quiz)
              ^^^^
Event `__main__.Quiz.Continue` is not available from __main__.Quiz.Answering.
P101  incorrect.pr:10:15
Continue(take quiz)
              ^^^^
Expected __main__.Quiz.Scored. Found __main__.Quiz.Answering.
```

## Use a step as a type

A function can accept only one step. Write the machine name, a point, and the step name.

```pear title="certificate.pr"
state Order {
  start Open
  Open on Pay(cents: Nat) -> Paid(cents)
}

fn receipt(order: Order.Paid) {
  print("Thank you")
}

let order = Pay(take Order(), 120)
receipt(order)
```

```output
Thank you
```

You cannot give `receipt` an order that is not paid.

## A machine with a circle

A process can go back to an earlier step.

```pear title="door.pr"
state Door {
  start Closed
  Closed on Open -> Opened
  Opened on Close -> Closed
}

let opened = Open(take Door())
let closed = Close(take opened)
print(closed)
```

```output
__main__.Door{__stage: Closed, __payload: ()}
```

## Next step

A state machine permits only the correct sequence. A [model](/models) examines all the sequences and tells you if a rule is always true.
