// --------------------------------------
// Variables, strings, numbers, floats
// --------------------------------------
// Exercise 1 - Console and constiables

const firstName = "Anders";
const lastName = "Latif";

console.log("my name is " + firstName + " and my last name is " + lastName )

const introduce = `My first name is ${firstName} and my last name is ${lastName}`
console.log(introduce)

// EXERCISE
// show in the console
// My first name is Anders and my last name is Latif


// --------------------------------------
// Exercise 2 - Numbers and Strings

const year = "2025";
const increment = 1;

const currentYear = parseFloat(year) + increment
const currentYear2 = Number(year) + increment
console.log(currentYear2)

console.log(+ year + increment)

// Add the year plus the increment
// The result should be 2026
// You cannot touch the first or the second line


// --------------------------------------
