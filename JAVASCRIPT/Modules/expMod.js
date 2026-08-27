// ! Modules :Module meand it is a file which contains reusable code function,class,variable that can be exported
// !from current file and imported to another file

//  ^       Export                                       Import
// ?      -> named Export                           -> Named Import
// ?      -> default Export                         -> defualt import


// ? Default Export 
// ? In a file only one defualt export should be there
// ? to default export  -> default + export 
// ? You can import with any name 

export default function add(a,b){
    return a+b
}


// ? Named Export
// ? In a file you can have multiple named exports
// ?   export 
// ? whenever you are importing a named export you have to import with actual name only

export function Division (a,b){
    return a/b
}

export let fruit = "Water Melon"