---
title: std.net
description: Send HTTP requests and use TCP connections.
keywords: [http, tcp, socket, get, post, request, listen, connect, NetError, download]
---

```pear signature
import std.net as net
```

The guide [Network services](/network-services) shows how to use this module.

## HTTP

```pear signature
fn get(url: String) -> String fails NetError
fn request(method: String, url: String, body: String) -> String fails NetError
```

```pear norun title="page.pr"
import std.net as net

print(try net.get("https://example.com"))
```

- The result is the body of the reply. It must be correct UTF-8 text.
- A status of 400 or more is an error.
- Pear does not go to a new address if the server moves the page.
- The time limit is 5 seconds to connect and 30 seconds for the full request.
- You cannot set the headers.

## TCP

```pear signature
fn tcp_connect(host: String, port: Nat) -> Socket fails NetError
fn tcp_listen(host: String, port: Nat) -> Socket fails NetError
fn tcp_accept(mut listener: Socket) -> Socket fails NetError
fn tcp_local_port(socket: Socket) -> Nat fails NetError
fn tcp_send(mut socket: Socket, data: Bytes) -> Nat fails NetError
fn tcp_receive(mut socket: Socket, limit: Nat) -> Bytes fails NetError
fn close(mut socket: Socket) fails NetError
```

| Function | Result |
| --- | --- |
| `tcp_connect` | A connection to a server |
| `tcp_listen` | A socket that waits for clients. The port 0 selects a free port. |
| `tcp_accept` | A connection to the next client |
| `tcp_local_port` | The number of the port |
| `tcp_send` | Sends all the bytes and gives their number |
| `tcp_receive` | The next bytes, but not more than `limit`. Empty bytes are the end. |
| `close` | Closes the connection now |

```pear title="port.pr"
import std.net as net

var listener = try net.tcp_listen("127.0.0.1", 0)
print(try net.tcp_local_port(listener) > 0)
```

```output
true
```

- For `tcp_listen`, the host must be a number address, such as `127.0.0.1`.
- Each operation has a time limit of 5 seconds.
- Pear closes a socket when its owner ends.
- TCP connections do not use encryption.

This module does not operate in WebAssembly.
