---
title: Classes
description: Keep related data together and give it methods.
keywords: [object, class, construct, constructor, field, method, self, instance, inheritance, struct, record]
---

A class describes a type of object. An object holds data in fields. It can also have methods, which are functions that use the fields.

```pear title="label.pr"
class Label {
  construct(name: String, grams: Nat) {}

  fn heavy() -> Bool {
    grams >= 200
  }
}

let label = Label("Anjou", 250)

print(label.name)
print(label.grams)
print(label.heavy())
```

```output
Anjou
250
true
```

- `construct` tells Pear how to make an object. Its parameters are also the fields.
- `Label("Anjou", 250)` makes an object.
- A point gets a field or calls a method.
- In a method, write only the name of the field.

You can use the names of the parameters in the call.

```pear title="named.pr"
class Label {
  construct(name: String, grams: Nat) {}
}

let label = Label(grams: 180, name: "Bosc")
print(label)
```

```output
__main__.Label{name: Bosc, grams: 180}
```

`__main__` is the module name of the file that you run.

## Fields with a first value

You can declare a field with `let` or `var` in the class. Give it a first value. A method can change a `var` field.

```pear title="counter.pr"
class Counter {
  var count: Nat = 0

  fn add() {
    count += 1
  }
}

var counter = Counter()
counter.add()
counter.add()
print(counter.count)
```

```output
2
```

You do not have to write `construct` if each field has a first value.

A `let` field always has the same value. If you change it, Pear gives you a diagnostic.

```pear title="fixed.pr"
class Shop {
  let name: String = "Pear shop"
}

var shop = Shop()
shop.name = "Plum shop"
```

```error
P202  fixed.pr:6:1
shop.name = "Plum shop"
^^^^^^^^^
Field `name` is immutable.
```

## Change an object

Use `var` for the object if you must change its fields.

```pear title="change.pr"
class Label {
  construct(name: String, grams: Nat) {}
}

var label = Label("Anjou", 250)
label.grams = 260
print(label.grams)
```

```output
260
```

## Do work when you make an object

The block after `construct` can contain instructions. Pear runs them when you make the object.

```pear title="work.pr"
class Label {
  construct(name: String, grams: Nat) {
    print("New label: " + name)
  }
}

let label = Label("Anjou", 250)
```

```output
New label: Anjou
```

## The object itself

`self` is the object that has the method. Usually you do not have to write it. Use it to give the full object to a function.

```pear title="self.pr"
class Box {
  construct(count: Nat) {}

  fn report() {
    show(self)
  }
}

fn show(box: Box) {
  print("Pears in the box: " + box.count.to_string())
}

Box(12).report()
```

```output
Pears in the box: 12
```

> [!CAUTION]
> Do not give a method parameter the same name as a field. In the method, that name always refers to the field.

## Compare objects

Two objects are equal when all their fields are equal.

```pear title="equal.pr"
class Point {
  construct(x: Int, y: Int) {}
}

print(Point(1, 2) == Point(1, 2))
print(Point(1, 2) == Point(1, 3))
```

```output
true
false
```

## Objects in objects

A field can hold a different object. Use `take` when the new object must own it.

```pear title="shelf.pr"
class Label {
  construct(name: String) {}
}

class Shelf {
  construct(number: Nat, take label: Label) {}
}

let shelf = Shelf(3, take Label("Anjou"))
print(shelf.label.name)
```

```output
Anjou
```

Pear does not have inheritance. A class cannot be a version of a different class. Put one object in a different object, or use an [effect](/effects) when many classes must do the same operations.

## More about classes

- To make an object from a fixed pattern, read [Prototypes](/prototypes).
- To do an action when an object ends, read [Destructors](/destructors).
- To make a class for many types, read [Generics](/generics#generic-classes).
