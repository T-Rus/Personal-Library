require('dotenv').config();
const mongoose = require('mongoose');

async function main() {
    const URI = process.env.MONGO_URI;

    try {
        await mongoose.connect(URI, {useNewUrlPraser: true, useUnifiedTopology: true });
        console.log('Connected to MongoDB Altas');
    } catch (e) {
        console.error(e);
        throw new Error('Unable to Connect to Database');
    };
};

module.exports = main;