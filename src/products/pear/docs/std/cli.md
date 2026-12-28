---
title: std.cli
description: Read the arguments and the input of a program, and set its exit code.
keywords: [args, argv, stdin, read_line, exit code, command line, CliError]
---

```pear signature
import std.cli as cli
```

The guide [Command-line programs](/command-line-programs) shows how to use this module.

## Functions

```pear signature
fn args() -> List[String]
fn read_line() -> String fails CliError
fn read_stdin(limit: Nat = 65536) -> Bytes fails CliError
fn write_stdout(data: Bytes) fails CliError
fn write_stderr(data: Bytes) fails CliError
fn set_exit_code(code: Nat) fails CliError
```

| Function | Result |
| --- | --- |
| `args` | The arguments, without the name of the program |
| `read_line` | The next line, with its new line. Empty text is the end of the input. |
| `read_stdin` | The next bytes, but not more than `limit`. Empty bytes are the end of the input. |
| `write_stdout`, `write_stderr` | Write bytes to standard output or standard error. They do not add a new line. |
| `set_exit_code` | The program ends with this code. It does not stop immediately. |

```pear args="Bosc 3" title="order.pr"
import std.cli as cli

let args = cli.args()

if len(args) == 2 {
  print(args[1] + " x " + args[0])
} else {
  print("Write a name and a quantity")
}
```

```output
3 x Bosc
```

## Read all the input

`read_stdin` can give fewer bytes than the limit before the end of the input. Read again until you get empty bytes.

```pear stdin="green pear" title="size.pr"
import std.cli as cli

var total = 0

while true {
  let part = try cli.read_stdin()
  if len(part) == 0 { break }
  total += len(part)
}

print(total)
```

```output
10
```

## Write exact bytes

```pear title="write.pr"
import std.cli as cli

try cli.write_stdout("Weight: ".bytes())
try cli.write_stdout("180 g\n".bytes())
```

```output
Weight: 180 g
```

Each call sends the bytes immediately. To collect small writes, use [a buffer](/std/stream#buffer-standard-output).

## Limits

- The limit of `read_stdin` is 1 to 16777216 bytes.
- A line can have 16 MiB at most, and it must be correct UTF-8 text.
- The exit code is 0 to 255. If you set it more than one time, Pear uses the last code.
- Read input and set the exit code only in the main task.
