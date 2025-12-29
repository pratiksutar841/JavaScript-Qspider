
// call back hall - pyramid of loop where we will call call back function again and again inside call back function


// function msg(name){
//     setTimeout(()=>{
//         console.log("Hello" +name);
        
//     },3000)
// }
// msg("Pratik")
// msg("Soham")
// msg("Nishant"


// )








// function msg(name, nextName){
//     setTimeout(()=>{
//         console.log("Hello"+name);
//         if(nextName){
//             nextName()
//         }
        
//     },3000)
// }
// msg("Pratik",()=>{                         // call back function 
//     msg("Soham",()=>{
//         msg("Nishant",()=>{
//             msg("Varun")
//         })
//     })
// })


// let prom = new Promise((resolve, reject)=>{
//     let  bike = "Bullet"
//     if(bike){                                 // here we can fetch data
//         resolve("Bike best")
//     }
//     else{
//         reject("good bike")
//     }
// })
// console.log(prom);

// prom.then(()=>{
//     console.log("Best bike ");
    
// })


// prom.then(()=>{
//     console.log("Best bike ");
    
// })




function printNames(){
    return new Promise((res,rej)=>{
        setTimeout(()=>{
            console.log("HEllo "+name);
            if(newName)
                newName()
            
        },2000)
    })
}
printNames("shruti")


async function allNames(){   // call back function
    await printNames("shruti")
    await printNames("pratik")
    await printNames("rohit")
    await printNames("teju")
    await printNames("madan")
    await printNames("shruti")
}
allNames()





