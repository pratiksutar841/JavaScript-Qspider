let form = document.getElementById("form");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  let userDetails = {
    Name: document.getElementById("name").value,
    Email: document.getElementById("email").value,
    Phone: document.getElementById("phone").value,
    Place: document.getElementById("place").value,
    Address: document.getElementById("address").value,
    Username: document.getElementById("user").value,
    Password: document.getElementById("pass").value
  };

  console.log("User Details Submitted:");
  console.log(userDetails);

  form.reset();
});
