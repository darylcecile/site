---
title: Prototypes
description: Make objects from a fixed pattern, and add methods to a type.
keywords: [prototype, with, copy, freeze, immutable, extension method, extend, clone]
---

The word `prototype` has two functions:

- It makes an object that cannot change. You can make other objects from it.
- It adds methods to a type that exists.

## Make an object that cannot change

```pear title="labels.pr"
class Label {
  construct(name: String, grams: Nat) {}
}

prototype small = Label("Anjou", 150)
let large = small with { grams: 300 }

print(small.grams)
print(large.grams)
print(large.name)
```

```output
150
300
Anjou
```

`small` is a fixed pattern. `with` makes a new object. It uses the new value of `grams` and copies the other fields. The two objects do not share data.

You can write more than one field, as in `small with { name: "Bosc", grams: 300 }`.

## A prototype keeps its values

Pear does not permit a change to a prototype. This rule also applies to the objects in its fields.

```pear title="frozen.pr"
class Label {
  construct(name: String, grams: Nat) {}
}

prototype small = Label("Anjou", 150)
small.grams = 200
```

```error
P202  frozen.pr:6:1
small.grams = 200
^^^^^^^^^^^
A read-only borrow or frozen prototype cannot be changed or taken.
```

## Use `with` on other objects

`with` also operates on an object that is not a prototype.

```pear title="with.pr"
class Order {
  construct(fruit: String, count: Nat) {}
}

let first = Order("pear", 4)
let second = first with { count: 10 }

print(first.count)
print(second.count)
```

```output
4
10
```

`with` cannot copy an object if one of its fields must have only one owner. An example is a network connection.

## Add a method to a type

Write `prototype` and the name of the type. Then write the methods in a block. `self` is the value that has the method.

```pear title="extend.pr"
prototype String {
  fn shout() -> String {
    self.to_ascii_uppercase() + "!"
  }
}

print("pear".shout())
```

```output
PEAR!
```

You can do this for your classes and for the basic types.

```pear title="number.pr"
prototype Nat {
  fn dozens() -> Nat { self / 12 }
}

print(36.dozens())
```

```output
3
```
