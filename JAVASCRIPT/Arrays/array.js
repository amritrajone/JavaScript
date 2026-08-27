//  ! Array :
// ? Array is a non-primitive datatype
// ? It is a continuous block of memory which is used to store homogeneous and heterogeneous type of data
// ? Homogeneous Array: an array consists of same type of data
// ? Heterogeneous Array : ana array consists of different type of data 
// ? Array is indexed based in nature
// student data
//  name, age, rooNo , marks
// let name1="john"
// let age1=12
// let roLLNo = 35
// let marks=500

// let name2="ram"
// let age2=12
// let roLLNo2 = 36
// let marks2=510

// let name3="shyam"
// let age2=13
// let roLLNo2 = 37
// let marks2=499

// & How to create an array
// ? Array can be created in multiple ways :
// ^ 1. Using Literals : []
// TODO :   keyword variable = [elements1, element2 ...]   // all values should be comma seperated
// let arr=[1,26,242,312,34545]//homogenous
// let arr1=["mn","7dj","kjhdk"] //homogenous

// let student1=["John",12,35,500] // heterogeneous array
// let student2=["ram",12, 36,510]

// ~Reading the data from the array  - arrayName[index]
// "John",     12,     35,    500
//   0         1       2       3    //indexes

// console.log(student1[0]);
// console.log(student1[3]);

// ~ Add new data to array - arrayName[index]=value
// student1[6] = "7th"
// console.log(student1);

//~ Update existing value - arrray[index]= updatedVlaue
// console.log("before updated:",student2);
// student2[0]="Ram"
// console.log("after updated:",student2);

// ~delete existing data  -  delete arrayName[index]

// console.log("Before Deleting", student1);//Before Deleting [ 'John', 12, 35, 500, <2 empty items>, '7th' ]
// delete student1[1]
// console.log("After Deleting", student1);//After Deleting [ 'John', <1 empty item>, 35, 500, <2 empty items>, '7th' ]


//  ^ using Array Constructor
//  TODO: keyword variable = new Array(element1,ele2,elem3 ... ) // Creating an object of Array

// let arr1= new Array(20,60,"total",false)
// console.log(arr1);
// ? If you pass a single number type of data -It creates an array if that particular size
// let arr2= new Array(3)
// console.log(arr2);//[ <3 empty items> ]
// arr2[0]="10"
// arr2[1]=20
// arr2[2]="56"
// arr2[3]=98
// arr2[4]="hello"

// console.log(arr2);



//  &  ------------------Array Methods and property----------------
// *  length : It is used to retrieve the total elements present in ana array
// let numbers =["one" , "two", "three"]
// console.log(numbers.length);

// * Insert an element at end of the array  -- push(value)
// TODO:  arrayName.push(value)
// ? inserted only one value
// numbers.push("four")
// console.log(numbers);
// // ? insert more than one value
// numbers.push("five", "six", "seven")
// console.log(numbers);

// * Delete an element from end of the array  -- pop()
// TODO : arrayName.pop()
// numbers.pop()
// numbers.pop()
// numbers.pop()
// console.log(numbers);

// * Insert elements at starting of an array - unshift()
// let alpha = ["d","e","f","g"]
// TODO : arrayName.unshift(values)
// alpha.unshift("a")
// console.log(alpha);
// alpha.unshift("b","c")
// console.log(alpha);//[  'b', 'c', 'a',  'd', 'e', 'f',  'g']

// * Deleting the elements from the starting of an array  - shift()
// alpha.shift()
// alpha.shift()
// alpha.shift()
// alpha.shift()
// console.log(alpha);//[ 'e', 'f', 'g' ]

// * reverse()   -- It is used to reverse the array
// TODO : arrayName.reverse()
// let a=[10,20,30,40]
// let rev=a.reverse()
// console.log(rev);//[ 40, 30, 20, 10 ]
// console.log(a.reverse());

//* slice()  : It is used to get a part of an array
// TODO : arrayName.slice(startIndex, endIndex[end-1])
// let arr=[10,20,30,40,50,60]
// ~     0   1  2  3  4  5
// ~     -6 -5 -4 -3 -2  -1
// console.log(arr.slice(1,5));//[ 20, 30, 40, 50 ]
// ? If only arg is passed -- It considered that as starting index, for ending index it takes the complete string length
// console.log(arr.slice(3));//[ 40, 50, 60 ]
// console.log(arr.slice(-6,-2));//[ 10, 20, 30, 40 ]
//  + ve -ve
// -ve +ve
//  start> end  (in above cases)

// * splice(): add/delete the elements from an array -- Modifies the original array
// TODO:  arrayName .splice(startIndex, deleteCount, [element1, element2, element3...])
// let fruits = ["Apple","Banana","Cherry", "grapes","watermelon","pineapple"]
//~              0      1         2         3           4           5

// console.log(fruits);//[ 'Apple', 'Banana', 'Cherry', 'grapes' ]
// fruits.splice(4)// 4 - starting index  , from the 4th index it deletes all the elements
// console.log(fruits);//[ 'Apple', 'Banana', 'Cherry', 'grapes' ]

// fruits.splice(2,3)
// console.log(fruits);//[ 'Apple', 'Banana', 'pineapple' ]

// fruits.splice(3,2,90,80,60)
// console.log(fruits);//[ 'Apple', 'Banana', 'Cherry', 90, 80, 60, 'pineapple' ]

// fruits.splice(2,0,"hello","good","Morning")
// console.log(fruits);//[ 'Apple','Banana', 'hello', 'good', 'Morning', 'Cherry', 'grapes','watermelon', 'pineapple']


//  ! map () : It is uded to iterate over each and every element in an array, It return new array based on the operation performed
// TODO: multiply each and every elemenyt with 10 
// let arr=[1,2,3,4,5]  // 10 20 30 40 50
// let res=[]//[10,20]
// for(let i=0; i<arr.length; i++){
    // arr[0]*10
    // arr[1]*10
    // arr[2]*10
//   res[i] = arr[i]*10
// }

// console.log(res);//[ 10, 20, 30, 40, 50 ]


/**
 *  1 st Iteration
 * i=0  0<5 T
 * res[i] = arr[i]*10
 * arr[0]*10  -> 1*10 =10
 * res[0]=10
 * i++   -- 1
*
*  2nd Iteration
*   i=1 1<5 T
*   res[i] = arr[i]*10
*     arr[1]*10  --> 2*10 = 20
     res[1] =20
*/

/**
 **  let result=arrayName.map((element, index, array)=>{
 **     logic
 **  })

 * & let re =map((a))=>{
       return a
 * &  })

//  call back function ()=>{}
//  */
// let arr=[1,2,3,4,5]  

// let result=arr.map((e)=>{
//   return e+15
// })

// console.log(result);//[ 16, 17, 18, 19, 20]

// TODO : take an array 
//  [9,6,3,8,5]  -->  multiply 3 if it is oddNumber 
            //   -->  add 3 if it is even number
// [27,9,9,11,15]

// ! filter()  : It is used to iterate over the elements, It filters the data based on the condition passed and returns new array
// let arr=[1,2,3,4,5]  

// let result=arr.map((e)=>{
//   return e%2==1
// })

// console.log(result);//[ true, false, true, false, true ]
/**
 *  let res=arrayName.filter((element, index,array)=>{
 *    return cond
 * })
 */
// let a1=[12,664,33,35,97]
// TODO: Filter odd number  -- odd numbers
// let odd=a1.filter((ele)=>{
//   return  ele%2==1
// })
// console.log(odd);//[ 33, 35, 97 ]

// TODO : take array [45,65,56,35,85,52]  
//?  Print the elements which are greater than 50 

//  ! reduce()  - It is used to reduce all the elements in an array into sibgle element
//  [10,20,30,40]   =>  +  => 10+20+30+40 =100

/**
 *  *  let result =arrayName.reduce((accumulator)=>{
 * * 
 *  *  }, initial Value)
 * 
 * * accumulator is a variable which stores the current result
 */

//  TODO : Sum of array of elements
// let arr=[10,20,30,40]

// let sum=arr.reduce((acc,ele)=>{
//      return acc+ele
// })

// console.log(sum);//100
// console.log(sum);//100
//  If initial value was declared  --> at starting of the reduce method accumulator = initial value
//  If initial value was not declared --> at starting of  reduce method It takes first element as accumuulator value


// ?! includes()  --> It checks whether the given element is present in the array or not
// TODO :  arrayName.includes("searchValues", ?startingIndex)

// let fruits =["apple","banana", "cherry", "grapes"]
// &            0       1          2         3
// ~ check cheery is there or not
// console.log(fruits.includes("cherry"));//true
// console.log(fruits.includes("water melon"));//false
//  If starting index was not declared then starting index=0
// console.log(fruits.includes("apple", 2));//false

























