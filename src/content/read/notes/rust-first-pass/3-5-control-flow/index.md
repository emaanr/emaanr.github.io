---
draft: false
title: '3.5. Control Flow'
created: 2026-12-30T00:00:00
updated: 2026-12-30T00:00:00
tags: [Rust]
tz: "America/New_York"
order: 3.5
---

> <a href="https://rust-book.cs.brown.edu/ch03-05-control-flow.html" target="_blank" rel="noopener noreferrer">3.5. Control Flow</a>

# Control Flow

- It seems that Rust doesnt require parentheses for control flow constructs, although they may be useful for specificity when using logical operators like `&&` and `||`.
  - The Rust compiler will throw a warning for any unnecessary parentheses usages.
    - Idiomatic Rust: `if a && b { ... }`
    - Throws Warning: `if (a && b) { ... }`
    - No Warning: `if (a || b) && c { ... }`
      - Necessary to override `&&` having higher precedence than `||`.
- Rust supports:
  - The standard programming language keywords `if`, `else`, `else if`.
  - A keyword called `loop`.

## `if` & `else`

- Code blocks associated with the conditions in `if` expressions are sometimes called _arms_, similarly to the _arms_ in `match` expressions.
- Rust requires that the condition is of type `bool`.
  - Other languages might perform implicit type coercion from integer `0` to `false` and any other integer to `true`, but Rust does not have this concept of "truthy" or "falsy" values.
- Because `if` is an expression, it can be used on the right side of a `let` statement to assign the outcome to a variable.

  ```rust
  fn main() {
      let condition = true;
      let number = if condition { 6 } else { 7 };

      println!("The value of number is: {number}");
  }
  ```
- Recall that code blocks evaluate to the last expression in them, and numbers by themselves are also expressions.
  - Literal Expressions: `6`, `7`
  - Block Expressions: `{ 6 }`, `{ 7 }`
  - `if` Expression: `if condition { 6 } else { 7 }`
- Also note that both arms of the conditional must be of the same type, type mismatches will cause compile-time error.

  ```rust
  fn main() {
      let condition = true;

      let number = if condition { 6 } else { "seven" };

      println!("The value of number is: {number}");
  }
  ```
  ```
  Compiling branches v0.1.0 (file:///projects/branches) error[E0308]: `if` and `else` have incompatible types
  ```

### Question

- True/False: Executing these two pieces of code results in the same value for x.
  - Snippet 1:

    ```rust
    let x = if cond { 1 } else { 2 };
    ```
  - Snippet 2:

    ```rust
    let x;
    if cond {
        x = 1;
    } else {
        x = 2;
    }
    ```
  - ***True***.
    - **Context:** The first if-expression is a more concise way of representing the behavior of the second if-statement.
    - **Note:** Rust does not require `x` to be initially declared with `let mut` in the second snippet. This is because Rust can determine that `x` is only ever assigned once, since only one branch of the `if`-statement will ever execute.

## `loop`

- Rust provides the keyword `loop` for executing code blocks either forever or until explicitly programmed to stop.
- Within the `loop` body:
  - Keyword `break` can be used to stop executing the `loop`.
  - Keyword `continue` can be used to tell the program to skip over any remaining code in the current iteration of the `loop` and go to, or, "continue" to the next iteration.
  - Keyword `return` can be used to exit the current function, in contrast with `break` which _only_ exits the `loop`.
- A `loop` is an expression, so Rust lets you attach an expression after `break` to be passed to code outside of the `loop`.

  ```rust
  fn main() {
      let mut counter = 0;

      let result = loop {
          counter += 1;

          if counter == 10 {
              break counter * 2;
          }
      };

      println!("The result is {result}");
  }
  ```
  - Here, on `break`, the value of the expression `counter * 2` is returned and assigned to the value of `result`.

### Labels

- In the case of `loop`s within `loop`s, any `break` and `continue` keywords will apply to the innermost loop (or scope) at that point.
- Loop labels can be used to specify a `loop` that can then be used with `break` and `continue`, which we may want to do sometimes if an inner `loop` needs to `break` out of an outer (parent) `loop`.
- Must begin with a single quote `'`.

  ```rust
  fn main() {
      let mut count = 0;
      'counting_up: loop {
          println!("count = {count}");
          let mut remaining = 10;

          loop {
              println!("remaining = {remaining}");
              if remaining == 9 {
                  break;
              }
              if count == 2 {
                  break 'counting_up;
              }
              remaining -= 1;
          }

          count += 1;
      }
      println!("End count = {count}");
  }
  ```
  ```
  count = 0
  remaining = 10
  remaining = 9
  count = 1
  remaining = 10
  remaining = 9
  count = 2
  remaining = 10
  End count = 2
  ```

## `while`

- Use a `while`-loop for conditional loops.
- Implicitly `break`s once the condition becomes `false`.

  ```rust
  fn main() {
      let mut number = 3;

      while number != 0 {
          println!("{number}!");
          number -= 1;
      }

      println!("LIFT OFF !!!");
  }
  ```
- The `while` construct can be used to loop over the elements of a collectionm such as an array.

  ```rust
  fn main() {
      let a = [10, 20, 30, 40, 50];
      let mut index = 0;

      while index < 5 {
          println!("The value is: {}", a[index]);
          index += 1;
      }
  }
  ```
  - This approach to iterating over a collection is error-prone.
  - Slow as well because the compiler adds runtime code to perform the conditional check of whether the index is within the bounds of the array on every iteration through the loop.

## `for`

- A `for` loop can be used to execute a block of code a predetermined number of times.

  ```rust
  fn main() {
      let a = [10, 20, 30, 40, 50];

      for element in a {
          println!("The value is: {element}");
      }
  }
  ```
  - More concise and less error-prone, the size of array `a` can change independently of us needing to change anything else in the code.
  - The generated machine code is also more efficient by eliminating the explicit comparison of the index with the length of the array on every iteration.
- Can also be used when some code needs to be run a certain number of times.

  ```rust
  fn main() {
      for number in (1..4).rev() {
          println!("{number}!");
      }
      println!("LIFT OFF !!!");
  }
  ```
  - Uses `Range`, a type provided by the Rust standard library.
    - `start..end`: Inclusive start, exclusive end.
      ```rust
      for number in (1...4).rev() {}
      ```
    - `start..=end`: Inclusive start and end (`RangeInclusive`).
      ```rust
      for number in (1...=3).rev() {}
      ```
  - Uses the `rev()` iterator method to iterate over the range in reverse order.