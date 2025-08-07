const joi = require('joi');

const booking_schema = joi.object({
    quantity: joi.number().integer(),
    status: joi.string().valid('Booked', 'Cancelled')
});

module.exports = booking_schema;