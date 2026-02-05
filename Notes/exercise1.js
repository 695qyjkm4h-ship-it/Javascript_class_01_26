// 1) Declare a variable called city and assign it the string "Chicago". 
// Log the variable to the console.
let City = "Chicago";
console.log(City);

// 2) Create a boolean variable named isLoggedIn and set it to false. 
// Log the type of this variable.
let isLoggedIn = false;
console.log(typeof isLoggedIn);

// 3) Create a variable bigNum with the value 12345678901234567890n 
// and log its type to the console.
let bigNum = 12345678901234567890n;
console.log(typeof bigNum);

// 4) Convert the string "42" into a number using Number(). 
// Log the type and value.
//let strNum = "42";
//let convertedNum = Number(strNum);
console.log(convertedNum);
console.log(typeof convertedNum);

// 5) Convert the string "Hello" into a number using Number(). 
// What gets logged?
let strNum = "Hello";
let convertedNum = Number(strNum);
console.log(convertedNum);
console.log(typeof convertedNum);

// 6) Test the following with Boolean(): 
// Boolean(0), Boolean("text"), Boolean(undefined), Boolean(null) 
// Log each result.
Boolean(0);
console.log(Boolean(0));
Boolean("text");
console.log(Boolean("text"));
Boolean(undefined);
console.log(Boolean(undefined));
Boolean(null);
console.log(Boolean(null));

// 7) Create an object called student with keys: name, age, email. 
// Give it any values you like and log the entire object.
let student = {
    name: "adrean",
    age: 21,
    email: "adrean@example.com"
}
console.log(student);

// 8) Add a new property grade to the student object. 
// Then log just the grade.
student.grade = "A";
console.log(student.grade);

// 9) Access and log the value of the name property using dot notation 
// and the age property using bracket notation.
console.log(student.name);
console.log(student["age"]);

// 10) Create a nested object inside student called address 
// with keys: city and zip. Log just the city.
student.address = {
    city: "Los Angeles",
    zip: "90001"
}
console.log(student.address.city);

// 11) Declare an array fruits with elements "apple", "banana", "pear". 
// Log the first element.
let arr = ["apple", "banana", "pear"];
console.log(arr[0]);

// 12) Change the second element of the fruits array to "strawberry". 
// Log the entire array.
arr[1] = "strawberry";
console.log(arr);

// 13) Create an array numbers with elements [1, 2, 3, 4]. 
// Log the length of the array.
let arr = [1, 2, 3, 4];
console.log(arr.length);

// 14) Add a nested array [10, 20, 30] as the last element of numbers. 
// Log the first element of the nested array.
arr.push([10, 20, 30]);
console.log(arr[4][0]);

// 15) Check if numbers is an array using instanceof. 
// Log the result.
console.log(numbers instanceof Array);




//------------------------------------------------------------------------------------
// Find the error and explain what is happening!

// 1) Accessing an out-of-range index
let arr1 = [1, 2, 3];
console.log(arr1[10]); 
// Why is this happening?
// It logs undefined because there is no element at index 10 in the array.

// 2) Using a property that doesn’t exist
let user = { name: "Sam" };
console.log(user.age); 
// What gets logged and why?
// It logs undefined because the age property does not exist in the user object.

// 3) Calling a non-function
let num = 5;
num(); 
// What kind of error does this throw?
// It throws a TypeError because num is not a function and cannot be called.

// 4) Mixing BigInt and Number
let big = 10n;
let small = 5;
console.log(big + small); 
// What error do you see?
//TypeError: Cannot mix BigInt and other types

// 5) Misspelling a variable name
let cityName = "Chicago";
console.log(cityname); 
// Why does this break?
//it breaks javascript is case sensitive so cityname is not defined.