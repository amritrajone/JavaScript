// ! OOPS  : Object Oriented Programming language
// ! Everything will be represented using Objects
// ! IF your are writing the code with the help of classes and objects --> OOP language
// ! It is a way of writing the program
// ? JS is a Multi paradigm language (OOPs , Procedural language , Prototype based language)
// ? JS is not 100% OOP language


// ^ Class : Class is a blueprint of an object
// ^ What properties and behaviors that a Object should have everything will be mentioned on the Class

// ~ class  ->  it is a keyword , it is used to create the class
/**
 * class className {
//  ! properties
      // ! behavior
 * }
 */

//  * Create a Bike Object 
//  *  properties ->  brand ,color, fuelType, CC
//  *  start()

//  !Note : Inside the class we are not supposed to use  ... let, var, const
// ! Note : Inside the class we are not supposed to use ... function keyword
//  ! How to invoke a methiod  --->   refVar.methodName()

// class Bike {
//     // ? properties
//      brand="RE"
//      color="Black"
//      fuelType="Petrol"
//      CC = 350

//     // ? behavior
//     start(){
//         console.log(`${this.brand} is starting`);   
//     }  
// }

// let bike1=new Bike()
// console.log(bike1);
// bike1.start()

// let bike2=new Bike()
// console.log(bike2);
// bike2.start()


// ! constructor : constructor is used to create an object with dynamic data
// ! constructor is a special function in Js --> It has to be created with a keyword called: "constructor"
// ! One class will have only one constructor

/**
 *  constructor(properties){
 *     this.variable= property
 *  }
 */


// class Bike {
//     // ? properties
//      brand="RE"
//     // ~ Creating Constructor
//      constructor( color, fuelType, CC){
//         //    this.brand=brand;
//            this.color=color;
//            this.fuelType=fuelType;
//            this.CC=CC
//      }

//     // ? behavior
//     start(){
//         console.log(`${this.brand} is starting`);   
//     }  
// }

// let bike1=new Bike("Grey","Petrol",300)
// console.log(bike1);
// bike1.start()

// let bike2=new Bike("RED","Petrol",350)
// console.log(bike2);
// bike2.start()


//  ! Create a laptop Object   - create 2 objects
// ! Brand, color, ROM, graphicCard:boolean
// ! deatils ()


// ^ static
//?  static is a keyword
//?  any property or behavior is prefixed as "static" that is called as static property/behavior4
//?  static have a single copy nature
//?  static will be loaded in class loading time
//?  static is not belonged to object
//?  all static properties are belonged to class

// ^ nonstatic
//?  If nothing was prefixed as static that is called as non static
//?  non static have multi copy nature
//?  All non static properties are belonged to object
//?  Non static properties will be loaded during runtime


// class Employee{
//     static companyName="QSPIDERS"
//     static location ="BLR"

//     EmpName="Saranya"
//     EmpID="QSP!234"
//     role = "corp Trainer"

//     details(){
//         console.log(`${this.EmpName} working as ${this.role} in ${Employee.companyName}`); 
//     }
// }
// ! static data Accessing
//  className .property
// console.log(Employee.location);
// Employee.EmpID

// ! nonstatic accessing
// refVar.property
// let emp1=new Employee();
// console.log(emp1);

// console.log(emp1.EmpID, emp1.EmpName, emp1.role);

// emp1.details()


// ! =========== RULES ============  static inside non static 

//  ! Mobile
// ! properties   - brand , color , price , campPixels
// ! details()
// ! camera()

// class Mobile{
//     static brand = "MI"
    
//     constructor ( color, price,camPixels){
//         this.color=color;
//         this.price=price;
//         this.camPixels=camPixels
//     }

//     details(){
//         console.log(`This is a ${Mobile.brand} of color ${this.color} the price is : ${this.price}`);
//     }

//     static camera(){
//        console.log(`This ${Mobile.brand} is having ${this.camPixels} of camera `); 
//     }
// }

// let mob1=new Mobile("blue",25000, 108)
// Mobile.camera()
// mob1.details()

// ! Note :
// ? Inside a non static method  we can accesss all static and non static properties
// ? Inside a static method  we can access static properties onlyyyyyy -- we cant access non static properties 


// ^ OOps advantages
// ?  -> Code Reusability  - Inheritance
// ?  -> security   - Encapsulation
// ? -> flexibility - polymorphism
// ? -> simplicity - abstraction


//  ^ Inheritance 
// ? Inheritance is the process of acquiring the properties and behaviors from parent class to child class

//?  Inheritance is classified into many types
// * -> Single level Inheritance
// * -> Multi-level Inheritance
// * -> Hierarchical Inheritance 


// ? extends
// * Extends keywoprd used to build the relation between classes
// * Always the extends keyword should be used with child class only

// ? parent class
// class Flower{
//     static petals = 50
//     fragrance(){
//       console.log("Floewer has frangrance"); 
//     }
// }

// ? child Class
// class Rose extends Flower{
//     color="Red"
//     price=20
// }

// let f1=new Flower()
// f1.fragrance()
// f1.petals


// let r1=new Rose()
// console.log(Rose.petals);
// console.log(Flower.petals);


// r1.color
// r1.price



//  ! Hierarchical Inheritance

// ? Grand Parent
// class Animal{
//     Loyality=true
// }


// class Domestic extends Animal{
//     name ="Bunny"
//     Vaccinated=true

// }

// class

// let dm=new Domestic()
// dm.Loyality
// dm.Vaccinated
// dm.name

// let wd=new Wild()
// wd.Loyality
// wd.diet


//  ! PolyMorphoism
//  ? The same method can perform different actions depending on the object that is using it
// ? Here to achieve polymorphism INHERITANCE is mandatory
// ? Method Overrriding - Run time Polymorphism
// ^ Method Overriding means whan==en a child class provide s its own implementation to the method which is already defined in the
// ^ parent class 

// ^ Method Overloading is not possible in JS  why???????????????????????????????????????

// class Animal{
//    sound(){
//     console.log("Animal makes sound");
//    }

  
// }

// class Dog extends Animal{
//     sound(){
//         console.log("Bow Bow");
//     }

// }

// class Cat extends Animal{
//     sound(){
//         console.log("Meow Meow");
//     }
// }


// let dog= new Dog()
// dog.sound()


// balance  = -7000
// id = aadhaaar 
// id= pan

// ! Encapsulation : It is a process of wrapping the data under a single name or entity
// ! private -> variable or a method as private --->  #
// ! Encapsulation restricts direct access of data to some of the coding components
// ! BUt we can give an indirect access to the data by getter and setters  methods

// ^ getter  - a customizable method - It is used to fetch the data from the class whose fields are private and return the data outside
//    ^ -> For each and every private variable shound have it s own getter methods
// ^ setter -  a customizable method - It is used to update the data 


// class BankAccount{
//     #accHolderName="VishnuPriya"
//     #balance = 10000

//     cred(amount){ //3000
//        this.#balance=this.#balance+amount  // 10000+3000 =13000
//     }

//     debit(amount){
//        this.#balance=this.#balance-amount 
//     }

//     // getter method - balance
//     getBalance(){
//         return this.#balance  
//     }

//     // getter method - acc holder name
//     getAccHolderName(){
//         return this.#accHolderName
//     }

//     setAccHolderName(name){
//         this.#accHolderName=name
//     }

// } 

// let acc=new BankAccount()

// console.log(acc.getBalance());

// console.log(acc.getAccHolderName());
// acc.setAccHolderName("Vishnu Priya")
// console.log(acc.getAccHolderName());


// console.log(acc.#balance);//SyntaxError: Private field '#balance' must be declared in an enclosing class
// acc.cred(5000)



// ! Abstaction : Hiding the internal implementations and showing only necesary 
// ! functionalities of an object is called as Abstraction

// ! Google Maps -> search for destination --> route map

class Navigations{
    startNavigation(destination){
       this.#getCurrentLocation()
       this.#destination(destination)
       this.#checkTraffic()
       this.#getDirections()
    }
    #destination(dest){
        console.log('Finding Best route to : '+dest);
    }

    #getCurrentLocation(){
        console.log("Getting Current Location");
    }

    #checkTraffic(){
        console.log("Checking Traffic");   
    }

    #getDirections(){
        console.log("getting Directions");      
    }

}
let nav= new Navigations()
nav.startNavigation("Hyderabad")









