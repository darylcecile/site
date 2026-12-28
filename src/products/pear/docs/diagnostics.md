---
title: Diagnostics
description: Find the meaning of each code and how to correct the mistake.
keywords: [error code, compiler error, warning, mistake, P100, P101, P201, P203, troubleshooting, fix]
---

A diagnostic tells you about a mistake before the program starts. It has a code, a location, and a message.

```pear title="example.pr"
let weight = 180
weight = 200
```

```error
P200  example.pr:2:1
weight = 200
^^^^^^
A let binding cannot be reassigned.
```

- `P200` is the code. Find it on this page.
- `2:1` is the location: line 2, column 1.
- The marks `^` show the incorrect part.

A diagnostic can also show a correction. Read the correction before you use it.

## Syntax

### P001

**Pear cannot read a character.** Pear found a character or a quotation mark that is not correct.

```pear title="p001.pr"
let name = "Bosc
print(name)
```

```error
P001  p001.pr:1:12
let name = "Bosc
           ^^^^^
Close the string with a double quote.
```

Write the missing quotation mark at the end of the text.

### P002

**The syntax is incorrect.** The words are correct, but their sequence is not.

```pear title="p002.pr"
let count = 3 print(count)
```

```error
P002  p002.pr:1:15
let count = 3 print(count)
              ^^^^^
Separate statements with a newline or semicolon.
```

Put each statement on a new line.

### P003

**You cannot assign to this.** The left side of `=` is not a variable, a field, or an item.

```pear title="p003.pr"
fn total() -> Nat { 3 }

total() = 4
```

```error
P003  p003.pr:3:1
total() = 4
^^^^^^^
Assign to a name, field, index, or tuple of targets.
```

Assign to a variable that you make with `var`.

### P004

**The number is too large.** The number does not fit in its type.

```pear title="p004.pr"
let grains = 99999999999999999999999
print(grains)
```

```error
P004  p004.pr:1:14
let grains = 99999999999999999999999
             ^^^^^^^^^^^^^^^^^^^^^^^
This integer literal is outside the Int and Nat ranges.
```

Use a smaller number, or use a `Float`.

### P070

**A macro or an annotation is incorrect.** The mark does not exist, its location is incorrect, or its argument is incorrect.

```pear title="p070.pr"
@fresh
fn pear() {}
```

```error
P070  p070.pr:1:1
@fresh
^^^^^^
Unknown annotation `@fresh`.
```

Import or declare the mark. Refer to [Annotations and macros](/annotations).

## Names and types

### P100

**Pear does not know this name.** The name does not exist at this location.

```pear title="p100.pr"
let weight = 180
print(wieght)
```

```error
P100  p100.pr:2:7
print(wieght)
      ^^^^^^
Unknown name `wieght`.
```

Examine the spelling. If the name is in a module, import it.

### P101

**The type is incorrect.** A value has one type, but the program needs a different type.

```pear title="p101.pr"
let weight: Nat = "180"
print(weight)
```

```error
P101  p101.pr:1:19
let weight: Nat = "180"
                  ^^^^^
Expected Nat. Found String.
```

Convert the value, or change the type. Refer to [Types](/types).

### P102

**This statement cannot be here.** The statement is correct, but not at this location.

```pear title="p102.pr"
break
```

```error
P102  p102.pr:1:1
break
^^^^^
Loop control requires an enclosing loop.
```

Put `break` and `continue` in a loop. Put `return` in a function.

### P103

**A match does not have all the cases.** A `match` must have a case for each possible value.

```pear title="p103.pr"
let result = "12".to_nat()

match result {
  Ok(number) => print(number)
}
```

```error
P103  p103.pr:3:7
match result {
      ^^^^^^
Match is not exhaustive; missing Err.
```

Add the missing case.

### P104

**The value does not obey the rule.** A value is not in the limits of its type.

```pear title="p104.pr"
type Score = Nat{ 0 <= self <= 100 }

let score: Score = 120
print(score)
```

```error
P104  p104.pr:3:20
let score: Score = 120
                   ^^^
Expected __main__.Score. Found Nat.
Rule: p104.pr:1.
Replace with:
match Score.check(120) { Ok(value) => value, Err(reason) => { /* handle refinement failure */ } }
```

Use a correct value, or examine it with `.check`. Refer to [Refinement types](/refinements).

### P105

**The calculation always fails.** Pear knows the result before the program starts, and the result is not possible.

```pear title="p105.pr"
print(10 / 0)
```

```error
P105  p105.pr:1:7
print(10 / 0)
      ^^^^^^
Division by zero.
```

Correct the calculation.

### P110

**Pear cannot load a module.** The file does not exist, or two files import each other.

```pear title="p110.pr"
import orchard

print(orchard.name)
```

```error
P110  p110.pr:1:1
import orchard
^^^^^^^^^^^^^^
Cannot find module `orchard` in the module search paths.
```

Examine the name of the file. Use `-I` if the file is in a different directory.

### P111

**The name is reserved.** The name is only for the standard library.

```pear title="p111.pr"
import pear.runtime.net
```

```error
P111  p111.pr:1:1
import pear.runtime.net
^^^^^^^^^^^^^^^^^^^^^^^
Runtime primitives are private to the bundled standard library.
```

Use the public module, such as `std.net`. A name that is private in your own module usually gives P100. Write `export` before its declaration.

### P112

**The name exists already.** Two declarations in the same location have the same name.

```pear title="p112.pr"
fn weigh() {}
fn weigh() {}
```

```error
P112  p112.pr:2:1
fn weigh() {}
^^^^^^^^^^^^^
Duplicate declaration `__main__.weigh`.
```

Give one of them a different name.

## Ownership and tasks

### P200

**A let name cannot change.** You assigned a new value to a `let` name.

```pear title="p200.pr"
let count = 1
count = 2
```

```error
P200  p200.pr:2:1
count = 2
^^^^^
A let binding cannot be reassigned.
```

Use `var` if the value must change.

### P201

**The value is not here now.** You used a value after you gave it away with `take`.

```pear title="p201.pr"
fn eat(take pear: String) { print(pear) }

let lunch = "Bosc"
eat(take lunch)
print(lunch)
```

```error
P201  p201.pr:5:7
print(lunch)
      ^^^^^
`lunch` may already have been taken.
P201  p201.pr:5:7
print(lunch)
      ^^^^^
`lunch` may already have been taken.
```

Use the value before you give it away, or give a copy.

### P202

**You do not have permission to change this.** The function can read the value, but it cannot change it.

```pear title="p202.pr"
fn rename(ref names: List[String]) {
  names[0] = "Bosc"
}
```

```error
P202  p202.pr:2:3
  names[0] = "Bosc"
  ^^^^^^^^
A read-only borrow or frozen prototype cannot be changed or taken.
```

Write `mut` for the parameter and also in the call.

### P203

**A borrowed value cannot leave.** A function tried to keep a value that it only borrowed. This diagnostic also tells you that a value cannot be copied.

```pear title="p203.pr"
fn first(names: List[String]) -> List[String] {
  names
}
```

```error
P203  p203.pr:2:3
  names
  ^^^^^
A borrowed value or capturing closure cannot outlive its owner.
```

Write `take` before the parameter. Then the function owns the value.

### P204

**Two parts use the same value.** One part changes a value while a different part uses it.

```pear title="p204.pr"
fn move_all(mut left: List[Nat], mut right: List[Nat]) {}

var pears = [1, 2]
move_all(mut pears, mut pears)
```

```error
P204  p204.pr:4:25
move_all(mut pears, mut pears)
                        ^^^^^
Access to `pears` overlaps an active exclusive borrow or ownership transfer.
```

Use two different values, or do one operation after the other.

### P205

**A task needs a scope.** You used `spawn` outside a `scope`.

```pear title="p205.pr"
fn weigh() -> Nat { 180 }

let task = spawn weigh()
```

```error
P205  p205.pr:3:12
let task = spawn weigh()
           ^^^^^^^^^^^^^
Spawn requires an active task scope.
```

Put the `spawn` in a `scope`. Refer to [Tasks](/tasks).

### P206

**A task cannot leave its scope.** You tried to use a task after its scope ends.

```pear title="p206.pr"
fn weigh() -> Nat { 180 }

fn start_weighing() -> Task[Nat] {
  scope {
    let task = spawn weigh()
    return task
  }
}
```

```error
P206  p206.pr:6:12
    return task
           ^^^^
A task handle cannot escape its task group.
```

Use `await` in the scope and return the value.

## Effects and errors

### P300

**The provider does not agree with the effect.** The class does not have all the functions of the effect, or a function has a different type.

```pear title="p300.pr"
effect Clock {
  fn hour() -> Nat
}

class Broken {
  fn minute() -> Nat { 5 }
}

provide Clock = Broken() {
  print(Clock.hour())
}
```

```error
P300  p300.pr:9:17
provide Clock = Broken() {
                ^^^^^^^^
Provider __main__.Broken is missing operation `hour`.
```

Write each function of the effect with the same parameters and result.

### P301

**An effect is not declared.** A function uses an effect, but it does not tell the reader. Or no provider is available.

```pear title="p301.pr"
import std.files.{Files, FileError}

export fn load() -> String fails FileError {
  try Files.read("pears.txt")
}
```

```error
P301  p301.pr:4:7
  try Files.read("pears.txt")
      ^^^^^^^^^^^^^^^^^^^^^^^
Exported function must declare `uses std.files.Files`.
```

Write `uses` in the signature, or supply the effect with `provide`.

### P302

**An error is not declared.** A function can fail, but it does not tell the reader.

```pear title="p302.pr"
export fn weight(text: String) -> Nat {
  try text.to_nat()
}
```

```error
P302  p302.pr:2:3
  try text.to_nat()
  ^^^^^^^^^^^^^^^^^
The caller does not permit error std.data.DataError; handle it with match or declare fails.
```

Write `fails` in the signature, or handle the error with `match`. If you use `assert`, write `try` before it.

## Models and states

### P400

**The model is not correct.** The model does not name a state machine, or it uses an operation that a model does not have.

```pear title="p400.pr"
class Basket {}

model Full for Basket {
  always true
}
```

```error
P400  p400.pr:3:1
model Full for Basket {
^^^^^^^^^^^^^^^^^^^^^^^
A model must target a state machine.
```

Write the name of a state machine after `for`. Refer to [Models](/models).

A rule that is not true has no code. Pear shows the word `violation` and the steps to the problem. Refer to [a rule that is not true](/models#see-a-rule-that-is-not-true).

### P401

**The object is in the wrong step.** The event is not available from the current step.

```pear title="p401.pr"
state Order {
  start Open
  Open on Pay -> Paid
  Paid on Send -> Sent
}

let order = Order()
Send(take order)
```

```error
P401  p401.pr:8:11
Send(take order)
          ^^^^^
Event `__main__.Order.Send` is not available from __main__.Order.Open.
P101  p401.pr:8:11
Send(take order)
          ^^^^^
Expected __main__.Order.Paid. Found __main__.Order.Open.
```

Use the events in the correct sequence. Refer to [State machines](/state-machines).

## Tools

### P500

**Pear cannot build the program.** The source is correct, but a tool of Pear failed. Pear also uses this code when it cannot read your file.

Read the message. Make sure that all the tools are installed. Refer to [Install Pear](/install).

### P501

**Pear cannot use its saved results.** A file in the `.pear-cache` directory is damaged, or Pear cannot write to it.

Remove the directory. Pear makes it again.

### P601

**An import is not used.** This is a warning from `pear lint`. It does not stop the program.

```pear title="p601.pr"
import std.maths as maths

print("Pears")
```

```sh run
pear lint p601.pr
```

```output
P601  p601.pr:1:1
import std.maths as maths
^^^^^^^^^^^^^^^^^^^^^^^^^
Unused import: maths.
```

Remove the import.

### P602

**You joined text and a secret.** The result contains the label, not the private text. This is a warning.

```pear title="p602.pr"
import std.secret as secret

let value = secret.create("sample")
print("Value: " + value)
```

```output
Value: [redacted]
P602  p602.pr:4:19
print("Value: " + value)
                  ^^^^^
This adds the secret's redacted label, not its value. Call .use() if you need the value.
```

Print the label separately. Do not use [`value.use()`](/std/secret) to remove the warning from a log.

## User interfaces

### P610

**A view changes data during a build.** Move the change or effect into an [action](/ui/state). Do not start a task or use `provide` during a build. See [the incorrect counter](/ui/rendering#why-the-view-must-only-read-data).

### P611

**The view declaration is incorrect.** Declare the view outside other views. Remove the return type or the `take` parameter.

### P612

**Pear cannot reuse the view.** Remove `cached` or pass comparable inputs. Keep actions and global data out of [cached views](/ui/performance#reuse-a-view).

### P613

**Pear cannot save the state.** Give the variable a unique name and a fixed type, such as `var names: List[String] = []`. Do not store a task or an action in it.

### P614

**A child block or an action is in the incorrect location.** Use a [layout or a view with a `content: View` parameter](/ui/layout). Call an `Action` parameter only as the last step of an action.

### P615

**Control leaves a view incorrectly.** Use `match` instead of `try`. Do not return a value. Use `if` to omit widgets instead of a jump out of a layout block.

### P616

**A row loop is incorrect.** Use `at`, `mut`, and `by` only in a [view loop](/ui/lists). Give `LazyColumn` one `for` loop over a list.

### P617

**The root call is incorrect.** Give the window one view or widget call. For example, write `try ui.run("Order", view { Basket() })`.

### P618

**The program uses a view as a value or calls an internal function.** Call the view in a view block. Use the public [std.ui functions](/std/ui).

### P619

**An action uses an effect that the view does not declare.** Add the effect to the view. See [Use a file in an action](/ui/state#use-a-file-in-an-action).
