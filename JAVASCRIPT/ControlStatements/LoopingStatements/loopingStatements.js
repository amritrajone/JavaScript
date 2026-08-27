// ! Looping statements : Looping statements are used to do a specific task many times
// ? Code should not be duplicated

// console.log("Mango");
// console.log("Mango");
// console.log("Mango");
// console.log("Mango");
// console.log("Mango");
// console.log("Mango");
// console.log("Mango");
// console.log("Mango");
// console.log("Mango");
// console.log("Mango");

// ? for
// ? while
// ? do-while
// ? for ... in
// ? for ... of

//? for loop: 
// ^ when to use : When you know exactly how many times you repeat your task/statements
// ^Initialization will happens only one time
/**
 * ~  for(declaration / initaialization of variable ; condition ; inc/dec){
 * ~     statements
 * ~  }
 */


//TODO   - print Mango for 6 times
for(let a=1;  a<=3 ; a++){
    console.log("Mango"); 
}

/**
 * 1st Iteration
 *    a=1 
 *    a<=3   --> 1<=3  T
 *    Mango
 *   a++   ->  2
 *  
 * 2nd Iteration
 *   a=2
 *   2<=3 T
 *  Mango
 *  a++  -->  3
 *  
 * 3rd Iteration
 *  a=3
 *  3<=3 T
 * Mango
 * a++  --> 4
 * 
 * 4Th Iteration
 *  a=4
 *  4<=3  F
 * -----Loop Terminates ---
 * 
 */

//    1+2+3+4+5+6+7+8+9+10 =55
//  ^ Sum of  first 10 natural numbers
// /**
//  *   natural numbers -->  1
//  *   whole numbers   --> 0
//  */

let sum=0;

for(let i=0; i<=5; i++){// 15
   console.log(i);
   sum=sum+i 
   console.log(sum);
}



/** 
 * * Tracing
 *  
 * ? 1st Iteration
 *  sum=0 , i=1 
 *  i<=5  -->  1<=5 T
 * sum=sum+i   -->  sum=0+1  --> sum=1
 * i++   --> 2
 * 
 * ? 2nd Iteration
 * sum=1 , i=2
 * 2<=5  T
 * sum=sum+i   -->  sum=1+2  --> sum=3
 * i++   --> 3
 * 
 * ? 3rd Iteration 
 * sum=3  , i=3
 * 3<=5  T
 * sum=sum+i   --> sum=3+3  --> sum=6
 * i++  -> 4
 * 
 * ? 4th Iteration
 * sum=6 , i=4
 * 4<=5  T
 * sum=sum+i   --> sum=6+4  -->  sum=10
 * i++  --> 5
 * 
 * ?5th iteration
 * sum=10,  i=5
 * 5<=5  T
 * sum=sum+i   -->  sum=10+5  --> sum=15
 * i++  --> 6
 * 
 * ? 6th Iteration
 * sum=15 , i=6
 * 6<=5  F
 * ---------Loop Terminate ----------------
 */

// ^ sum of 15 natural numbers
// ^  factorial of a number 8! = 40320
/**
 *   4!  -->  4*3*2*1 = 24
 *   5!  -->  5*4*3*2*1 = 120
 *   3!  --> 3*2*1=6
 */



// ^ Prime Number : It has only 2 factors(1 and itself)
// *  1   -->   1 is not a Prime number
// *  2   -->   1, 2 ✔
// *  3   -->   1, 3 ✔
// *  4   -->   1, 2, 4 ❌
// *  5   -->   1, 5 ✔
// *  6   -->   1, 2, 3, 6 ❌
// *  25  -->   1, 5, 25 ❌
// *  13  -->   1, 13  ✔

// TODO :  Check whether 25 is Prime Number or not
let num=6
let count =0;

for(let i=1; i<=25; i++){  // 1- 25

// //?  I'm counting the number of factors that num have
    if(num%i==0){ 
        count++;
    }
}

if(count==2){
    console.log("It is a Prime Number"); 
}
else{
    console.log("Not a Prime Number");   
}


/**
 *   num= 6
 *  1, 2, 3, 4, 5, 6
 * 
 * ?  1st Iteration
 * i=1
 * i<=6 T
 * num%i==0   -->  6%1==0 T
 * count++   -->   count=1
 * i++   --> 2
 * 
 * ? 2nd Iteration
 * i=2
 * 2<=6  T
 * num%i==0  -->  6%2==0 T 
 * count++   -->  count=2
 * i++  --> 3
 * 
 * ? 3rd Iteration
 * i=3
 * 3<=6 T
 * num%i==0   -->  6%3==0 T
 * count++    -->  count =3
 * i++        -->  4
 * 
 * ? 4th Iteration
 * i=4
 * 4<=6    -->  6%4==0  F
 * i++    -->  i=5
 * 
 * ? 5th Iteration 
 * i=5
 * 5<=6   -->  6%5==0 F
 * i++    -->  6
 * 
 * ? 6th Iteration
 * i=6 
 * 6<=6   -->  6%6==0 T
 * count++  -->  count=4
 * i++     --> 7
 *  ? 7th Iteration
 * i=7
 * 7<=6  F
 *  --------------------LOOP TERMINATED-----------------------------------
 * 
 * 
 * count === 2    --->  Prime Number
 * count!=2      ---> Not a Prime Number
 * 
 */

//  ? while Loop : 
//  ^ when to use : When you dont know how many time exactly you have to repeat the task/ statements
//  ^ while loop is used when condition is clear

//   print numbers from 1- 10
//  add 5 to given number until it is greater than 67

/**
 *  ~declartion and initialization of variable  ;
 *  
 *  ~while(condition){
 *  ~  statements;
 *  
 *  ~  inc/dec
 *  ~}
 *  
 */

//  TODO : Print Numbers from 10 - 1
// let a=10
 
// while(a>=1){
//     console.log(a);
//     a--;
// }

//  TODO : Kiddy Bank   
//? Initial amount in my kiddy bank is 1500
//?  Add 500  ---> until  it equals 5500 (total amount in kiddy bank = 5500)
//?  print amount in kiddy bank

//  TODO :  Count the no.of digits in a number
// *   56789   -->  5
// *   3876    -->  4 
/**
 *   num = 345      --> 3
 *  div the  num /10
 * 
 *  345/10 =  34  1
 *  34/10  =  3   2
 *  3/10   =  0   3
 *   
 */
 
// let num=64 //6 //0
// let count=0;//1//2

// while(num>0){  // 64>0  // 6>0  // 0>0
//     // let count=0;
//     num=Math.floor(num/10) // 64/10  = 6--> num=6   // 6/10  =0  --> num=0
//     count++  // 1 //2
// }
// console.log(count);//2


// console.log(68576/10);//4
// 10)45(4
//     40
//      5

// console.log(Math.floor(68576/10));


// TODO: Reverese a number without using any methods
// 9876   --->   6789
/**
 *   987 / 10   --->  98
 *   987 % 10   --->  7
 * 
 * 10)987(98
 *    90
 *     87
 *     80
 *      7
 */

// let num=587
// num1=Math.floor(num/10)  // To remove the last digit
// num2 = num%10  //  To read the last digit
// console.log(num1);//58
// console.log(num2);// 7

// num2 = num%10  // 587 % 10  --> 7
// console.log(num2);

// num=Math.floor(num/10)   // 587 /10  --> 58

// num2 = num%10  // 58 % 10 = 8 
// console.log(num2);

//  rev = (rev*10) + lastDigit 
/**
 * 
 *   4      5       6       7
 *  10^3   10^2   10^1    10^0
 * 
 * 4000+500+60+7
 */


// let num = 3468
// let rev=0
//  while(num>0){
// //    Read last digit
//    let lastDigit=num%10
// //    Implement the logic
//     rev=(rev*10)+lastDigit
// //    Removing the last digit
//    num=Math.floor(num/10)
//  }

//  console.log(rev);
 



//  ?  do while loop
//^  When to use :  Whenever you want to execute a task / some statements at least one time or more than once

/**
 *   dec and Init
 *    do{
 *      statements
 *      updation
 *    } 
 *   while(condition) // Next Iteration depends on this condition
 */

//  TODO:  1 - 10 numbers using do-while


// let n=1

// do{
//     // console.log(n);
//     console.log("Mango");
    
// }
// while(n<=5)

// TODO : print even numbers between 30 to 50 using do- while



// TODO : Calculate the sum of digits in a number using while
//  72443 -->  7+2+4+4+3  = 20
// TODO : Count How many Odd numbers are there in a number
//  456734573  :  6 

//  TODO  --> print all ele in an array
// let arr=[10,30,50,83,87]



// for(let i=0; i<arr.length;i++){
//    console.log(arr[i]);
// }

// ^Special Loops  -- for..in  , for...of
// ^for..in   --> indexes
// ^for..of   --> values

/* 
* for( let anyVar in arrayName/stringName/objName ){
   
* }
*/

// anyVar  --> index's will get stored
// let arr=[10,30,50,83,87]
// let str="Apple"
// let obj ={id:204,name:"appy"}
// ! Array
// for(let ind in arr){
//     console.log(ind);
//     console.log(arr[ind]);   
// }

// ! String
// for(let ind in str){
//     console.log(ind); //indexes
//     console.log(str[ind]); 
// }

// ! Object
// for(let ind in obj){
//     console.log(ind); //indexes
//     // console.log(str[ind]); 
// }

// ? for ..of
/* 
* for( let anyVar of arrayName/stringName/objName ){
   
* }
*/

// let arr=[10,30,50,83,87]
// let str="Apple"
// let obj ={id:204,name:"appy"}

// !Array
// for(let i of arr){
//    console.log(i);  
// }

// ! String
// for(let i of str){
//    console.log(i);  
// }

// ! Object
// for(let i of obj){
//    console.log(i);  
// }
//TypeError: obj is not iterable


// ! forEach() ,,, execute the function once for each element in a array
let colours=["red","green", "blue"]
/**
 *  arrayName.forEach((element, index, array)=>{
 *    statements
 *  })
 */

colours.forEach((ele,ind,array)=>{
   console.log(ele);
   console.log(ind);
   console.log(array);
})















