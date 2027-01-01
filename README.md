# Learning Fundamentals

My personal workspace for learning programming fundamentals. It has two parts:

- **Concepts:** JavaScript notes written as small, runnable files with comments and expected output.
- **Practice:** LeetCode problems solved in JavaScript, grouped by pattern.

## Table of Contents

- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [JavaScript Concepts](#javascript-concepts)
  - [Basics 1: Variables, Types and Built-ins](#basics-1-variables-types-and-built-ins)
  - [Basics 2: Arrays and Objects](#basics-2-arrays-and-objects)
  - [Basics 3: Functions and Scope](#basics-3-functions-and-scope)
- [LeetCode Practice](#leetcode-practice)
  - [Two Pointer](#two-pointer)

## Getting Started

You need [Git](https://git-scm.com/) and [Node.js](https://nodejs.org/). There are no packages to install.

```bash
git clone git@github.com:AjaY1NNS/learning-fundamental.git
cd learning-fundamental
node Javascript/01_basics/01_variables.js
```

Many examples are commented out. Uncomment a `console.log` line to see its result.

Most LeetCode files only define the solution function, so they print nothing when run. Add a call at the bottom of the file, or paste the solution into LeetCode.

## Project Structure

```text
.
├── Javascript/
│   ├── 01_basics/      # Variables, types, strings, numbers, dates
│   ├── 02_basics/      # Arrays and objects
│   └── 03_basics/      # Functions, scope, arrow functions, IIFE
└── LeetCode/
    └── two_pointer/    # Two pointer and related easy problems
```

## JavaScript Concepts

### Basics 1: Variables, Types and Built-ins

| # | Concept | What it covers | File |
|---|---------|----------------|------|
| 1 | Variables | `const`, `let`, `var`, undeclared variables | [01_variables.js](Javascript/01_basics/01_variables.js) |
| 2 | Data types | Strict mode, primitive and non-primitive types, `typeof` | [02_datatype.js](Javascript/01_basics/02_datatype.js) |
| 3 | Data types summary | `Symbol`, `BigInt`, reference types | [datatypes-summary.js](Javascript/01_basics/datatypes-summary.js) |
| 4 | Type conversion and operators | Number, string and boolean conversion, arithmetic, increment | [03_conversionOperations.js](Javascript/01_basics/03_conversionOperations.js) |
| 5 | Comparison | `==` vs `===`, comparing `null`, `undefined` and `NaN` | [04_comparison.js](Javascript/01_basics/04_comparison.js) |
| 6 | Stack and heap memory | Copy by value vs by reference | [heap_stack_memory.js](Javascript/01_basics/heap_stack_memory.js), [diagram](Javascript/01_basics/Stack-Heap-memory-drawing.png) |
| 7 | Strings | Template literals and common string methods | [05_string.js](Javascript/01_basics/05_string.js) |
| 8 | Numbers and Math | `Number` properties and methods, `Math`, random ranges | [06_num_and_manth.js](Javascript/01_basics/06_num_and_manth.js) |
| 9 | Date and time | Creating dates, timestamps, `toLocaleString` formatting | [07_date_and_time.js](Javascript/01_basics/07_date_and_time.js) |

### Basics 2: Arrays and Objects

| # | Concept | What it covers | File |
|---|---------|----------------|------|
| 1 | Arrays, part 1 | Adding and removing items, `join`, `slice` vs `splice` | [01_array.js](Javascript/02_basics/01_array.js) |
| 2 | Arrays, part 2 | `concat`, spread, `flat`, `Array.isArray`, `Array.from`, `Array.of` | [02_array.js](Javascript/02_basics/02_array.js) |
| 3 | Objects, part 1 | Object literals, symbol keys, property access, `Object.freeze`, methods | [03_object.js](Javascript/02_basics/03_object.js) |
| 4 | Objects, part 2 | Nested objects, merging, keys/values/entries, destructuring | [04_object.js](Javascript/02_basics/04_object.js) |

### Basics 3: Functions and Scope

| # | Concept | What it covers | File |
|---|---------|----------------|------|
| 1 | Functions | Parameters, return values, defaults, rest parameters, passing objects and arrays | [01_funcations.js](Javascript/03_basics/01_funcations.js) |
| 2 | Scope and hoisting | Block scope, nested functions, calling functions before declaration (ends with an intentional `ReferenceError`) | [02_scope.js](Javascript/03_basics/02_scope.js) |
| 3 | Arrow functions and `this` | `this` in methods, functions and arrow functions, implicit return, `globalThis` | [03_arrow.js](Javascript/03_basics/03_arrow.js) |
| 4 | IIFE | Named, arrow and parameterised IIFEs, avoiding global scope pollution | [04_iife.js](Javascript/03_basics/04_iife.js) |

## LeetCode Practice

### Two Pointer

| LeetCode # | Problem | Approach | Solution |
|------------|---------|----------|----------|
| 26 | [Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) | Compare neighbours, remove duplicates with `splice` | [remove-duplicates-from-sorted-array.js](LeetCode/two_pointer/remove-duplicates-from-sorted-array.js) |
| 125 | [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) | Clean the string, then compare from both ends | [valid-palindrome.js](LeetCode/two_pointer/valid-palindrome.js) |
| 202 | [Happy Number](https://leetcode.com/problems/happy-number/) | Detect a cycle with a `Set` | [happy-number.js](LeetCode/two_pointer/happy-number.js) |
| 283 | [Move Zeroes](https://leetcode.com/problems/move-zeroes/) | Remove each zero and push it to the end | [move-zeroes.js](LeetCode/two_pointer/move-zeroes.js) |
| 344 | [Reverse String](https://leetcode.com/problems/reverse-string/) | Swap from both ends, in place | [reverse-string.js](LeetCode/two_pointer/reverse-string.js) |
| 1844 | [Replace All Digits with Characters](https://leetcode.com/problems/replace-all-digits-with-characters/) | Step through letter and digit pairs, shift each letter | [replace_all_digits_with_characters.js](LeetCode/two_pointer/replace_all_digits_with_characters.js) |
| 3794 | [Reverse String Prefix](https://leetcode.com/problems/reverse-string-prefix/) | Swap from both ends of the first `k` characters | [reverse_string_prefix.js](LeetCode/two_pointer/reverse_string_prefix.js) |
| 3884 | [First Matching Character From Both Ends](https://leetcode.com/problems/first-matching-character-from-both-ends/) | Compare mirrored positions from both ends | [first-matching-character-from-both-ends.js](LeetCode/two_pointer/first-matching-character-from-both-ends.js) |
