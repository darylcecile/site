---
title: Functions
description: Put instructions together and give them a name.
keywords: [fn, parameter, argument, return, default, named argument, lambda, closure, callback, recursion, higher-order]
---

A function is a set of instructions with a name. Use `fn` to declare it. Write its name and parentheses to call it.

```pear title="greet.pr"
fn greet(name: String) {
  print("Hello, " + name)
}

greet("Ana")
greet("Sam")
```

```output
Hello, Ana
Hello, Sam
```

You must write the type of each parameter.

## Give a result

Write the type of the result after `->`. The last expression in the function is the result.

```pear title="area.pr"
fn area(width: Nat, height: Nat) -> Nat {
  width * height
}

print(area(3, 4))
```

```output
12
```

`return` gives the result immediately. The function does not do the instructions that follow.

```pear title="early.pr"
fn describe(count: Nat) -> String {
  if count == 0 { return "none" }
  if count == 1 { return "one" }
  "many"
}

print(describe(0))
print(describe(7))
```

```output
none
many
```

If there is no `->`, the function gives no useful result. Its result type is `Unit`.

## Use parameter names in a call

A call with names is easy to read. You can also put the names in a different sequence.

```pear title="names.pr"
fn price(count: Nat, cents: Nat) -> Nat {
  count * cents
}

print(price(4, 30))
print(price(cents: 30, count: 4))
```

```output
120
120
```

## Give a parameter a default value

If the caller does not give the argument, Pear uses the default value. Put these parameters last.

```pear title="defaults.pr"
fn price(count: Nat, cents: Nat = 30) -> Nat {
  count * cents
}

print(price(4))
print(price(4, 25))
```

```output
120
100
```

## Call a function from itself

A function can call itself. This is useful for a problem that contains a smaller version of the same problem.

```pear title="countdown.pr"
fn countdown(n: Nat) {
  if n == 0 {
    print("Go")
  } else {
    print(n)
    countdown(n - 1)
  }
}

countdown(3)
```

```output
3
2
1
Go
```

You can call a function before you declare it in the file.

## Functions as values

A function is also a value. You can give it to a different function. The type `fn(Nat) -> Nat` is a function that uses a `Nat` and gives a `Nat`.

```pear title="value.pr"
fn double(n: Nat) -> Nat { n * 2 }

fn twice(n: Nat, change: fn(Nat) -> Nat) -> Nat {
  change(change(n))
}

print(twice(5, double))
```

```output
20
```

`double` without parentheses is the function. `double(5)` calls the function.

If the functions are in a list, put parentheses around the item that you get.

```pear title="list.pr"
fn double(n: Nat) -> Nat { n * 2 }
fn square(n: Nat) -> Nat { n * n }

let actions = [double, square]
print((actions[1])(5))
```

```output
25
```

## Functions without a name

A lambda is a function without a name. Use it for a small operation. A lambda can use the names around it.

```pear title="lambda.pr"
fn apply(n: Nat, change: fn(Nat) -> Nat) -> Nat { change(n) }

fn with_tax(cents: Nat, tax: Nat) -> Nat {
  apply(cents, fn(n: Nat) -> Nat { n + tax })
}

print(with_tax(100, 20))
```

```output
120
```

You can give a lambda a name with `let`. Use this when you need a function inside a different function. Pear does not permit `fn name()` there.

```pear title="local.pr"
fn total(prices: List[Nat]) -> Nat {
  let half = fn(n: Nat) -> Nat { n / 2 }
  half(prices[0]) + half(prices[1])
}

print(total([100, 60]))
```

```output
80
```

> [!CAUTION]
> Do not return a lambda that borrows a list, a map, or an object from the function. The borrowed value does not exist after the function ends. Pear gives you the diagnostic [P203](/diagnostics#p203).

## More about parameters

A parameter also tells you what the function can do with the value. Read [Ownership](/ownership) for `ref`, `mut`, and `take`.

A function can also declare its errors with `fails`, and its effects with `uses`. Read [Errors](/errors) and [Effects](/effects).
