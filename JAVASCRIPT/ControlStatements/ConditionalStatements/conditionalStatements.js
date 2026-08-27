// ! Control Statements : Control statements are use to control the flow of execution .
// ? They can decide which block of code should execute and which should not
//?   Control statements are classified into 2 types
// ^ 1. conditional Statements
// ^ 2. Looping Statements

// * Conditional statements
//?   conditional statements are used to make validations and decisions
//?  They execute a block of code or they skip a block of code based on the condition passed
// ^ 1. simple if
// ^ 2. if else
// ^ 3. if elseif
// ^ 4. nested if else
// ^ 5. switch

//  & simple if:
//  ? It is used execute a block of code/ skip a block of code based on the condition passed
//  ? If the condition passed is true   --->  It executes blok of code
//  ? If the condition passed is false  --->  It skips that particular block 
/**
 *    if(condition){
 *     ==== statements ====
 *    }
 */

//  TODO:   Check if the given number is positive number
// Hint : num > 0 -> positive number 
//        num < 0 -> negative number  

// let num = -6

// if(num>0){  //60>0 T
//    console.log("60 is positive number");
// }

// & if else
// ?  Here it executes either if block or else block based on condition passed
// ?  if the condition passed in if block is true   ---> if block will execute
// ?  if the condition passed in if block is false  ---> else block will execute

/**
 *   if(condition){
 *    statements 
 *   }
 *  else{
 *    staements
 *  }
 */

//  TODO : Check whether the given number is positive number or negative number
// let num= 35

// if(num>0){ //-35>0 F
//  console.log("It is a Positive Number");
// }
// else{
//     console.log("It is a Negative Number");
// }

//  TODO : Check whether a number is even number or odd 
//  TODO : Check whether the given number is divisible by 8 or not
//  TODO : Check whether the given username and password afre correct or not if correct print Login Done if wrong print Login Unsuccessful



// & if else if
// When we have multiple comnditions to evaluate --> if elseif
/**
 *     if(condition1){
 *       statements
 *     }
 *      elseif(condtion2){
 *        statements
 *      }
 *     else if(condition3){
 *       statements
 *     }
 *        |
 *        |
 *      else if(conditionn){
 *        statements
 *      }
 *     
 *     else{ 
 *       statements
 *      }
 */ 

// TODO : 
// ?  If temperature >40deg  -->Very Hot
// ?  If temperature >25 and <40 --> Moderate weather
// ?  If temperature <25  Cool weather

// let temperature=26

// if(temperature>40){  //26>40  F
//     console.log("Very Hot");
// }
// else if(temperature >25 &&  temperature<=40){ // 26>25  T and 26<40 T --> T
//     console.log("Moderate weather"); 
// }
// else if(temperature<25){
//     console.log("Cool weather");
// }

//  TODO : 
//?  if coffee is Latte  --> Latte is preparing
//?  if coffee matcha ---> Matcha is preparing
//?  if coffee is espresso  --> espresso is preparing
//?  if coffe cappuccino  --> Capuuccino is preparing

//  & nested if
// ? writing one if condition inside another if block 
/**
 *   if(condition1){
 *    ---------------
 *    if(condition2){
 *      if(condition3){
 *     
 *      }
 *       else {}
 *    }
 *     else{}
 *   }
 *    else{}
 */

// let username ="Mango123"
// let password ="mng@12"

// if(username=="Mango123" && password=="mng@12"){
//    console.log("Login Success");
   
// }
// else{
//     console.log("Invalid cred");
// }

// if(username=="Mango123"){
//     if(password=="mng12"){
//         console.log("Login Successful");
//     }
//     else{
//         console.log("Invalid password"); 
//     }
// }
// else{
//     console.log("Invalid username"); 
// }

//  TODO: Find biggest of 3 numbers

// & switch  
//? It is used when we want to compare one value/expression against multiple values
// ? Here the comparison of expression and case value will be done as strictly equals

/**
 *  switch(expression){
 *    case value1 :  { statements}
 *   break;
 *    case value2 :  { statements}
 *  break;
 *    case value3:  { statements}
 *  break;
 *    case valuen :  { statements}
 *  break;
 *    default:{statements}
 *    
 * }
 */

// TODO :  Traffic Lights
// ? red ---> STOP
// ? yellow  --> BE READY
// ? Green ---> GO!!

// let color=10

// switch(color){
//     case "10":{console.log("STOP");}
//     break;
//     case "yellow" :{ console.log("BE READY");}
//     break;
//     case "green" :{console.log("GOOO"); }
//     break;
//     default:{console.log("Wrong Option");
//     }
    
// }


// TODO:  Day of The week

//?   day = 1   --> Sunday
//?   day =2    --> Monday
//?     .....
//?     .....
//?   day =7   --> saturday

// TODO : CALCULATOR
//?  operator = + -->  do addition of a and b
//?  opearator = - --> do subtraction of a and b
//?  operator = *  --> do multiplication of a and b 
//?  operator = / --> do division of a and b
//?  operator  = %  --> do modular division of  a and b

 
