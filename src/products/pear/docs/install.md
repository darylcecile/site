---
title: Install Pear
description: Put the pear command on your computer and make sure that it works.
keywords: [setup, download, homebrew, ubuntu, macos, linux, llvm, clang, toolchain, build from source]
---

Pear operates on two systems at this time:

- macOS 15 or later, on a Mac with Apple Silicon
- Ubuntu 24.04, on an x86_64 computer

Pear does not have a version for Windows or for a Mac with an Intel processor.

> [!NOTE]
> The Pear repository is private. You must have access to `darylcecile/pear` on GitHub to download Pear.

## Install on macOS

Homebrew builds Pear from the `main` branch. You must be able to clone the repository with Git.

1. Add the Pear source to Homebrew.

   ```sh
   brew tap darylcecile/pear https://github.com/darylcecile/pear.git
   ```

2. Install Pear.

   ```sh
   brew install --HEAD darylcecile/pear/pear
   ```

3. Make sure that the command works.

   ```sh run
   pear --version
   ```

   ```output
   pear 0.1.0
   ```

## Install a snapshot on Ubuntu

A snapshot is a set of files that is ready to use. Each change to the `main` branch makes a new snapshot. Pear does not have a stable release at this time.

1. Install the packages that Pear uses to build programs.

   ```sh
   sudo apt install build-essential clang-20 llvm-20-dev libcurl4-openssl-dev libssl-dev
   ```

2. Open the releases page of the repository. Download the Linux file and its `.sha256` file.

3. Make sure that the download is correct.

   ```sh
   sha256sum --check pear-*-linux-x86_64.tar.gz.sha256
   ```

4. Extract the files.

   ```sh
   mkdir -p ~/.local/opt
   tar -xzf pear-*-linux-x86_64.tar.gz -C ~/.local/opt
   ```

5. Add the `bin` directory to your `PATH`. Add this line to your shell file to keep the change.

   ```sh
   export PATH="$(echo ~/.local/opt/pear-*/bin):$PATH"
   ```

6. Make sure that the command works.

   ```sh
   pear --version
   ```

> [!CAUTION]
> Keep all the files of the snapshot together. The `pear` command uses the other files. It cannot find them if you move only `bin/pear`.

## Install a snapshot on macOS

1. Install LLVM and OpenSSL.

   ```sh
   brew install llvm@20 openssl@3
   ```

2. Download the macOS file from the releases page. Then do steps 3 to 6 of the Ubuntu procedure. Use the macOS file name.

## Add desktop programs on Ubuntu

The [desktop module](/std/desktop) uses GTK 3. Install these packages before you build a desktop program.

```sh
sudo apt install pkg-config libgtk-3-dev
```

On macOS, the desktop module uses AppKit. You do not have to install more packages.

## Build Pear from its source

You need Rust, LLVM 20, and Clang 20. Do these steps in a clone of the repository.

1. Build the command.

   ```sh
   cargo build --locked -p pear-cli --bin pear
   ```

2. Run an example.

   ```sh
   target/debug/pear run examples/fibonacci.pr
   ```

If the build does not find LLVM, set `LLVM_SYS_201_PREFIX` to the LLVM 20 directory. Refer to [environment variables](/commands#environment-variables).

## Next step

Pear is ready. Write [your first program](/first-program). Then add Pear to [your editor](/editor).
