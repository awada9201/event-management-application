const axios = require('axios');
const dotenv = require("dotenv");
dotenv.config();

const api = axios.create({
    baseURL: process.env.BACKEND_URL,
    timeout: 5000,
});

module.exports = api;