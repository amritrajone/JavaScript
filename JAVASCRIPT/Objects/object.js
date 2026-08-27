//  ! Object : 
// ? Object is  anon primitive datatype in JS which is used to store the data in key-value pair

// ! Object creation ways:
// ?  1. literal way   -   {}
// ?  2. constructor function
// ?  3. Object Constructor
// ?  4. class 

// ~ How to create an Object using literal way
// ? All  properties and behaviotrs should be in key - value pair
// ? Key must be unique .. if you declare same key again .. the previous value will be overrriddden by new value
//  ? key and value should be seperated with colon (:)
// ? each and every key- value should be seperated with comma(,)
// ? always the keys must be string ... If you give numbers as a key by default JS will convert them as string

/*
keyword identifier={
    key1: val1,
    key2:val2
    ........
    .......

} 
*/

//  name  , id , dept , phoneNum
// let student={   
//     name :  "VishnuPriya" ,
//     6785 : false,
//     id: 4567,
//     23: "Twenty Three",
//     dept : "CSE",
//     phoneNum : 9876543021,
//     123 : "One two three", //'123': 'One two three'
// }

// console.log(student);
// ~  whenever we give number as a key -> the numbers converted into strings , and they'll be arranged in ascending order(small to  big)


//  ! Accessing ways
//?   we can access thwe values in 2 ways
// ? 1. dot notation (.)     --->  objName . property/behavior
// ? 2. bracket notation ([])   -->  objName["propName/behavior"]


// *Accessuing using . notation
// console.log(student.phoneNum);
// console.log(student.dept);

// *using [] notation
// console.log(student["dept"]);
// console.log(student["23"]);


// * modify existing data   -> acess and initialize  --> objname.prop = value
// student.id=9876
// console.log(student);
// student["6785"]=true
// console.log(student);

// * adding/ updating new key -value pair
// student.clg = "CLG"
// console.log(student);
 
// *deleting existed key-value pair
// delete student["6785"]
// console.log(student);


//  Car   --> brand , color, price , milege, model, fuelType


//  ! Nested Object --> an obj is created inside another object is called as nested object

// person -- name , age  , height, gender , phoneNum , address : pincode , houseNumber, city, state

// let person = {

//     name :"Chutki",
//     age : 28,
//     height : "150 cm",
//     gender: "F",
//     phoneNum : [8796543201 , 7890615243],

    // ? nested object
//     address  : {
//         pincode : 543216,
//         houseNum: "65-A",
//         city : "Rajahmundry",
//         loc : {
//             dist: "East Godavari",
//             state:"AP"
//         }

//     }
// }

//  
// person.address.city
// console.log(person.address.city);
// console.log(person.address.loc.state);
// console.log(person.phoneNum);


//  ! create a function inside the object  - method

// Mobile - model , OS , price , Origin  : MII , Color  ...  details()

// let mobile = {
    
//     model : "Infinix Note 30 5G",
//     OS : "Android",
//     price : 18000,
//     Origin : "Made in India",
//     color: "Sky blue", 
//     model:"sdfgh",
 
//     details: function(YOL){
//        console.log(`Model : ${this.model} , OS: ${this.OS} and Year of Launch: ${YOL}`);
    // console.log("Model: "+this.model + " OS: "+ this.OS);
    
//     }
// }

// mobile.details()
// ? this :  always refers to the current object

// mobile.details(2024)

 

//  3 student objects   - name , age , rollNo

// let student1={
//     name:"Bheem",
//     age:21,
//     rollNo:236
// }


// let student2={
//     name:"Chutki",
//     age:21,
//     rollNo:238
// }

// let student3={
//     name:"Raju",
//     age:20,
//     rollNo:239
// }


// ! Construction Function
// function Student(name,age,rollNo){

    // console.log(name, age, rollNo);
//     this.nm=name
//     this.age=age; // best
//     this.roll=rollNo

    // ? method
//     this.studentDeatils=function (){
//         console.log(this.nm, this.age,this.roll);
        
//     }

// }
// ? new  ->
// let student3 = new Student("Raju", 21, 239)
// console.log(student3);
//Student { nm: 'Raju', age: 21, roll: 239 }

// student3.studentDeatils() //Raju 21 239



// let student1=new Student("Bheem",21,234)
// console.log(student1); 

//Student { nm: 'Bheem', age: 21, roll: 234 }
// console.log(student1.nm);


// ! Create a Mobile Object  --> Brand, color, Price, ROM , 
// ! create a method called details method  --- > create 3 objects


// ! Object Constructor
// let obj1=new Object({type:"fruit", name :"mango", color:"yellow"})
// console.log(obj1);

//  ? Object  -- this is a predefined object in JS
// ? This is providing so many properties an behaviors
//  ? There are some imp static methods are present in the 'Object'

// ? non static -->  call with refVar
// ? static -> object Name   -->   Object.methodName()
// ^ Object.freeze()
// ^ Object.isFrozen() : boolean 
// ^ Object.seal()
// ^ Object.isSealed() : boolean
// ^ Object.values()  : [] all the values of object
// ^ Object.entries()


let obj={
    name : "Jeera",
    age : 34,
    gender :'F'
}

// let names="Saranya"
// console.log(names.toUpperCase());

//  ? Object.freeze(objName) 
// Object.freeze(obj)
// console.log(Object.isFrozen(obj));


//^ Access the data
// console.log(obj.gender);

// ^ Modify the existing data
// obj.name="Nobita" // ❌ Not possible
// console.log(obj.name);

// ^ Add new Properties
// obj.place="Hyd"  // ❌ Not Possible
// console.log(obj);

//^ delete the data
// delete obj.gender
// console.log(obj);


// ? Object.seal()

// Object.seal(obj)
// console.log(Object.isSealed(obj));


// //^ Access the data
// console.log(obj.gender);

// // ^ Modify the existing data
// obj.name="Nobita" 
// console.log(obj.name);

// // ^ Add new Properties
// obj.place="Hyd"  // ❌ Not Possible
// console.log(obj);

// //^ delete the data
// delete obj.gender
// console.log(obj);



// ! Freeze : You can access the data ,,, but updation and modification and deletion is not possible
// ! Seal  : You can accees / we can modify existing values but adding new key value and deletion is not possible



console.log(Object.values(obj));
console.log(Object.entries(obj));




