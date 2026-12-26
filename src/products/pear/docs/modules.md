---
title: Modules
description: Divide a program into files and use code from a different file.
keywords: [import, export, module, package, file, namespace, private, search path, as]
---

A module is a Pear file that other files can use. It declares which functions and types are available.

## Make a module

1. Write `module` and a name at the top of the file. The name must agree with the file name.
2. Write `export` before each item that other files can use.

```pear module title="shop.pr"
module shop

export fn price(count: Nat) -> Nat {
  count * unit()
}

fn unit() -> Nat { 30 }
```

This module exports `price`. The function `unit` is private. Only `shop.pr` can use it.

## Use a module

`import` gets a module. Then write the name of the module, a point, and the name of the item.

```pear title="main.pr"
import shop

print(shop.price(4))
```

```output
120
```

You can also give the module a different name, or get only some items.

```pear title="short.pr"
import shop as store
import shop.{price}

print(store.price(2))
print(price(3))
```

```output
60
90
```

## Private items

You cannot use an item that the module does not export.

```pear title="private.pr"
import shop

print(shop.unit())
```

```error
P111  private.pr:3:7
print(shop.unit())
      ^^^^^^^^^
`shop.unit` is private.
```

## Items that you can export

You can write `export` before `fn`, `type`, `class`, `effect`, `prototype`, `macro`, and `annotation`.

An exported function must declare all its [errors](/errors) and [effects](/effects). Other persons can then read its first line and know what it does.

## Modules in directories

A point in the name of a module is a directory. The module `garden.trees` is in the file `garden/trees.pr`.

```pear module title="garden/trees.pr"
module garden.trees

export fn pears(trees: Nat) -> Nat {
  trees * 40
}
```

```pear title="harvest.pr"
import garden.trees

print(trees.pears(3))
```

```output
120
```

## Where Pear looks for modules

Pear looks in the directory of the file that you run. To add a directory, use `-I`. You can use this option more than one time.

```sh
pear run -I libraries main.pr
```

## The standard library

The [standard library](/std) is a set of modules that comes with Pear. The names start with `std`. You cannot replace these modules.

```pear title="maths.pr"
import std.maths as maths

print(maths.max(3, 8))
```

```output
8
```

## Imports that you do not use

`pear check` accepts an import that you do not use. `pear lint` gives a warning about it. Remove the import to make the file clear.
