console.log("I m learning javascript");
console.log("1. Introduction of js");

console.log("2. Variable var, let, const in js");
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

console.log("3. Data Type in javascript");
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

console.log("do while loop");
let j=6;
do {
    console.log(j);
    j++;
} while(j <= 5);

console.log("break ");
for(let i = 1; i <= 5; i++) {
    if(i == 3) {
        break;
    }
    console.log(i);
}
console.log("continue");
for(let i = 1; i <= 5; i++) {
    if(i == 3) {
        continue;
    }
    console.log(i);
}

console.log("7. function in javascript");
console.log("normal function");
function greet()
{
    console.log("hello muskan");
}
greet();
greet();

// - function → Function keyword
// - greet → Function name
// - () → Function call
// - {} → Function body

console.log("function with parameter");
function add(a, b) {
    console.log(a + b);
}
add(10, 20);
add(5, 5);

console.log("return statement");
function add(a, b) {
    return a + b;
}
let result = add(10, 20);
console.log(result);


// function sub(a,b)
// {
    // return a-b;
// }
// let res = sub (2,3)
// console.log(res);
// 

console.log("function expression");
const greet1 = function() {
    console.log("Hello");
};
greet1();

console.log("arrow function");
const add1 = (a,b) => {
    return a+b;
};
console.log(add1(30,40));

console.log("short form of arroww function");
const addition = (a, b) => a + b;
console.log(addition(10, 20));

console.log("default parameter");
function greet(name = "Muskan") {
    console.log("Hello " + name);
}
greet();
greet("Rahul");


console.log("find greatest no");

function greaterNo(a,b,c)
{
    if(a>b && a>c)
    {
        return a;
    }
    else if(b>a && b>c)
    {
        return b;
    }
    else
    {
        return c;
    }
    
}
console.log(greaterNo(20,45,30) + " is a greatest no");

console.log("8. Arrays in java");
let fruits = ["apple", "banana", "papaya"];
console.log(fruits);

console.log("array indexing");
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);

console.log("array method");
fruits.push("mango");
console.log(fruits);
fruits.pop()
console.log(fruits);

console.log("array using loop");
for(let i=0; i<fruits.length; i++)
{
    console.log(fruits[i]);
}

console.log("for of loop");
for(num of fruits)
{
    console.log(num);
}

console.log("map,filters,reduce");
let arr = [1, 2, 3];
let result1 = arr.map(num => num * 2);
console.log(result1);

let arr1 = [1, 2, 3, 4, 5];
let result2 = arr1.filter(num => num % 2 == 0);
console.log(result2);

let arr3 = [10, 20, 30];
let sum = arr3.reduce((total, num) => total + num, 0);
console.log(sum);


//Task 1. 1. Array ke saare elements print karo.
console.log("Task 1. Array ke saare elements print karo.");
let ar = [10,20,30];
for(let i=0; i<ar.length; i++)
{
    console.log(ar[i]);
}

//Task 2. 2. Array ke elements ka sum nikalo
console.log("Task 2. Array ke elements ka sum nikalo");
let ar1 = [10,20,30];
let sum1 = 0;
for(let i=0; i<ar1.length; i++)
{
    sum1 += ar1[i];
}
console.log(sum);

//Task 3. 3.Array mein largest number find karo
console.log("Task 3. Array mein largest number find karo");
let ar2 = [10,20,30];
let max = ar2[0];
for(let i = 1; i < ar2.length; i++) {
    if(ar2[i] > max) {
        max = ar2[i];
    }
}
console.log(max);

console.log("9. Strings in Javascript");
let name1 = "Muskan";
let city = "  Bhopal  ";
console.log(name1);
console.log(city);

console.log("String length");
console.log(name1.length);

console.log("Access Characters");
console.log(name1[0]);
console.log(name1[1]);

console.log("imp str mrthod");
console.log(city.toUpperCase());
console.log(city.toLowerCase());
console.log(city.trim());
console.log(city.includes("Madhya Pradesh"));
console.log(city.slice(3,5));
console.log(city.replace("Bhopal", "Indore"));
console.log(city.split(" "));

console.log();
let str = "JavaScript";
console.log(str.length);
for(let i=str.length-1; i>=0; i--)
{
    console.log(str[i]);
}
console.log(str.includes("Script"));

console.log("10. Object in javascript");
console.log("object creation");
let student1 = {
    name: "Muskan",
    age: 20,
    branch: "CSE",
    marks: 95
};
console.log(student1);

console.log("there are two method to access values of an object");
console.log("a. Dot . notation");
console.log(student1.name);
console.log(student1.age);

console.log("b. bracket notation");
console.log(student1["branch"]);
console.log(student1["marks"]);

console.log("chnage the value of an object");
student1.age = 21;
console.log(student1.age);

console.log("add new property");
student1.city = "Bhopal";
console.log(student1);

console.log("delete property");
delete student1.marks;
console.log(student1);

console.log("Object ke andr function(method)");
let stu = {
    name: "Misty",
    greet: function()
    {
        console.log("hello " + this.name);
    }
};
stu.greet();

console.log("object loop");
let stu1 = {
    name : "astha",
    age : 20,
    branch : "CSE"
};
for(let key in stu1)
{
    console.log(key,stu1[key]);
}
































