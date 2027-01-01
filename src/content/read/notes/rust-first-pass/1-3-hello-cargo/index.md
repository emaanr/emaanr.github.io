---
draft: false
title: '1.3. Hello, Cargo!'
created: 2026-11-30T00:00:00
updated: 2026-11-30T00:00:00
tags: [Rust]
tz: "America/New_York"
order: 1.3
---

> <a href="https://rust-book.cs.brown.edu/ch01-03-hello-cargo.html" target="_blank" rel="noopener noreferrer">1.3. Hello, Cargo!</a>

# Hello, Cargo!

- `cargo`
  - Rust's build system and package manager.
- `cargo new <project_name>`
  - Create new project.
- `Cargo.toml`
  - Declare things like `[package]` `name`, `version`, `edition` (of Rust to use), as well as `[dependencies]`.
- `cargo build`
  - Build project.
- `./target/debug/<project_name>`
  - Run built project.
- `cargo run`
  - Run `cargo build` and `./target/debug/<project_name>` (built project) in one command.
  - Doesn't rebuild library before running it if no changes detected, otherwise, rebuilds it before running it.
- `cargo check`
  - Check if code compiles, without producing executable like `cargo build` and `cargo run` do.
- `cargo build --release`
  - Build for release with code optimizations.
  - Creates executable at `target/release` instead of `target/debug`.
  - Optimizations make executable faster but compile time longer.