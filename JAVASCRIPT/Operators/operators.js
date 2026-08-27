//  ! Operator : Operators are special symbols which will do a specific operation between operands(one or more values)
// ? operands : They are variables or values on which the operator performs the operation

/**
 *                   Operators
 *           
 *        unary        binary            ternary 
 *       operator      operators         operators
 */

// ? unary operator : Here to perform an opertion only one variable is required
// ? binary operators : Here to perform the operation minimum 2 variables are required (+,-,*,>,<)
// ? ternary operators : Here to perform the operation 3 operands are required

//^ Arithmetic operators    (+,-,*,/,%)
//^ Assignment Operators    (=, +=, -=, *=, /= ,%=)
//^ Relational Operators    (< , >, <=, >=, == ,!= ,===,!===)
//^ Logical Operators       (&&[AND] , ||[OR] , ![NOT])
//^ Unary operators         (a++ [post Increment], ++a[Pre Inc], a--[post Decrement], --a[pre Dec])
//^ Ternary Operator        (variabl/exp ?  true statements:  false statements)


// ~  Arithmetic operators  : Used to perform arithmetic operation    (+,-,*,/,%)

//  * Addition  + 
// let a = 10
// let b = 20
// let c = "hello"
// let d = false
// let e = true

// console.log(a+b);//30
// console.log(b+c); //20hello
// console.log(a+b+c);//30hello   10+20+"hello"  --> 30+"hello"   --> 30hello
// console.log(a+c+b);//10hello20  10+"hello"+20 --> "10hello"+20  --> 10hello20
// console.log(b+d); // 20+false  -> false converted into 0 ---> 20+0 = 20
// console.log(a+e); //10+true   ---> 10+1 = 11


// & any datatype + string   --> concatenation

//  ^  solving    LEFT---------->RIGHT


// Subtraction  &  Multiplication 

// let n1 = 5
// let n2 = 25
// let n3 = 6
// let n4 = "10"
// let s1="go"

// console.log(n2-n1);// 20
// console.log(n4*n1);//  "10" * 5   --> "10" -> 10 ----> 10*5=50
//?  Whenever you are performing an operation other than addition between a numeric string and a number 
//? always that numeric string tries to convert into a number
// console.log(s1-n3); // "go"-6  ---> NaN  :  "go" -> number  : not a number---->   NaN - 6 =NaN
//? Whenever you are performing an operation other than addition between a  string and a number 
//? always that  string tries to convert into a number which is results to Not A Number




// let a = 45
// let b = 9

// console.log(a/b);// 5
// console.log(a%b); //0

// console.log(9 % 4); //1



// ~  Assignment Operators    (=, +=, -=, *=, /= ,%=)  : Used to assign the values to the variables
// let a = 10
// console.log(a);
// //  a= a+20;
// a+=20
//  console.log(a);
 

//  a = a + 20
// a+=20

//  balance = 100
// credited =200
// balance = balance+credited
// balance+=credited


//  ~ Relational operators : greater, smaller, equal or not
//  ALways  the return type of this operator is : boolean

// console.log( 40> 50);//false
// console.log("35" < 70);  // "35" -> 35   ----> 35<70 true

// console.log("56"==56); // --> "56" -> 56 -----> 56==56  true
// console.log(32<32);// false
// console.log(32>=32);//true


//  ***************      ===  strictly equals operator
//  ?  == :  It'll perform implicit conversion 
//?  ===  : It'll check both datatype and value also
// console.log("56"===56);   // "56" : string   56 : number   ---> false
// console.log(9===9);//true
// console.log("10"==="10"); //true

//  ***************      !==  strictly not equals operator
// console.log("56"!==56); // true
// *********************   !=  
// console.log("56"!=56); //false   


// !  Logical Operators : They are used to perform logical operations like : AND (&&) OR(||) NOT(!) , REturn Type --> boolean
// ? AND(&&)
// ^ --->  if both conditions are satisfied : true 
// ^----> If any one of the condition is not satisfied : false
//  username and password and email and mobile number     ----->   logim
//  2>3 && 4>5 && 6<7

//   A          B
// Cake and Icecream   -  happy T   -- unhappy F

// *  TRUTH TABLE
//  &     A        B          A && B
// ?      F        F             F
// ?      F        T             F
// ?      T        F             F
// ?      T        T             T

// console.log(5>6  &&  8>9); // F && F -> F
// console.log(5>6  &&  8<9); // F && T -> F  
// console.log(5<6  &&  8>9 );// T && F -> F
// console.log(5<6  &&  8<9 );// T && T -> T


// ? OR (||) pipeline
// ^if any one of the condition was ssatisfied --> true
// ^if all the conditions are not satisfied then --? false
//   A        B
// Cake or Ice Cream

//& TRUTH TABLE

//&   A         B          A||B
//?   F         F           F
//?   F         T           T
//?   T         F           T
//?   T         T           T

// console.log(3>7 || 4>8);// F || F  -> F
// console.log(3>7 || 4<8);// F || T  -> T
// console.log(3<7 || 4>8);// T || F  -> T
// console.log(3<7 || 4<8);// T || T  -> T


// console.log(20>5 || 4<5  && 7>9 ||  5<10 || 7>3 && 3<8);
//  left   ------> right 
//  solve --> && 
//  solve --> ||
/**
 *      
 *   T|| F || T || T
 *   T
 */

// ? NOT (!)
//   true    -- ! --> false
//   false   -- ! --> true

// console.log(!(60==60));   //  60==60  T--- !(T)   --> False
// console.log(!false);// true


//! Unary operators  :
//? pre Increment , post Inc, pre dec , post dec
//  a++ ,++a, a-- , --a     ---> a= a+1   : a+=1


//^  POST INC   -> after  a++
//   --> Utilize the value then increment
// let a=10//11 // 12 //9
// console.log(a++);//10
// console.log(a);//11 
// console.log(a++);//11  -- INC  12
// console.log(a);// 12

//  ^POST DEC   
//  --> Utilize the value then decrement
// console.log(a--);10   --9 
// console.log(a);//9

// ^pre Inc
//  INcrement first then use the updated value
// let num = 5//6
// console.log(++num); //6
// console.log(num); //6
// console.log(++num)//7
// console.log(num);//7

//  ^PRE DEC 
// Decrement first then use updatd value
// let b=8
// console.log(--b)//7
// console.log(b);//7
// console.log(--b)//6
// console.log(b);//6


// let a = 2//3//4//5 //6
// let b= 5//4//5 //4//5

// console.log( a++ +  ++a  + b  +  b-- +  a +  b++  +   a++   +  b--  +  ++a  +  ++b  + a);
//      2  + 4 + 5 + 5 + 4 + 4 + 4 + 5 + 6 +  5 +6  = 50
//51
//50
//40
//45

// let a=3//4//5//4
// let b=6//5//6
// let c=7//8//7//8//7
// console.log(  a++   +   --b   +   b   +   c++   +   ++a    +   a   +   c  + --c + ++c + b++ + --a + a + c-- + a + b + c );
//  3 + 5 +5+7+5+5+8+7+8+5+4+4+8+4+6+7 = 91

//! Ternary Operator        (variabl/exp ?  true statements :  false statements)

let weekend= "Monday"
let result = weekend=="Sunday" || weekend=="Saturday" ? "It is a Weekend" : "It is a Weekday"
console.log(result);//It is a Weekend



















  




















