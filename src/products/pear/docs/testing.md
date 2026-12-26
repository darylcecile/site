---
title: Tests
description: Write a test in a Pear file and run it with pear test.
keywords: [test, assert, unit test, "@test", AssertionError, pear test, TDD]
---

A test is a function that examines your program. Put `@test` before it. Use `assert` to give a condition that must be true.

```pear test title="score_test.pr"
import std.testing.{assert, test}

fn passed(score: Nat) -> Bool {
  score >= 80
}

@test("A score of 80 passes")
fn lowest_pass() {
  try assert(passed(80))
}

@test("A score of 79 does not pass")
fn highest_failure() {
  try assert(not passed(79))
}
```

```output
PASS score_test.pr:7 A score of 80 passes
PASS score_test.pr:12 A score of 79 does not pass
2 passed; 0 failed
```

Run the tests with this command:

```sh
pear test score_test.pr
```

If you do not give a file name, Pear runs the tests in all the `.pr` files of the directory. It does not look in the directories below.

## Rules for a test

- A test has no parameters and no result.
- The description after `@test` is optional. Without it, Pear shows the name of the function.
- Write `try` before `assert`. If you do not, Pear gives the diagnostic [P302](/diagnostics#p302).

## See a test fail

The second argument of `assert` is a message for the person who reads the result.

```pear test exit=4 title="broken_test.pr"
import std.testing.{assert, test}

fn passed(score: Nat) -> Bool {
  score > 80
}

@test("A score of 80 passes")
fn lowest_pass() {
  try assert(passed(80), "80 is the lowest score that passes")
}
```

```error
FAIL broken_test.pr:7 A score of 80 passes
0 passed; 1 failed
std.testing.AssertionError{message: 80 is the lowest score that passes}
```

When one test fails, Pear continues with the other tests. The exit code is 4 if a test fails. It is 0 if all the tests pass.

## Test an error

Use `match` to make sure that a function fails.

```pear test title="error_test.pr"
import std.testing.{assert, test}

@test("Text is not a number")
fn text_fails() {
  match "pear".to_nat() {
    Ok(_) => try assert(false, "This must fail")
    Err(_) => {}
  }
}
```

```output
PASS error_test.pr:3 Text is not a number
1 passed; 0 failed
```

## Test a function that uses files

Supply a provider in the test. Then the function does not use real files.

```pear test title="files_test.pr"
import std.testing.{assert, test}

effect Clock {
  fn hour() -> Nat
}

class Fixed {
  construct(value: Nat) {}
  fn hour() -> Nat { value }
}

fn is_open() -> Bool uses Clock {
  9 <= Clock.hour() < 17
}

@test("The shop is closed at 20:00")
fn closed_at_night() {
  provide Clock = Fixed(20) {
    try assert(not is_open())
  }
}
```

```output
PASS files_test.pr:16 The shop is closed at 20:00
1 passed; 0 failed
```

For the `Files` effect, you can use a [recording](/replay).

## What Pear runs

Each test starts with new data. Pear runs the declarations of the file, but not its other statements. A test can change real files, and Pear does not change them back.

`pear run` does not run the tests.

> [!NOTE]
> A test examines one example. If a rule must be true for all examples, use a [model](/models).
