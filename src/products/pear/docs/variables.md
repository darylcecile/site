---
title: Variables
description: Give names to values with let and var.
keywords: [let, var, binding, assignment, scope, shadowing, destructuring, constant, mutable]
---

A variable is a name for a value. Pear has two types of variables:

- `let` makes a name that always has the same value.
- `var` makes a name that can get a new value.

```pear title="variables.pr"
let fruit = "pear"
var count = 3
count = 5

print(fruit)
print(count)
```

```output
pear
5
```

Use `let` first. Change it to `var` only when you must give the name a new value.

## You cannot change a `let` name

```pear title="fixed.pr"
let count = 3
count = 5
```

```error
P200  fixed.pr:2:1
count = 5
^^^^^
A let binding cannot be reassigned.
```

## Change a number

These operators calculate a new value and put it in the variable.

```pear title="update.pr"
var count = 10
count += 5
count -= 3
count *= 2
print(count)
```

```output
24
```

`/=` divides. `%=` keeps the remainder.

## Tell Pear the type

Pear finds the type from the first value. You can also write the type after a colon.

```pear title="annotation.pr"
let grams: Int = 250
let change: Int = grams - 300
print(change)
```

```output
-50
```

You must write the type for an empty collection, because Pear cannot see the type of its items.

```pear title="empty.pr"
let names: List[String] = []
print(len(names))
```

```output
0
```

## Name the parts of a tuple

A [tuple](/collections#tuples) is a group of values. You can give a name to each part in one statement.

```pear title="parts.pr"
let (fruit, grams) = ("Anjou", 250)
print(fruit)
print(grams)
```

```output
Anjou
250
```

You can use this to exchange two values. Pear reads the two values on the right before it changes the names on the left.

```pear title="exchange.pr"
var (left, right) = ("pear", "plum")
(left, right) = (right, left)
print(left)
print(right)
```

```output
plum
pear
```

## Names inside a block

A name that you make inside a block exists only in that block. If an outer name is the same, the inner name hides it.

```pear title="inside.pr"
let fruit = "pear"

if true {
  let fruit = "plum"
  print(fruit)
}

print(fruit)
```

```output
plum
pear
```

A block can change an outer `var` name. Do not write `var` again.

```pear title="outer.pr"
var total = 0

for n in [1, 2, 3] {
  total += n
}

print(total)
```

```output
6
```
