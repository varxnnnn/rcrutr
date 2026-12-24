
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get email value
    const email = document.getElementById("email").value;

    // Demo message
    alert("Login requested for: " + email);

});
