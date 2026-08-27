// ! Token : Tokens are nothing but they are small pieces of code
// ! Tokens are smallest units in any programming language

/*
  ^  English language                               programming language
    ?alphabets (a-z and A-Z)                        charset(a-z, A-Z ,0-9, special symbols[$,%,^..])
    ?    |_ words                                    |_ Tokens
    ?         |_sentences                                 |_ line of code
    ?               |_ paragraph                                 |_ program 
*/


//  !  How to declare a variable
/**    a  = 10  
 * 
 * ~ -> only declaration
 * ~ -> only initialization  ->  assigning some value to the variable
 * ~ -> dec+init
 * ~ -> redeclaration (same varaible again we'll create)
 * ~ -> re- init (already some existed... we'll update it)
 * ~ -> redec+reinit
 */

// ? let , const , and var 

//  & ************************* var  ********************************************
/** 
 * It is a keyword which is used to create a variable
 * From the first version of JS var was existed
 * 
 * */

// ~ only declaration   ->  keyword variableName
var num;
console.log(num);//undefined
//  whenever you declare a variable but not initialized at that time it store undefined in memory

//  ~  only initialization
num="hello"
console.log(num);//hello 

// ~ -> dec+init  
var n=300;
console.log(n);//300

// ~ redeclaration
var num;
console.log(num);//hello

// ^  disadvantage of var key word
// ^ var id = ...aadhaarNumber   --> 50th
// ^ var id = ...PAN number    --> 500th
// ^as a result you lost the aadhaar number
//  * This var keyword is creating silent bugs 

// ~ re initialization
n="Good Morning"
console.log(n);//Good Morning

//  ~redec+ reinit
var num="Good Bye!!"
console.log(num);//Good Bye!!

//  & *************************  let  ********************************************
console.log("---------------------------------------------------------------------");

// ~ only declaration
let a;
console.log(a);

//  ~ only init
a = 35
console.log(a);//35

// ~ dec+ init
let place = "Hyderabad";
console.log(place);//Hyderabad

// ~ rededclaration ❌
// let place;
// console.log(place);   SyntaxError: Identifier 'place' has already been declared

//  ~ re init
place="Kerala"
console.log(place);//Kerala

// ~ redec+reinit  ❌
// let a = "Hello All"
// console.log(a);  SyntaxError: Identifier 'a' has already been declared

// ^  name , place , designation

//  & ********************************* const  ********************************************
//  ~ only declaration  ❌
// const c;
// console.log(c);    SyntaxError: Missing initializer in const declaration

//  ~only initi ❌

// ~ dec+ init
/**
 * const -> constant :  
 */
const c= 10
console.log(c);  //10

// ~ only redec  ❌
// ~ only re initialization
// c = "Not Possible" 
// console.log(c);  // TypeError: Assignment to constant variable.

// ^ const keyword avoids the re-initialization
























