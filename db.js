require('dotenv').config();
const mongoose = require('mongoose');

async function connectToDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

    } catch (error) {
        console.error('Database connection failed:', error);
    }
}

module.exports = connectToDB;
