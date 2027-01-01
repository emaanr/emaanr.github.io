---
draft: false
title: '3.3. Functions'
created: 2026-11-30T00:00:00
updated: 2026-12-08T00:00:00
tags: [Rust]
tz: "America/New_York"
order: 3.3
---

> <a href="https://rust-book.cs.brown.edu/ch03-03-how-functions-work.html" target="_blank" rel="noopener noreferrer">3.3. Functions</a>

# Functions

- `fn`: Keyword used to declare functions.
- `main`: Conventional language-level entry point of a program.
  - `#![no_main]`: Crate-level attribute that disables the generation of the standard main entry point, allowing for alternative entry points.
- Function declaration order doesn't matter so long as the called function is in scope of the caller.
- Function signatures require parameter types to be declared.
  - Deliberate language design choice to enable the compiler to better infer types elsewhere in the program and provide helpful error messages.

## Statements & Expressions

- Rust is an "expression-based" language.
  - **Statements:** Instructions that perform some action and do not return a value.
  - **Expressions:** Evaluate to a resultant value.
  - **Expression Statement**: A statement that consists of an expression whose resulting value is discarded (such as `6 + 7;` by itself).
- Function bodies consist of a sequence of statements, optionally ending in a tail expression.

### Statements

```rust
fn age() {
  let emaan = 27;
}
```

- Statement: `let emaan = 27;`
  - Variable declaration/binding.
- Item: `fn age() { ... }`
  - Function definition itself. Items can also appear as statements within blocks.
- Expression: `age()`
  - Calling the function.

```rust
fn main() {
  let age = (let emaan = 27);
}
```
```
error: expected expression, found `let` statement
```

- `let emaan = 27` does not evaluate to a value, so there is nothing for `age` to bind to.
- In languages like C and Ruby, assignment expressions evaluate to the assigned value, allowing for chained assignments such as `age = emaan = 27`.
  - In Rust, assignment expressions evaluate to `()` (unit) instead.

### Expressions

- Expressions evaluate to values.
  - Literals: `67` evaluates to the integer value `67`.
  - Arithmetic Operations: `6 + 7` evaluates to `13`.
  - Function calls such as `age()`.
  - Expression-producing macro calls such as `println!("Hello")`.
  - Blocks/Scopes (`{ ... }`).
- Expressions can exist within statements.
  - In `let emaan = 27;`, the literal expression `27` is evaluated and its value is bound to `emaan` as part of the `let` statement.

#### Block Expressions

```rust
fn birthday() {
  let emaan = {
    let age = 26;
    age + 1
  };
}
```

- The block is itself an expression that evaluates to `27`.
  - The resultant value of the block is determined by its final, or "tail", expression, `age + 1`.
  - That value is bound to `emaan` as part of the `let` statement.
- Notice the absence of a semicolon after `age + 1`.
  - Appending a semicolon makes it an expression statement, discarding the resultant value.
  - A block without a tail expression ordinarily evaluates to `()` (unit).

```rust
let emaan = {
  let age = 26;
  age + 1 // No Semicolon (Expression)
}; // emaan = 27

let rana = {
  let age = 26;
  age + 1; // Semicolon (Statement)
}; // rana = ()
```
- `age + 1` is an expression of type `i32`.
- `age + 1;` is an expression statement.
- The first block expression evaluates to `27` (`i32`).
- The second block expression evalutes to `()` (unit).

## Return Values

- Return types are declared in function signatures following `->`.
  - Return values themselves are not named.
  - Omitting the return type implies a return type of `()`.
- A function implicitly returns the value of its body's tail expression.
  - If execution reaches the end of the function without a tail expression, the implicit return value is `()` (unit).
- The `return` keyword can be used to explicitly return a value (and exit the function early).

```rust
fn year() -> i32 {
  2026 // No Semicolon (Expression)
}

fn main() {
  let year = year();
  println!("The year is {year}");
}
```

- The literal expression `2026` constitutes the entire body of `year()` and its implicit return value.
- Since calling a function is an expression, `let year = year();` is effectively equivalent to the statement `let year = 2026;` in this example.

### Expressions & Return Values

```rust
fn birthday(age: i32) -> i32 {
  age + 1
}
```
- Calling `birthday(26)` evaluates to `27`.

```rust
fn birthday(age: i32) -> i32 {
  age + 1;
}
```
```
error[E0308]: mismatched types
  |
  | fn birthday(age: i32) -> i32 {
  |                          ^^^ expected `i32`, found `()`
```

- The semicolon makes `age + 1` an expression statement, discarding its resultant value.
- Without a tail expression or explicit return, the function body evaluates to `()`.
- This conflicts with the declared return type of `i32`, resulting in a compile-time `mismatched types` error.