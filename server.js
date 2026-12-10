
const express = require("express");
const app = express();

const PORT = 3000;

const nodeVersion = process.versions.node;
const majorVersion = Number(nodeVersion.split(".")[0]);

let greeting;

if (majorVersion === 22) {
    greeting = "Hello! Welcome to Node.js 22";
} else if (majorVersion === 20) {
    greeting = "Hello! Welcome to Node.js 20";
} else if (majorVersion === 18) {
    greeting = "Hello! Welcome to Node.js 18";
} else {
    greeting = `Hello! Running on Node.js ${nodeVersion}`;
}

app.get("/", (req, res) => {
    res.send(`
        <h1>${greeting}</h1>
        <h2>My Express App is Running in Docker!</h2>
        <p>Node.js Version: ${nodeVersion}</p>
    `);
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
