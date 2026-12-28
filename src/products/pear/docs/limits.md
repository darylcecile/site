---
title: Limits
description: What Pear cannot do, and the maximum sizes.
keywords: [limitations, not supported, missing features, maximum, size, async, inheritance, package manager, null]
---

Pear 0.1.0 is a new language. Its syntax and its library can change. This page lists what is not available.

## The language

| Not available | Use this |
| --- | --- |
| `null` | A [result](/errors) with `Ok` and `Err` |
| Classes that inherit | An object in an object, or a [prototype](/prototypes) |
| Exceptions that you do not declare | [`fails`](/errors#declare-an-error) |
| A function in a function | A [function without a name](/functions#functions-without-a-name) |
| `1 \| 2` in one `match` case | One case for each value, or a [condition](/conditions) |

A function that ends with `if` and `else` must use `return`. Refer to [Select a value with `if`](/conditions#select-a-value-with-if).

A rule must have a name. Refer to [Refinement types](/refinements#pear-finds-an-incorrect-value).

If you call a function that can fail and do not use its result, Pear gives no diagnostic. Refer to [Errors](/errors#you-must-handle-the-error-to-use-the-value).

## The tools

- There is no package manager. You put modules in directories.
- There is no debugger of its own.
- Pear operates on macOS with Apple silicon and on Ubuntu 24.04. It does not operate on Windows.

## The library

- HTTP requests cannot have headers. There is no HTTP server module.
- Dates are in UTC only.
- [std.json](/std/json) accepts up to 128 levels in a document.
- There is no encryption. TCP connections do not use TLS.
- [WebAssembly](/webassembly) programs cannot use files, the network, or tasks.

## Proofs

- A [model](/models) examines only sets that have an end.
- A proof shows that a bad state cannot occur. It does not show that the work ends.
- A model examines the state machine. It does not examine files, networks, or time.

## Maximum sizes

| Item | Maximum |
| --- | --- |
| States in a model | 100000. You can [change this](/models#change-the-limit). |
| Bytes from `read_stdin` in one call | 16777216 |
| One line from `read_line` | 16 MiB |
| Output of a child process | 8 MiB |
| Reply from a native adapter | 16 MiB |
| Regular expression | 4096 bytes and 512 states |
| Annotations in one module | 4096 |
| Arguments of all annotations in a module | 1 MiB |
| New source from macros in a module | 1 MiB |
| Width or height of a [std.desktop](/std/desktop) window | 32767 |
| Widgets in a [std.ui frame](/std/ui#limits) | 65,536 |
