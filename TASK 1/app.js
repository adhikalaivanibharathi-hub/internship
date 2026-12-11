const express = require("express");

const app = express();

const PORT = 3000;

// Tell Express to use EJS
app.set("view engine", "ejs");

// Read data submitted from HTML forms
app.use(express.urlencoded({ extended: true }));

// Serve files from public folder
app.use(express.static("public"));

// Display the home page
app.get("/", (req, res) => {
    res.render("index");
});

// Handle form submission
app.post("/submit", (req, res) => {

    const name = req.body.name;
    const email = req.body.email;
    const message = req.body.message;

    res.render("result", {
        name: name,
        email: email,
        message: message
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});