
const express = require("express");

const app = express();

app.use(express.json());

const PORT = 3000;

// GET API Endpoint
app.get("/api/users", (req, res) => {
    res.status(200).json({
        message: "Users fetched successfully",
        users: [
            {
                id: 1,
                name: "Saad",
                email: "saad@gmail.com"
            },
            {
                id: 2,
                name: "Ahmed",
                email: "ahmed@gmail.com"
            }
        ]
    });
});

// POST API Endpoint
app.post("/api/users", (req, res) => {
    const { name, email } = req.body;

    // Basic Data Validation
    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email are required"
        });
    }

    res.status(201).json({
        message: "User created successfully",
        user: {
            id: 3,
            name: name,
            email: email
        }
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
