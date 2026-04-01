# JavaScript Calculator

A simple JavaScript program that performs arithmetic operations and tracks calculation history.

## Features

- Performs addition, subtraction, multiplication, and division
- Tracks all calculations in a history log
- Displays calculation history on request
- Handles division by zero errors

## Functions

### Arithmetic
- `add(num1, num2)` - Returns the sum of two numbers
- `subtract(num1, num2)` - Returns the difference of two numbers
- `multiply(num1, num2)` - Returns the product of two numbers
- `divide(num1, num2)` - Returns the quotient of two numbers

### History
- `addToHistory(num1, operator, num2, result)` - Saves a calculation to the history log
- `displayHistory()` - Logs all past calculations, or notifies the user if none exist

## Usage
```js
add(10, 5);       // 15
subtract(10, 3);  // 7
multiply(4, 6);   // 24
divide(20, 4);    // 5

displayHistory();
// 10 + 5 = 15
// 10 - 3 = 7
// 4 * 6 = 24
// 20 / 4 = 5
```

## Author

Simpson