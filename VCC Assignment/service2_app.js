const express = require('express');

const app = express();
const PORT = 3001;

// Middleware to parse JSON
app.use(express.json());

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        service: "Service 2",
        status: "running",
        host: "VM2",
        endpoints: [
            "GET /",
            "GET /health",
            "GET /get-name",
            "GET /get-details"
        ]
    });
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: "healthy", service: "service2", timestamp: new Date().toISOString() });
});

// Main endpoint - returns name/assignment info
app.get('/get-name', (req, res) => {
    console.log('Received request from Service 1 on /get-name');
    res.send("VCC Assignment by Akshay Gupta - IIT Jodhpur M.Tech AI (2025-2027)");
});

// Detailed info endpoint
app.get('/get-details', (req, res) => {
    console.log('Received request from Service 1 on /get-details');
    res.json({
        name: "Akshay Gupta",
        course: "M.Tech in Artificial Intelligence",
        institute: "IIT Jodhpur",
        batch: "2025-2027",
        assignment: "VCC - Virtualization & Cloud Computing",
        topic: "Multi-VM Microservice Deployment",
        description: "Creating and configuring multiple VMs using VirtualBox, establishing network between them, and deploying microservice-based application"
    });
});

// Start the server
app.listen(PORT, '0.0.0.0', () => {
    console.log('='.repeat(50));
    console.log(`SERVICE 2 is running on VM2`);
    console.log(`Listening on http://0.0.0.0:${PORT}`);
    console.log('Ready to receive requests from Service 1');
    console.log('='.repeat(50));
});
