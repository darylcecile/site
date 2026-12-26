---
title: Ownership
description: Who can read, change, or keep a value.
keywords: [borrow, ref, mut, take, move, copy, memory, garbage collector, lifetime, reference, pointer]
---

Each value in Pear has one owner. When the owner ends, Pear removes the value from memory. You do not remove it yourself, and Pear has no garbage collector.

Think of a book:

- A friend can **read** your book. You continue to own it.
- A friend can **write** in your book. During that time, no other person can use it. Then you get it back.
- You can **give** your book to a friend. Then you do not have it.

In Pear, these three permissions are `ref`, `mut`, and `take`.

| Word | The function can | After the call, the caller |
| --- | --- | --- |
| `ref` | Read the value | Has the same value |
| `mut` | Read and change the value | Has the changed value |
| `take` | Keep the value | Does not have the value |

## Read a value with `ref`

`ref` is the default. You do not have to write it.

```pear title="read.pr"
class Photo {
  construct(width: Nat) {}
}

fn show(photo: Photo) {
  print(photo.width)
}

let photo = Photo(800)
show(photo)
show(photo)
```

```output
800
800
```

A function that only reads a value cannot change it.

```pear title="readonly.pr"
class Photo {
  construct(width: Nat) {}
}

fn crop(photo: Photo) {
  photo.width = 400
}
```

```error
P202  readonly.pr:6:3
  photo.width = 400
  ^^^^^^^^^^^
A read-only borrow or frozen prototype cannot be changed or taken.
```

## Change a value with `mut`

Write `mut` in the function and in the call. A reader can then see which calls change the value. The variable must be a `var`.

```pear title="change.pr"
class Photo {
  construct(width: Nat) {}
}

fn crop(mut photo: Photo) {
  photo.width = 400
}

var photo = Photo(800)
crop(mut photo)
print(photo.width)
```

```output
400
```

## Give a value with `take`

Write `take` in the function and in the call. After the call, the function owns the value.

```pear title="give.pr"
class Photo {
  construct(width: Nat) {}
}

fn store(take photo: Photo) {
  print("Stored: " + photo.width.to_string())
}

let photo = Photo(800)
store(take photo)
```

```output
Stored: 800
```

You cannot use the value after you give it away. Pear finds this mistake before the program runs.

```pear title="after.pr"
class Photo {
  construct(width: Nat) {}
}

fn store(take photo: Photo) {
  print(photo.width)
}

let photo = Photo(800)
store(take photo)
print(photo.width)
```

```error
P201  after.pr:11:7
print(photo.width)
      ^^^^^^^^^^^
`photo.width` may already have been taken.
P201  after.pr:11:7
print(photo.width)
      ^^^^^^^^^^^
`photo.width` may already have been taken.
```

This rule applies even if only one branch of an `if` gives the value away.

## Select the correct word

1. Start with no word. Pear uses `ref`.
2. If the function must change the value of the caller, use `mut`.
3. If the function must keep the value, use `take`.

Most functions only read their parameters.

## One writer or many readers

Many functions can read a value at the same time. But when one function changes a value, no other function can use it. Pear does not permit this call.

```pear title="overlap.pr"
fn move(mut target: List[Nat], source: List[Nat]) {
  target[0] = source[1]
}

var numbers = [1, 2]
move(mut numbers, numbers)
```

```error
P204  overlap.pr:6:19
move(mut numbers, numbers)
                  ^^^^^^^
Access to `numbers` overlaps an active exclusive borrow or ownership transfer.
P204  overlap.pr:6:19
move(mut numbers, numbers)
                  ^^^^^^^
Access to `numbers` overlaps an active exclusive borrow or ownership transfer.
```

This rule prevents problems that are difficult to find. It also keeps [tasks](/tasks) safe.

## Give back a value

A function that only reads a value cannot give it to the caller. The caller already owns it.

```pear title="borrowed.pr"
fn same(name: String) -> String {
  name
}
```

```error
P203  borrowed.pr:2:3
  name
  ^^^^
A borrowed value or capturing closure cannot outlive its owner.
```

There are two solutions:

- Make new text. For example, join it with empty text.
- Use `take`, then give the value back.

```pear title="solutions.pr"
fn copy(name: String) -> String {
  name + ""
}

fn pass(take name: String) -> String {
  name
}

let name = "Anjou"
print(copy(name))
print(pass(take name))
```

```output
Anjou
Anjou
```

## Borrow a part of a value

You can give permission to use one field only. The other fields stay available.

```pear title="part.pr"
class Basket {
  construct(name: String, count: Nat) {}
}

fn add(mut count: Nat, more: Nat) {
  count += more
}

var basket = Basket("Kitchen", 3)
add(mut basket.count, 4)
print(basket.count)
```

```output
7
```

## Values that Pear can copy

Pear copies numbers, text, and other simple values when it must. Some values must have only one owner, because a copy has no meaning:

- a network connection
- a window
- a lock
- an object with a [destructor](/destructors)

Use `take` to move these values.
