---
title: std.stream
description: Read a file in parts. Collect small writes before you send them to standard output.
keywords: [stream, reader, writer, appender, buffer, stdout_writer, flush, finish, FileError, CliError]
---

## Write a file and read it one line at a time

```pear title="orders.pr"
import std.stream as stream

var output = try stream.writer("orders.txt")
try stream.write(mut output, "Anjou\n\nBosc\n".bytes())
try stream.close(mut output)

var input = try stream.reader("orders.txt")
var count = 0
while true {
  let line = try stream.read_line(mut input)
  if line.is_empty() { break }
  count += 1
  print(count.to_string() + ": " + line.trim())
}
```

```output
1: Anjou
2:
3: Bosc
```

`read_line` keeps the line ending. The second line contains `\n`. Only an empty result means the end of the file.

## File streams

```pear signature
fn reader(path: String) -> Reader uses Files fails FileError
fn writer(path: String) -> Writer uses Files fails FileError
fn appender(path: String) -> Writer uses Files fails FileError
fn read(mut reader: Reader, limit: Nat = 65536) -> Bytes fails FileError
fn read_line(mut reader: Reader) -> String fails FileError
fn write(mut writer: Writer, data: Bytes) fails FileError
fn close(mut writer: Writer) fails FileError
```

| Operation | Rule |
| --- | --- |
| `writer` | Creates a file or removes all its previous contents. |
| `appender` | Creates a file or adds bytes at the end. |
| `read` | Returns up to `limit` bytes. Empty bytes mean the end of the file. |
| `read_line` | Reads one UTF-8 line. The limit for a line or one read is 16 MiB. |
| `close` | Reports errors from the last write. Call it before you use the file. |

File streams need the real [Files](/std/files) provider. Record, Replay, and custom providers give `FileError`.

## Buffer standard output

```pear title="report.pr"
import std.stream as stream

var report = try stream.stdout_writer()
for name in ["Bosc", "Anjou"] {
  try stream.write_all(mut report, name.bytes())
  try stream.write_all(mut report, "\n".bytes())
}
try stream.finish(mut report)
```

```output
Bosc
Anjou
```

```pear signature
fn stdout_writer(limit: Nat = 65536) -> StdoutWriter fails CliError
fn write_all(mut writer: StdoutWriter, data: Bytes) fails CliError
fn flush(mut writer: StdoutWriter) fails CliError
fn finish(mut writer: StdoutWriter) fails CliError
```

The buffer holds 1 byte to 16 MiB. `write_all` sends full buffers. `flush` sends the remaining bytes. `finish` also ends the writer, but leaves standard output open.

Call `finish` to report delayed errors. If you discard the writer first, you lose the remaining bytes. After an error, do not repeat the write. Some bytes can already be in the output.
