---
title: Command-line programs
description: Read arguments and input, write output, and set an exit code.
keywords: [CLI, args, arguments, stdin, stdout, stderr, pipe, exit code, script, shell, subprocess, executable]
---

Pear is a good language for small tools. This page shows the parts of a tool. The full lists of functions are in [std.cli](/std/cli), [std.terminal](/std/terminal), and [std.process](/std/process).

## Read the arguments

`cli.args()` gives a list of text. The list does not contain the name of the program.

```pear args="Ana Sam" title="greet.pr"
import std.cli as cli

for name in cli.args() {
  print("Hello, " + name)
}
```

```output
Hello, Ana
Hello, Sam
```

Put `--` between the options of Pear and the arguments of your program.

```sh run
pear run greet.pr -- Ana "Sam Lee"
```

```output
Hello, Ana
Hello, Sam Lee
```

## Convert the arguments

An argument is always text. Convert it to a number and handle the error.

```pear args="20 5 17" title="sum.pr"
import std.cli as cli

var total: Int = 0

for text in cli.args() {
  total += try text.to_int()
}

print(total)
```

```output
42
```

## Read input line by line

A different program can send text to your tool. `cli.read_line()` gives one line, with the new line at its end. Empty text tells you that there is no more input.

```pear stdin="pear\nplum\n" title="count.pr"
import std.cli as cli

var lines = 0

while true {
  let line = try cli.read_line()
  if line.is_empty() { break }

  lines += 1
  print(lines.to_string() + ": " + line.trim())
}
```

```output
1: pear
2: plum
```

An empty line is not the end of the input. It contains a new line character.

## Set the exit code

Other programs use the exit code to know if your tool was successful. The code 0 means "successful". `cli.set_exit_code` does not stop the program.

```pear exit="3" title="search.pr"
import std.cli as cli

let fruits = ["Anjou", "Bosc"]

if not ("Comice" in fruits) {
  print("Not found")
  try cli.set_exit_code(3)
}
```

```output
Not found
```

If an error stops the program, the exit code is 4 with `pear run`, and 1 for a compiled program.

## Start a different program

`process.run` starts a program and waits for it. Give each argument as a different item in the list.

```pear title="child.pr"
import std.process as process

let result = try process.run("printf", ["%s", "green pear"])

print(result.exit_code)
print(result.stdout)
```

```output
0
green pear
```

> [!WARNING]
> Do not put text from a user in `process.shell`. The shell can run a part of that text as a command. Use `process.run`, which does not use a shell.

## Make a file that you can give to other persons

`pear compile` makes an executable file. The user of the file does not need Pear.

1. Compile the program.

   ```sh run
   pear compile sum.pr -o sum
   ```

2. Run the file. Do not write `--`.

   ```sh run
   ./sum 20 5 17
   ```

   ```output
   42
   ```

The file operates only on the same type of computer. To make a file for WebAssembly, read [WebAssembly](/webassembly).
