---
title: Collections
description: Keep groups of values in lists, maps, sets, and tuples.
keywords: [list, array, map, dictionary, hash, set, tuple, append, push, sort, index, keys, values]
---

| Collection | Use it for | Example |
| --- | --- | --- |
| List | Items in sequence | `["Anjou", "Bosc"]` |
| Map | Values that you find with a key | `{"Anjou": 30}` |
| Set | Items with no duplicates | `set { 1, 2 }` |
| Tuple | A small group of different types | `("Anjou", 30)` |

`len` gives the number of items in a list, a map, or a set.

## Lists

A list keeps items in sequence. All the items have the same type. The type of a list of numbers is `List[Nat]`.

```pear title="list.pr"
var weights = [120, 250, 180]

print(weights[0])
print(len(weights))
print(250 in weights)

weights[0] = 130
print(weights)
```

```output
120
3
true
[130, 250, 180]
```

The first position is 0. The position must be a `Nat`.

> [!CAUTION]
> A position that is not in the list stops the program. Compare the position with `len` first.

### Sort a list

`data.sort` gives you a new list. It does not change the initial list.

```pear title="sort.pr"
import std.data as data

let fruits = ["plum", "apple", "pear"]
print(data.sort(fruits))
print(fruits)
```

```output
[apple, pear, plum]
[plum, apple, pear]
```

### Add and remove items

Use `data.append` to add an item at the end. Use `data.remove` to remove an item at a position. Both functions change the list, so write `mut`.

```pear title="collect.pr"
import std.data as data

var heavy: List[Nat] = []

for grams in [120, 250, 180, 310] {
  if grams > 200 {
    data.append(mut heavy, grams)
  }
}

print(heavy)
data.remove(mut heavy, 0)
print(heavy)
```

```output
[250, 310]
[310]
```

The item at position 1 moves to position 0. For a list in a window, use [row keys](/ui/lists) to identify items after a change.

## Maps

A map connects a key to a value. The type of this map is `Map[String, Nat]`.

```pear title="map.pr"
var prices = {"Anjou": 30, "Bosc": 35}

prices["Comice"] = 40
prices["Anjou"] = 32

print(prices["Anjou"])
print("Bosc" in prices)
print(len(prices))
```

```output
32
true
3
```

If a key does not exist, `prices["Fig"]` stops the program. Use `data.get` when you are not sure. It gives a result that you can handle.

```pear title="get.pr"
import std.data as data

let prices = {"Anjou": 30}

match data.get(prices, "Fig") {
  Ok(price) => print(price)
  Err(_) => print("We do not sell figs")
}
```

```output
We do not sell figs
```

To read all the entries, use `data.keys`. The keys are in the sequence in which you added them.

```pear title="entries.pr"
import std.data as data

let prices = {"Anjou": 30, "Bosc": 35}

for name in data.keys(prices) {
  print(name + ": " + prices[name].to_string())
}
```

```output
Anjou: 30
Bosc: 35
```

> [!CAUTION]
> Do not write `for name in prices`. This can pass the check but stop the program when it runs.

`data.put` does the same thing as `prices[key] = value`. Use it in a function that has the map as a `mut` parameter.

## Sets

A set keeps each value one time only.

```pear title="set.pr"
let sizes = set { 3, 1, 3, 2 }

print(len(sizes))
print(3 in sizes)
print(5 in sizes)
```

```output
3
true
false
```

You make a set in one statement. You cannot add an item to a set.

## Tuples

A tuple keeps a small group of values together. The values can have different types.

```pear title="tuple.pr"
let pear = ("Anjou", 250, true)
print(pear[0])
print(pear[1])

let (name, grams, ripe) = pear
print(name)
```

```output
Anjou
250
Anjou
```

The position must be a number that you write in the program, not a variable. If a group has more than three values, a [class](/classes) is usually easier to read.

## Empty collections

Pear cannot find the type of an empty collection from its items. Write the type.

```pear title="empty.pr"
let names: List[String] = []
let prices: Map[String, Nat] = {}

print(len(names))
print(len(prices))
```

```output
0
0
```

## Collections in collections

A collection can contain a different collection.

```pear title="table.pr"
let rows = [[1, 2], [3, 4]]
print(rows[1][0])

let boxes: Map[String, List[Nat]] = {"small": [100, 120], "large": [250]}
print(boxes["small"][1])
```

```output
3
120
```

The [data module](/std/data) has the full list of functions for collections.
