---
title: What Pear is
description: Pear is a programming language that finds mistakes before a program runs.
keywords: [about, overview, goals, features, why]
---

Pear is a programming language for tools, scripts, and services. You write Pear in files that end with `.pr`. The `pear` command checks the file and then runs it.

```pear title="hello.pr"
print("Hello from Pear")
```

```output
Hello from Pear
```

## What makes Pear different

Many languages tell you about a mistake when the program runs. Pear tells you about more mistakes before the program runs.

| Problem | How Pear helps | Page |
| --- | --- | --- |
| You use data after you give it away. | Each value has one owner. | [Ownership](/ownership) |
| You use a result that is really an error. | You must handle the error before you can use the value. | [Errors](/errors) |
| A function reads a file and does not tell you. | A function must declare its effects. | [Effects](/effects) |
| A number is out of range. | A type can contain a rule. | [Refinement types](/refinements) |
| A process goes to an incorrect step. | A state machine permits only the steps that you declare. | [State machines](/state-machines) |
| Two tasks change the same data. | Only one task can have permission to change a value. | [Tasks](/tasks) |
| A rule is correct in tests but not in all cases. | A model examines each possible state. | [Models and proofs](/models) |

## What Pear does with your file

1. Pear reads the file and makes sure that the syntax is correct.
2. Pear checks the types, the ownership, the errors, and the effects.
3. Pear examines each model in the file.
4. Pear makes machine code with LLVM and runs it.

If Pear finds a mistake in steps 1 to 3, the program does not run. Pear shows you a [diagnostic](/diagnostics): a code, the location, and frequently a correction.

## What you can make

- **Scripts and command-line tools.** A program starts at the first line of the file.
- **Network services.** The standard library has HTTP requests and TCP connections.
- **User interfaces.** Build a [window with views](/ui), or use [system controls](/desktop-programs).
- **WebAssembly modules.** Pear can make a `.wasm` file from the same source.

> [!NOTE]
> Pear is version 0.1.0. It is a development version. The language can change. Read [Known limits](/limits) before you use Pear for important work.

## How to use this guide

The guide starts with small ideas. Each page uses the ideas from the pages before it. If you are new to Pear, read the pages in sequence.

- To write a program now, go to [Your first program](/first-program).
- If you know a different language, go to [Pear in 10 steps](/tour).
- To find one function, go to the [standard library](/std).

A real Pear compiler made the results in this guide. When you see code and a result together, you can copy the code and get the same result.

## The language of this guide

This guide uses Simplified Technical English. The sentences are short. Each word has one meaning. Technical words, such as "effect" and "borrow", are in the [glossary](/glossary).
