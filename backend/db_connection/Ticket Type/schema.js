const joi = require('joi');

const ticket_type_schema = joi.object({
    name: joi.string().required(),
    price: joi.number().required(),
    limit: joi.number().integer().required()
});

module.exports = ticket_type_schema;