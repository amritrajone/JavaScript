

// * Promise Chaining - It means Executing the multipple asynchronous operations one after another 
// *where the next operation starts only after the prebious promise is completed 


// function launchApp(){
//    return new Promise((res,rej)=>{

//        setTimeout(()=>{
//          let launch=true;

//         if(launch==true){
//             res("Launching SUccessful")
//         }
//         else{
//             rej("Launch Unsuccessful")
//         }

//        },4000)
//     })
// }

// function searchProduct(){
//     return new Promise((res,rej)=>{
//        setTimeout(()=>{
//          let found=false;

//         if(found==true){
//             res("Product Found")
//         }
//         else{
//             rej("Product Not Found")
//         }
//        },3000)
//     })
// }

// function logOut(){
//     return new Promise((res,rej)=>{
//     setTimeout(()=>{
//          let lOut=true
//         if(lOut==true){
//             res("LOgOut Successful")
//         }
//         else{
//             rej("LogOut was Unsuccessful")
//         }
//        },2000)
//     })
// }


// launchApp()
// .then((msg)=>{
//     console.log(msg);
//     return searchProduct()
// })
// .then((msg)=>{
//     console.log(msg);
//     return logOut()
// })
// .then((msg)=>{
//     console.log(msg);
// })
// .catch((msg)=>{
//     console.log(msg); 
// })
// .finally(()=>{
//     console.log("Execution Done"); 
// })


// ! async and await  --> ES-6 , Used to handle to asynchronous operation
// ? async -> 
// ?async is a keyword
// ? always async should be prefixed with function only
// ? It is used to represent that particylar function is having all the asybchronous operations

// ? await ->
// ? keyword
// ? await keyword should be used within the async function only
// ? await  -> It will wait at that particular line only until it get the promise state
// ? based on the promise state it executes the next lines of code

function launchApp(){
   return new Promise((res,rej)=>{

       setTimeout(()=>{
         let launch=true;

        if(launch==true){
            res("Launching SUccessful")
        }
        else{
            rej("Launch Unsuccessful")
        }

       },4000)
    })
}

function searchProduct(){
    return new Promise((res,rej)=>{
       setTimeout(()=>{
         let found=false;

        if(found==true){
            res("Product Found")
        }
        else{
            rej("Product Not Found")
        }
       },3000)
    })
}

function logOut(){
    return new Promise((res,rej)=>{
    setTimeout(()=>{
         let lOut=true
        if(lOut==true){
            res("LOgOut Successful")
        }
        else{
            rej("LogOut was Unsuccessful")
        }
       },2000)
    })
}



// async function handler(){
//       try{//stmnts which may cause errors
//             console.log(await launchApp());
//             console.log(await searchProduct());
//             console.log(await logOut());  
//       }

//       catch(e){
//         console.log(e);
        
//       }
//       finally{
//         console.log("Done");
        
//       }

// }
// handler()


//  ? Prpmises and asyn/await both are similar
// ? async and await is just a syntactic sugar to the promises 

// ?try and catch are blocks which are used to handle the errors



let pro1=new Promise((res,rej)=>{

//        setTimeout(()=>{
//          let launch=true;

//         if(launch==true){
//             res("Launching SUccessful")
//         }
//         else{
//             rej("Launch Unsuccessful")
//         }

//        },4000)
//     })


//   let pro2= new Promise((res,rej)=>{
//        setTimeout(()=>{
//          let found=false;

//         if(found==true){
//             res("Product Found")
//         }
//         else{
//             rej("Product Not Found")
//         }
//        },3000)
//     })  

// let pro3= new Promise((res,rej)=>{
//     setTimeout(()=>{
//          let lOut=true
//         if(lOut==true){
//             res("LOgOut Successful")
//         }
//         else{
//             rej("LogOut was Unsuccessful")
//         }
//        },2000)
//     })

//  ! predefined Static methods -->  all(), any()    -  []

// ? all () - It ll take array of promises and if all the promises are in res state it executes then block,
// ? If atleast one promise is in rej state - It executes catch block

// ? any() - It ll take array of promises and if any of the  the promises are in res state it executes then block,
// ? If none of the promise is in rej state - It executes catch block


// Promise.all([pro1,pro2,pro3])
// .then((msg)=>{
//     console.log(msg); 
// })
// .catch((msg)=>{
//     console.log(msg);
    
// })//[ 'Launching SUccessful', 'Product Found', 'LOgOut Successful' ]


// Promise.any([pro1,pro2,pro3])
// .then((msg)=>{
//     console.log(msg); 
// })
// .catch((msg)=>{
//     console.log(msg);
    
// })//LOgOut Successful