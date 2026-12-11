
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Temporary storage
let students = [];
let nextId = 1;

// Server-side cache
const cache = new Map();
const CACHE_DURATION = 30000;

// Middleware 1: Parse incoming data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware 2: Request logging
app.use((req, res, next) => {
    console.log(
        `${new Date().toLocaleString()} - ${req.method} ${req.url}`
    );
    next();
});

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Background job queue
const jobQueue = [];
let processing = false;

function addJob(job) {
    jobQueue.push(job);
    processJobs();
}

function processJobs() {
    if (processing || jobQueue.length === 0) {
        return;
    }

    processing = true;

    const job = jobQueue.shift();

    console.log("Background job started:", job.name);

    // Simulate background processing
    setTimeout(() => {
        console.log("Background job completed:", job.name);

        processing = false;
        processJobs();
    }, 3000);
}

// Student registration API
app.post("/api/students", (req, res) => {
    const { name, email, course } = req.body;

    if (!name || !email || !course) {
        return res.status(400).json({
            success: false,
            message: "Please fill in all fields."
        });
    }

    const student = {
        id: nextId++,
        name,
        email,
        course
    };

    students.push(student);

    // Clear old cached student data
    cache.delete("students");

    // Add background job
    addJob({
        name: `Student registration: ${student.name}`
    });

    res.status(201).json({
        success: true,
        message: "Student registered successfully! Background job added.",
        student
    });
});

// Get students with server-side caching
app.get("/api/students", (req, res) => {
    const cachedData = cache.get("students");

    if (cachedData && Date.now() < cachedData.expiry) {
        console.log("Serving student data from CACHE");

        return res.json({
            source: "Cache",
            students: cachedData.data
        });
    }

    console.log("Fetching fresh student data");

    cache.set("students", {
        data: students,
        expiry: Date.now() + CACHE_DURATION
    });

    res.json({
        source: "Server",
        students
    });
});

// Check background job queue
app.get("/api/jobs", (req, res) => {
    res.json({
        pendingJobs: jobQueue.length,
        processing
    });
});

// Clear cache
app.get("/api/clear-cache", (req, res) => {
    cache.clear();

    res.json({
        success: true,
        message: "Cache cleared successfully!"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
