---
title: std.testing
description: The assert function and the @test mark.
keywords: [assert, test, AssertionError, unit test]
---

```pear signature
import std.testing.{assert, test}
```

The page [Tests](/testing) shows how to write and run tests.

## Contents

```pear signature
annotation test(description: String = "") on function
fn assert(condition: Bool, message: String = "assertion failed") fails AssertionError
```

| Name | Use |
| --- | --- |
| `@test` | Tells `pear test` to run the function |
| `assert` | Fails if the condition is `false` |
| `AssertionError` | The error of `assert`, with the field `message` |

```pear test title="maths_test.pr"
import std.testing.{assert, test}

@test
fn seven_is_odd() {
  try assert(7.is_odd())
}
```

```output
PASS maths_test.pr:3 seven_is_odd
1 passed; 0 failed
```

## Use assert outside a test

You can use `assert` in all programs. A function that uses it must declare the error or handle it.

```pear run exit=4 title="assert.pr"
import std.testing.{assert}

let weight = 0
try assert(weight > 0, "The weight must be more than 0")
```

```error
std.testing.AssertionError{message: The weight must be more than 0}
```

For the input of a user, use an error type of your own. Refer to [Errors](/errors).
