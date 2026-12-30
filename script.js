
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const togglePassword = document.getElementById("togglePassword");
    const rememberMe = document.getElementById("rememberMe");
    const formStatus = document.getElementById("formStatus");
    const googleLogin = document.getElementById("googleLogin");

    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");

    // Show or hide password
    togglePassword.addEventListener("click", function () {

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            togglePassword.textContent = "Hide";
            togglePassword.setAttribute("aria-label", "Hide password");
        } else {
            passwordInput.type = "password";
            togglePassword.textContent = "Show";
            togglePassword.setAttribute("aria-label", "Show password");
        }

    });


    // Email validation
    function validateEmail(email) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(email);
    }


    // Clear error messages
    function clearErrors() {
        emailError.textContent = "";
        passwordError.textContent = "";
        formStatus.textContent = "";
    }


    // Login form submission
    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        clearErrors();

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        let isValid = true;


        // Check email
        if (email === "") {
            emailError.textContent = "Email address is required.";
            isValid = false;
        } else if (!validateEmail(email)) {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }


        // Check password
        if (password === "") {
            passwordError.textContent = "Password is required.";
            isValid = false;
        } else if (password.length < 6) {
            passwordError.textContent = "Password must contain at least 6 characters.";
            isValid = false;
        }


        // Stop if validation fails
        if (!isValid) {
            return;
        }


        // Demo login credentials
        const validEmail = "admin@gmail.com";
        const validPassword = "123456";


        if (email === validEmail && password === validPassword) {

            formStatus.textContent = "Login successful! Welcome to Nova.";
            formStatus.style.color = "#16a34a";

            if (rememberMe.checked) {
                localStorage.setItem("rememberedEmail", email);
            } else {
                localStorage.removeItem("rememberedEmail");
            }

        } else {

            formStatus.textContent = "Invalid email or password. Please try again.";
            formStatus.style.color = "#dc2626";

        }

    });


    // Load remembered email
    const savedEmail = localStorage.getItem("rememberedEmail");

    if (savedEmail) {
        emailInput.value = savedEmail;
        rememberMe.checked = true;
    }


    // Google login button
    googleLogin.addEventListener("click", function () {

        formStatus.textContent = "Google authentication is not configured yet.";
        formStatus.style.color = "#dc2626";

    });


    // Clear individual errors while typing
    emailInput.addEventListener("input", function () {
        emailError.textContent = "";
        formStatus.textContent = "";
    });

    passwordInput.addEventListener("input", function () {
        passwordError.textContent = "";
        formStatus.textContent = "";
    });

});
