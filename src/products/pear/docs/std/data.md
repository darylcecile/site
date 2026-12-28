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
fn append[T](mut items: List[T], value: T)
fn remove[T](mut items: List[T], index: Nat)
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
- [`append` and `remove`](/collections#add-and-remove-items) change the list. An index outside the list stops `remove` and the program.

## Packed numbers

Use `packed_nats` for a sequence of 64-bit natural numbers. A slice keeps the numbers that it had when you made it.

```pear title="snapshot.pr"
import std.data as data

var weights = data.packed_nats()
data.push_nat(mut weights, 180)
let before = try weights.slice(0, weights.size())
try data.set_nat(mut weights, 0, 220)
print(try before.get(0))
print(try weights.get(0))
```

```output
180
220
```

| Operation | `PackedNats` | `PackedInts` |
| --- | --- | --- |
| Make a sequence | `packed_nats()` | `packed_ints()` |
| Add an item | `push_nat` | `push_int` |
| Change an item | `set_nat` | `set_int` |

Each sequence has one owner. The slice shares storage until a write copies the affected part. `get`, `set_nat`, `set_int`, and `slice(begin, length)` give `DataError` for positions outside the sequence.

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

An iterator keeps a copy of the list. Changes to the initial list do not change this copy.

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
fn slice_bytes(bytes: Bytes, begin: Nat, length: Nat) -> Bytes fails DataError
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

```pear title="slice.pr"
import std.data as data

let label = "1: Bosc".bytes()
let name = try data.slice_bytes(label, 3, 4)
print(try data.text(name))
```

```output
Bosc
```

`slice_bytes` counts bytes, not characters. The slice shares the original storage. A slice can end in the middle of a character.

## Error types

| Type | Meaning |
| --- | --- |
| `DataError` | A value cannot be converted or found |
| `EndOfIteration` | An iterator has no more items |
| `RefinementError` | A value does not obey the rule of its [type](/refinements) |
