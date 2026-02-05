// 1. Variables & Data Types
// - Declare a variable called city and assign it a string.
let city = "New York";
// - Declare a const called birthYear and assign it a number.
const birthYear = 1990;
// - Declare a variable age and change its value later.
let age = 33;
age = 34;
// - Use typeof to log their data types.
console.log(typeof city);
console.log(typeof birthYear);
console.log(typeof age);



// 2. Strings & Booleans
// - Create a variable greeting with "Hello" and combine it with your name.
let name = "Janesha";
let greeting = "Hello, " + name;
// - Create a Boolean variable isLoggedIn.
let isLoggedIn = true;
// - Use a template literal to log: "Hello, my name is <name> and I am <age> years old."
console.log(`Hello, my name is ${name} and I am ${age} years old.`);



// 3. Numbers, BigInt, and Conversion
// - Create two numbers and log their sum, difference, and product.
let num1 = 16;
let num2 = 8;
console.log(num1 + num2);
console.log(num1 - num2);
console.log(num1 * num2);
// - Create a BigInt and multiply it by another BigInt.
let bigint1 = 1223456789012345678901234567890n;
let bigint2 = 987654321098765432109876543210n;
console.log(bigint1 * bigint2)
// - Convert "42" into a number and log it.
let numStr = "42";
let convertedNum = Number(numStr);
console.log(convertedNum);
// - Convert "abc" into a number and see what happens.
let numStr2 = "abc";
let convertedNum2 = Number(numStr2);
console.log(convertedNum2); 



// 4. Falsy & Truthy
// - Test Boolean(0), Boolean("Hello"), Boolean(null), Boolean(undefined).
console.log(Boolean(0)); 
console.log(Boolean("Hello"));
console.log(Boolean(null)); 
console.log(Boolean(undefined)); 
// - Write code that checks if username has a value. If not, display "Guest".
let displayName = username ? username : "Guest";



// 5. Objects
// - Create an object person with keys: name, age, email.
let person = {
    name: "Hannah",
    age: 28,
    email: "hannah@example.com"
};
// - Add a new key isStudent.
person.isStudent = true;
// - Access one property with dot notation, another with bracket notation.
console.log(person.age);
console.log(person["name"]);
// - Add a nested object address with city and zip, then log the city.
person.address = {
    City: "Los Angeles",
    Zip: "90001"
};
console.log(person.address.City);



// 6. Arrays
// - Create an array colors with 4 strings.
let colors = ["purple", "blue", "yellow", "black"];
// - Log the first and last element.
console.log(colors[0], colors[3]);
// - Change the second element.
colors[1] = "cyan";
// - Create a nested array and log one of its inner values.
let nestedArray = [["orange", "pink"], ["teal", "magenta", "lime"]];
console.log(nestedArray[1][1]);
// - Use instanceof to check if colors is an array.
console.log(colors instanceof Array);



// 7. Operators
// - Log 15 + 7, 20 % 6, and 3 ** 4.
console.log(15 + 7);
console.log(20 % 6);
console.log(3 ** 4);
// - Use ++ and -- on a variable.
let num = 10;
console.log(++num);
console.log(--num);
// - Create cartTotal = 100, then use += to add 10.
let cartTotal = 100;
cartTotal += 10;



// 8. Logical Operators
// - Write an expression with && that is true.
console.log(true && true);
// - Write an expression with || that is true.
console.log(false || true);
// - Use ! on a value.
console.log(!true);
// - Predict and test: true && false || true --> True
console.log(true && false || true);
// - Predict and test: !"" || "Hello"-->true
console.log(!"" || "Hello");



// 9. String Operators
// - Create two arrays of fruits and combine them with concat().
let fruits1 = ["orange", "banana"];
let fruits2 = ["dragonfruit", "kiwi"];
let fruits = fruits1.concat(fruits2);
console.log(fruits);
// - Use += to add text to a string.
let string = "Good ";
string += "Morning";
console.log(string);
// - Use a template literal to log "The answer is <a + b>".
let a = 21;
let b = 2;
console.log(`The answer is ${a + b}`);
// - Write a multi-line string with backticks.
let multiLine = `This is line one.
This is line two
this is line three`;



// 10. Comparison & Ternary
// - Test 10 === "10", false == 0, "a" > "B".
console.log(10 === "10");
console.log(false == 0);
console.log("a" > "B");
// - Use a ternary: if age >= 18 log "You can vote", else "You cannot vote".
let userage = 20;
let votingStatus = userage >= 18 ? "You can vote" : "You cannot vote";
console.log(votingStatus);
// - If cart >= 150 or points > 75, apply a 10% discount, otherwise keep the price.
let cartAmount = 160;
let points = 50;
let discount = (cartAmount >= 150 || points > 75) ? 0.10 : 0;
console.log(`Discount applied: ${discount * 100}%`);


// 11. User Input (browser only)
// - Ask the user for their name with prompt() and greet them.
let userName = prompt("What is your name?");
alert(`Hello, ${userName}!`);
// - Ask with confirm() if they want to continue. If yes, alert "Welcome back!".
let wantsToContinue = confirm("Do you want to continue?");
if (wantsToContinue) {
    alert("Welcome back!");
} else {
    alert("Goodbye!");
}


// 🎯 Mini Project – Profile Setup 
// - Prompt the user for name, age, and favorite color.

// - Store them in an object.
// - Add an array of hobbies.
// - Log: "Hi, my name is <name>. I am <age> years old and my favorite color is <color>. 
//   My hobbies are: <list of hobbies>" Look up the .join() method to use for the list of hobbies. 
