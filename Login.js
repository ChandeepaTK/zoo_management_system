const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginForm = document.getElementById("loginForm");

function isValidEmail(email) {
    const pattern = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    return pattern.test(email);
}

loginForm.addEventListener("submit", function (e) {
    e.preventDefault(); // stop actual form submission

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (email === "") {
        alert("Please enter your email!");
        return;
    }

    if (!isValidEmail(email)) {
        alert("Invalid email format!");
        return;
    }

    if (password === "") {
        alert("Please enter your password!");
        return;
    }

    // If all checks pass
    alert("Login successful!");
    window.location.href = "ex.html"; // ✅ Redirect to home page
});
