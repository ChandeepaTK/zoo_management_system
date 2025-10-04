document.getElementById("registerForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent default form submission

    const username = document.getElementById("registerUsername").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (username && email && password) {
        alert("Signup successful! Redirecting to login page...");
        window.location.href = "login.html"; // Redirect to login page
    } else {
        alert("Please fill out all fields.");
    }
});

// Redirect to login page when clicking the "Sign in" link
document.getElementById("signin").addEventListener("click", function(event) {
    event.preventDefault(); // Prevent default link behavior
    window.location.href = "login.html"; // Redirect to login page
});
