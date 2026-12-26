---
title: Your first program
description: Write a program, run it, change it, and read an error message.
keywords: [hello world, start, begin, tutorial]
---

This page shows the four actions that you do most: write, run, change, and correct.

## Write and run a program

1. Make a file with the name `pears.pr`.

2. Write this line in the file.

   ```pear title="pears.pr"
   print("I have some pears")
   ```

3. Run the file.

   ```sh run
   pear run pears.pr
   ```

   ```output
   I have some pears
   ```

A Pear program starts at the first line. You do not need a main function or a project file. `print` writes a value and then starts a new line.

## Give a value a name

Use `let` to give a value a name. Then use the name in place of the value.

```pear title="pears.pr"
let count = 4
let price = 30

print("Total price")
print(count * price)
```

```output
Total price
120
```

## Make a function

A function is a set of instructions with a name. This function has two parameters. Each parameter has a type. `Nat` is a whole number that is 0 or more.

```pear title="pears.pr"
fn total(count: Nat, price: Nat) -> Nat {
  count * price
}

print(total(4, 30))
print(total(10, 25))
```

```output
120
250
```

The type after `->` is the type of the result. The last line of the function gives the result.

## Read an error message

Change the last line. Give text to a function that must have a number.

```pear title="pears.pr"
fn total(count: Nat, price: Nat) -> Nat {
  count * price
}

print(total("four", 30))
```

```error
P101  pears.pr:5:13
print(total("four", 30))
            ^^^^^^
Expected Nat. Found String.
```

The message has these parts:

1. The code of the mistake. The page [Diagnostic codes](/diagnostics) has an explanation of each code.
2. The file, the line, and the column.
3. The line from your program, with marks below the mistake.
4. The reason. Here, Pear expected a `Nat` but found a `String`.

Pear did not run the program. First, correct the mistake. Then run the file again.

## Check a program and do not run it

Use `pear check` to find mistakes only. The command shows no text when the file is correct.

```pear title="correct.pr"
print("This line does not run during a check")
```

```sh run
pear check correct.pr
```

## What you learned

- `pear run` checks a program and then runs it.
- `pear check` checks a program only.
- `let` gives a value a name.
- `fn` makes a function.

Next, see [Pear in 10 steps](/tour), or read about the [syntax](/syntax).
