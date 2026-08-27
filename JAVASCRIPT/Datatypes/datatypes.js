// let a1 = 10
// console.log(typeof a1);//number

// let str="Mango"
// console.log(typeof str);//string

// let isLogin = true
// console.log(typeof isLogin);// boolean

// ? undefined - when variable was declared but not initialized with any value
// & typeof undefined is undefined
// let und;
// console.log(typeof und);//undefined

// ? null - when you declare a variable but you intentionally made it as empty
// // & typeof null is an object , it is a historical bug
// let val = null;
// console.log(typeof val);//object

// ? bigInt - big Integer
// let num = 99897369457452325453145153444524999.94378598235
// console.log(num);//9.989736945745232e+34
// console.log(typeof num);//number
//&  within  number type of datatype --> 2^53 -1
//  > 2^53-1  ----> bigInt
// & bigInt should be a integer only
// let num1 = 99897369457452325453145153444524999n
// console.log(num1);
// console.log(typeof num1);//bigint

// ? Symbol()  --> method  : always this method return a unique value
// ? We can't see that unique value

// let a = Symbol()
// console.log(a);
// console.log(20 == 30);//false

// let a = Symbol()
// let b = Symbol()
// console.log(a==b);//false



// ?????????????????????????????????????????

let colors = ["skyblue","red","yellow","blue","green"]
//&               0       1      2        3      4   
//  access green 
console.log(colors[4]);


let car = {

    brand : "KIA",
    color : "Blue",
    fuelType : "Petrol"
}

console.log(car);
console.log(car.color);












