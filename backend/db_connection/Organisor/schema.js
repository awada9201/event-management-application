const joi = require("joi");

const organisor_schema = joi.object({
    name: joi.string().required(),
    email: joi.string().email({
        minDomainSegments: 2,
        tlds: { allow: ['com', 'net', 'org', 'io']}
        }).required(),
    phone: joi.string().pattern(/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/).required(),
    description: joi.string().min(10).max(1000).required()
});

module.exports = organisor_schema;