//  ! Strings : 
// ? String is a primitive data type in JS, It is  used to represent a sequence of characters which are
// ? Enclosed in '', "", ``
// ? Each and every character from string can be accessible through index's

// * Creation of String : 
//   '', "" ,``


//  ^    My Name is 'Your Name'
//  ^    I am a "yourJOB"


/***
 * 
 *     "  "  "  "  ❌
 *     '  '  ' '   ❌
 *     "  '  '  "  ✅
 *     '  " "  '  ✅
 */

// let name="Saranya"
// let job = "Trainer"

// console.log("My Name is 'Saranya' ");
// console.log('Iam a "Trainer"');
// console.log(`I born in Ap
// Iam working in another state`);

//  ? backtick  -->  
// ^ 1. Supports Multi-Line String
// ^ 2. Easy to concatenate using String Interpolation / Template Literals

// let n1="Twenty"
// let n2 = "Five"
// ^ Twenty Five
// & String concatenation can be done in 3 ways
// &   ===>    +  ,(separator)  ${}

// *   Concatenation using +  operator
// console.log(n1+" "+n2);
// console.log(n1,n2);
// ^ Every time the TEMPLATE LITERALS should be kept inside BACKTICK only
// console.log(`n1n2`);//n1n2
// console.log(`${n1} ${n2}`);


// ~ ======================================STRING METHODS ====================================================
//  ^properties   -->  pre-defined variable
// ^methods  --> pre defined functions

let fruit = "Water Melon" 
// * no.of characters in string    --->   length(property) : number
// TODO :   string/stringVariable. length
let len=fruit.length
console.log(len);//11
console.log("cherry".length);//6


//* Convert String into uppercase   -->  toUpperCase() : string
// TODO :   string/stringVariable.toUpperCase()
let sub = "JaVaScriPt"
console.log(sub.toUpperCase());//JAVASCRIPT

// *  Convert String into LowerCsae  --> toLowerCase() : string
// TODO :   string/stringVariable.toLowerCase()
let appl = "COMPuteR"
console.log(appl.toLowerCase());//computer

// * Retrieving a character from a particular index   --->  charAt() , at()
// TODO :   string/stringVariable.charAt(number)
// TODO :   string/stringVariable.at(number)
// ^charAt()  -->  always accepts positive indexing only
// ^at() --> It accepts both positive as well as negative indexing also
/**
 * ^   A   p    p    l   e
 * ^   0   1    2    3   4        L --> R   :  Positive Indexing
 * ^  -5  -4   -3   -2  -1        R --> L   :  Negative Indexing
 * 
 * 
 *    Apple.charAt(3)// l
 *    Apple.charAt(0)// A
 *    Apple.charAt(-1)
 * 
 *   Apple.at(-1) //e
 *   Apple.at(-3) //p
 *   Apple.at(2) //p
 */

let mobile = "Samsung"
/**
 * ^   S   a   m   s   u   n   g 
 * ^   0   1   2   3   4   5   6
 * ^  -7  -6  -5  -4  -3  -2  -1
 */

console.log(mobile.charAt(4)); //u
console.log(mobile.at(4)); //u

console.log(mobile.charAt(-4));// empty string
console.log(mobile.at(-4));//s

// *Joining mutiple Strings   -->  concat() : stringh
// TODO :   string/stringVariable.concat(strings/any variable)
let s1="Hyper "
let s2="Text " 
let s3=" Markup "
let s4="Language "
let n1= 5

console.log(s1.concat(s2,s3,s4,n1));//Hyper Text Markup Language 5
console.log(s1.concat(s2,s3,"<>",s3,s4));//yper Text Markup <> Markup Language 

// * Replace a specific word in a string --->  replace() : string , replaceAll() : string
// * replace() :  It replaces only the first matching element
// * replaceAll() :  It replaces all the matching element
// TODO :   string/stringVariable.replace("old string", "new String")
// TODO :   string/stringVariable.replaceAll("old string", "new String")
let str=" I like Dogs , Dogs will eat Carrots"
// &  change   Dogs   -->   Rabbits
console.log("Before Replacing: ", str);//Before Replacing: I like Dogs , Dogs will eat Carrots
console.log("After Replacing replace() : ",str.replace("Dogs","Rabbits"));//After Replacing replace() : I like Rabbits , Dogs will eat Carrots
console.log("After Replacing replaceAll() : ",str.replaceAll("Dogs","Rabbits"));//After Replacing replaceAll() : I like Rabbits , Rabbits will eat Carrots


// *  Whenever you want to eliminate before(leading) and after(trailing) string whitespaces  --->  trim(): string
// * Middle spaces will be remains same
// * trimStart() : It removes Starting(leading) whitespaces 
// * trimEnd()  : It removes Ending (trailing) white Spaces
// TODO :   string/stringVariable.trim()
// TODO :   string/stringVariable.trimStart()
// TODO :   string/stringVariable.trimEnd()
//  "Saranya"  -->  "   saranya   "   --->   "saranya"
let fr= "    Pine Apple     "
console.log("without Trim:", fr);//without Trim:     Pine Apple     
console.log("with trim : ", fr.trim());//with trim: Pine Apple


//* Check whether the given string is present in actual string or not   --> includes() : boolean
// TODO: string/stringVariable.includes("search string", {startIndex})
let color ="light blue"
// ^ l   i  g  h  t     b   l  u  e
// ^ 0   1  2  3  4  5  6   7  8  9
//  check whether light is there in that color or not
console.log(color.includes("light"));//true
console.log(color.includes("black"));//false
console.log(color.includes("light", 3));//false (light is not there after 3rd index)
console.log(color.includes("bl", 3));//true (blue is presen t after 3trd iundex)


// * Padstart() :  fills empty spaces with a filler string at starting
// * Padstart() :  fills empty spaces with a filler string at Ending
// TODO: string/stringVariable.padStart(totalLength,filler)
// TODO: string/stringVariable.padEnd(totalLength,filler)
let a = "Java"
let b = "Script"

console.log(a.padStart(10,b));//ScriptJava
console.log(a.padStart(6,b))//ScJava
//   ********876

 let numb= "9876541123"
 let res="1123"
 console.log(res.padStart(10,"*"));//******1123
  console.log(res.padEnd(10,"*"));// 1123******





//  *  Extract a piece of string from the given string  --->  substring()
// TODO: string/stringVariable.substring(startIndex, endIndex(excluded))
let subj = "Type Script"
/**
//  &   ------------------Left to Right----------------------->
 *   ^    T    y    p     e        S    c    r   i   p   t
 *   ^    0    1    2     3    4   5    6    7   8   9   10
 *   ^   -11  -10  -9    -8   -7   -6  -5   -4  -3  -2   -1
 */

//?  startIndex < endIndex
console.log(subj.substring(0,3));//Typ
console.log(subj.substring(0,4));//Type
console.log(subj.substring(3,6));//e S

//?  startIndex > endIndex
//?  swap the iNdex
//?  startIndex = endIndedx, endIndex =startIndex

console.log(subj.substring(8,5));// Scr
// 8>5   -->   5,8  --->  5th index to 7thindex


//  ? substring method won't accept negative indexing
//  ?Whenever you pass negative indexing  --> It coinsider it as 0
console.log(subj.substring(1,-5));//T
console.log(subj.substring(3,-5));//Typ
//  3,-5   --> 3,0   -->   swap  --> 0,3 --->  extract from 0th ind toi 2nd

//  * both negative , start > end 
//  *  slice()    ------ do R&A

//   *  split() : It is used split the string into different parts based on the seperator passed , and it returns an array
// TODO :  string/stringVariable.split("separator")
//  separator : a string or a character

// let sent = "Life is Very Beautiful"  

// ? split("")  --> character[]
// console.log(sent.split(""));//['L', 'i', 'f', 'e', ' ','i', 's', ' ', 'V', 'e','r', 'y', ' ', 'B', 'e','a', 'u', 't', 'i', 'f','u', 'l']
// ? split("splitter")  --> wherever the character occurs it splits the string
// console.log(sent.split(' '));//[ 'Life', 'is', 'Very', 'Beautiful' ]

// let sent = "Life is$Very$Beautiful"  
// console.log(sent.split("$"));//[ 'Life is', 'Very', 'Beautiful' ]

// ? split() -> It is converting string into an array=> Consider the complete string as a single element
// console.log(sent.split());

// *  includes()  --> it'll check whether the given substring is present in a string or not
// TODO :  stringName.includes("searchValues", ?startingIndex)
// ~  Everything will be alright    -->  will
let strr="Everything will be alright"
//        01234567891011
console.log(strr.includes("will be "));//true
console.log(strr.includes("will",13));//false



















 














 








