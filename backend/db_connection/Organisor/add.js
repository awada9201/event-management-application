const add_user = require("../add_user");
const organisor_schema = require('./schema');
const {db_operations} = require('../connection');

async function add_organisor (req, res) {
    const {
        name, 
        email, 
        phone, 
        description, 
        username, 
        password
    } = req.body;

    // Validate User Data
    const {error, value} = organisor_schema.validate(
        {
            name: name,
            description: description,
            email: email,
            phone: phone,
        }
    );

    if (error) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            error: error.details,
        });
    }
    
    // Call add user helper function
    const add_user_result = add_user(username, password, "Organisor");
    try {
        if(add_user_result.success){
            const insertResult = db_operations(
                'insert',
                `
                    INSERT INTO organisor(
                        organisor_name,
                        organisor_email,
                        organisor_phone,
                        organisor_description,
                        username
                    )
                    VALUES (?, ?, ?, ?, ?)
                `,
                [name, email, phone, description, username]
            );

            console.log(insertResult)
            if (!insertResult.success) {
                return res.status(201).json({
                    success: false,
                    message: "Database insertion failed",
                    error: insertResult.message,
                });
            }

            return res.status(201).json({
                success: true,
                message: `Organisor "${name}" added successfully`,
            });
        }

        return res.status(201).json({
            success: false,
            message: add_user_result.message,
        });
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message,
        });
    }
}

module.exports = add_organisor;