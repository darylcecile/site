---
title: Keywords and symbols
description: Each reserved word and each symbol, with its meaning.
keywords: [reserved words, keyword, symbols, punctuation, syntax reference, cheat sheet]
---

A keyword has a special meaning. You cannot use it as a name.

## Values and conditions

| Keyword | Meaning |
| --- | --- |
| [`let`](/variables) | Makes a name that cannot change |
| [`var`](/variables#change-a-number) | Makes a name that can change |
| [`true`](/types#true-and-false), [`false`](/types#true-and-false) | The two `Bool` values |
| [`and`](/operators#conditions), [`or`](/operators#conditions), [`not`](/operators#conditions) | Join or change conditions |
| [`in`](/operators#comparison) | Examines if an item is in a group. Also a part of `for`. |
| [`if`](/conditions), [`else`](/conditions) | Select what to do |
| [`match`](/conditions#select-from-many-alternatives-with-match) | Selects from many alternatives |

## Loops

| Keyword | Meaning |
| --- | --- |
| [`repeat`](/loops#a-known-number-of-times) | Does a block a known number of times |
| [`for`](/loops#each-item-in-a-group) | Does a block for each item |
| [`while`](/loops#while-a-condition-is-true) | Does a block while a condition is true |
| [`break`](/loops#stop-a-loop-or-skip-an-item) | Stops a loop |
| [`continue`](/loops#stop-a-loop-or-skip-an-item) | Goes to the next item of a loop |

## Functions and modules

| Keyword | Meaning |
| --- | --- |
| [`fn`](/functions) | Declares a function |
| [`return`](/functions#give-a-result) | Ends a function and gives a result |
| [`type`](/types#give-a-type-a-new-name) | Gives a type a name |
| [`module`](/modules#make-a-module) | Gives the name of the module |
| [`import`](/modules#use-a-module) | Gets items from a module |
| [`as`](/modules#use-a-module) | Gives an import a different name |
| [`export`](/modules#items-that-you-can-export) | Lets other files use an item |

## Objects and ownership

| Keyword | Meaning |
| --- | --- |
| [`class`](/classes) | Declares a class |
| [`construct`](/classes#do-work-when-you-make-an-object) | Declares how to make an object |
| [`destruct`](/destructors) | Declares what to do when an object ends |
| [`prototype`](/prototypes) | Makes a fixed object, or adds methods to a type |
| [`ref`](/ownership#read-a-value-with-ref) | Reads a value of a different owner |
| [`mut`](/ownership#change-a-value-with-mut) | Changes a value of a different owner |
| [`take`](/ownership#give-a-value-with-take) | Gives a value to a new owner |

## Errors, effects, and tasks

| Keyword | Meaning |
| --- | --- |
| [`fails`](/errors#declare-an-error) | Declares the errors of a function |
| [`try`](/errors#send-an-error-to-the-caller-with-try) | Gets the value, or gives the error to the caller |
| [`effect`](/effects) | Declares operations outside the program |
| [`uses`](/effects#when-you-must-write-uses) | Declares the effects of a function |
| [`provide`](/effects#declare-and-use-an-effect) | Selects who does the operations of an effect |
| [`scope`](/tasks) | Waits for all the tasks in a block |
| [`spawn`](/tasks) | Starts a task |
| [`await`](/tasks) | Waits for the result of a task |

## States and proofs

| Keyword | Meaning |
| --- | --- |
| [`state`](/state-machines) | Declares a state machine |
| [`start`](/state-machines#read-the-rules) | Declares the first step |
| [`on`](/state-machines#read-the-rules) | Declares the event of a rule |
| [`model`](/models) | Declares rules that Pear must prove |
| [`always`](/models#write-a-rule) | Tells Pear that a rule must be true in each state |
| [`implies`](/models#write-a-rule) | If the left side is true, the right side must be true |

## Words with a meaning in some locations

You can use these words as names, but we do not recommend it.

| Word | Meaning |
| --- | --- |
| [`self`](/classes#the-object-itself) | The current object, or the value in a rule |
| [`with`](/prototypes) | Makes a copy with some different fields |
| [`macro`](/annotations#make-a-macro) | Declares a macro |
| [`annotation`](/annotations#add-data-to-fields) | Declares a mark with data |
| [`view`](/ui) | Declares a view or supplies a block of widgets |
| [`cached`](/ui/performance#reuse-a-view) | Lets Pear reuse a view if the inputs are equal |
| [`at`, `by`](/ui/lists) | Give the position and the key of a row in a view loop |

## Symbols

| Symbol | Meaning |
| --- | --- |
| `//`, `/* */` | [Comments](/syntax#comments) |
| `{ }` | A block, a map, or a rule |
| `set{ }` | A [set](/collections#sets) |
| `[ ]` | A [list](/collections#lists), an item, or a type in a type |
| `( )` | A group, a call, or a [tuple](/collections#tuples) |
| `->` | The type of a result, or the next step |
| `=>` | A case of a `match`, or the body of a function without a name |
| `=` | Gives a value to a name |
| `+=`, `-=`, `*=`, `/=`, `%=` | [Change a number](/variables#change-a-number) |
| `+`, `-`, `*`, `/`, `%` | [Arithmetic](/operators#arithmetic) |
| `==`, `!=`, `<`, `<=`, `>`, `>=` | [Comparison](/operators#comparison) |
| `.` | Gets a field, a method, or an item of a module |
| `:` | Comes before a type, or after a key |
| `_` | A value that you do not use |
| `@` | An [annotation](/annotations) |
| `$` | A [slot](/annotations#slots) in a macro |
| `;` | Separates two statements on one line |
