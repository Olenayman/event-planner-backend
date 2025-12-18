require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const eventRoutes = require('./routes/eventRoutes');

const app = express();

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);

// Base route for testing
app.get('/', (req, res) => {
    res.send('Event Planner API is running');
});

// START OF REAL-TIME COMMUNICATION LOGIC
// To integrate a WebSocket (WS) server for a chat feature:
// 1. Install 'ws' or 'socket.io': npm install ws
// 2. Import the library: const WebSocket = require('ws');
// 3. Create the HTTP server from the Express app:
//    const http = require('http');
//    const server = http.createServer(app);
// 4. Initialize the WS server:
//    const wss = new WebSocket.Server({ server });
// 5. Handle connections:
//    wss.on('connection', (ws) => {
//      ws.on('message', (message) => { /* Broadcast logic */ });
//    });
// 6. Replace app.listen with server.listen below.
// END OF REAL-TIME COMMUNICATION LOGIC

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
