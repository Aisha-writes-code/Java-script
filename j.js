// String Manipulation Functions
// Reverse a string
function reverseString(str) {
  return str.split("").reverse().join("");
}

// Count Characters
function countCharacters(str) {
  return str.length;
}

// Capitalize words
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}


// Array Functions
// Find Maximum
function findMax(arr) {
  return Math.max(...arr);
}

// Find Minimum
function findMin(arr) {
  return Math.min(...arr);
}

// Sum of array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

// Filter array (remove things based on condition)
function filterArray(arr, condition) {
  return arr.filter(condition);
}


// Mathematical Functions
// Functiom Factorial
function factorial(n) {
  if (n < 0) return "Invalid";
  if (n === 0) return 1;
  return n * factorial(n - 1);
}

// Prime Number check
function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// Fibonacci sequence
function fibonacci(n) {
  let seq = [0, 1];
  for (let i = 2; i < n; i++) {
    seq.push(seq[i - 1] + seq[i - 2]);
  }
  return seq.slice(0, n);
}