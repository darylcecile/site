---
title: Syntax
description: The rules for lines, blocks, comments, and names in a Pear file.
keywords: [comment, block, newline, semicolon, brace, identifier, indentation, print, log]
---

A Pear file contains statements. A statement is one instruction. Pear runs the statements from top to bottom.

```pear title="steps.pr"
print("First")
print("Second")
```

```output
First
Second
```

## Lines

Write one statement on each line. You can put two statements on one line with a semicolon (`;`) between them.

```pear title="lines.pr"
let a = 1; let b = 2
print(a + b)
```

```output
3
```

You can divide a long line. Divide it after an operator, or inside parentheses.

```pear title="long.pr"
let total = 100 +
  20 +
  3

print(total)
```

```output
123
```

## Blocks

Braces (`{` and `}`) make a block. A block keeps statements together. Functions, conditions, and loops use blocks.

```pear title="block.pr"
let ripe = true

if ripe {
  print("Eat the pear")
}
```

```output
Eat the pear
```

Indentation has no effect on the program. The command `pear fmt` gives your file the standard layout. It uses two spaces for each level.

## Comments

A comment is text for persons. Pear does not read it. `//` starts a comment that continues to the end of the line. `/*` and `*/` contain a longer comment.

```pear title="comments.pr"
// This line is a comment.
print("pear") // This comment is after a statement.

/*
  This comment uses more than one line.
  /* You can put a comment inside a comment. */
*/
```

```output
pear
```

## Names

A name starts with a letter or an underscore (`_`). Letters, digits, and underscores can follow. Capital letters are important: `fruit` and `Fruit` are different names.

These are the usual forms. Pear does not make you use them.

| Item | Form | Example |
| --- | --- | --- |
| Variables and functions | Small letters with underscores | `fresh_count` |
| Classes, types, and effects | Capital first letters | `FruitBasket` |
| Files and modules | Small letters | `shop.pr` |

You cannot use a [keyword](/keywords), such as `match` or `take`, as a name.

## Show a value

`print` shows a value and then starts a new line. It accepts each type of value. `log` does the same thing.

```pear title="show.pr"
print("pear")
print(3)
print([1, 2, 3])
print(("Anjou", true))
log("the same function")
```

```output
pear
3
[1, 2, 3]
(Anjou, true)
the same function
```

To write text without a new line, use [`terminal.write`](/std/terminal).

## The start of a program

A program starts at the first statement of the file. There is no main function. The other files that you [import](/modules) can declare functions and types for the program.
