// ? Deafult Inport 
// &  import anyName from   "path"

// import addition from "./expMod.js"

// console.log(addition(5,6));//11

//? Named Import
// & import {actualName,actualName ........} from "path"
// import {Division} from "./expMod.js"
// console.log(Division(10,2));

// import Division from "./expMod.js" //? It invoke add() which is default
// import {Division,fruit} from "./expMod.js"
// console.log(fruit);

// ? both default and named imports
// ? whenver yoiure importing a named and defualt imports always write default imprt first
// import addition,{ fruit,Division } from "./expMod.js";
// console.log(addition(4,5));
// console.log(fruit);
// console.log(Division(68,4));

// ? Importing all  *
import * as imp from "./expMod.js"
console.log(imp.default(4,9));






