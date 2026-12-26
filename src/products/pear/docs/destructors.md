---
title: Destructors
description: Do an action when an object ends.
keywords: [destruct, cleanup, release, finalizer, close, resource, drop, RAII, noncopyable]
---

A class can have a method with the name `destruct`. Pear calls it one time, when the object ends. Use it to clean up.

```pear title="door.pr"
class Door {
  construct(name: String) {
    print("Open " + name)
  }

  destruct() {
    print("Close " + name)
  }
}

if true {
  let door = Door("kitchen")
  print("Cook")
}

print("Eat")
```

```output
Open kitchen
Cook
Close kitchen
Eat
```

The door ends at the end of its block. You do not call `destruct` yourself.

## When an object ends

An object ends when its owner ends:

- a variable ends at the end of its block
- a parameter with `take` ends at the end of its function
- a field ends when its object ends
- a variable in the file, but not in a block, ends when the program ends

Pear also calls `destruct` when a function stops because of an error.

```pear title="shelf.pr"
class Item {
  construct(name: String) {}
  destruct() { print("Removed " + name) }
}

class Shelf {
  construct(take item: Item) {}
}

fn clean() {
  let item = Item("Anjou")
  let shelf = Shelf(take item)
  print("The shelf is full")
}

clean()
```

```output
The shelf is full
Removed Anjou
```

`shelf` takes the item. When the shelf ends, its item also ends. Pear calls the destructor one time.

## These objects cannot be copied

If Pear made a copy of a door, it would close the same door two times. Thus Pear does not copy an object that has a destructor. Give the object to its new owner with `take`.

```pear title="copy.pr"
class Door {
  construct(name: String) {}
  destruct() { print("Close " + name) }
}

class House {
  construct(door: Door) {}
}

let door = Door("kitchen")
let house = House(door)
```

```error
P203  copy.pr:7:3
  construct(door: Door) {}
  ^^^^^^^^^^^^^^^^^^^^^^^^
Constructor field `door` is linear and requires take.
P203  copy.pr:11:19
let house = House(door)
                  ^^^^
This constructor field cannot copy a linear argument; declare a take parameter.
```
