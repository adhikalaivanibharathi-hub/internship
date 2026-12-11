
const result = document.getElementById("result");

// Registration
document.getElementById("registerForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const data = {
        name: document.getElementById("regName").value,
        email: document.getElementById("regEmail").value,
        password: document.getElementById("regPassword").value
    };

    try {
        const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const output = await response.json();
        result.textContent = output.message;
    } catch (error) {
        result.textContent = "Registration failed!";
    }
});

// Login
document.getElementById("loginForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const data = {
        email: document.getElementById("loginEmail").value,
        password: document.getElementById("loginPassword").value
    };

    try {
        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const output = await response.json();
        result.textContent = output.message;

        if (output.token) {
            localStorage.setItem("token", output.token);
        }
    } catch (error) {
        result.textContent = "Login failed!";
    }
});

// Submit details
document.getElementById("detailsForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const data = {
        name: document.getElementById("fullName").value,
        phone: document.getElementById("phone").value,
        message: document.getElementById("message").value
    };

    try {
        const response = await fetch("/api/forms/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + localStorage.getItem("token")
            },
            body: JSON.stringify(data)
        });

        const output = await response.json();
        result.textContent = output.message;
    } catch (error) {
        result.textContent = "Form submission failed!";
    }
});
