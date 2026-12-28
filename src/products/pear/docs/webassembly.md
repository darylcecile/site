---
title: WebAssembly
description: Compile a Pear program to a .wasm file.
keywords: [wasm, WASI, wasmtime, browser, target, cross-compile, sandbox]
---

WebAssembly is a format for programs that run in a safe container. Pear makes a file for WASI Preview 1. A WASI program, such as Wasmtime, runs the file.

## Install the tools

You need these tools:

- [wasi-sdk](https://github.com/WebAssembly/wasi-sdk) 27, which has the linker and the system files
- [Wasmtime](https://wasmtime.dev), which runs the file

Set `PEAR_WASI_SYSROOT` and `PEAR_WASM_LD` if Pear does not find the tools. Refer to [environment variables](/commands#environment-variables).

## Compile and run

1. Compile the program.

   ```sh
   pear compile sum.pr --target wasm -o sum.wasm
   ```

2. Run the file.

   ```sh
   wasmtime sum.wasm 20 5 17
   ```

## What operates in WebAssembly

| Function | WebAssembly |
| --- | --- |
| Calculations, text, and collections | Yes |
| `print`, arguments, and standard input | Yes |
| The clock | Yes |
| Classes, errors, effects, and models | Yes |
| `Replay` with a saved recording | Yes, if you give access to the directory |
| Files and file streams | No |
| The network | No |
| Tasks and locks | No |
| Child processes and native adapters | No |
| Terminal keys and windows | No |
| Cryptography | No |

An operation that is not available gives an error. If you import [std.ui](/std/ui), the compiler stops with `std.ui requires a native target`.

## Give access to a directory

A WebAssembly program cannot see your files. To use a recording, give access to its directory.

```sh
wasmtime --dir . settings.wasm
```
