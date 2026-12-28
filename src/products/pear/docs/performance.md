---
title: Performance
description: Make a program faster, and measure the result.
keywords: [fast, slow, speed, optimize, benchmark, cache, memory, time, "-O"]
---

First make the program correct. Then measure it. Change it only if the measurement shows a problem.

## Measure the correct thing

`pear run` prepares the program each time. A compiled program does not. Thus, measure the compiled program.

```sh
pear compile report.pr -O 2 -o report
time ./report
```

`pear run --json` shows the two times: `startup_seconds` and `execution_seconds`.

Measure many times with the same input. Use the middle value.

## Do less work

- Read `cli.args()` one time. Each call makes a new list.
- Compile a [regular expression](/std/regex) before a loop, not in it.
- Use `for n in data.range(a, b)` to count without a list. `let numbers = data.range(a, b)` makes a list.
- Use [a builder](/std/builder) to join many parts of a string.
- Read a large file in parts with [std.stream](/std/stream).
- Use `take` if the caller does not need the value again.
- Do not use `with` to read one field. It copies the object.
- Convert text to bytes one time.

## Reduce the work in a window

Measure `ui.draw` separately from the wait for input. See [Frame timing and performance](/ui/performance) for a complete loop.

| Work | Tool |
| --- | --- |
| Build only the rows near the visible area | `LazyColumn` |
| Reuse widgets when the inputs stay equal | `cached view` |
| Compare versions instead of large values | `ui.signal` |

## Use tasks for work that waits

A [task](/tasks) helps when two operations can occur at the same time. If you start one task and wait for it immediately, the program is not faster.

A task also uses time to start. Do not make a task for each item in a long list.

For groups of byte sequences, compare a loop with a [worker pool](/std/concurrency#worker-pools).

## Make the check faster

- Use `pear check` while you write. It does not build the program.
- Keep the `.pear-cache` directory. Pear uses it to skip work that it did before.
- Do not put the `.pear-cache` directory in Git.
- Give a [model](/models) small sets of values. Each value increases the number of states.
