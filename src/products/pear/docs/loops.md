---
title: Loops
description: Do an action many times with repeat, for, and while.
keywords: [for, while, repeat, break, continue, iterate, iterator, range, each]
---

Pear has three loops.

| Loop | Use it when |
| --- | --- |
| `repeat` | You know how many times. |
| `for` | You have a group of items. |
| `while` | You must continue until a condition changes. |

## A known number of times

```pear title="repeat.pr"
repeat 3 {
  print("pear")
}
```

```output
pear
pear
pear
```

## Each item in a group

```pear title="for.pr"
for fruit in ["Anjou", "Bosc", "Comice"] {
  print(fruit)
}
```

```output
Anjou
Bosc
Comice
```

`for` operates on lists, sets, and text. For a map, use its [keys](/collections#maps).

## A sequence of numbers

`data.range` makes a list of numbers. The list includes the first number. It does not include the last number.

```pear title="range.pr"
import std.data as data

for n in data.range(1, 4) {
  print(n)
}
```

```output
1
2
3
```

The numbers have the type `Int`. In this loop, Pear counts directly. It does not make a list for the range.

## While a condition is true

Pear examines the condition before each cycle.

```pear title="while.pr"
var pears = 8
var days = 0

while pears > 0 {
  pears -= 2
  days += 1
}

print(days)
```

```output
4
```

If the condition is always true, the loop does not stop. Make sure that something in the loop changes the condition.

## Stop a loop, or skip an item

- `break` stops the loop.
- `continue` goes to the next cycle.

```pear title="stop.pr"
import std.data as data

for n in data.range(1, 10) {
  if n.is_even() { continue }
  if n > 5 { break }
  print(n)
}
```

```output
1
3
5
```

`break` and `continue` have an effect on the nearest loop only.

## Read a list one item at a time

An iterator keeps your position in a list. Use it when you do not want to read all the items in one loop. `data.next` gives the next item. At the end of the list, it gives an error.

```pear title="iterator.pr"
import std.data as data

var fruits = data.iterator(["Anjou", "Bosc"])
print(try data.next(mut fruits))
print(try data.next(mut fruits))

match data.next(mut fruits) {
  Ok(fruit) => print(fruit)
  Err(_) => print("No more fruit")
}
```

```output
Anjou
Bosc
No more fruit
```
