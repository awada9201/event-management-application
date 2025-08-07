const {db_operations} = require('../connection');

async function get_organisor (req, res) {
    try {
        const getResult = db_operations(
            'get',
            `
                SELECT
                    organisor_name AS name,
                    organisor_email AS email,
                    organisor_phone AS phone,
                    organisor_description AS description
                FROM 
                    organisor
            `,
            []
        );

        return res.status(201).json({
            success: true,
            user: getResult,
            error: getResult.message,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message,
        })
    }
}

module.exports = get_organisor;