// 1. Create a function makeAdder(x) that returns another function which adds x to any number passed to it.

// 2. Create a function createCounter() that returns another function. Every call should increase the counter.

// 3. Create a function that stores a private balance variable and provides deposit(amount) and getBalance() methods.

// 4. Create a function printNumbers() that prints numbers 1 to 5 with 1-second delay using closure.

// 5. Create a function greet(name) that returns another function which greets the same user anytime.

// 6. Create a function makeMultiplier(num) that returns a function that multiplies the given value by num.

// 7. Create a button click counter logic using closure that increases count on every click.

// 8. Create a function that remembers and prints the previous value passed to it.

// 9. Create a function secretPassword(password) that stores the password using closure and returns it when called.

// 10. Create a function runOnce(fn) that executes the given function only once and ignores all future calls.

// 1. Create a function makeAdder(x) that returns another function which adds x to any number passed to it.

// function makeAdder(x) {
//   return function (y) {
//     return x + y;
//   };
// }

// const add6 = makeAdder(6);
// console.log(add6(5));

// 2. Create a function createCounter() that returns another function. Every call should increase the counter.

// function createCounter() {
//   let count = 0;

//   return function counter() {
//     return count++;
//   };
// }

// const fun = createCounter();
// console.log(fun());
// console.log(fun());
// console.log(fun());

// 3. Create a function that stores a private balance variable and provides deposit(amount) and getBalance() methods.

// function privateBalance(initialAmount) {
//   let balance = initialAmount;

//   return {
//     deposit(amount) {
//       balance += amount;
//     },
//     getBalance() {
//       return balance;
//     },
//   };
// }

// let account = privateBalance(500);
// console.log(account.getBalance());

// account.deposit(200);
// console.log(account.getBalance());

// 4. Create a function printNumbers() that prints numbers 1 to 5 with 1-second delay using closure.

// function printNumbers() {
//   let num = 1;

//   return function () {
//     for (let i = 1; i <= 5; i++) {
//       setTimeout(() => {
//         console.log(num++);
//       }, i * 1000);
//     }
//   };
// }

// const start = printNumbers();
// start();

// 5. Create a function greet(name) that returns another function which greets the same user anytime.

// function greet(name) {
//   return function () {
//     console.log(`Hello ${name}`);
//   };
// }

// const greetAnish = greet("anish");

// greetAnish();
// greetAnish();
// greetAnish();

// 6. Create a function makeMultiplier(num) that returns a function that multiplies the given value by num.

// function makeMultiplier(num) {
//   return function (val) {
//     console.log(num * val);
//   };
// }

// const multi = makeMultiplier(6);
// multi(2);
// multi(3);

// 7. Create a button click counter logic using closure that increases count on every click.

// function createClickCounter() {
//   let count = 0;

//   return function () {
//     count++;
//     console.log("Button clicked:", count);
//   };
// }

// const handleClick = createClickCounter();

// document.getElementById("btn").addEventListener("click", handleClick);

// 8. Create a function that remembers and prints the previous value passed to it.

// function rememberPrevious() {
//   let prev = null;

//   return function (current) {
//     console.log("Previous value : ", prev);
//     prev = current;
//   };
// }

// const fn = rememberPrevious();

// fn(10);
// fn(20);
// fn(30);

// 9. Create a function secretPassword(password) that stores the password using closure and returns it when called.

// function secretPassword(password) {
//   return function () {
//     return password;
//   };
// }

// const getPassword = secretPassword("anish123");

// console.log(getPassword());

// 10. Create a function runOnce(fn) that executes the given function only once and ignores all future calls.

function runOnce(fn) {
  let executed = false;

  return function (...args) {
    if (!executed) {
      executed = true;
      return fn(...args);
    }
  };
}

function greet() {
  console.log("Hello Anish!");
}

const runGreetOnce = runOnce(greet);

runGreetOnce();
runGreetOnce();
runGreetOnce();
