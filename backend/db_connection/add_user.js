const {db_operations} = require('./connection');
const joi = require('joi');

// Defining validation schema
const user_schema = joi.object({
    username: joi.string().alphanum().min(3).max(30).required(),
    password: joi.string()
        .pattern(new RegExp('^[a-zA-Z0-9]{3,30}$'))
        .required()
        .min(8)
        .messages({
            'string.pattern.base': 'Password must be alphanumeric (letters and numbers only)',
            'string.min': 'Password must be at least 8 characters long',
            'any.required': 'Password is required'
        })
});

function add_user(username, password, role) {
    // Validate User Data
    const {error, value} = user_schema.validate(
        {
            username: username,
            password: password
        }
    );

    if (error) {
        return {success: false, message: error.details[0].message};
    }

    // Check if username exists
    const user = db_operations (
        'get',
        `
            SELECT * FROM user_table
            WHERE username = ?
        `,
        [username]
    );

    if (user) {
        return {success: false, message: "Username already exists"};
    }

    const insertResult = db_operations (
        'insert',
        `
            INSERT INTO user_table (username, user_password, user_role)
            VALUES (?, ?, ?)
        `,
        [username, password, role]
    );

    console.log(insertResult)
    return insertResult.success?
    {success: true, message: `User: ${username} added`}:
    {success: true, message: `Problem adding user`};
}

module.exports = add_user;