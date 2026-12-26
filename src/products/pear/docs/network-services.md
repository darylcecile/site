---
title: Network services
description: Get data from the web, and make a small service.
keywords: [HTTP, web server, TCP, socket, request, API, client, server, listen]
---

The [network module](/std/net) has functions for HTTP requests and TCP connections.

## Get a page from the web

`net.get` gives the text of a page. It accepts `http` and `https` addresses.

```pear norun title="fetch.pr"
import std.net as net

match net.get("https://example.com") {
  Ok(page) => print(page)
  Err(problem) => print(problem.message)
}
```

A status of 400 or more is an error. Pear does not go to a new address automatically if the server moves the page.

Use `net.request` for other methods.

```pear norun title="post.pr"
import std.net as net

let reply = try net.request("POST", "https://example.com/orders", "pears=4")
print(reply)
```

## Make a small service

A service listens for connections. This program uses one connection and sends one line. The client is in the same program, thus you can run the example with one command.

```pear title="service.pr"
import std.net as net
import std.data as data

fn serve(mut listener: net.Socket) fails net.NetError {
  var client = try net.tcp_accept(mut listener)
  try net.tcp_send(mut client, "Fresh pears".bytes())
  try net.close(mut client)
}

var listener = try net.tcp_listen("127.0.0.1", 0)
let port = try net.tcp_local_port(listener)

scope {
  let server = spawn serve(mut listener)

  var client = try net.tcp_connect("127.0.0.1", port)
  let reply = try net.tcp_receive(mut client, 1024)
  print(try data.text(reply))

  try await server
}
```

```output
Fresh pears
```

These are the steps:

1. `tcp_listen` opens an address. The port 0 tells the system to select a port that is free.
2. `tcp_accept` waits for a client. It gives a new connection.
3. `tcp_send` and `tcp_receive` move bytes.
4. `close` ends the connection.

> [!WARNING]
> The address `127.0.0.1` accepts connections only from your computer. The address `0.0.0.0` accepts connections from other computers. Use it only when you want this.

## A connection has one owner

A `Socket` cannot be copied. Use `mut` to use a connection. Use `take` to give it to a different function. Pear closes the connection when its owner ends, even if there is an error.

## Wait for data

`tcp_receive` can give fewer bytes than you ask for. A long message can come in many parts. Empty bytes tell you that the other side finished.

```pear title="all.pr"
import std.net as net
import std.data as data

fn receive_all(mut socket: net.Socket) -> String fails net.NetError, data.DataError {
  var text = ""

  while true {
    let part = try net.tcp_receive(mut socket, 4096)
    if len(part) == 0 { break }
    text = text + try data.text(part)
  }

  text + ""
}
```

Each operation waits 5 seconds at most. Then it gives an error.

> [!CAUTION]
> A part can end in the middle of a symbol that uses more than one byte. For text in all languages, collect all the bytes before you convert them.

## Make an HTTP service

HTTP is text on a TCP connection. The Pear source has an example with a router in `examples/web`. The router uses [macros](/annotations), thus each page is a method with a mark.

```pear signature
@http.controller
class Shop {
  @http.get("/")
  fn home() -> String { "Welcome\n" }

  @http.get("/health")
  fn health() -> String { "ok\n" }
}
```

The example handles one client at a time and only `GET` requests. Use it to learn. It is not a server for public use.
