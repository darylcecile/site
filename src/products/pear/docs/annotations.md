---
title: Annotations and macros
description: Describe a declaration, or let the compiler write more code for it.
keywords: [macro, annotation, decorator, metaprogramming, code generation, template, expand, attribute, "@"]
---

An annotation is a mark on a declaration. It starts with `@`. The [`@test`](/testing) mark is an example.

You can make two types of marks:

| Type | Use it to |
| --- | --- |
| `macro` | Add new functions to the program |
| `annotation` | Add data to a field or a method |

Use a function first. Use a macro only when you write the same declaration many times.

## Make a macro

This macro adds a function that examines a web address.

```pear title="route.pr"
macro route(path: String) on function {
  fn matches_$target(address: String) -> Bool {
    address == $path
  }
}

@route("/health")
fn health() -> String {
  "ok"
}

if matches_health("/health") {
  print(health())
}
```

```output
ok
```

The macro makes this function. It does not change `health`.

```pear signature
fn matches_health(address: String) -> Bool {
  address == "/health"
}
```

A macro does not do work when the program starts. It only adds functions. Your program must call them.

## Slots

A slot starts with `$`. The compiler replaces it.

| Slot | Replacement |
| --- | --- |
| `$target` | The name of the marked declaration |
| `$name` | The same name, as text |
| `$path`, or the name of a different parameter | The argument of the macro |

You can put text before a slot to make a new name, as in `matches_$target`. A `$` in quotation marks is not a slot.

## See the new code

`pear expand` shows the functions that the macros add.

```pear title="show.pr"
macro named() on function {
  fn name_of_$target() -> String { $name }
}

@named
fn harvest() {}

print(name_of_harvest())
```

```output
harvest
```

```sh run
pear expand show.pr
```

```output
// show.pr:5 @named on harvest
fn name_of_harvest() -> String {
  "harvest"
}
```

## Where you can use a mark

Write the location after `on`.

| Location | The mark goes before | The macro adds |
| --- | --- | --- |
| `function` | A function | Functions in the module |
| `class` | A class | Methods in the class |
| `field` | A field | Methods in the class |
| `method` | A method | Methods in the class |

## Add data to fields

`annotation` keeps data for a class macro. This example makes a list of the options of a program.

```pear title="options.pr"
annotation flag(spelling: String) on field

macro help on class {
  fn flags() -> List[String] {
    $values(flag, spelling)
  }

  fn fields() -> List[String] {
    $members(flag)
  }
}

@help
class Options {
  @flag("--port")
  let port: Nat = 8080

  @flag("--colour")
  let colour: Bool = true
}

print(Options().flags())
print(Options().fields())
```

```output
[--port, --colour]
[port, colour]
```

- `$values(flag, spelling)` gives the arguments of each `@flag` mark.
- `$members(flag)` gives the names of the marked fields or methods.

You must declare the annotation and the class macro in the same module.

## Repeat code for each member

`$each` writes its block one time for each marked member. In the block, `$member` is the name of the member, and `$value` gets an argument of its mark.

```pear title="router.pr"
annotation page(path: String) on method

macro router on class {
  fn open(path: String) -> String {
    $each(page) {
      if path == $value(path) { return self.$member() }
    }
    "Not found"
  }
}

@router
class Shop {
  @page("/")
  fn home() -> String { "Welcome" }

  @page("/pears")
  fn pears() -> String { "Fresh pears" }
}

let shop = Shop()
print(shop.open("/pears"))
print(shop.open("/figs"))
```

```output
Fresh pears
Not found
```

You cannot put one `$each` in a different `$each`.

## Use a macro in other files

Write `export` before `macro` or `annotation`. Then use the module name with the mark, as in `@web.route("/health")`.

The compiler finds the names in the new functions at the location of the mark. The names that the macro uses must be available there.

## Rules

- An argument must be text, a number, or a `Bool` that you write in the program. It cannot be a calculation or a call.
- A parameter can have a default value.
- A macro can contain only functions. It cannot read a file or run a command when you compile.
- A macro cannot add a different mark.
- A new function cannot have the name of a function that exists.
- You cannot use `target`, `name`, `members`, `values`, `each`, or `member` as a parameter name.

An incorrect mark gives the diagnostic [P070](/diagnostics#p070). The standard library also has lines that start with `#runtime`. You cannot write these lines in your program.
