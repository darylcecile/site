---
title: std.data
description: Functions for lists, maps, sets, and bytes.
keywords: [list, map, set, sort, range, keys, values, iterator, bytes, DataError, dictionary]
---

```pear signature
import std.data as data
```

The page [Collections](/collections) shows how to use lists, maps, and sets.

## Lists

```pear signature
fn sort[T](items: List[T]) -> List[T]
fn range(begin: Int, end: Int) -> List[Int]
fn list[T]() -> List[T]
```

```pear title="lists.pr"
import std.data as data

print(data.sort([30, 10, 20]))
print(data.range(1, 5))
```

```output
[10, 20, 30]
[1, 2, 3, 4]
```

- `sort` gives a new list. Equal items keep their sequence.
- `range` includes the first number, but not the last number.
- `list` gives an empty list.

## Maps

```pear signature
fn map[K, V]() -> Map[K, V]
fn get[K, V](items: Map[K, V], key: K) -> V fails DataError
fn put[K, V](mut items: Map[K, V], key: K, value: V)
fn keys[K, V](items: Map[K, V]) -> List[K]
fn values[K, V](items: Map[K, V]) -> List[V]
```

```pear title="maps.pr"
import std.data as data

var stock = data.map[String, Nat]()
data.put(mut stock, "Bosc", 12)
data.put(mut stock, "Anjou", 4)

print(data.keys(stock))

match data.get(stock, "Comice") {
  Ok(count) => print(count)
  Err(problem) => print(problem.message)
}
```

```output
[Bosc, Anjou]
key not found
```

`get` gives an error if the key does not exist. `stock["Comice"]` stops the program.

## Sets

```pear signature
fn set[T]() -> Set[T]
fn contains[T, K](items: T, key: K) -> Bool
```

`set` gives an empty set. `contains` operates on lists, maps, sets, and text. It is the same as `in`.

## Items one by one

```pear signature
fn iterator[T](items: List[T]) -> Iterator[T]
fn next[T](mut iterator: Iterator[T]) -> T fails EndOfIteration
```

Use an iterator when `for` is not sufficient. An example is to read items at two different locations.

```pear title="next.pr"
import std.data as data

var pears = data.iterator(["Anjou", "Bosc"])

print(try data.next(mut pears))
print(try data.next(mut pears))

match data.next(mut pears) {
  Ok(name) => print(name)
  Err(_) => print("No more pears")
}
```

```output
Anjou
Bosc
No more pears
```

## Text and bytes

```pear signature
fn bytes(text: String) -> Bytes
fn text(bytes: Bytes) -> String fails DataError
```

```pear title="bytes.pr"
import std.data as data

let raw = data.bytes("poire é")

print(len(raw))
print(try data.text(raw))
```

```output
8
poire é
```

The symbol `é` uses two bytes. `text` gives an error if the bytes are not correct UTF-8.

## Error types

| Type | Meaning |
| --- | --- |
| `DataError` | A value cannot be converted or found |
| `EndOfIteration` | An iterator has no more items |
| `RefinementError` | A value does not obey the rule of its [type](/refinements) |
