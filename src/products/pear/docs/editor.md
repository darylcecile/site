---
title: Editor support
description: See mistakes and get help while you write Pear.
keywords: [LSP, language server, VS Code, extension, completion, hover, format on save, rename, syntax highlighting, vim, neovim]
---

Pear has a language server. It gives your editor the same diagnostics as the `pear` command, but while you write.

## Install in Visual Studio Code

1. Make sure that the `pear` and `code` commands work in your terminal.

2. Install the extension.

   ```sh
   pear lsp install
   ```

3. Start Visual Studio Code again, then open a `.pr` file.

If the extension does not find Pear, write the full path of `pear-lsp` in the setting `pear.serverPath`.

## What you get

| Feature | What it does |
| --- | --- |
| Diagnostics | Shows mistakes below the text |
| Corrections | Offers the change that the compiler recommends |
| Completion | Shows available names, including widgets in a [view](/ui) |
| Hover | Shows the type of a name |
| Parameter help | Shows the parameters while you write a call |
| Go to definition | Opens the location where a name is declared |
| Find references | Shows each use of a name |
| Rename | Changes a name in all locations |
| Inlay hints | Shows the types that Pear found |
| Formatting | Does the same as `pear fmt` |
| Colours | Shows keywords, types, and names in different colours |

## Use a different editor

An editor that has the Language Server Protocol can use Pear. Start the server with this command. It uses standard input and standard output.

```sh
pear lsp serve
```

## Options for the installation

| Option | Use |
| --- | --- |
| `--dir DIR` | Put the server in this directory |
| `--vsix FILE` | Use this extension file |
| `--no-editor` | Install the server, but not the extension |
| `--force` | Replace the files that exist |
