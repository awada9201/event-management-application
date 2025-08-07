const organisor_schema = require('./schema');
const {db_operations} = require('../connection');

async function update_organisor (req, res) {
    const {
        name, 
        email, 
        phone, 
        description, 
        username, 
    } = req.body;

    // Validate User Data
    const {error, value} = organisor_schema.validate(
        {
            name: name,
            email: email,
            phone: phone,
            description: description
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
    try {
        const updateResult = db_operations(
            'update',
            `
                UPDATE organisor
                SET 
                    organisor_name = ?,
                    organisor_email = ?,
                    organisor_phone = ?,
                    organisor_description = ?
                WHERE username = ?
            `,
            [name, email, phone, description, username]
        );

        if (!updateResult.success) {
            return res.status(201).json({
                success: false,
                message: "Database update failed",
                error: updateResult.message,
            });
        }

        return res.status(201).json({
            success: true,
            message: `Organisor "${name}" updated successfully`,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: err.message,
        });
    }
    
}

module.exports = update_organisor;