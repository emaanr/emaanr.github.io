---
draft: false
title: '4.1. What Is Ownership?'
created: 2026-12-31T00:00:00
updated: 2026-12-31T00:00:00
tags: [Rust]
tz: "America/New_York"
order: 4.1
---

> <a href="https://rust-book.cs.brown.edu/ch04-01-what-is-ownership.html" target="_blank" rel="noopener noreferrer">4.1. What Is Ownership?</a>

# What Is Ownership?

- The Rust Book describes ownership as a discipline for ensuring the safety of Rust programs.
- They illustrate this by laying out what makes a Rust program safe (or unsafe).

## Safety as Absence of Undefined Behavior

- "Undefined Behavior" (UB) occurs when a computer program executes code for which the programming language specification places no requirements on what must happen.
- "When a program like this is executed by an interpreter, then reading `x` before it's defined would raise an exception such as Python's `NameError` or Javascript's `ReferenceError`. But exceptions come at a cost. Each time an interpreted program reads a variable, then the interpreter must check whether that variable is defined."
- "Rust's goal is to compile programs into efficient binaries that require as few runtime checks as possible. Therefore Rust does not check at runtime whether a variable is defined before being used. Instead, Rust checks at compile-time."

### Safe

```rust
fn read(y: bool) {
    if y {
        println!("y is true!");
    }
}

fn main() {
    let x = true;
    read(x);
}
```
- This program produces x86 assembly code that looks something like this:

  ```
  main:
      ; ...
      mov     edi, 1
      call    read
      ; ...

  ```
  - `mov edi, 1`: Move the number `1`, representing `true`, into register called `edi`.
  - `call read`: Call the `read` function, which expects its first argument `y` to be in the `edi` register.


### Unsafe

```rust
fn read(y: bool) {
    if y {
        println!("y is true!");
    }
}

fn main() {
    read(x); // oh no! x isn't defined!
    let x = true;
}
```
```
error[E0425]: cannot find value `x` in this scope
```
- This program produces x86 assembly code that looks something like this:
  
  ```
  main:
      ; ...
      call    read
      mov     edi, 1    ; mov is after call
      ; ...
  ```
  - "This program is unsafe because `read` will expect `edi` to be a boolean, which is either the number `0` or `1`. But `edi` could be anything: `2`, `100`, `0x1337BEEF`. When `read` wants to use its argument `y` for any purpose, it will immediately cause ***UNDEFINED BEHAVIOR!***"

### Goals

- The Rust Book expresses two goals.

#### Goal 1

> "**A foundational goal of Rust is to ensure that your programs never have undefined behavior.**"

- "Rust doesn't specify what happens if you try to run if `y { .. }` when `y` isn't true or false. That behavior, or what happens after executing the instruction, is undefined. Something will happen, for example:
  - The code executes without crashing, and no one notices a problem.
  - The code immediately crashes due to a segmentation fault or another kind of operating system error.
  - The code executes without crashing, until a malicious actor creates the right input to delete your production database, overwrite your backups, and steal your lunch money."
- "Undefined behavior is especially dangerous for low-level programs with direct access to memory. About 70% of reported security vulnerabilities in low-level systems are caused by memory corruption, which is one form of undefined behavior."

#### Goal 2

> "A secondary goal of Rust is to prevent undefined behavior at compile-time instead of run-time."

- "This goal has two motivations:
  1. Catching bugs at compile-time means avoiding those bugs in production, improving the reliability of your software.
  2. Catching bugs at compile-time means fewer runtime checks for those bugs, improving the performance of your software."

## Ownership as a Discipline for Memory Safety

- "Since safety is the absence of undefined behavior, and since ownership is about safety, then we need to understand ownership in terms of the undefined behaviors it prevents."
- The Rust Reference maintains a large list of "Behavior considered undefined", but this section focuses operations on memory.
- "Rust provides a particular way to think about memory. Ownership is a discipline for safely using memory within that way of thinking. The rest of this chapter will explain the Rust model of memory."

## Variables Live in the Stack

- Variables live in frames.
- A frame is a mapping from variables to values within a single scope.
  - Frames are organized onto a **stack** of currently-called-functions.
- Deallocation occurs when a function returns.
  - Is also called **freeing** or **dropping**.
- This sequence of frames is called a stack because the most recent frame added is always the next frame freed (in a way, "processed" or "executed").
- Note that in reality the Rust compiler may also put `n` or `x` into a register rather than a stack frame.
  
  ```rust
  fn main() {
      let n = 5; // L1
      let y = plus_one(n); // L3
      println!("The value of y is: {y}");
  }

  fn plus_one(x: i32) -> i32 {
      x + 1 // L2
  }
  ```
  - An example of a single scope is a function:
    - The frame for `main`:
      - `// L1` holds `n = 5`
      - `// L3` holds `n = 5; y = 6;`
    - The frame for `plus_one`:
      - `// L2` holds `x = 5`

### Pass-by-Copy

- Rust is a language that is _strictly_ "pass-by-value".
- When an expression reads a variable, the variable's value is _copied_ from its slot in the stack frame.
  
  ```rust
  fn main() {        // | Stack |
      let a = 5;     // |-------|
      let mut b = a; // | main  |
      b += 1;        // | a = 5 |
  }                  // | b = 6 |
  ```
  - The value of `a` is copied into `b`, and `a` is left unchanged, even after changing `b`.

## Boxes Live in the Heap

- Copying data (like a 1 million element array) can take up a lot of memory.
- To transfer access without copying it, Rust uses pointers to allocate memory on the heap where data can live indefinitely.
- Rust provides construct `Box` for putting data on the heap.

## Rust Does Not Permit Manual Memory Management

- "Memory Management" is the process of allocating and deallocating memory.
- Doing so "Manual"-ly means the programer is responsible for ensuring memory is deallocated correctly.
- Stack frames are automatically managed by Rust.
  - When a function is called, Rust allocates a stack frame.
  - When the call ends, Rust deallocates the stack frame.
- Manual memory management can cause issues like memory leaks and segmentation faults.

## A Box's Owner Manages Deallocation

> **Box Deallocation Principle**:
> - "_If a variable **owns** a box_, when Rust deallocates the variable’s frame, then Rust deallocates the box’s heap memory."

```rust
let a = Box::new([0; 1_000_000]);
let b = a;
```
- When `a` is bound to `Box::new([0; 1_000_000])`, `a` ***owns*** the box.
- The statement let `b = a` ***moves*** ownership of the box from `a` to `b`.
- When the scope of `b` ends, Rust will deallocate the box only once on behalf of `b`.

## Collections Use Boxes

- Boxes are used by Rust data structures such as `Vec`, `String`, and `HashMap` to hold a variable number of elements.

## Variables Cannot Be Used After Being Moved

> **Moved Heap Data Principle**:
> - "If a variable `x` moves ownership of heap data to another variable `y`, then `x` cannot be used after the move."

```rust
fn main() {
    let first = String::from("Emaan");
    let full = add_last(first);
    println!("{full}, originally {first}"); // L1
}

fn add_last(mut name: String) -> String {
    name.push_str(" Rana");
    name
}
```
```
error[E0382]: borrow of moved value: `first`
```
- Variable `first` is passed as an argument to the function `add_last`, which ***moves*** ownership of  `String::from("Emaan");` from `first` to `add_last(first);`.
- This means that `String::from("Emaan");` is owned by the `add_last(first);` stack frame, not the `main` stack frame.
- Once this ownership is moved, `first` now points to deallocated memory, which is _only_ a problem _if_ the program tries to use `first` (`// L1`) once it enters this state, which will cause a compile-time error.

## Cloning Avoids Moves

- A way to avoid moving data is to _clone_ it using the `.clone()` method.
  
  ```rust
  fn main() {
      let first = String::from("Emaan");
      let first_clone = first.clone(); // L1
      let full = add_last(first_clone); // L2
      println!("{full}, originally {first}");
  }

  fn add_last(mut name: String) -> String {
      name.push_str(" Rana");
      name
  }
  ```
  - `// L1`: The `first_clone` deep copies the string data into a new heap allocation rather than shallow copying it.
  - `// L2`: While `first_clone` has been moved and invalidated by `add_last`, the original `first` variable is unchanged and safe to continue using.
  

## Summary

- "Ownership is primarily a discipline of heap management (in another sense, ownership is a discipline of pointer management):
  - All heap data must be owned by exactly one variable.
  - Rust deallocates heap data once its owner goes out of scope.
  - Ownership can be transferred by moves, which happen on assignments and function calls.
  - Heap data can only be accessed through its current owner, not a previous owner."