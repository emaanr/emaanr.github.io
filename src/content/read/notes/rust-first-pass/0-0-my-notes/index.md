---
draft: false
title: '0.0. My Notes'
created: 2026-12-31T00:00:00
updated: 2026-12-31T00:00:00
tags: [Rust]
tz: "America/New_York"
order: 0.0
---

# 0.0. My Notes

> I'll clean ths up later, just dumping some extra mental processing.

## 4.1. What Is Ownership?

- Rust "traits" seems to be like interfaces, in that they define a contract that types can satisfy.
- Rust has two ways to declare a variable, `let` and `const` which have different requirements.
  - `const` is always immutable, requires the type of it to be annotated explicitly when used, and its value must be evaluable at compile time (can't set it to a value that is indeterminable until runtime).
  - `let` is immutable by default but can be mutable by using `let mut`, it's value can also be determined at runtime.
    - `mut` says that the value bound to this variable can be reassigned.
    - In a different way, we can use `let` to introduce a new variable binding that shadows a previous binding of the same name.
      - I.e. We can take the variable name `x` in `let x = 1` and shadow it like so `let x = 'x'` which means that we can no longer call `x` and expect `1` once it has been shadowed. The shadowing can also happen just within an inner scope while retaining the prior value in outer scopes.
    - In contrast, `let mut`, while reassignable, requires that all assignments retain a consistent type.
    - Concisely, shadowing (`let x = ?` followed by another `let x = ?`) creates a new binding, whereas reassignment (`let mut`) modifies an existing binding.
- Reassignment:
  
  ```rust
  let mut x = 1;
  x = 2;     // Valid
  x = 'x';   // Invalid: type mismatch
  ```
- Shadowing:

  ```rust
  let x = 1;
  let x = 'x'; // Valid: new binding with the same name
  ```
- Shadowing w/ Scopes:
  
  ```rust
  let x = 1;

  {
      let x = 'x';
      println!("{x}"); // x
  }

  println!("{x}"); // 1
  ```
- Shadowing w/ Mutability Changes:
  
  ```rust
  let mut x = 1;
  x = 2;

  let x = x; // New, immutable binding
  x = 3;     // Invalid
  ```
- The prior came up again since this example was in chapter "4.1. What Is Ownership?":
  ```rust
  let a = Box::new([0; 1_000_000]);
  let b = a;
  ```
  - In this example, I was left wondering what exactly happens to `a` once the value is "move"-d to `b`, as well as why this was allowed when `let` is not `let mut`.
    - We know that certain types are pass-by-value in a "copy" sense, where the new binding gets a copy of the value, I.e. In `x = 0; y = x;`, `y` gets a copy of `0`, so both `x` and `y` have their own distinct copies of the value `0` and changing one of them I.e. `x += 1` does not alter the value of the other.
    - We also know that `Box` is heap allocated, which means most likely this is setting `a` to the address of the first byte of the `Box` being bound. So when `b` is set to `a` im assuming this means that Rust knows to point `b` to the `Box` and remove/invalidate `a` _at compile-time_ so that there is only one "owner" of that data, and the `Box` can later be safely freed _only once_ via having a distinct owner at all times.
    ```rust
    let a = Box::new([0; 1_000_000]);
    let b = a;

    println!("{a:?}"); // Error: borrow of moved value
    println!("{b:?}"); // Valid
    ```
  - It looks like `let mut` isn't required because moving a value is not the same as mutating it. You are not reassigning `a`, modifying the value bound to `a`, or changing the heap allocation. You are transferring ownership of the value from one binding to another.
- Rust is _strictly_ pass-by-value, we can see this with the distinction between "copy"-ing and "move"-ing during assignments.
- Rust requires memory to be allocated in a way that allows it to appropriately handle freeing it. If the memory is freed when the stack frame is dropped, then it makes sense why it enforces 1 owner at all times. That being said, the generalized version beyond stack frame would be lexical (and/or predicatable) scope, including parent structure or a single statement. You can apparently explicitly safely leak memory or step into `unsafe` code to manage it manually.