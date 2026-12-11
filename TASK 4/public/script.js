// ==========================================
// CLIENT-SIDE ROUTING
// ==========================================

function showPage() {

    let route = window.location.hash;

    if (route === "") {
        route = "#home";
    }

    // Hide all pages
    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("d-none");
    });

    // Show selected page
    if (route === "#register") {

        document
            .getElementById("register-page")
            .classList.remove("d-none");

    }

    else if (route === "#users") {

        document
            .getElementById("users-page")
            .classList.remove("d-none");

        displayUsers();

    }

    else {

        document
            .getElementById("home-page")
            .classList.remove("d-none");

    }
}


// Listen for URL changes
window.addEventListener("hashchange", showPage);


// Run routing when page loads
showPage();


// ==========================================
// DOM ELEMENTS
// ==========================================

const form = document.getElementById("registrationForm");

const username = document.getElementById("username");

const email = document.getElementById("email");

const password = document.getElementById("password");

const confirmPassword =
    document.getElementById("confirmPassword");

const terms = document.getElementById("terms");


// ==========================================
// PASSWORD SHOW / HIDE
// ==========================================

const togglePassword =
    document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";

        togglePassword.textContent = "Hide";

    } else {

        password.type = "password";

        togglePassword.textContent = "Show";

    }

});


// ==========================================
// PASSWORD STRENGTH
// ==========================================

password.addEventListener("input", function () {

    const value = password.value;

    let score = 0;

    // Minimum 8 characters
    if (value.length >= 8) {
        score++;
    }

    // Contains uppercase
    if (/[A-Z]/.test(value)) {
        score++;
    }

    // Contains lowercase
    if (/[a-z]/.test(value)) {
        score++;
    }

    // Contains number
    if (/[0-9]/.test(value)) {
        score++;
    }

    // Contains special character
    if (/[^A-Za-z0-9]/.test(value)) {
        score++;
    }

    const strengthBar =
        document.getElementById("passwordStrengthBar");

    const strengthText =
        document.getElementById("passwordStrength");


    if (value.length === 0) {

        strengthBar.style.width = "0%";

        strengthText.textContent =
            "Password strength: None";

    }

    else if (score <= 2) {

        strengthBar.style.width = "40%";

        strengthText.textContent =
            "Password strength: Weak";

    }

    else if (score === 3 || score === 4) {

        strengthBar.style.width = "70%";

        strengthText.textContent =
            "Password strength: Medium";

    }

    else {

        strengthBar.style.width = "100%";

        strengthText.textContent =
            "Password strength: Strong";

    }

});


// ==========================================
// FORM VALIDATION
// ==========================================

form.addEventListener("submit", function (event) {

    event.preventDefault();

    let isValid = true;


    // Clear previous errors

    document.querySelectorAll(".error-message")
        .forEach(error => {
            error.textContent = "";
        });


    document.querySelectorAll("input")
        .forEach(input => {
            input.classList.remove("invalid");
            input.classList.remove("valid");
        });


    // ======================================
    // USERNAME VALIDATION
    // ======================================

    const usernameValue =
        username.value.trim();

    if (usernameValue.length < 3) {

        document.getElementById("usernameError")
            .textContent =
            "Username must contain at least 3 characters.";

        username.classList.add("invalid");

        isValid = false;

    } else {

        username.classList.add("valid");

    }


    // ======================================
    // EMAIL VALIDATION
    // ======================================

    const emailValue =
        email.value.trim();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailValue)) {

        document.getElementById("emailError")
            .textContent =
            "Please enter a valid email address.";

        email.classList.add("invalid");

        isValid = false;

    } else {

        email.classList.add("valid");

    }


    // ======================================
    // PASSWORD VALIDATION
    // ======================================

    const passwordValue =
        password.value;

    const strongPasswordPattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;


    if (!strongPasswordPattern.test(passwordValue)) {

        document.getElementById("passwordError")
            .textContent =
            "Password must contain 8+ characters, uppercase, lowercase, number and special character.";

        password.classList.add("invalid");

        isValid = false;

    } else {

        password.classList.add("valid");

    }


    // ======================================
    // CONFIRM PASSWORD
    // ======================================

    if (
        confirmPassword.value !== passwordValue ||
        confirmPassword.value === ""
    ) {

        document.getElementById("confirmPasswordError")
            .textContent =
            "Passwords do not match.";

        confirmPassword.classList.add("invalid");

        isValid = false;

    } else {

        confirmPassword.classList.add("valid");

    }


    // ======================================
    // TERMS
    // ======================================

    if (!terms.checked) {

        document.getElementById("termsError")
            .textContent =
            "You must accept the terms.";

        isValid = false;

    }


    // ======================================
    // IF VALID
    // ======================================

    if (isValid) {

        const user = {

            username: usernameValue,

            email: emailValue

        };


        // Get existing users

        let users =
            JSON.parse(localStorage.getItem("users")) || [];


        // Add new user

        users.push(user);


        // Save users

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );


        // Show success message

        document
            .getElementById("successMessage")
            .classList.remove("d-none");


        // Reset form

        form.reset();


        // Remove validation styles

        document.querySelectorAll("input")
            .forEach(input => {
                input.classList.remove("valid");
                input.classList.remove("invalid");
            });


        // Reset password strength

        document
            .getElementById("passwordStrength")
            .textContent =
            "Password strength: None";

        document
            .getElementById("passwordStrengthBar")
            .style.width = "0%";


        // Go to users page

        setTimeout(() => {

            window.location.hash = "#users";

        }, 1000);

    }

});


// ==========================================
// DISPLAY USERS
// ==========================================

function displayUsers() {

    const tableBody =
        document.getElementById("userTableBody");

    const noUsersMessage =
        document.getElementById("noUsersMessage");


    // Clear table

    tableBody.innerHTML = "";


    // Get users

    const users =
        JSON.parse(localStorage.getItem("users")) || [];


    // If no users

    if (users.length === 0) {

        noUsersMessage.style.display = "block";

        return;

    }


    noUsersMessage.style.display = "none";


    // Create table rows dynamically

    users.forEach((user, index) => {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>
                ${index + 1}
            </td>

            <td>
                ${user.username}
            </td>

            <td>
                ${user.email}
            </td>

            <td>

                <button
                    class="btn btn-danger btn-sm"
                    onclick="deleteUser(${index})">

                    Delete

                </button>

            </td>

        `;


        // Add row to DOM

        tableBody.appendChild(row);

    });

}


// ==========================================
// DELETE USER
// ==========================================

function deleteUser(index) {

    let users =
        JSON.parse(localStorage.getItem("users")) || [];


    // Remove selected user

    users.splice(index, 1);


    // Save updated users

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );


    // Update DOM

    displayUsers();

}