//! Scope : Irt is a area upto which the variables cann be accessed
// ? Global Declaration  : Declaring a variables out side of all blocks , 
//  * for the variables which are declared globally they have global scope(var) or script scope(let, const)

// ? Block Declaration   : Declaring a variable inside a block
// * for the variables which are declared in any block   - if it is dec with var it can be accessed out side the block also
// * But... If the variable was dec with let / const they can't be accessed out side the block
//  ~Sooo that is the reason - let and const are called to be having Block scope

// ? Function Scope : Declaring a variable inside a function  you cannot access them out side the function
// * For this reason var is having  -- Function scope

// ^ Scope w.r.t variables
// ^ Scope w.r.t functions

// & Global Declaration
// var a = 10;
// let b = 20;
// const c = 30;

// Accessing globally
// console.log(a);
// console.log(b);
// console.log(c);

// Accesing inside a block
// {
//     console.log("Inside block");
//     console.log(a);
//     console.log(b);
//     console.log(c);  
// }


//  Accessing inside a function
// function fun(){
//     console.log("Inside a Function");
//     console.log(a);
//     console.log(b);
//     console.log(c);
// }

// fun() // calling statement


// & Block - scope
// {
//     var a = 10;
//     let b = 20;
//     const c = 30;

//     console.log("Inside block");
//     console.log(a);
//     console.log(b);
//     console.log(c); 

// }

// console.log("Accessing outside the block/ globally");
// console.log(a);//10
// console.log(b);//ReferenceError: b is not defined
// console.log(c);


// function fun(){
//     console.log("Inside a Function");
//     console.log(a);
//     console.log(b);
//     console.log(c);
// }
// fun()


// function print(){

//     var a = 10;
//     let b = 20;
//     const c = 30;

//     console.log("Inside Function");
//     console.log(a);
//     console.log(b);
//     console.log(c); 

// }
// print()


// console.log("Accessing outside the function/ globally");
// console.log(a); 
// console.log(b);
// console.log(c);


//  ^ Scope w.r.t Function (Lexical Scope)
//  ~ Function can access variables based on where the function is written in the code 
// ~ not where it is called

// ~ the parent function variables can be accessed by child function function variables but
// ~ parent cannot access the child function variables

// function outer(){
//     let outerVar="Hello"

//     function inner(){
//         let innerVar="Bye"
//         console.log(innerVar);//Bye
//         console.log(outerVar); //Hello // child can access the parent function variables
//     }
//     // console.log(innerVar);
//     // inner()
//     return inner
//     // console.log(innerVar);  // Parent cannot acces the child function variables
// }

// let innerFun=outer()
// innerFun()

// ! Closure Object : whenver the inner function trying to access the outer function variables after the outer function execution was done
// ! JS will create a closure object(all the variables which the child function is trying to access those will bwe stored in the  closure object)


// !  Scope Chaining 
// ?  JS uses to search for a variable in the current scope, if it is not found, 
// ?  It'll search in outer scope  if it is also not there .... It'll search until it reaches global scope
// ?  If the variable is not available in the global scope also  --> throws a Reference error

// let a = "Global"

function parent(){
    // let a="Parent"

    function child(){
        // let a="Child"
        console.log(a);//Child //Parent//Global
    }
    child()
}

parent()











