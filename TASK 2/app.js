const express = require("express");

const app = express();

const PORT = 3000;

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

// Temporary storage
let users = [];

// Show form
app.get("/", (req, res) => {
    res.render("index");
});

// Handle form
app.post("/submit", (req, res) => {

    const { name, email, age, password, gender } = req.body;

    let errors = [];

    // Server-side validation
    if (!name || name.trim() === "") {
        errors.push("Name is required");
    }

    if (!email || !email.includes("@")) {
        errors.push("Enter a valid email");
    }

    if (!age || age < 18) {
        errors.push("Age must be 18 or above");
    }

    if (!password || password.length < 6) {
        errors.push("Password must be at least 6 characters");
    }

    if (!gender) {
        errors.push("Please select gender");
    }

    // If validation fails
    if (errors.length > 0) {
        return res.render("index", {
            errors: errors,
            formData: req.body
        });
    }

    // Store valid data temporarily
    const user = {
        id: users.length + 1,
        name: name.trim(),
        email: email.trim(),
        age: age,
        gender: gender
    };

    users.push(user);

    res.render("success", {
        user: user
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});