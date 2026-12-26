---
title: std.terminal
description: Write text without a new line, read a key, and get the size of the terminal.
keywords: [terminal, tty, prompt, key, columns, rows, TUI, write, cursor, ANSI, TerminalError]
---

```pear signature
import std.terminal as terminal
```

## Functions

```pear signature
fn write(text: String) fails TerminalError
fn size() -> Size fails TerminalError
fn read_key() -> String fails TerminalError
```

| Function | Result |
| --- | --- |
| `write` | Writes text without a new line, and shows it immediately |
| `size` | An object with the fields `columns: Nat` and `rows: Nat` |
| `read_key` | The next key. The user does not press Enter. |

## Ask a question

```pear stdin="Ana\n" title="ask.pr"
import std.terminal as terminal
import std.cli as cli

try terminal.write("Your name: ")
let name = (try cli.read_line()).trim()
print("Hello, " + name)
```

```output
Your name: Hello, Ana
```

## Read a key

```pear norun title="key.pr"
import std.terminal as terminal

try terminal.write("Continue? y/n ")

let key = try terminal.read_key()
print("")
print(key == "y")
```

An arrow key sends more than one character. Call `read_key` again to get each character.

## Limits

- `size` and `read_key` need a real terminal. They give an error if the program is in a pipe.
- Use `read_key` only in the main task.
- In WebAssembly, only `write` operates.
