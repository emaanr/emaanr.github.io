---
draft: false
title: '1.3. Hello, Cargo!'
created: 2026-11-30T00:00:00
updated: 2026-11-30T00:00:00
tags: [Programming Languages, Rust]
tz: "America/New_York"
order: 1.3
---

# 1.3. Hello, Cargo!

- `cargo` is Rust's build system and package manager.
- `cargo new <project_name>` to create new project.
- `Cargo.toml` to declare things like `[package]` `name`, `version`, `edition` (of Rust to use), as well as `[dependencies]`.
- `cargo build` to build project.
- `./target/debug/<project_name>` to run built project.
- `cargo run` to do `cargo build` and run built project in one command.
  - Doesn't rebuild library before running it if no changes detected, otherwise, rebuilds it before running it.
- `cargo check` to check if code compiles, without producing executable like `cargo build` and `cargo run` do.
- `cargo build --release` to build for release with optimizations.
  - Creates executable at `target/release` instead of `target/debug`.
  - Optimizations make executable faster but compile time longer.