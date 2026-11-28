# Class 16: className and classList in JavaScript

## Topics Covered

1. Introduction to `className` and `classList`
2. Understanding CSS Classes
3. `className` Property
4. `classList` Property
5. Adding Classes Using `classList.add()`
6. Removing Classes Using `classList.remove()`
7. Toggling Classes Using `classList.toggle()`
8. Checking Classes Using `classList.contains()`
9. Difference Between `className` and `classList`
10. Complete Practical Projects
11. Practice Questions

---

# 1. Introduction to className and classList

In JavaScript, `className` and `classList` are properties used to access and manipulate the CSS classes of HTML elements.

They allow us to change the appearance of HTML elements dynamically.

For example, we can use JavaScript to:

- Add a CSS class to an element.
- Remove an existing CSS class.
- Replace existing classes.
- Toggle classes on and off.
- Check whether an element contains a particular class.

### Example

```html
<h1 id="title" class="heading">Hello JavaScript</h1>
```

Using JavaScript, we can access the classes of this heading and modify them.

```javascript
const title = document.getElementById("title");

console.log(title.className);
```

**Output:**

```text
heading
```

---

# 2. Understanding CSS Classes

Before learning `className` and `classList`, let's understand what a CSS class is.

A CSS class is used to apply styles to one or more HTML elements.

We define a class in CSS using a dot (`.`) before its name.

### Example

```html
<!DOCTYPE html>
<html>
<head>
    <style>
        .heading {
            color: red;
            font-size: 40px;
        }
    </style>
</head>
<body>

    <h1 class="heading">Hello World</h1>

</body>
</html>
```

**Explanation:**

- `.heading` is a CSS class.
- `color: red` changes the text color to red.
- `font-size: 40px` changes the font size.
- `class="heading"` connects the HTML element with the CSS class.

---

# 3. Understanding the className Property

The `className` property is used to get or change the complete class attribute of an HTML element.

In simple words, it allows JavaScript to read or replace the CSS classes assigned to an element.

### Syntax

```javascript
element.className;
```

To assign a class:

```javascript
element.className = "className";
```

## Example 1: Getting a Class Name

```html
<h1 id="title" class="heading">Hello World</h1>

<script>
    const title = document.getElementById("title");

    console.log(title.className);
</script>
```

**Output:**

```text
heading
```

**Explanation:**

- `getElementById("title")` selects the heading.
- `title.className` retrieves its class attribute.
- `console.log()` displays the class name.

## Example 2: Changing a Class Name

```html
<h1 id="title" class="heading">Hello World</h1>

<script>
    const title = document.getElementById("title");

    title.className = "newHeading";
</script>
```

**Result:**

Before JavaScript:

```html
<h1 class="heading">Hello World</h1>
```

After JavaScript:

```html
<h1 class="newHeading">Hello World</h1>
```

JavaScript replaces the existing class with the new class.

## Example 3: Assigning Multiple Classes

We can also assign multiple CSS classes using `className`.

```html
<h1 id="title" class="heading">Hello World</h1>

<script>
    const title = document.getElementById("title");

    title.className = "text-red bg-yellow font-bold";
</script>
```

**Result:**

```html
<h1 class="text-red bg-yellow font-bold">
    Hello World
</h1>
```

**Important:** When you assign a new value to `className`, it replaces all existing classes. Be careful when you want to preserve existing classes.

---

# 4. Understanding the classList Property

The `classList` property provides a convenient way to work with individual CSS classes of an HTML element.

Unlike `className`, which works with the complete class attribute as a string, `classList` allows us to add, remove, toggle, and check individual classes.

### Syntax

```javascript
element.classList;
```

### Example

```html
<h1 id="title" class="heading text-red">Hello World</h1>

<script>
    const title = document.getElementById("title");

    console.log(title.classList);
</script>
```

**Explanation:**

The `classList` property gives us access to the individual classes assigned to the heading.

In this example, the classes are:

- `heading`
- `text-red`

---

# 5. Adding Classes Using classList.add()

The `classList.add()` method is used to add one or more CSS classes to an HTML element.

### Syntax

```javascript
element.classList.add("className");
```

### Example 1: Adding One Class

```html
<h1 id="title" class="heading">Hello World</h1>

<script>
    const title = document.getElementById("title");

    title.classList.add("text-red");
</script>
```

**Result:**

Before:

```html
<h1 class="heading">Hello World</h1>
```

After:

```html
<h1 class="heading text-red">Hello World</h1>
```

The new class is added without removing the existing class.

### Example 2: Adding Multiple Classes

We can add multiple classes at the same time.

```javascript
const title = document.getElementById("title");

title.classList.add("text-red", "bg-yellow", "font-bold");
```

**Result:**

All three classes are added to the selected element.

**Important:** If a class already exists, `classList.add()` does not create a duplicate.

---

# 6. Removing Classes Using classList.remove()

The `classList.remove()` method is used to remove one or more CSS classes from an HTML element.

### Syntax

```javascript
element.classList.remove("className");
```

### Example 1: Removing One Class

```html
<h1 id="title" class="heading text-red">Hello World</h1>

<script>
    const title = document.getElementById("title");

    title.classList.remove("text-red");
</script>
```

**Result:**

Before:

```html
<h1 class="heading text-red">Hello World</h1>
```

After:

```html
<h1 class="heading">Hello World</h1>
```

The `text-red` class is removed, while the `heading` class remains.

### Example 2: Removing Multiple Classes

```javascript
const title = document.getElementById("title");

title.classList.remove("text-red", "bg-yellow");
```

Both classes are removed from the selected element.

---

# 7. Toggling Classes Using classList.toggle()

The `classList.toggle()` method adds a class if it does not exist and removes it if it already exists.

In simple words, it switches a CSS class on and off.

### Syntax

```javascript
element.classList.toggle("className");
```

### Example

```html
<h1 id="title" class="heading">Hello World</h1>

<button onclick="changeStyle()">Change Style</button>

<script>
    const changeStyle = () => {
        const title = document.getElementById("title");

        title.classList.toggle("text-red");
    };
</script>
```

**How It Works:**

- First click: Adds the `text-red` class.
- Second click: Removes the `text-red` class.
- Third click: Adds the `text-red` class again.

This is useful for creating interactive buttons, dark mode, menus, and other features.

---

# 8. Checking Classes Using classList.contains()

The `classList.contains()` method checks whether an HTML element has a particular CSS class.

It returns:

- `true` if the class exists.
- `false` if the class does not exist.

### Syntax

```javascript
element.classList.contains("className");
```

### Example

```html
<h1 id="title" class="heading text-red">Hello World</h1>

<script>
    const title = document.getElementById("title");

    console.log(title.classList.contains("text-red"));
    console.log(title.classList.contains("bg-yellow"));
</script>
```

**Output:**

```text
true
false
```

**Explanation:**

- `text-red` exists, so the result is `true`.
- `bg-yellow` does not exist, so the result is `false`.

---

# 9. Difference Between className and classList

Both properties are used to access and manipulate CSS classes, but they work differently.

| Feature | className | classList |
|---|---|---|
| Purpose | Gets or sets the complete class attribute | Manages individual classes |
| Type | String | DOMTokenList |
| Add Class | Assign a new class string | `classList.add()` |
| Remove Class | Modify or reassign the string | `classList.remove()` |
| Toggle Class | Not directly available | `classList.toggle()` |
| Check Class | Requires string checking | `classList.contains()` |
| Preserve Existing Classes | Can be overwritten accidentally | Preserves other classes |

### Example: className

```javascript
element.className = "new-class";
```

This replaces the existing class attribute.

### Example: classList

```javascript
element.classList.add("new-class");
```

This adds a new class while keeping the existing classes.

**Remember:**

- Use `className` when you want to access or replace the complete class attribute.
- Use `classList` when you want to add, remove, toggle, or check individual classes.

---

# 10. Complete Practical Project

## Project: Add and Remove CSS Classes Using JavaScript

Let's create a simple project to understand how JavaScript can add and remove CSS classes dynamically.

### Complete HTML and JavaScript Code

```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Class 16 - className and classList</title>

    <style>
        .heading {
            color: black;
            font-size: 30px;
        }

        .active {
            color: red;
            background-color: lightyellow;
            font-size: 40px;
        }

        .bold {
            font-weight: bold;
        }
    </style>

</head>

<body>

    <h1 id="title" class="heading">
        Hello JavaScript
    </h1>

    <button onclick="addStyle()">Add Class</button>

    <button onclick="removeStyle()">Remove Class</button>

    <button onclick="toggleStyle()">Toggle Class</button>

    <script>

        const title = document.getElementById("title");

        // Add Class
        const addStyle = () => {
            title.classList.add("active", "bold");
        };

        // Remove Class
        const removeStyle = () => {
            title.classList.remove("active", "bold");
        };

        // Toggle Class
        const toggleStyle = () => {
            title.classList.toggle("active");
        };

    </script>

</body>

</html>
```

### Understanding the Project

**Step 1: Create an HTML Heading**

```html
<h1 id="title" class="heading">
    Hello JavaScript
</h1>
```

Creates a heading with the ID `title` and CSS class `heading`.

**Step 2: Select the Heading**

```javascript
const title = document.getElementById("title");
```

Selects the heading using its ID.

**Step 3: Add Classes**

```javascript
title.classList.add("active", "bold");
```

Adds the `active` and `bold` classes.

**Step 4: Remove Classes**

```javascript
title.classList.remove("active", "bold");
```

Removes the `active` and `bold` classes.

**Step 5: Toggle a Class**

```javascript
title.classList.toggle("active");
```

Adds or removes the `active` class depending on whether it already exists.

---

# 11. Important Methods of classList

| Method | Purpose | Example |
|---|---|---|
| `add()` | Adds one or more classes | `element.classList.add("active")` |
| `remove()` | Removes one or more classes | `element.classList.remove("active")` |
| `toggle()` | Adds or removes a class | `element.classList.toggle("active")` |
| `contains()` | Checks whether a class exists | `element.classList.contains("active")` |
| `replace()` | Replaces one class with another | `element.classList.replace("old", "new")` |

### Bonus: Using classList.replace()

The `replace()` method replaces an existing class with a new class.

```javascript
element.classList.replace("old-class", "new-class");
```

For example:

```html
<h1 id="title" class="heading">Hello World</h1>

<script>
    const title = document.getElementById("title");

    title.classList.replace("heading", "active");
</script>
```

**Result:**

The `heading` class is replaced with `active`.

---

# 12. Quick Revision

| Concept | Explanation |
|---|---|
| `className` | Gets or replaces the complete class attribute |
| `classList` | Manages individual CSS classes |
| `classList.add()` | Adds a CSS class |
| `classList.remove()` | Removes a CSS class |
| `classList.toggle()` | Adds or removes a class automatically |
| `classList.contains()` | Checks whether a class exists |
| `classList.replace()` | Replaces an existing class |

---

# 13. Practice Questions

## A. Conceptual Questions

1. What is the purpose of `className` in JavaScript?
2. What is the purpose of `classList`?
3. What is the difference between `className` and `classList`?
4. How can we add a CSS class using JavaScript?
5. How can we remove a CSS class?
6. What happens when we use `classList.toggle()`?
7. What is the purpose of `classList.contains()`?
8. What does `classList.add()` do if the class already exists?
9. What happens when we assign a new value to `className`?
10. What is the purpose of `classList.replace()`?

## B. Practical Coding Questions

### Task 1: Add a Class

Create an HTML heading with the ID `title`.

Create a CSS class named `active` that changes the text color to red.

Use JavaScript to add the `active` class.

### Task 2: Remove a Class

Create an HTML paragraph with a CSS class named `highlight`.

Use JavaScript to remove the `highlight` class.

### Task 3: Add Multiple Classes

Create a heading and add the following CSS classes using `classList.add()`:

- `active`
- `bold`
- `text-center`

### Task 4: Toggle a Class

Create a button that adds or removes a background color from a paragraph whenever the button is clicked.

Use `classList.toggle()`.

### Task 5: Check a Class

Create a heading with the class `active`.

Use `classList.contains()` to check whether the class exists.

Display the result in the console.

### Task 6: Replace a Class

Create an HTML element with the class `old-style`.

Use `classList.replace()` to replace it with `new-style`.

---

# 14. Final Practical Challenge

## Project: Interactive Light and Dark Mode

Create a simple webpage with:

- One heading.
- One paragraph.
- One button.

Create two CSS classes:

**Light Mode**
- White background.
- Black text.

**Dark Mode**
- Black background.
- White text.

When the user clicks the button, use JavaScript's `classList.toggle()` method to switch between light and dark modes.

---

# Class 16 Summary

In this class, I learned how to manipulate CSS classes using JavaScript.

The main concepts covered were:

- Understanding CSS classes.
- Accessing classes using `className`.
- Understanding the `classList` property.
- Adding classes using `classList.add()`.
- Removing classes using `classList.remove()`.
- Toggling classes using `classList.toggle()`.
- Checking classes using `classList.contains()`.
- Replacing classes using `classList.replace()`.

**Class 16 Completed!**