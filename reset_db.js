require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Event = require('./models/Event');
const connectDB = require('./config/db');

const resetDB = async () => {
    await connectDB();

    try {
        await User.deleteMany({});
        console.log('Users deleted');
        await Event.deleteMany({});
        console.log('Events deleted');
        console.log('Database cleared! You are ready for a fresh test run.');
    } catch (err) {
        console.error(err);
    } finally {
        mongoose.connection.close();
    }
};

resetDB();
