---
draft: false
title: '3.3. Functions'
created: 2026-11-30T00:00:00
updated: 2026-11-30T00:00:00
tags: [Programming Languages, Rust]
tz: "America/New_York"
order: 3.3
---

# Functions

- `main` is entrypoint function of many programs.
- `fn` keyword declares new functions.
- Rust doesn't care where you define your functions, before or after, only that they are in scope of the caller.
  ```rust
  fn main() {
      println!("Hello, world!");

      another_function();
  }

  fn another_function() {
      println!("Another function.");
  }
  ```
- In function signatures, the type of each argument _must_ be declared.
  - Rust does this deliberately so the compiler can better infer types and give helpful error messages.

## Statements & Expressions

- Rust is an expression-based language, so it is important to understand the distinction between expressions and statements.
  - Statements are instructions that perform some action and do not return a value.
  - Expressions evaluate to a resultant value.

### Statements

```rust
fn main() {
    let y = 6;
}
```
- Here, `let y = 6;` is a statement, so creating a variable and assigning a value to it with the `let` keyword is a statement.
- Function definitions are also statements, the entire preceding example is a statement in itself (however, _calling_ a function is _not_ a statement).
- Statements do not return values.
  - Therefore you can't assign a `let` statement to another variable, as the following code tries to do; you'll get an error:
    ```rust
    fn main() {
        let x = (let y = 6);
    }
    ```
    ```
    $ cargo run
        Compiling functions v0.1.0 (file:///projects/functions)
    error: expected expression, found `let` statement
    --> src/main.rs:2:14
      |
    2 |     let x = (let y = 6);
      |              ^^^
      |
      = note: only supported directly in conditions of `if` and `while` expressions

    warning: unnecessary parentheses around assigned value
    --> src/main.rs:2:13
      |
    2 |     let x = (let y = 6);
      |             ^         ^
      |
      = note: `#[warn(unused_parens)]` on by default
    help: remove these parentheses
      |
    2 -     let x = (let y = 6);
    2 +     let x = let y = 6;
      |

    warning: `functions` (bin "functions") generated 1 warning
    error: could not compile `functions` (bin "functions") due to 1 previous error; 1 warning emitted
    ```
  - The `let y = 6;` statement does not return a value, so there isn't anything for `x` to bind to.
    - This is different from what happens in languages like C or Ruby where the assignment returns the value of the assignment. In those languages `x = y = 6` would assign both `x` and `y` to the value of `6`.
      - This is interesting, it seems that C and Ruby might be statement-based languages then? Also interesting that assignment returns the value of assignment. Is this how `+=` works or is evaluated? So assignment might be a function in a way? Are functions only expressions if they return something? So `void` functions wouldn't return anything and therefore be statements instead? Does this have any relation with the use of the term "pure" in these contexts?

### Expressions

- Expressions evaluate to a value.
- Consider a math operation such at `5 + 6` which is an expression that evaluates to `11`.
- Expressions can be part of statements such as the `6` in the statement `let y = 6;`, which is an expression that evalues to (itself?) `6`.
- Calling a function or macro is an expression.
- A new scope block created with curly brackets is an expression.

  ```rust
  fn main() {
      let y = {
          let x = 3;
          x + 1
      };

      println!("The value of y is: {y}");
  }
  ```
  - This expression:
    ```rust
    {
        let x = 3;
        x + 1
    }
    ```
    - Is a block that evaluates to `4`.
    - That value gets bound to `y` as a part of the `let` statement.
    - Note that `x + 1` is without a semicolon at the end, which is because expressions do not include semicolons.
      - If you add a semicolon to the end of an expression, you turn it into a statement, and it will not return a value. Keep this is mind as you explore function return values and expressions next.
        - Does this extend to all languages or is this just how Rust does it.

### Functions & Return Values

- Functions can return values to code that calls them.
- We do not name return values but we must declare their type after `->`.
- In Rust, the return value of the function is synonymous with the value of the final expression in the block of the body of a function.
- You can return early from a function by using the `return` keyword and specificying a value, but most functions return the last expression implicitly.

  ```rust
  fn five() -> i32 {
      5 // No Semicolon (Expression
  }

  fn main() {
      let x = five();

      println!("The value of x is: {x}");
  }
  ```
  ```
  $ cargo run
      Compiling functions v0.1.0 (file:///projects/functions)
          Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.30s
              Running `target/debug/functions`
  The value of x is: 5
  ```
  - Apparently, just `5` is a valid function in Rust.
  - The `5` in `five()` is the function's return value, which is why the return type is `i32`.
    - First, the line `let x = five();` shows that we are using the return value of a function to initialize a variable. Because `five()` returns `5`, this statement is the same as `let x = 5;`.
    - Second, the `five()` function has no parameters and defines the type of the return value. The body of the function is a lonely `5` with no semicolon because it's an expressions whose value we want to return.

```rust
fn main() {
    let x = plus_one(5);
    println!("The value of x is: {x}");
}

fn plus_one(x: i32) -> i32 {
    x + 1 // No Semicolon (Expression)
}
```
- Running this code will print `The value of x is: 6`. But what happens if we place a semicolon at the end of `x + 1`, changing it from an expression to a statement?

  ```rust
  fn main() {
      let x = plus_one(5);
      println!("The value of x is: {x}");
  }

  fn plus_one(x: i32) -> i32 {
      x + 1; // Semicolon (Statement)
  }
  ```
  - Compiling this code will produce the following error:
    ```
    $ cargo run
        Compiling functions v0.1.0 (file:///projects/functions)
    error[E0308]: mismatched types
    --> src/main.rs:7:24
      |
    7 | fn plus_one(x: i32) -> i32 {
      |    --------            ^^^ expected `i32`, found `()`
      |    |
      |    implicitly returns `()` as its body has no tail or `return` expression
    8 |     x + 1;
      |          - help: remove this semicolon to return this value

    For more information about this error, try `rustc --explain E0308`.
    error: could not compile `functions` (bin "functions") due to 1 previous error

    ```
    - The main error message, `mismatched types`, reveals the core issue with this code. The definition of the function `plus_one` says that it will return an `i32`, but statements don’t evaluate to a value, which is expressed by `()`, the unit type. Therefore, nothing is returned, which contradicts the function definition and results in an error. In this output, Rust provides a message to possibly help rectify this issue: It suggests removing the semicolon, which would fix the error.