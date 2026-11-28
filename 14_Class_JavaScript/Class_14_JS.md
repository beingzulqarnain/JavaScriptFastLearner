# Class 14: HTML Forms and Retrieving Input Values Using JavaScript

## Topics Covered

1. Introduction to HTML Forms
2. Understanding Form Elements
3. Form Submission Using `onsubmit`
4. JavaScript Event Object
5. `preventDefault()` Method
6. Selecting Input Fields Using `getElementById()`
7. Retrieving Input Values Using `.value`
8. Complete Practical Project
9. Practice Questions

---

# 1. Introduction to HTML Forms

An HTML form is used to collect information from users.

For example, websites use forms to collect:

- Full Name
- Email Address
- Password
- Mobile Number
- Login Information
- Registration Information
- Contact Details

HTML provides the `<form>` element to create forms.

### Basic Syntax

```html
<form>
    <input placeholder="Enter your name">
    <button>Submit</button>
</form>
```

**Explanation:**

- `<form>` creates an HTML form.
- `<input>` allows users to enter information.
- `<button>` is used to submit the form.

---

# 2. Understanding Input Fields

The HTML `<input>` element allows users to enter different types of information.

In our Class 14 project, we created four input fields.

### Example

```html
<input placeholder="Enter your name" id="fullname">

<input placeholder="Enter your email" id="email">

<input placeholder="Enter your password" id="password">

<input placeholder="Enter your mobile" id="mobile">
```

### Understanding the Attributes

| Attribute | Purpose |
|---|---|
| `input` | Creates an input field |
| `placeholder` | Displays temporary guidance inside the input field |
| `id` | Gives an HTML element a unique identifier |

For example:

```html
<input placeholder="Enter your name" id="fullname">
```

Here:

- `input` creates an input field.
- `placeholder` displays "Enter your name".
- `id="fullname"` gives the input field a unique ID.

We use this ID to select the input field through JavaScript.

---

# 3. Form Submission Using `onsubmit`

The `onsubmit` event occurs when a user submits an HTML form.

We can use the `onsubmit` event to execute a JavaScript function when the form is submitted.

### Syntax

```html
<form onsubmit="functionName(event)">
    <!-- Form Elements -->
    <button>Submit</button>
</form>
```

### Example

```html
<form onsubmit="getValue(event)">
    <input placeholder="Enter your name">
    <button>Submit</button>
</form>
```

**Explanation:**

- `onsubmit` is an HTML form event attribute.
- `getValue()` is the JavaScript function.
- `event` passes the form submission event to the function.
- When the user submits the form, the `getValue()` function executes.

---

# 4. Understanding the JavaScript Event Object

An event is an action that happens in a browser.

Examples include:

- Clicking a button.
- Submitting a form.
- Typing inside an input field.
- Moving the mouse.
- Pressing a keyboard key.

In our project, we used the `event` object to handle form submission.

### Example

```html
<form onsubmit="getValue(event)">
    <button>Submit</button>
</form>

<script>
    const getValue = (e) => {
        console.log(e);
    };
</script>
```

**Explanation:**

- `event` represents the form submission event.
- `e` is the parameter that receives the event object.
- We can use `e` to access information and methods related to that event.

**Important:** `e` is simply a parameter name. You can also call it `event`.

For example:

```javascript
const getValue = (event) => {
    console.log(event);
};
```

Both examples work in the same way.

---

# 5. Understanding `preventDefault()`

The `preventDefault()` method is used to stop the browser's default behavior for an event.

When an HTML form is submitted, the browser normally performs its default form-submission behavior, which can cause the page to reload or navigate.

In our project, we used:

```javascript
e.preventDefault();
```

This prevents the browser's default form-submission behavior.

### Example Without `preventDefault()`

```html
<form onsubmit="getValue(event)">
    <input placeholder="Enter your name" id="fullname">
    <button>Submit</button>
</form>

<script>
    const getValue = (e) => {
        console.log("Form Submitted");
    };
</script>
```

The browser performs its normal form-submission behavior.

### Example With `preventDefault()`

```html
<form onsubmit="getValue(event)">
    <input placeholder="Enter your name" id="fullname">
    <button>Submit</button>
</form>

<script>
    const getValue = (e) => {
        e.preventDefault();

        console.log("Form Submitted");
    };
</script>
```

Now the browser's default form-submission behavior is prevented, and the JavaScript function can process the form without the normal page navigation or reload.

### Important Points

- `preventDefault()` is an event method.
- It prevents an event's default browser behavior.
- It does not stop JavaScript code from executing.
- It does not automatically clear input fields.
- It does not validate the form by itself.

---

# 6. Selecting Input Fields Using `document.getElementById()`

After creating input fields, we need to select them using JavaScript.

We use the `document.getElementById()` method to select an HTML element by its ID.

### Syntax

```javascript
document.getElementById("elementId");
```

### Example

```html
<input placeholder="Enter your name" id="fullname">

<script>
    const Inputfullname = document.getElementById("fullname");
</script>
```

**Explanation:**

- `document` represents the HTML document.
- `getElementById()` selects an element using its ID.
- `"fullname"` is the ID of the input field.
- `Inputfullname` stores the selected HTML element.

We can use the same method to select other input fields.

```javascript
const Inputfullname = document.getElementById("fullname");

const Inputemail = document.getElementById("email");

const Inputpassword = document.getElementById("password");

const Inputmobile = document.getElementById("mobile");
```

---

# 7. Retrieving Input Values Using `.value`

The `.value` property is used to retrieve or change the current value of an input field.

In simple words, it allows JavaScript to access the information entered by the user.

### Syntax

```javascript
element.value;
```

### Example

```html
<input placeholder="Enter your name" id="fullname">

<script>
    const Inputfullname = document.getElementById("fullname");

    console.log(Inputfullname.value);
</script>
```

If the user enters:

```text
Zulqarnain
```

The console displays:

```text
Zulqarnain
```

### Understanding `.value`

```javascript
console.log(Inputfullname.value);
```

- `Inputfullname` represents the selected input element.
- `.value` retrieves the current value entered by the user.
- `console.log()` displays that value in the browser console.

---

# 8. Retrieving Multiple Input Values

In our Class 14 project, we created four input fields and retrieved their values using JavaScript.

### JavaScript Code

```javascript
const getValue = (e) => {

    e.preventDefault();

    const Inputfullname = document.getElementById("fullname");
    const Inputemail = document.getElementById("email");
    const Inputpassword = document.getElementById("password");
    const Inputmobile = document.getElementById("mobile");

    console.log(Inputfullname.value);
    console.log(Inputemail.value);
    console.log(Inputpassword.value);
    console.log(Inputmobile.value);

};
```

### Explanation

**Step 1: Prevent Default Behavior**

```javascript
e.preventDefault();
```

Prevents the browser's default form-submission behavior.

**Step 2: Select the Full Name Input**

```javascript
const Inputfullname = document.getElementById("fullname");
```

Selects the input field with the ID `fullname`.

**Step 3: Select the Email Input**

```javascript
const Inputemail = document.getElementById("email");
```

Selects the input field with the ID `email`.

**Step 4: Select the Password Input**

```javascript
const Inputpassword = document.getElementById("password");
```

Selects the input field with the ID `password`.

**Step 5: Select the Mobile Input**

```javascript
const Inputmobile = document.getElementById("mobile");
```

Selects the input field with the ID `mobile`.

**Step 6: Display Input Values**

```javascript
console.log(Inputfullname.value);
console.log(Inputemail.value);
console.log(Inputpassword.value);
console.log(Inputmobile.value);
```

Displays all four values in the browser console.

---

# 9. Complete Practical Project

## Project: HTML Form Data Retrieval Using JavaScript

This project demonstrates how to collect user information from an HTML form and retrieve it using JavaScript.

### Complete HTML Code

```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Class 14 - DOM in JavaScript</title>

    <script>

        const getValue = (e) => {

            // Prevent Default Form Submission
            e.preventDefault();

            // Selecting Input Fields
            const Inputfullname = document.getElementById("fullname");

            const Inputemail = document.getElementById("email");

            const Inputpassword = document.getElementById("password");

            const Inputmobile = document.getElementById("mobile");


            // Displaying Input Values
            console.log(Inputfullname.value);

            console.log(Inputemail.value);

            console.log(Inputpassword.value);

            console.log(Inputmobile.value);

        };

    </script>

</head>

<body>

    <h1>Code Thread</h1>

    <form onsubmit="getValue(event)">

        <input
            placeholder="Enter your name"
            id="fullname"
        >

        <br>

        <input
            placeholder="Enter your email"
            id="email"
        >

        <br>

        <input
            placeholder="Enter your password"
            id="password"
        >

        <br>

        <input
            placeholder="Enter your mobile"
            id="mobile"
        >

        <br><br>

        <button type="submit">Submit</button>

    </form>

</body>

</html>
```

### Example User Input

| Input Field | Entered Value |
|---|---|
| Full Name | Zulqarnain |
| Email | zulqarnain@example.com |
| Password | 123456 |
| Mobile | 03001234567 |

### Expected Console Output

```text
Zulqarnain
zulqarnain@example.com
123456
03001234567
```

**Note:** The password is displayed in the console here only to demonstrate `.value`. Never log real user passwords or expose them in production applications.

---

# 10. Important Concepts to Remember

| Concept | Explanation |
|---|---|
| `<form>` | Creates an HTML form |
| `<input>` | Creates an input field |
| `placeholder` | Displays guidance inside an input field |
| `id` | Provides a unique identifier for an HTML element |
| `onsubmit` | Event triggered when a form is submitted |
| `event` | Represents the event that occurred |
| `e` | Parameter receiving the event object |
| `preventDefault()` | Prevents the default browser behavior |
| `document.getElementById()` | Selects an HTML element using its ID |
| `.value` | Gets or changes an input field's current value |
| `console.log()` | Displays information in the browser console |

---

# 11. Practice Questions

## Conceptual Questions

1. What is an HTML form?
2. What is the purpose of the `<form>` element?
3. What is the purpose of the `<input>` element?
4. What is the `onsubmit` event?
5. What happens when a user submits an HTML form?
6. What is the JavaScript event object?
7. What is the purpose of `preventDefault()`?
8. What is the difference between `event` and `e`?
9. What is the purpose of `document.getElementById()`?
10. What does the `.value` property do?
11. How can we retrieve the value entered by a user?
12. Why do we use `console.log()`?

## Practical Tasks

### Task 1: Full Name Form

Create an HTML form with one input field for the user's full name.

When the form is submitted, display the entered name in the console.

### Task 2: Email Form

Create an input field for the user's email address.

Select the input using `document.getElementById()` and display its value in the console.

### Task 3: Registration Form

Create a registration form with the following fields:

- Full Name
- Email
- Password
- Mobile Number

When the form is submitted, retrieve all input values using JavaScript.

### Task 4: Prevent Form Submission

Create a form and use `preventDefault()` to prevent the browser's default form-submission behavior.

### Task 5: Complete Form Project

Create a form with five input fields:

- Full Name
- Email
- Password
- Mobile Number
- City

When the user submits the form:

1. Prevent the default form behavior.
2. Select all input fields.
3. Retrieve their values using `.value`.
4. Display the entered information in the browser console.

---

# Class 14 Summary

In this class, I learned how to collect user information from an HTML form using JavaScript.

The main concepts covered were:

- Creating HTML forms.
- Using input fields.
- Handling form submission with `onsubmit`.
- Passing the event object to a JavaScript function.
- Preventing default form behavior using `preventDefault()`.
- Selecting input fields using `document.getElementById()`.
- Retrieving user input using the `.value` property.
- Displaying form data using `console.log()`.

**Class 14 Completed!**