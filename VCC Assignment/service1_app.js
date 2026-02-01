const express = require('express');
const axios = require('axios');

const app = express();
const PORT = 3000;

// ============================================
// IMPORTANT: Change this to your VM2's IP address
// Run 'ip addr' or 'hostname -I' on VM2 to get IP
// ============================================
const VM2_IP = "192.168.29.253";
const VM2_PORT = "3001";

// Middleware to parse JSON
app.use(express.json());

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        service: "Service 1",
        status: "running",
        host: "VM1",
        endpoints: [
            "GET /",
            "GET /health",
            "GET /get-data-from-service2",
            "GET /get-details-from-service2"
        ]
    });
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: "healthy", service: "service1", timestamp: new Date().toISOString() });
});

// Main endpoint - calls Service 2 and returns response
app.get('/get-data-from-service2', async (req, res) => {
    try {
        console.log(`Calling Service 2 at http://${VM2_IP}:${VM2_PORT}/get-name`);
        
        const response = await axios.get(`http://${VM2_IP}:${VM2_PORT}/get-name`);
        
        res.json({
            success: true,
            message: "Successfully fetched data from Service 2",
            data_from_service2: response.data,
            flow: "Client -> VM1 (Service1) -> VM2 (Service2) -> VM1 -> Client"
        });
    } catch (error) {
        console.error('Error connecting to Service 2:', error.message);
        res.status(500).json({
            success: false,
            error: "Could not connect to Service 2",
            details: `Make sure Service 2 is running on ${VM2_IP}:${VM2_PORT}`,
            hint: "Check VM2 IP address and ensure the service is running"
        });
    }
});

// Another endpoint to get detailed info from Service 2
app.get('/get-details-from-service2', async (req, res) => {
    try {
        console.log(`Calling Service 2 at http://${VM2_IP}:${VM2_PORT}/get-details`);
        
        const response = await axios.get(`http://${VM2_IP}:${VM2_PORT}/get-details`);
        
        res.json({
            success: true,
            message: "Successfully fetched details from Service 2",
            details: response.data,
            source: "VM2"
        });
    } catch (error) {
        console.error('Error connecting to Service 2:', error.message);
        res.status(500).json({
            success: false,
            error: "Could not connect to Service 2"
        });
    }
});

// Start the server
app.listen(PORT, '0.0.0.0', () => {
    console.log('='.repeat(50));
    console.log(`SERVICE 1 is running on VM1`);
    console.log(`Listening on http://0.0.0.0:${PORT}`);
    console.log(`Service 2 configured at: http://${VM2_IP}:${VM2_PORT}`);
    console.log('='.repeat(50));
});
