let arr = [10,20,30,40,50]
let [a,b,c,d,e] = arr
console.log(a,b,c,d,e)


// let obj = {
//     name: "Amrit",
//     age: 30,
//     empId: 124,
//     city: "Bengaluru"
// }
// let {name, age, empId, city} = obj
// console.log(name, age, empId, city)

//Task1: Destructuring
let students = ["amrit", 22, 23, "Bengaluru"]
let [name, age, stdId, place] = students
console.log(`Student details are: ${name}, ${age}, ${stdId}, ${place}`)
let employee = {empName: "Amrit", EmpId: 507, Department: "Testing"}
let {empName, EmpId, Department} = employee
console.log(`Employee details are: ${empName}, ${EmpId}, ${Department}`)