# Class 19 – JavaScript Arrays in JavaScript

## 1. What is an Array?

An **array** is a special variable that allows us to store multiple values in a single variable.

For example, imagine you have five subjects. Instead of creating five separate variables, you can store all subjects inside one array.

### Without an Array

```javascript
var subject1 = "English";
var subject2 = "Math";
var subject3 = "Computer";
var subject4 = "Physics";
var subject5 = "Chemistry";
```

### With an Array

```javascript
var subjects = ["English", "Math", "Computer", "Physics", "Chemistry"];
```

**Output:**

```text
["English", "Math", "Computer", "Physics", "Chemistry"]
```

### Real-Life Example

Think of an array as a school bag. You can put multiple books inside one bag.

Similarly, an array stores multiple values inside one variable.

---

## 2. How to Create an Array

We use square brackets `[]` to create an array.

### Syntax

```javascript
var arrayName = [value1, value2, value3];
```

### Example

```javascript
var fruits = ["Apple", "Banana", "Mango", "Orange"];

console.log(fruits);
```

**Output:**

```text
["Apple", "Banana", "Mango", "Orange"]
```

An array can store different types of values, including strings, numbers, and Boolean values.

```javascript
var student = ["Zulqarnain", 26, true];

console.log(student);
```

**Output:**

```text
["Zulqarnain", 26, true]
```

---

## 3. Array Indexing

Every element in an array has an index number.

An index is the position of an element inside an array.

**Important:** JavaScript array indexing starts from `0`, not `1`.

### Example

```javascript
var subjects = ["English", "Math", "Computer", "Physics"];

console.log(subjects[0]);
console.log(subjects[1]);
console.log(subjects[2]);
console.log(subjects[3]);
```

**Output:**

```text
English
Math
Computer
Physics
```

### Array Index Table

| Index | Value    |
| ----- | -------- |
| 0     | English  |
| 1     | Math     |
| 2     | Computer |
| 3     | Physics  |

To access an array element, write the array name followed by its index inside square brackets.

```javascript
console.log(subjects[0]);
```

---

## 4. Array length Property

The `length` property tells us how many elements are present in an array.

### Syntax

```javascript
arrayName.length;
```

### Example

```javascript
var subjects = ["English", "Math", "Computer", "Physics"];

console.log(subjects.length);
```

**Output:**

```text
4
```

There are four elements in the `subjects` array.

### Another Example

```javascript
var fruits = ["Apple", "Banana", "Mango"];

console.log(fruits.length);
```

**Output:**

```text
3
```

### Important Difference

- `length` is a property, so we do not use parentheses.
- `push()`, `pop()`, and `shift()` are methods, so we use parentheses.

```javascript
console.log(fruits.length); // Property
fruits.push("Orange"); // Method
```

---

# 5. Array Methods

JavaScript provides different built-in methods to add and remove elements from arrays.

In this class, you learned three important methods:

1. `push()`
2. `pop()`
3. `shift()`

## 5.1 push() Method

The `push()` method adds one or more elements to the **end** of an array.

### Syntax

```javascript
arrayName.push(value);
```

### Example

```javascript
var subjects = ["English", "Math", "Computer"];

subjects.push("Physics");

console.log(subjects);
```

**Output:**

```text
["English", "Math", "Computer", "Physics"]
```

The `Physics` subject is added at the end of the array.

### Adding Multiple Elements

We can also add multiple elements using `push()`.

```javascript
var subjects = ["English", "Math"];

subjects.push("Computer", "Physics", "Chemistry");

console.log(subjects);
```

**Output:**

```text
["English", "Math", "Computer", "Physics", "Chemistry"]
```

---

## 5.2 pop() Method

The `pop()` method removes the **last element** from an array.

### Syntax

```javascript
arrayName.pop();
```

### Example

```javascript
var subjects = ["English", "Math", "Computer", "Physics"];

subjects.pop();

console.log(subjects);
```

**Output:**

```text
["English", "Math", "Computer"]
```

The last element, `Physics`, has been removed.

### Important Point

The `pop()` method also returns the removed element.

```javascript
var fruits = ["Apple", "Banana", "Mango"];

var removedFruit = fruits.pop();

console.log(removedFruit);
console.log(fruits);
```

**Output:**

```text
Mango
["Apple", "Banana"]
```

---

## 5.3 shift() Method

The `shift()` method removes the **first element** from an array.

### Syntax

```javascript
arrayName.shift();
```

### Example

```javascript
var subjects = ["English", "Math", "Computer", "Physics"];

subjects.shift();

console.log(subjects);
```

**Output:**

```text
["Math", "Computer", "Physics"]
```

The first element, `English`, has been removed.

### Important Point

The `shift()` method also returns the removed element.

```javascript
var fruits = ["Apple", "Banana", "Mango"];

var removedFruit = fruits.shift();

console.log(removedFruit);
console.log(fruits);
```

**Output:**

```text
Apple
["Banana", "Mango"]
```

---

# 6. Difference Between push(), pop(), and shift()

| Method    | Purpose            | Position  |
| --------- | ------------------ | --------- |
| `push()`  | Adds element(s)    | End       |
| `pop()`   | Removes an element | End       |
| `shift()` | Removes an element | Beginning |

### Easy Way to Remember

- `push()` = Add at the end.
- `pop()` = Remove from the end.
- `shift()` = Remove from the beginning.

### Visual Example

**Original Array:**

```javascript
var fruits = ["Apple", "Banana", "Mango"];
```

**Using push():**

```javascript
fruits.push("Orange");
```

Result:

```text
["Apple", "Banana", "Mango", "Orange"]
```

**Using pop():**

```javascript
fruits.pop();
```

Result:

```text
["Apple", "Banana", "Mango"]
```

**Using shift():**

```javascript
fruits.shift();
```

Result:

```text
["Banana", "Mango"]
```

---

# 7. for...of Loop

The `for...of` loop is used to go through the values of an array one by one.

It makes it easier to access every element without manually writing its index.

### Syntax

```javascript
for (var variable of arrayName) {
  // Code to execute
}
```

### Example

```javascript
var subjects = ["English", "Math", "Computer", "Physics"];

for (var subject of subjects) {
  console.log(subject);
}
```

**Output:**

```text
English
Math
Computer
Physics
```

### How Does It Work?

Let's understand the following code:

```javascript
for (var subject of subjects) {
  console.log(subject);
}
```

| Part                   | Explanation                           |
| ---------------------- | ------------------------------------- |
| `for`                  | Starts the loop                       |
| `var subject`          | Creates a variable to hold each value |
| `of`                   | Gets values from the array one by one |
| `subjects`             | The array we want to loop through     |
| `console.log(subject)` | Prints each value                     |

### Step-by-Step Execution

Suppose we have this array:

```javascript
var subjects = ["English", "Math", "Computer"];
```

The loop works like this:

| Iteration | Value of `subject` | Output   |
| --------- | ------------------ | -------- |
| 1         | English            | English  |
| 2         | Math               | Math     |
| 3         | Computer           | Computer |

The loop automatically stops when all array elements have been accessed.

---

# 8. Practical Example: Combining Array Methods and Loop

Let's combine everything we learned in this class.

```javascript
var subjects = ["English", "Math", "Computer"];

subjects.push("Physics");

subjects.pop();

subjects.shift();

console.log(subjects);

console.log("Total Subjects:", subjects.length);

for (var subject of subjects) {
  console.log(subject);
}
```

**Output:**

```text
["Math", "Computer"]
Total Subjects: 2
Math
Computer
```

### Explanation

1. First, we create an array containing three subjects.
2. `push("Physics")` adds Physics at the end.
3. `pop()` removes Physics from the end.
4. `shift()` removes English from the beginning.
5. `length` tells us that two elements remain.
6. The `for...of` loop prints each remaining subject.

---

# 9. Quick Revision

| Concept  | Description                            | Example                            |
| -------- | -------------------------------------- | ---------------------------------- |
| Array    | Stores multiple values in one variable | `var fruits = ["Apple", "Mango"];` |
| Index    | Position of an element                 | `fruits[0]`                        |
| length   | Counts array elements                  | `fruits.length`                    |
| push()   | Adds element at the end                | `fruits.push("Orange")`            |
| pop()    | Removes last element                   | `fruits.pop()`                     |
| shift()  | Removes first element                  | `fruits.shift()`                   |
| for...of | Loops through array values             | `for (var fruit of fruits)`        |

---

# 10. Practice Questions

Try to solve these questions yourself before checking any solutions.

## A. Conceptual Questions

1. What is an array in JavaScript?
2. Why do we use arrays?
3. How do we create an array in JavaScript?
4. What is an array index?
5. Does JavaScript array indexing start from 0 or 1?
6. What is the purpose of the `length` property?
7. What is the difference between `push()` and `pop()`?
8. What does the `shift()` method do?
9. What is the purpose of a `for...of` loop?
10. What is the difference between an array property and an array method?

## B. Predict the Output

### Question 1

```javascript
var fruits = ["Apple", "Banana", "Mango"];

console.log(fruits.length);
```

What will be the output?

### Question 2

```javascript
var subjects = ["English", "Math", "Computer"];

subjects.push("Physics");

console.log(subjects);
```

What will be the output?

### Question 3

```javascript
var colors = ["Red", "Green", "Blue"];

colors.pop();

console.log(colors);
```

What will be the output?

### Question 4

```javascript
var names = ["Ali", "Ahmed", "Usman"];

names.shift();

console.log(names);
```

What will be the output?

### Question 5

```javascript
var languages = ["JavaScript", "Python", "PHP"];

for (var language of languages) {
  console.log(language);
}
```

What will be printed in the console?

## C. Coding Practice

**Task 1: Create an Array**

Create an array named `countries` containing five country names. Print the array in the console.

**Task 2: Find Array Length**

Create an array named `students` containing six student names. Print its length.

**Task 3: Add Elements**

Create an array of three fruits. Add two more fruits using `push()`.

**Task 4: Remove the Last Element**

Create an array of five numbers. Remove the last element using `pop()`.

**Task 5: Remove the First Element**

Create an array of four colors. Remove the first element using `shift()`.

**Task 6: Use for...of Loop**

Create an array of five programming languages and print each language using a `for...of` loop.

**Task 7: Combine Everything**

Create an array named `subjects` containing:

```javascript
["English", "Math", "Computer"];
```

Now:

1. Add `"Physics"` using `push()`.
2. Remove the last element using `pop()`.
3. Remove the first element using `shift()`.
4. Print the updated array.
5. Print the total number of elements using `length`.
6. Print every remaining subject using `for...of`.

---

# 11. Class 19 – Final Challenge

Create a simple shopping list using JavaScript arrays.

Start with:

```javascript
var shoppingList = ["Milk", "Bread", "Eggs"];
```

Complete the following tasks:

1. Add `"Butter"` and `"Rice"` using `push()`.
2. Remove the last item using `pop()`.
3. Remove the first item using `shift()`.
4. Print the updated shopping list.
5. Display the total number of items using `length`.
6. Use a `for...of` loop to print each remaining item.

**Goal:** Understand how arrays store multiple values and how we can add, remove, count, and access elements using loops.

---

## Important Notes

- Arrays store multiple values in a single variable.
- Array indexes start from `0`.
- `length` counts the number of elements.
- `push()` adds elements at the end.
- `pop()` removes the last element.
- `shift()` removes the first element.
- `for...of` accesses array values one by one.
- `length` is a property, while `push()`, `pop()`, and `shift()` are methods.

**Keep practising! Understanding arrays is an important step toward learning more advanced JavaScript concepts.**
