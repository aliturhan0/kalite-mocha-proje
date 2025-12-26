function sum(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("sum() expects numbers");
  }
  return a + b;
}

function divide(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("divide() expects numbers");
  }
  if (b === 0) throw new Error("Division by zero");
  return a / b;
}

module.exports = { sum, divide };
