//  ! Hoisting : Utilizing a variable before its dec and init
//? There are 2 types of hoistings
//* 1. Variable Hoisting
//* 2. function Hoisting
//  var a;    ---> declaration
//  a=10;     ---> initialization
//  var a=10   ---> dec + init

// console.log(n); //ReferenceError: n is not defined  //? n is not there

// ! Variable Hoisting

//?  var keyword
// ^ variable phase : All the variables from top to bottom are collected
// ^ All the variables which are declared with var are hoisted --> for those JS initializes with undefined
// ^ All the variables which are declared with let and const are hoisted but they'll be in TDZ area

// ^ memory phase (execution phase) : Here data will be assigmned from top to bottom

// memory - num=undefined
// console.log(num);//undefined
// var num;  // declaration

// console.log(a);//undefined
// var a= 100
// console.log(a);//100


//? let and const
// ~ access a variable before its declaration

// console.log(color); //? ReferenceError: Cannot access 'color' before initialization  //? color is there
// let color;
// let color="blue"
// console.log(color);

// console.log(c); //ReferenceError: Cannot access 'c' before initialization
// const c= "constant"


//^ why reference error
// ? let and const are hoisted but there are TDZ area
// ^ TDZ - Temporal Dead Zone
// ? Here this is a time gap between a hoisting and actual declaration


// ! Function Hoisting
// ? Named Function
// ? Function With Expression

//^ Named Function Hoisting   - accessing function before its creation

// print()

// function print(){
//     console.log("Hello");
// }
// print()

// ^Function with Expression Hoisting - accessing function before its creation

// greet()//ReferenceError: Cannot access 'greet' before initialization
// let greet=function(){
//     console.log("Greetings"); 
// }

// greet()

// var greet=function(){ //TypeError: greet is not a function
//     console.log("Greetings"); 
// }


let a= 10
a() // 10() //TypeError: a is not a function










