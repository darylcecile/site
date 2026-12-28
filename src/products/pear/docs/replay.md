---
title: Record and replay
description: Save the results of effects, and use them again without the real files.
keywords: [Replay, record, recording, mock, fixture, deterministic, snapshot]
---

A program that reads real files can give a different result each day. A recording prevents this. Pear saves the result of each effect in a file. Later, `Replay` gives the same results. It does not use the real files.

## Use a recording

This is a recording with one call. It tells Pear that `app.conf` contains `theme=dark`.

```json title="recording.json"
{
  "version": 1,
  "calls": [
    {
      "effect": "std.files.Files",
      "operation": "read",
      "arguments": ["app.conf"],
      "result": { "Ok": "theme=dark" }
    }
  ]
}
```

Supply the recording with `Replay`. The file `app.conf` does not have to exist.

```pear title="settings.pr"
import std.files.{Files, FileError}

fn settings() -> String uses Files fails FileError {
  try Files.read("app.conf")
}

provide Files = Replay("recording.json") {
  print(try settings())
}
```

```output
theme=dark
```

## Make a recording

Pear can make the file for you. Use `--record` when you run the program.

1. Write a program that uses an effect.

   ```pear norun title="save.pr"
   import std.files.{Files}

   try Files.write("list.txt", "pears, plums")
   print(try Files.read("list.txt"))
   ```

2. Run it and save the calls.

   ```sh run
   pear run save.pr --record calls.json
   ```

   ```output
   pears, plums
   ```

3. Supply `calls.json` to `Replay` in a different run.

> [!CAUTION]
> When you make a recording, the program does its real work. It writes, changes, and removes real files. The recording contains the data that the program used. Examine it before you give it to other persons.

## How Pear finds a result

Pear looks for the first entry that has the same effect, the same operation, and the same arguments. It uses each entry one time. If a program makes the same call two times, the recording must have two entries.

If there is no entry, the program stops. `Replay` never uses the real files as an alternative.

```pear run exit=4 title="absent.pr"
import std.files.{Files}

provide Files = Replay("recording.json") {
  print(try Files.read("other.conf"))
}
```

```error
Replay has no matching unused call
```

## Record an error

An entry can contain an error. Use the full name of its class and give a value for each field.

```json title="absent.json"
{
  "version": 1,
  "calls": [
    {
      "effect": "std.files.Files",
      "operation": "read",
      "arguments": ["app.conf"],
      "result": {
        "Err": {
          "type": "std.files.FileError",
          "fields": { "message": "not found" }
        }
      }
    }
  ]
}
```

```pear title="recover.pr"
import std.files.{Files}

provide Files = Replay("absent.json") {
  match Files.read("app.conf") {
    Ok(text) => print(text)
    Err(problem) => print("Use the default theme")
  }
}
```

```output
Use the default theme
```

Thus you can test how your program handles an error that is difficult to cause.

## Values in a recording

| Pear value | JSON |
| --- | --- |
| Text, a number, or a `Bool` | The same value |
| A list or a tuple | `[1, 2]` |
| A map with text keys | `{ "Anjou": 30 }` |
| A map with other keys | `{ "$map": [[1, "one"]] }` |
| Bytes | `{ "$bytes": [112, 101] }` |
| A [JSON value](/std/json) | The same JSON value |
| An object | `{ "type": "shop.Label", "fields": { "grams": 250 } }` |
| A state | An object with the fields `__stage` and `__payload` |

Pear examines each value. A value with an incorrect type stops the program. A recording cannot contain a function, a task, a network connection, or a [Secret](/std/secret).

`secret.use()` gives ordinary text. A recording can contain this text.
