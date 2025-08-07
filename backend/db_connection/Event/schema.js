const joi = require('joi');

const event_schema = joi.object({
    title: joi.string().required(),
    date: joi.date().required(),
    short_description: joi.string().min(10).max(50).required(),
    long_description: joi.string().min(50).max(500).required(),
    time: joi.string().pattern(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).required(),
    status: joi.string().required()
});

module.exports = event_schema;