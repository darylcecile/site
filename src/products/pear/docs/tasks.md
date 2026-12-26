---
title: Tasks
description: Do more than one thing at the same time.
keywords: [concurrency, parallel, async, await, spawn, scope, thread, lock, cancel, race, structured concurrency]
---

A task is a function that runs at the same time as other work. Use tasks when two jobs do not need results from each other.

```pear title="tasks.pr"
fn square(n: Nat) -> Nat { n * n }

scope {
  let a = spawn square(6)
  let b = spawn square(7)

  print(await a)
  print(await b)
}

print("All the tasks are complete")
```

```output
36
49
All the tasks are complete
```

- `scope` makes a group for tasks.
- `spawn` starts a function as a task.
- `await` waits for a task and gives its result.

If you use `await` immediately after each `spawn`, the tasks do not run at the same time. Start all the tasks first.

## A task cannot escape its group

Pear waits for each task at the end of the `scope` block. This is true even if you do not use `await`. Thus no task continues in the background after its group ends.

You must have a `scope` to start a task.

```pear title="noscope.pr"
fn square(n: Nat) -> Nat { n * n }

let a = spawn square(6)
```

```error
P205  noscope.pr:3:9
let a = spawn square(6)
        ^^^^^^^^^^^^^^^
Spawn requires an active task scope.
```

You also cannot keep a task after its group ends.

## Tasks with errors

If a function can fail, use `try await`.

```pear title="failure.pr"
class Broken {
  construct(message: String) {}
}

fn job(number: Nat) -> Nat fails Broken {
  if number == 2 { return Err(Broken("Job 2 did not succeed")) }
  number * 10
}

fn run_all() -> Nat fails Broken {
  scope {
    let a = spawn job(1)
    let b = spawn job(2)
    return try await a + try await b
  }
}

match run_all() {
  Ok(total) => print(total)
  Err(problem) => print(problem.message)
}
```

```output
Job 2 did not succeed
```

When one task fails, Pear tells the other tasks in the group to stop. It waits for them, and then it gives you the first error. A task stops at its next loop cycle or its next library operation. A task that waits for the operating system can need more time.

## Give data to a task

The rules of [ownership](/ownership) also apply to tasks. They prevent two tasks from changing the same value at the same time.

| Argument | Rule until the task ends |
| --- | --- |
| A value that Pear can copy | The task reads its own copy. |
| `ref` to a value with one owner | You cannot change or move the value. |
| `mut` | Only the task can use the value. |
| `take` | The task owns the value. |

```pear title="shared.pr"
fn add(mut total: Nat, n: Nat) {
  total += n
}

var total = 0

scope {
  let a = spawn add(mut total, 1)
  let b = spawn add(mut total, 2)
}
```

```error
P204  shared.pr:9:25
  let b = spawn add(mut total, 2)
                        ^^^^^
Access to `total` overlaps an active exclusive borrow or ownership transfer.
```

To correct this, give each task its own data. Then join the results after `await`.

## Effects in a task

A task uses the same [providers](/effects) as the block that starts it.

```pear title="provider.pr"
effect Prices {
  fn cents() -> Nat
}

class Fixed {
  construct(amount: Nat) {}
  fn cents() -> Nat { amount }
}

fn total(count: Nat) -> Nat uses Prices { count * Prices.cents() }

provide Prices = Fixed(30) {
  scope {
    let small = spawn total(2)
    let large = spawn total(10)
    print(await small)
    print(await large)
  }
}
```

```output
60
300
```

## Locks and callbacks

The [concurrency module](/std/concurrency) has locks. It also has the function `thread`, which starts a function value as a task.

> [!NOTE]
> Tasks do not operate in WebAssembly at this time.
