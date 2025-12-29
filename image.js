let image=document.createElement("img")
document.body.appendChild(image)
image.setAttribute("src","./aba6.avif")
image.style.height="400px"


let audio = document.createElement("audio");
document.body.appendChild(audio);

audio.setAttribute("src", "./WhatsApp Audio 2025-03-13 at 10.53.57_3d889c65.mp3");
audio.setAttribute("controls", "");  // Show controls (play, pause, etc.)
audio.style.display = "block";
audio.style.margin = "20px auto";

let video = document.createElement("video");
document.body.appendChild(video);

video.setAttribute("src", "./WhatsApp Video 2025-03-13 at 11.25.39_4edd0e6d.mp4");
video.setAttribute("controls", "");
video.style.width = "600px";
video.style.height = "auto";
video.style.display = "block";
video.style.margin = "20px auto";

let table = document.createElement("table");
document.body.appendChild(table);

// Style the table
table.style.width = "80%";
table.style.margin = "20px auto";
table.style.borderCollapse = "collapse";
table.style.border = "2px solid #000";