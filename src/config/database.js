const dns = require("dns");
// Configure Google DNS
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const mongoose = require('mongoose');

const connectDB = async () => {
    await mongoose.connect("mongodb+srv://nirupamar604_db_user:81UAvCuDhvwMm5QV@namastenode.cvgszmy.mongodb.net/devTinder");
};

module.exports = connectDB;

