---
title: Standard library
description: Find a module of the standard library and its functions.
keywords: [stdlib, modules, std, library, import, API reference]
---

The standard library comes with Pear. You do not install it. You import a module before you use it.

```pear title="import.pr"
import std.maths as maths

print(maths.max(3, 8))
```

```output
8
```

The functions in [Values](/std/values) and [Dates](/std/datetime) are always available. You do not import them.

## Modules

| Module | Use it to | Error type |
| --- | --- | --- |
| [Values](/std/values) | Convert and examine numbers, text, and `Bool` values | `DataError`, `MathError` |
| [Dates](/std/datetime) | Calculate with dates and times | `TimeError` |
| [`std.builder`](/std/builder) | Collect text and bytes in one buffer | `DataError` |
| [`std.cli`](/std/cli) | Read arguments and input | `CliError` |
| [`std.concurrency`](/std/concurrency) | Use threads, locks, and worker pools | `ConcurrencyError` |
| [`std.crypto`](/std/crypto) | Make hashes and random bytes | `CryptoError` |
| [`std.data`](/std/data) | Use lists, maps, and sets | `DataError`, `EndOfIteration` |
| [`std.desktop`](/std/desktop) | Use system controls | `DesktopError` |
| [`std.env`](/std/env) | Read environment variables | `EnvError` |
| [`std.files`](/std/files) | Read and write files | `FileError` |
| [`std.json`](/std/json) | Read, change, and write JSON | `JsonError` |
| [`std.maths`](/std/maths) | Do calculations | `MathError` |
| [`std.native`](/std/native) | Call a C adapter | `NativeError` |
| [`std.net`](/std/net) | Use HTTP and TCP | `NetError` |
| [`std.process`](/std/process) | Start a different program | `ProcessError` |
| [`std.regex`](/std/regex) | Find patterns in text | `RegexError` |
| [`std.secret`](/std/secret) | Keep private text out of logs | None |
| [`std.stream`](/std/stream) | Read and write files in parts, or buffer output | `FileError`, `CliError` |
| [`std.temporal`](/std/temporal) | Read the clock and wait | `TimeError` |
| [`std.terminal`](/std/terminal) | Control the terminal | `TerminalError` |
| [`std.testing`](/std/testing) | Write tests | `AssertionError` |
| [`std.ui`](/std/ui) | Build a window with views and widgets | `UiError` |

## How to read a signature

Each page shows the functions as signatures. A signature has no body.

```pear signature
fn get(url: String) -> String fails NetError
```

- The parameters are in parentheses. A value after `=` is the default value.
- The type after `->` is the type of the result. A function without `->` has no result.
- The type after `fails` is the error that you must handle. Refer to [Errors](/errors).
- The word `mut` tells you that the function changes the value. Refer to [Ownership](/ownership).

Each error object has a field, `message`, with a description of the problem.
