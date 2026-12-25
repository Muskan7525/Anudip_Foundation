console.log("11. Advanced Array Methods");
console.log("forEach()");
let arr = [10, 20, 30, 40];
arr.forEach(function (num) {
  console.log(num);
});

console.log("map()");
let result = arr.map((num) => num * 2);
console.log(result);

console.log("filter()");
let result1 = arr.filter((num) => num > 20);
console.log(result1);

console.log("reduce()");
let sum = arr.reduce((total, num) => total + num, 0);
console.log(sum);

console.log("find()");
let result3 = arr.find((num) => num >10);
console.log(result3);

console.log("sum() and every()");
console.log(arr.some(num => num < 25));
console.log(arr.every(num =>num > 55));


console.log("Tasks");
let arr1 = [10, 15, 20, 25, 30];
let res1 = arr1.map((num) => num*2);
console.log(res1);

let res2 = arr1.filter((num) => num%2 == 0)
console.log(res2);

let res3 = arr1.reduce((total, sum) => total+sum, 0)
console.log(res3);


console.log("12. ES6 concepts");
console.log("template literal");
let name = "muskan";
let age = 21;
console.log(`my name is ${name} and my age is ${age}`);



