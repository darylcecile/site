---
title: std.files
description: Read and write files and directories.
keywords: [read file, write file, directory, mkdir, delete, exists, list, FileError, Files, path, filesystem]
---

```pear signature
import std.files.{Files, FileError}
```

File operations are an [effect](/effects). A function that uses files must write `uses Files`.

For a large file, use [std.stream](/std/stream) to read one line or one group of bytes at a time.

## Functions

```pear signature
fn read(path: String) -> String fails FileError
fn write(path: String, content: String) fails FileError
fn exists(path: String) -> Bool fails FileError
fn list(path: String) -> List[String] fails FileError
fn remove(path: String) fails FileError
fn mkdir(path: String) fails FileError
```

| Function | Result |
| --- | --- |
| `read` | All the text of a file |
| `write` | Makes a file, or replaces all its contents |
| `exists` | `true` if the file or the directory exists |
| `list` | The names in a directory. The sequence is not fixed. |
| `remove` | Removes a file or an empty directory |
| `mkdir` | Makes one directory. The directory above it must exist. |

## Example

```pear title="notes.pr"
import std.files.{Files, FileError}
import std.data as data

fn add_note(name: String, text: String) uses Files fails FileError {
  if not try Files.exists("notes") {
    try Files.mkdir("notes")
  }
  try Files.write("notes/" + name, text)
}

try add_note("anjou.txt", "Green and sweet")
try add_note("bosc.txt", "Brown and firm")

print(data.sort(try Files.list("notes")))
print(try Files.read("notes/bosc.txt"))
```

```output
[anjou.txt, bosc.txt]
Brown and firm
```

> [!CAUTION]
> `write` replaces the full file. To add text, read the file first. Then write the old text and the new text.

## Use a file that does not exist

```pear title="missing.pr"
import std.files.{Files}

match Files.read("pears.txt") {
  Ok(text) => print(text)
  Err(problem) => print(problem.message)
}
```

```output
No such file or directory
```

The message comes from the operating system. It can be different on a different computer.

## The same functions without the effect name

You can also import the module and write `files.read(…)`. The function still uses the `Files` effect.

## Limits

- The text must be correct UTF-8.
- A path starts from the directory in which you run the program.
- This module does not operate in WebAssembly. A [recording](/replay) does.
