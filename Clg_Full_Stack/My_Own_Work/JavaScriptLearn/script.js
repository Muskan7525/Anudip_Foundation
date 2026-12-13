console.log("I m learning javascript");
console.log("1. Introduction of js");

console.log("2. Variable var, let, const");
console.log("var is old way to use ");
var x = 10;
console.log(x);

console.log("in let we can change the value");
let number = 20;
number = 21;
console.log(number);

console.log("in const we can not reassign the value");
const pi = 3.14;
//pi = 4; error
console.log(pi);

console.log("3. Data Type");
let a = "Hello";
console.log(typeof a);
let b = 21;
console.log(typeof b);
let c = true;
console.log(typeof c);
let d;
console.log(typeof d);
let e;
console.log(typeof e);

let student = {
  name: "Muskan",
  age: 21,
  branch: "CSE",
};
console.log(student.name);
console.log(student.age);

let num = 123456789012345678901234567890n;
console.log(num + " is " + typeof num);
// console.log(typeof num);

let p = Symbol("id");
let q = Symbol("id");
console.log(p === q);

console.log("4. JavaScript operator");
console.log("arithmetic operator");
let m = 10;
let n = 3;

console.log(m + n);
console.log(m - n);
console.log(m * n);
console.log(m / n);
console.log(m % n);
console.log(m ** n);

m--;
n++;
console.log(m);
console.log(n);

console.log("comparison operator");
console.log(m == n); //false
console.log(m === n); //false
console.log(m != n); //true
console.log(m !== n); //true
console.log(m > n); //true
console.log(m < n); //false
console.log(m >= n); //true
console.log(m <= n); //false

console.log("5. Conditional Statements (if-else)");
console.log("if statement");

let age = 20;
if (age >= 18) {
  console.log("eligible to vote");
}

console.log("if-else statement");
let num1 = 9;
if (num1 % 2 == 0) {
  console.log(num1 + " is even ");
} else {
  console.log(num1 + " is odd ");
}

console.log("if else-if statement");
let marks = 75;

if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 70) {
  console.log("Grade B");
} else if (marks >= 40) {
  console.log("Grade C");
} else {
  console.log("Fail");
}

console.log("nested if");
let age1 = 22;
let hasLicense = true;

if (age1 >= 18) {
  if (hasLicense == true) {
    console.log("Can drive");
  }
}

console.log("switch statement");
let day = 2;
switch (day) {
  case 1:
    console.log("Monday");
    break;

  case 2:
    console.log("Tuesday");
    break;

  default:
    console.log("Invalid day");
}

console.log("6. Loops in JavaScript");
console.log("for loop");
for(let i = 1; i <= 5; i++) {
    console.log(i);
}

console.log("while loop");
let i=5;
while(i <=10 )
{
    console.log(i);
    i++;
}

