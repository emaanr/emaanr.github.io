---
draft: false
title: '3.1. Variables & Mutability'
created: 2026-10-26T00:00:00
updated: 2026-10-26T00:00:00
tags: [Rust]
tz: "America/New_York"
order: 3.1
---

> <a href="https://rust-book.cs.brown.edu/ch03-01-variables-and-mutability.html" target="_blank" rel="noopener noreferrer">3.1. Variables & Mutability</a>

# Variables & Mutability

- Variables are immutable by default
  - Can't change bound value
  - Causes compile-time error
- Variables must be explicitly declared mutabled using `mut` like so `let mut x = val`
- Constants are always immutable
  - Declared with `const` keyword
  - Not allowed to use `mut`, causes compile-time error
  - Type _must_ be annotated
  - Declarable at any scope
  - Can only be set to a constant expression, values computed at runtime not allowed
  - Valid for entire program runtime within declared scope
- Keyword `let` only declarable in function-scope
- Shadowing supported
  - Use `let` with same variable name
  - Shadowing differs from using `mut` since shadowing requires use of `let` during reassignment, causes compile-time error
    - By using `let`, can perform some transformations on a value while preserving immutability after resolution
    - Effectively creating a new variable when using the `let` keyword, allows us to change type of value while preserving the access name. I.e. `let spaces = "   "; let spaces = spaces.len();`
      - Using `mut` causes a compile-time error due to variable type mutation, which is not allowed with `mut`