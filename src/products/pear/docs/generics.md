---
title: Generics
description: Write one function or class that operates with many types.
keywords: [type parameter, template, polymorphism, T, generic class, alias]
---

Some functions do not depend on the type of the data. Write a type parameter in square brackets, such as `[T]`. The caller supplies the type.

```pear title="last.pr"
fn count[T](items: List[T]) -> Nat {
  len(items)
}

print(count(["Anjou", "Bosc"]))
print(count([10, 20, 30]))
```

```output
2
3
```

`T` is a name for "a type that I do not know now". In the first call, `T` is `String`. In the second call, `T` is `Nat`. Pear finds the type from the arguments.

`T` has one meaning in each call. Here, the two arguments must have the same type.

```pear title="same.pr"
fn choose[T](first: Bool, take a: T, take b: T) -> T {
  if first { return a }
  b
}

print(choose(true, take "pear", take "plum"))
print(choose(true, take "pear", take 3))
```

```error
P101  same.pr:7:38
print(choose(true, take "pear", take 3))
                                     ^
Expected String. Found Nat.
```

The word `take` gives the value to the function. Read [Ownership](/ownership#give-a-value-with-take).

## Generic classes

A class can also have a type parameter. This box can hold one value of each type.

```pear title="box.pr"
class Box[T] {
  construct(take value: T) {}
}

let fruit = Box(take "pear")
let number = Box(take 42)

print(fruit.value)
print(number.value)
```

```output
pear
42
```

## Generic type names

Use `type` to give a name to a shape that you use frequently.

```pear title="pair.pr"
type Pair[T] = (T, T)

fn exchange(pair: Pair[Int]) -> Pair[Int] {
  (pair[1], pair[0])
}

let point: Pair[Int] = (4, -3)
print(exchange(point))
```

```output
(-3, 4)
```

## Give the type yourself

Pear cannot always find the type. In this example, there are no arguments. Write the type in square brackets after the name.

```pear title="explicit.pr"
import std.data as data

let names = data.list[String]()
let prices = data.map[String, Nat]()

print(len(names))
print(len(prices))
```

```output
0
0
```
