---
title: Errors
description: Tell the caller that a function did not succeed, and handle the problem.
keywords: [fails, try, Result, Ok, Err, exception, throw, catch, panic, error handling, fault]
---

Some operations do not always succeed. A file can be absent. Text can contain letters when you must have a number. In Pear, an error is a value, and the type of the function shows it.

## Declare an error

1. Make a class for the error.
2. Write `fails` and the class name after the result type.
3. Return `Err` with an error object when there is a problem.

```pear title="share.pr"
class NoFriends {
  construct(message: String) {}
}

fn share(pears: Nat, friends: Nat) -> Nat fails NoFriends {
  if friends == 0 { return Err(NoFriends("There are no friends")) }
  pears / friends
}

print(share(12, 4))
print(share(12, 0))
```

```output
Ok(3)
Err(__main__.NoFriends{message: There are no friends})
```

A call to this function gives a `Result[Nat, NoFriends]`. The result is `Ok` with a value, or `Err` with an error. You do not have to write `Ok` in the function.

## Handle an error with `match`

Use `match` when you know what to do about the problem.

```pear title="handle.pr"
class NoFriends {
  construct(message: String) {}
}

fn share(pears: Nat, friends: Nat) -> Nat fails NoFriends {
  if friends == 0 { return Err(NoFriends("There are no friends")) }
  pears / friends
}

match share(12, 0) {
  Ok(count) => print(count)
  Err(problem) => print(problem.message)
}
```

```output
There are no friends
```

## Send an error to the caller with `try`

`try` gets the value from an `Ok`. If the result is an `Err`, the function stops and gives the error to its caller.

```pear title="send.pr"
class NoFriends {
  construct(message: String) {}
}

fn share(pears: Nat, friends: Nat) -> Nat fails NoFriends {
  if friends == 0 { return Err(NoFriends("There are no friends")) }
  pears / friends
}

fn describe(pears: Nat, friends: Nat) -> String fails NoFriends {
  let count = try share(pears, friends)
  "Each friend gets " + count.to_string()
}

print(try describe(12, 4))
```

```output
Each friend gets 3
```

`describe` uses `try`, thus it also has `fails`.

## `try` outside a function

Outside a function there is no caller. If there is an error, `try` stops the program and shows the error.

```pear run exit=4 title="stop.pr"
let count = try "many".to_nat()
print(count)
```

```error
std.data.DataError{message: expected decimal digits without whitespace}
```

## You must handle the error to use the value

The result of `share` is not a number. It is a `Result`. Pear does not permit a calculation with it.

```pear title="forget.pr"
class NoFriends {
  construct(message: String) {}
}

fn share(pears: Nat, friends: Nat) -> Nat fails NoFriends {
  if friends == 0 { return Err(NoFriends("There are no friends")) }
  pears / friends
}

print(share(12, 4) + 1)
```

```error
P101  forget.pr:10:7
print(share(12, 4) + 1)
      ^^^^^^^^^^^^^^^^
Operator `+` is not defined for Result[Nat, __main__.NoFriends] and Nat.
```

Write `try share(12, 4) + 1` to correct this.

> [!CAUTION]
> Pear does not give a diagnostic if you call a function and ignore its full result. The error then has no effect. Always write `try` or `match` when a function can fail, even if you do not use its value.

## More than one error

Write a comma between the errors. A private function can omit `fails`. Pear then finds the errors for you. A function that you [export](/modules) must declare all of them.

```pear title="two.pr"
class Empty { construct(message: String) {} }
class Spoiled { construct(message: String) {} }

fn eat(count: Nat, days: Nat) -> String fails Empty, Spoiled {
  if count == 0 { return Err(Empty("No pears")) }
  if days > 14 { return Err(Spoiled("The pears are too old")) }
  "Good"
}

match eat(2, 20) {
  Ok(text) => print(text)
  Err(problem) => print(problem)
}
```

```output
__main__.Spoiled{message: The pears are too old}
```

## Errors and faults

An error is a problem that you expect. A fault is a mistake in the program. A fault stops the program immediately. `match` and `try` cannot handle it.

| Problem | Type |
| --- | --- |
| A file is absent | Error |
| Text is not a number | Error |
| A division by 0 | Fault |
| A position that is not in the list | Fault |
| A key that is not in the map, with `map[key]` | Fault |
| A `Nat` that goes below 0 | Fault |

Prevent a fault with a condition, as `share` does before it divides.
