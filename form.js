// let Username = document.querySelector("#user")
// let Password = document.querySelector("#pass")

// let Form = document.querySelector("#form")
// console.log(Form);


// Form.addEventListener("submit",(ele)=>{
//     //console.log(ele);
//     //default nature or form is vanishing the current data as soon as they will submit
//     //we have to prevent this default nature by preventdefault()
//     ele.preventDefault()
//     let user = Username.value
//     let password = Password.value

//     let UserDetails = {
//         Username:user,
//         Password : password
//     }
//     console.log(UserDetails);
   
//     Username.value = "";
//     Password.value = "";
    

// })



// let input = document.getElementById("user")
// console.log(input);

// input.addEventListener("keypress",(ele)=>{
//     input.style.backgroundColor = "Yellow"
// })

// input.addEventListener("keyup",(ele)=>{
//     input.style.backgroundColor = "red"
// })


// let select = document.getElementById("SelectorColor")
// console.log(select);

// select.addEventListener("change",()=>{
//     document.body.style.backgroundColor = select.value
// })





let button = document.getElementById("btn")

button,addEventListener("click",(ele)=>{
    ele.preventDefault()
    console.log(ele);
    console.log(window.location.pathname);
    window.location.pathname = "we.html"
    
    
})






