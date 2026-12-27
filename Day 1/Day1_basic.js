
/*
========================================================
 DAY 1 - JAVASCRIPT FUNDAMENTALS
 Author: Shweta Shinde
 Purpose: Learning JavaScript basics for Playwright Automation
========================================================

Topics Covered:
1. Printing output using console.log()
2. Difference between var, let and const
3. Block scope vs Function scope
4. JavaScript Data Types
5. Strict Equality (===) vs Loose Equality (==)
6. Type Conversion
7. Truthy and Falsy Values
8. String Methods and Validation
9. Loops and Conditional Statements
10. Arrays and Counting Elements
11. Basic Mathematical Programs
12. Palindrome Validation
13. User Object Validation

========================================================
*/


// ------------------------------------------------------
// 1. PRINTING OUTPUT USING console.log()
// ------------------------------------------------------

// console.log() is used to print messages or values
// in the browser console or Node.js terminal.

console.log("Shweta Shinde");
console.log("This is my first JavaScript code");


// ------------------------------------------------------
// 2. DIFFERENCE BETWEEN var, let AND const
// ------------------------------------------------------

// var  : Can be redeclared and reassigned.
// let  : Can be reassigned but cannot be redeclared
//        in the same scope.
// const: Cannot be reassigned or redeclared.

// const example
const browser = "chromium";

// let example
let retry_count = 0;

// Updating let variable is allowed
retry_count = retry_count + 1;

console.log(browser);
console.log(retry_count);

// Reassigning a const variable causes TypeError.
// browser = "firefox";


// ------------------------------------------------------
// 3. BLOCK SCOPE vs FUNCTION SCOPE
// ------------------------------------------------------

// let and const are block-scoped.
// var is function-scoped.

// Variables declared inside a block using let and
// const cannot be accessed outside that block.

if (true) {
    let name = "Shweta";
    const role = "QA Engineer";
    var company = "ABC Technologies";
}

// console.log(name); // ReferenceError
// console.log(role); // ReferenceError

// var is accessible outside the block.
console.log(company);


// ------------------------------------------------------
// 4. JAVASCRIPT DATA TYPES
// ------------------------------------------------------

// typeof operator identifies the data type of a value.

console.log(typeof 42);                  // number
console.log(typeof "Shweta");            // string
console.log(typeof 42.42);               // number
console.log(typeof 42242746734675347);   // number
console.log(typeof undefined);           // undefined
console.log(typeof null);                // object (JavaScript quirk)
console.log(typeof true);                // boolean


// ------------------------------------------------------
// 5. STRICT EQUALITY (===) vs LOOSE EQUALITY (==)
// ------------------------------------------------------

// == compares values after possible type conversion.
// === compares both value and data type.

// Strict equality
console.log(5 === "5"); // false

// Loose equality
console.log(5 == "5");  // true


// ------------------------------------------------------
// 6. TYPE CONVERSION
// ------------------------------------------------------

// Type conversion means converting one data type
// into another data type.

// String to Number
const inputAge = "24";
const age = Number(inputAge);

console.log(age);         // 24
console.log(typeof age);  // number

// Number to String
console.log(String(100)); // "100"

// Number to Boolean
console.log(Boolean(1));  // true

// parseInt() extracts an integer from a string
console.log(parseInt("42px")); // 42

// parseFloat() extracts a decimal number
console.log(parseFloat("3.14")); // 3.14

// Invalid number conversion returns NaN
const quantity = Number("ten");

console.log(quantity); // NaN

// Number.isNaN() checks whether a value is NaN
console.log(Number.isNaN(quantity)); // true


// ------------------------------------------------------
// 7. TRUTHY AND FALSY VALUES
// ------------------------------------------------------

// Falsy values:
// false, 0, -0, "", null, undefined, NaN

// Other values are generally truthy, including
// empty arrays and empty objects.

console.log(Boolean(""));  // false
console.log(Boolean({}));  // true
console.log(Boolean([]));  // true
console.log(Boolean("0")); // true


// ------------------------------------------------------
// 8. STRING METHODS AND VALIDATION
// ------------------------------------------------------

// trim() removes spaces from the beginning and end
// of a string.

// Example: Checking whether an email is empty

const email = " ";

if (email.trim() === "") {
    console.log("Email is required");
}


// ------------------------------------------------------
// 9. ARRAYS AND COUNTING ELEMENTS
// ------------------------------------------------------

// Array stores multiple values in a single variable.
// Here, we store test execution results.

const results = [
    "passed",
    "skipped",
    "passed",
    "failed",
    "passed",
    "skipped"
];

// Initialize counters
let passed = 0;
let failed = 0;
let skipped = 0;

// for...of loop iterates through each array element
for (const result of results) {

    if (result === "passed") {
        passed++;
    }

    else if (result === "failed") {
        failed++;
    }

    else if (result === "skipped") {
        skipped++;
    }
}

// Display test execution summary
console.log("Passed Tests:", passed);
console.log("Failed Tests:", failed);
console.log("Skipped Tests:", skipped);


// ------------------------------------------------------
// 10. WORKING WITH VARIABLES AND CONCATENATION
// ------------------------------------------------------

// Store user information in separate variables.

const userName = "Shweta Shinde";
const role = "Associate Software Engineer";
const goal = "12 LPA";

// Display multiple values
console.log(userName, role, goal);


// ------------------------------------------------------
// 11. BASIC MATHEMATICAL OPERATIONS
// ------------------------------------------------------

// Addition of two numbers

const firstNumber = 12;
const secondNumber = 20;

const sum = firstNumber + secondNumber;

console.log("Sum:", sum);


// ------------------------------------------------------
// 12. CHECK WHETHER A NUMBER IS EVEN OR ODD
// ------------------------------------------------------

// % is the modulus operator.
// It returns the remainder after division.

// If remainder is 0, the number is even.
// Otherwise, the number is odd.

const number = 10;

if (number % 2 === 0) {
    console.log("Even Number");
} else {
    console.log("Odd Number");
}


// ------------------------------------------------------
// 13. FIND THE LARGEST OF THREE NUMBERS
// ------------------------------------------------------

const a = 10;
const b = 20;
const c = 5;

if (a >= b && a >= c) {
    console.log("A is the largest number");
}

else if (b >= a && b >= c) {
    console.log("B is the largest number");
}

else {
    console.log("C is the largest number");
}


// ------------------------------------------------------
// 14. CHECK POSITIVE, NEGATIVE OR ZERO
// ------------------------------------------------------

const value = -3;

if (value > 0) {
    console.log("Positive Number");
}

else if (value < 0) {
    console.log("Negative Number");
}

else {
    console.log("Zero");
}


// ------------------------------------------------------
// 15. TERNARY OPERATOR
// ------------------------------------------------------

// Ternary operator is a shorter alternative
// to a simple if-else statement.

// Syntax:
// condition ? value_if_true : value_if_false

const marks = 10;

console.log(marks >= 40 ? "Pass" : "Fail");


// ------------------------------------------------------
// 16. USERNAME AND PASSWORD VALIDATION
// ------------------------------------------------------

// && means AND.
// Both conditions must be true.

const username = "shweta";
const password = "ss1029";

if (username === "shweta" && password === "ss1029") {
    console.log("Valid Credentials");
}

else {
    console.log("Invalid Credentials");
}


// ------------------------------------------------------
// 17. STRING TO NUMBER CONVERSION IN CALCULATION
// ------------------------------------------------------

const input = "5";

// Convert string into number before addition
const result = Number(input) + 10;

console.log(result); // 15


// ------------------------------------------------------
// 18. FOR LOOP
// ------------------------------------------------------

// A for loop is used when we know how many times
// we want to execute a block of code.

// Print numbers from 0 to 10.

for (let i = 0; i <= 10; i++) {
    console.log(i);
}


// ------------------------------------------------------
// 19. REVERSE A NUMBER
// ------------------------------------------------------

// Example: 1234 becomes 4321.

// % 10 extracts the last digit.
// Math.floor() removes the decimal part.

let originalNumber = 1234;
let reversedNumber = 0;

while (originalNumber > 0) {

    const digit = originalNumber % 10;

    reversedNumber = reversedNumber * 10 + digit;

    originalNumber = Math.floor(originalNumber / 10);
}

console.log("Reversed Number:", reversedNumber);


// ------------------------------------------------------
// 20. PALINDROME STRING VALIDATION
// ------------------------------------------------------

// A palindrome is a word that reads the same
// forward and backward.

// Examples: madam, level, radar.

// split("")  : Converts string into an array.
// reverse()  : Reverses the array.
// join("")   : Converts array back into a string.

const word = "madam";

const reversedWord = word.split("").reverse().join("");

if (word === reversedWord) {
    console.log("Palindrome");
}

else {
    console.log("Not a Palindrome");
}


// ------------------------------------------------------
// 21. OBJECT CREATION AND USER VALIDATION
// ------------------------------------------------------

// An object stores data in key-value pairs.

// Here, we are validating:
// 1. Username should not be empty.
// 2. Email should contain @.
// 3. User account should be active.

const user = {
    name: "Shweta",
    email: "ss@matchMedia.com",
    isActive: true
};

// trim() removes unwanted spaces.
// includes() checks whether a string contains a value.
// === checks both value and data type.

const isValidUser =
    user.name.trim() !== "" &&
    user.email.includes("@") &&
    user.isActive === true;

// Display validation result
console.log(
    isValidUser ? "Valid User" : "Invalid User"
);


// ------------------------------------------------------
// END OF DAY 1 - JAVASCRIPT FUNDAMENTALS
// ------------------------------------------------------

console.log("Day 1 JavaScript Practice Completed!");
