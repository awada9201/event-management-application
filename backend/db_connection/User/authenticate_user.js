const {db_operations} = require('../connection');

async function authenticate_user (req, res) {
    const {
        username,
        password
    } = req.body;

    try {
        const getResult = db_operations(
            'get',
            `
                SELECT * FROM user_table
                WHERE username = ? AND user_password = ?
            `,
            [username, password]
        );

        if (getResult === undefined) {
            return res.status(201).json({
                success: false
            });
        }

        return res.status(201).json({
            success: true,
            message: {
                username: username,
                role: getResult.user_role
            } 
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

module.exports = authenticate_user;
