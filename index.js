// History array to store all calculations
const history = [];

// Add a calculation to history
function addToHistory(num1, operator, num2, result) {
    history.push({
        operands: [num1, num2],
        operator: operator,
        result: result
    });
}

// Display history
function displayHistory() {
    if (history.length === 0) {
        console.log("No calculations stored yet.");
    } else {
        history.forEach(function(calc) {
            console.log(
                `${calc.operands[0]} ${calc.operator} ${calc.operands[1]} = ${calc.result}`
            );
        });
    }
}

// Arithmetic functions
function add(num1, num2) {
    const result = num1 + num2;
    addToHistory(num1, "+", num2, result);
    return result;
}

function subtract(num1, num2) {
    const result = num1 - num2;
    addToHistory(num1, "-", num2, result);
    return result;
}

function multiply(num1, num2) {
    const result = num1 * num2;
    addToHistory(num1, "*", num2, result);
    return result;
}

function divide(num1, num2) {
    if (num2 === 0) {
        console.log("Error: Cannot divide by zero.");
        return null;
    }
    const result = num1 / num2;
    addToHistory(num1, "/", num2, result);
    return result;
}

// Test the program
console.log(add(10, 5));        // 15
console.log(subtract(10, 3));   // 7
console.log(multiply(4, 6));    // 24
console.log(divide(20, 4));     // 5
console.log(divide(10, 0));     // Error

displayHistory();