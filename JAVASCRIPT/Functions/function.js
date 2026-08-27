// ! Functions : It is a reusable block of code which is used to do specific task
// ? Use: we can avoid duplication of code

// ? Boil the Milk
// ? Add coffeepowder
// ? Add sugar to that
// ? Boil for sometime
// ? Coffee is READY!!!

// console.log("Boil the Milk");
// console.log("Add coffeepowder");
// console.log("Add sugar to that");
// console.log("Boil for sometime");
// console.log("Coffee is READY!!!");

// console.log("Boil the Milk");
// console.log("Add coffeepowder");
// console.log("Add sugar to that");
// console.log("Boil for sometime");
// console.log("Coffee is READY!!!");

// console.log("Boil the Milk");
// console.log("Add coffeepowder");
// console.log("Add sugar to that");
// console.log("Boil for sometime");
// console.log("Coffee is READY!!!");

// console.log("Boil the Milk");
// console.log("Add coffeepowder");
// console.log("Add sugar to that");
// console.log("Boil for sometime");
// console.log("Coffee is READY!!!");

// ? Function with declaration(Named Function)
// ? Function with Expression
// ? Immediate Invoke Function
// ? Arrow Function
// ? CallBack Function
// ? Higher Order Function

// ? Named Function : A function which is having a name is called as named function
/** 
 * ~  function declaration
 * ^   function functionName(){
 * ^      statements / code
 * ^ }
 * 
 * ~  call/ invoke the function
 * ^   functionName()
 *  */ 

// TODO : Coffee function
// function makeCoffe(){

//     console.log("Boil the Milk");
//     console.log("Add coffeepowder");
//     console.log("Add sugar to that");
//     console.log("Boil for sometime");
//     console.log("Coffee is READY!!!");
//     console.log("----------------------------");
  
// }

// console.log(makeCoffe());//undefined

//  Parameterized function - A function which have parameters
// function add(x,y){ // Inside the function declaration - These variables are calles as parameters
                  // parameter can be anything    
    // ! Hardcoding the data
    // let a=10
    // let b=20
//     let sum=x+y
//     console.log(x+y);  // 10+50
    
// }
// ! the values which are ther in the function calling statement are called as arguments
// add(10,50) // ! While invoking : Pass actual data  
// add(100,100)
// console.log(add(35,26));// undefined



//  ! Function with return statement
//? 2*6  =12   --   8*3=24
//? 12 + 24  = 36


// function mul(a,b){ // a=8,b=3
// //    console.log(a*b);
//     return a*b   //return 24  
// }

// let res1=mul(2,6)
// let res2=mul(8,3)
// console.log(res1, res2)

// console.log(mul(2,7));

// ? when a function is not returning anything but if you store the result --->  undefined
// ? when a function is  returning something and  if you store the result --->  result
// ? always return statement should be the last statement and only one statement in a block {} 

// function evenOrOdd(num){
//    if(num%2==0){
//       return "It is a even Number" // It stops the execution of that block
//       // Unreachable  Statements
//       console.log("done");
//       return false 
//    }
//    else{
//     return "It is a odd number"
//    }
// }

// let resu=evenOrOdd(34)
// console.log(resu);




//  ! Function with Expression
// ?  A FWE is a function whish is assigned to a variable
// ? A FWE can be a Named function/ anonymous function(a function which is not having any name)
//  TODO : Square of the Number'

// let sqr=function square(num){
//   console.log(num*num);
// }

// console.log(sqr);

// square(4)//square is not defined
// let sqr=function(num){
//   console.log(num*num);
//   return num*num 
// }

// console.log(sqr(4));//16

// let sq=sqr(5)
// console.log(sq);//25



// !  Immediate Invoke Function
//  ? IIFE : This function will execute Immeadiately after created
// ? Ther is no need to call it seperately
// ? IIFE can be executed only once

/**
 *     (function funName(){
 *        statements
 *     })()
 *    
 */

// ? Immediate Execution
// ? only one time execution
// ? IIFE are used for initial setup

//TODO  : Welcome function

// let fun = (function(name){
// //   console.log(`Welcome, ${name}`); 
//       return `Welcome, ${name}`
//       })("Anshu Ram")

// console.log(fun);

// undefined()
// fun()//TypeError: fun is not a function [when you perform wrong operation you'll get Type Error]

// ! ? Arrow Function
//  ? This is a function where we can a function with a shorter syntax
//  ? here instead of function keyword we'll use  => (fat arrow)
//  ? This is a ES6 feature 

/**
 *   let variableName = ()=>{
 *      statements
 *   }
 */

// TODO : Print statement  withot any 
//  & If your function is having only one line of code {} is not mandatory
// let print=()=>console.log("This is arraow function");
   
// print()
// print()

// & If there is only one parameter : There is no need of ()
let welcome=inst=>console.log(`Welcome to, ${inst}`);
// welcome("QSpiders")//Welcome to, QSpiders
// welcome("JSpiders")//Welcome to, JSpiders
 
// & Whenever you are using return keyword : {} is mandatory
// let square=(num)=> return num*num //'{' expected.
// console.log(square(6));

// & Whenever you are using multiple statements : {} is mandatory 
// & If not it'll consider only the first line belonged to the function
// let hello=()=>{console.log("Hello All");
//                console.log("How are you ?");
//               } // outside the function

//  Multiplication of 2 numbers   2*4 = 8
//  res  --> square  8*8 = 64

// let mult=(a, b)=>{
//     return a*b
// }

// let sqr=(num)=>{
//     return num*num
// }

// let prod=mult(4,5) // product of 2 numbers //20
// let res=sqr(prod) //400
// console.log(res);



// let prdo2=mult(5,5)//25
// console.log(sqr(prdo2));//625


//TODO:  Addition of 3 numbers 
// ? if sum is even --> do the square
// ? if sum is odd ---> divide by 3

// 4,3,2  
// 4+3+2  = 9
//  9 /3   =3 

//  5,2,1
//  5+2+1 = 8
//  8*8 = 6



//? Higher Order Function - A function which accepts another function as a parameter  
// ? Call back Function - A function which passed as a argument to another function 


/**
 *   map()
 *   ()=>{}
 * 
 *   map(()=>{})
 */

function greet(cb){
    console.log("Greetings for you");
    cb()
}

function msg(){
    console.log("Hello!! How are you"); 
}

greet(msg)

