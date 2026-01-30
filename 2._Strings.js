// --------------------------------------
// Exercise 3 - Add numbers from string to float

const numberOne = "1.10";
const numberTwo = "2.30";
const floatNumber = parseFloat(numberOne) + parseFloat(numberTwo)
console.log(floatNumber)

// add those two numbers and show the result
// you cannot touch line 1 neither line 2


// --------------------------------------
// Exercise 4 - Add the numbers and the total with 2 decimals

const anotherNumberOne = "1.10";
const anotherNumberTwo = "2.30";
const decimalsNumber = parseFloat(anotherNumberOne) + parseFloat(anotherNumberTwo)
console.log(decimalsNumber.toFixed(2))


// --------------------------------------
// Exercise 5 - Decimals and average

const one = 10;
const two = 45;
const three = 98;

// Show in the console the avg. with 5 decimals

average = (one + two + three) / 3
console.log(average.toFixed(5))



// --------------------------------------
// Exercise 6 - Get the character by index

const letters = "abc";
// Get me the character "c"

const letter = letters[2]
console.log(letter)


// --------------------------------------
// Exercise 7 - Replace

const fact = "You are learning javascript!";

// capitalize the J in Javascript

console.log(fact[17].toUpperCase());

//med .replace

const replace = fact.replace("javascript", "Javascript")
console.log(replace)
// --------------------------------------



