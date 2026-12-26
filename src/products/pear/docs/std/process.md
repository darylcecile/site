---
title: std.process
description: Start a different program and read its output.
keywords: [subprocess, exec, shell, command, run, exit code, ProcessError, child process, bash]
---

```pear signature
import std.process as process
```

## Functions

```pear signature
fn run(program: String, args: List[String] = [], timeout_ms: Nat = 30000) -> Output fails ProcessError
fn shell(command: String, timeout_ms: Nat = 30000) -> Output fails ProcessError
```

`run` starts a program directly. `shell` gives the text to the shell of the system. Each function waits until the program ends.

An `Output` has these fields:

| Field | Contents |
| --- | --- |
| `exit_code: Int` | The code of the program. A negative number is a signal that stopped it. |
| `stdout: String` | The standard output |
| `stderr: String` | The error output |

```pear title="run.pr"
import std.process as process

let result = try process.run("ls", ["no-such-file"])

if result.exit_code != 0 {
  print("The program failed")
}
```

```output
The program failed
```

An exit code that is not 0 is a result, not an error. A `ProcessError` tells you that the program did not start, or that it used too much time.

```pear title="absent.pr"
import std.process as process

match process.run("no-such-program") {
  Ok(result) => print(result.stdout)
  Err(problem) => print(problem.message)
}
```

```output
No such file or directory
```

## Use the shell

Use `shell` when you need a shell function, such as a pipe.

```pear title="pipe.pr"
import std.process as process

let result = try process.shell("printf 'b\na\n' | sort")
print(result.stdout.trim())
```

```output
a
b
```

> [!WARNING]
> Do not put text from a user in a shell command. The shell can run a part of that text. Use `run` with a list of arguments.

## Limits

- The output has 8 MiB at most.
- The program gets no input.
- This module does not operate in WebAssembly.
