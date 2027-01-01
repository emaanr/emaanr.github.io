---
draft: false
title: '3.2. Data Types'
created: 2026-10-26T00:00:00
updated: 2026-10-26T00:00:00
tags: [Rust]
tz: "America/New_York"
order: 3.2
---

> <a href="https://rust-book.cs.brown.edu/ch03-02-data-types.html" target="_blank" rel="noopener noreferrer">3.2. Data Types</a>

# Data Types

- There are "scalar" and "compound" data type subsets
- Rust is _statically typed_, meaning it must know the types of all variables at compile-time
  - Compiler can usually infer based on value and usage, but in cases where many types are possible, must be explicit. I.e. `let guess: u32 = "42".parse().expect("Not a number!");`

## Scalar

- "Scalar" types represent a single value, of which Rust has four primary scalar types: integers, floating-point numbers, Booleans, and characters.

### Integers

- Number literals can be written like so:
  - Decimal: `98_222`, where the `_` is purely for readability and processed as `98222` otherwise.
  - Hex: `0xfff`
  - Octal: `0o77`
  - Binary: `0b1111_0000`, similar idea here with `_` for readability.
  - Byte (`u8` only): `b'A'`
- Integer types default to `i32`, which is a signed 32-bit integer.
- Note the special `isize` and `usize` architecture-dependent integer types.

#### Integer Overflow

- Behavior differs depending on compilation in debug mode or not.
  - Debug Mode: Compiler checks for overflow, causing `panic!` if detected.
  - Release Mode (`--release`): Compiler doesn't check for overflow, and instead performs "2's complement wrapping", that is, value `256` in a `u8` type becomes `0`, so on so forth (mod 256 in a sense).
  - The standard library offers families of methods for handling possibility of overflow.

### Floating-Points

- Floating-Point types default to `f64` since on modern CPUs, it is roughly the same speed as `f32`, but capable of more precision.
- Represented according to IEEE-754 standard.

### Boolean

- Specified with `bool` and can be `true` or `false`

### Chararacter

- The `char` is the most primitive alphabetic type.
- There is a difference between single quote and double quote declarations.
  - Single Quote (`''`): `char` literal
  - Double Quote (`""`): String literal
- 4 bytes in size and represents a Unicode scalar value, which means it can represent more than just ASCII, such as accented letters, Chinest, Japanese, Korean, Emojis, and zero-width spaces.
- Note that human intuition for "character" does not translate exactly to what the `char` type actually is.

## Compound

- "Compound" types can group multiple values into one type, of which Rust has two primitive types: tuples and arrays.

### Tuples

- A "tuple" is a general way of grouping values with a variety of types into one compound type.
- Fixed length, once declared, cannot grow or shrink
- Comma-separated list of values inside parenthesis, where each position has its own associated type, optionally annotated. I.e. `fn main() { let tup: (i32, f64, u8) = (500, 6.4, 1); }`
  - Variable `tup` binds to the entire tuple since it is considered a single compound type element.
- Values can be extracted like so by using a pattern with `let` called _destructuring_:

  ```rust
  fn main() {
    let tup = (500, 6.4, 1);
    let (x, y, z) = tup;
    println!("The values of the tuple are, ({x}: i32, {y}: f64, {z}: i32)");
  }
  ```
- Tuple values can also be accessed directly via `.` notation, followed by the index to access:

  ```rust
  fn main() {
    let x: (i32, f64, u8) = (500, 6.4, 1);
    let five_hundred = x.0;
    let six_point_four = x.1;
    let one = x.2;
  }
  ```

- A mutable tuple's individual elements can be modified:

  ```rust
  fn main() {
    let mut x: (i32, i32) = (1, 2);
    x.0 = 0;
    x.1 += 5;
    // Results in x = (0, 7)
  }
  ```

#### Unit Type `()`

- TODO: Briefly mentioned, revisit, seems a bit involved

### Arrays

- Another way of representing a collection of multiple values as a compound type.
- Unlike tuple, every element _must_ have the same type.
- Fixed length (unlike some other languages).
- Declared as per usual: `let arr = [1, 2, 3, 4, 5];` and accessed via indices as per usual: `arr[0]; // 1`
- Allocated on the stack rather than the heap.
- Not as flexible as vector type, which is a similar collection provided by the standard library that is allowed to grow or shrink because its contents live on the heap.
- Array type annotation done like so: `let arr: [i32; 5] = [1, 2, 3, 4, 5];` where `i32` is the type and `5` is the fixed length of the array (number of elements).
- Can initialize with the same value like so: `let arr = [3; 5];` which produces `let arr = [3, 3, 3, 3, 3];`
- Single chunk of contiguous memory of a known, fixed size, allocated on the stack.
- Accessing an array index that is out of bounds causes a runtime-error.
  - Example of Rust's memory safety principles, other low-level languages don't check for this, resulting in accessing invalid memory, i.e. `SEGFAULT`.