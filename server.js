const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("<h1>Welcome to PaaS Cloud Computing!</h1><p>Application deployed on Render This assignment is performed by sanket </p>");
});

app.get("/api/info", (req, res) => {
    res.json({
        service: "PaaS",
        platform: "Render",
        message: "Application running successfully!",
        status: "Active"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log("Server running on port " + PORT);
});