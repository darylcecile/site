---
title: The pear command
description: All the commands, options, and exit codes of Pear.
keywords: [CLI, check, run, compile, test, fmt, lint, expand, lsp, options, flags, exit code, environment variables, PEAR_CLANG]
---

```sh
pear <command> [files] [options]
```

## Commands

| Command | Use it to |
| --- | --- |
| `pear run FILE` | Check and run a program |
| `pear check FILE` | Find mistakes. The program does not run. |
| `pear compile FILE` | Make an executable file |
| `pear test [FILE]` | Run the [tests](/testing) |
| `pear fmt [FILE]` | Correct the spaces and the lines of the source |
| `pear lint [FILE]` | Check, and also find imports that are not used |
| `pear expand [FILE]` | Show the functions that [macros](/annotations) add |
| `pear lsp` | Start the server for an [editor](/editor) |

You do not have to give a file name:

- `check`, `expand`, `test`, `lint`, and `fmt` use all the `.pr` files in the directory. They do not look in the directories below.
- `run` and `compile` use `main.pr`. If it does not exist, they use the only `.pr` file.

## Options for all commands

| Option | Use |
| --- | --- |
| `--json` | Write one [JSON object](/json-output) |
| `-I DIR`, `--search-path DIR` | Also look for modules in this directory |
| `--proof-limit N` | Stop a [model](/models) after this number of states. The default is 100000. |
| `--cache-dir DIR` | Save results in this directory. The default is `.pear-cache`. |
| `--no-cache` | Do not use saved proof results |
| `-h`, `--help` | Show the help |
| `-V`, `--version` | Show the version |

## Run a program

```sh
pear run greet.pr -- Ana "Sam Lee"
```

| Option | Use |
| --- | --- |
| `--` | Give the arguments after it to the program |
| `--record FILE` | Save each effect call for a [replay](/replay) |
| `-O N`, `--optimize N` | Make the program faster. `N` is 0 to 3. |
| `--debug` | Keep data for a debugger |

## Compile a program

```sh
pear compile sum.pr -o sum
```

| Option | Use |
| --- | --- |
| `-o FILE`, `--output FILE` | The name of the new file |
| `--target native` | Make a file for this computer. This is the default. |
| `--target wasm` | Make a file for [WebAssembly](/webassembly) |
| `-O N`, `--optimize N` | Make the program faster. `N` is 0 to 3. |
| `--debug` | Keep data for a debugger |

## Correct the format

`pear fmt` changes the file. It uses two spaces for each level.

```pear title="untidy.pr"
fn double(count:Nat)->Nat{count*2}
print(double(4))
```

```sh run
pear fmt untidy.pr --stdout
```

```output
fn double(count: Nat) -> Nat {
  count * 2
}
print(double(4))
```

| Option | Use |
| --- | --- |
| `--check` | Do not change the file. The exit code is 1 if the format is incorrect. |
| `--stdout` | Show the result and do not change the file |

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | The command was successful |
| 1 | The source has a mistake, a proof failed, there are no tests, or the format is incorrect |
| 2 | An argument of the command is incorrect |
| 3 | Pear cannot read or write a file, or one of its tools failed |
| 4 | The program or a test failed while it operated |

If your program [sets an exit code](/std/cli), `pear run` gives that code.

## Environment variables

You usually do not need these variables. Set one if Pear cannot find a tool.

| Variable | Contents |
| --- | --- |
| `PEAR_CLANG` | The path of Clang 20 |
| `PEAR_LLVM_LIBRARY` | The path of the LLVM 20 library |
| `PEAR_LLVM_CONFIG` | The path of `llvm-config` |
| `PEAR_WASM_LD` | The path of the WebAssembly linker |
| `PEAR_WASI_SYSROOT` | The directory of the WASI files |
| `PEAR_WASI_BUILTINS` | The WebAssembly compiler library |
| `PEAR_WASM_HOST` | The program that runs WebAssembly in the tests of Pear |
| `PEAR_NATIVE_<NAME>` | The full path of a [native adapter](/native-adapters) |
| `LLVM_SYS_201_PREFIX` | The LLVM 20 directory. Only the build of Pear uses it. |
