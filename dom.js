//Dom - Document object model

// let head = document.getElementById("head")
// console.log(head);
// head.style.color=" pink"
// head.style.backgroundColor = "black"



// let head2 = document.getElementsByClassName("head2")
// console.
// 
// log(head2);
// head2[1].style.color=" red"
// head2[1].style.backgroundColor = "pink"

// let div = document.getElementsByTagName("div")
// console.log(div);

let Image = document.querySelectorAll(".img")
console.log(Image);
// Image[1].style.border  = "10px solid black"

Image.forEach( ele => {
    ele.style.border ="10px solid";
    ele.style.borderRadius = "20px";
})






