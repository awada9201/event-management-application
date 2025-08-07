const {db_operations} = require('../connection');
const add_user = require('../add_user');

async function add_attendee (req, res) {
    const {
        name, 
        username, 
        password
    } = req.body;

    try{
        // Call add user helper function
        const add_user_result = add_user(username, password, "Attendee");
        if(add_user_result.success){
            const insertResult = db_operations(
                'insert',
                `
                    INSERT INTO attendee(attendee_name, username)
                    VALUES (?, ?)
                `,
                [name, username]
            );

            if (!insertResult.success) {
                return res.status(201).json({
                    success: false,
                    message: "Database insertion failed",
                    error: insertResult.message,
                });
            }

            return res.status(201).json({
                success: true,
                message: `Attendee "${name}" added successfully`,
            });
        }

        return res.status(201).json({
            success: false,
            message: add_user_result.message,
        });

    }catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: err.message,
        });
    }
}

module.exports = add_attendee;