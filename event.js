function changMsg(){
    let h1 = document.createElement("h1")
    h1.innerHTML= "Hello World How are You !"
    document.body.appendChild(h1)

    h1.addEventListener("click",()=>{
        h1.remove()
    })
}



// // Create button
// let button = document.createElement("button");
// button.innerHTML = "Show Image";
// document.body.appendChild(button);

// // Create image (hidden by default)
// let img = document.createElement("img");
// img.src = "./aba6.avif"; // Placeholder image
// img.style.display = "none"; // Hide initially
// document.body.appendChild(img);

// // Add event listener to button
// button.onclick = function() {
//     img.style.display = "block"; // Show image
// };

// // Add event listener to image
// img.onclick = function() {
//     img.style.display = "none"; // Hide image when clicked
// };




// Create buttons
let showButton = document.createElement("button");
showButton.innerHTML = "Show Image";
document.body.appendChild(showButton);

let deleteButton = document.createElement("button");
deleteButton.innerHTML = "Delete Image";
document.body.appendChild(deleteButton);

// Create image (hidden by default)
let img = document.createElement("img");
img.src = "./aba6.avif"; // Placeholder image
img.style.display = "none"; // Hide initially
document.body.appendChild(img);

// Show image when "Show Image" button is clicked
showButton.onclick = function() {
    img.style.display = "block"; // Show image
};

// Hide image when "Delete Image" button is clicked
deleteButton.onclick = function() {
    img.style.display = "none"; // Hide image
};

// Hide image when clicked directly on the image
img.onclick = function() {
    img.style.display = "none"; // Hide image when clicked
};


