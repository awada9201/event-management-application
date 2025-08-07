const {db_operations} = require('../connection');

function update_ticket_type (req, res) {
    const {
        tickets
    } = req.body;

        try {
            for (let i = 0; i<tickets.length; i++){
                if(!modify_ticket(
                    tickets[i].name,
                    tickets[i].price,
                    tickets[i].limit,
                    tickets[i].id
                ).success){
                    return res.status(201).json({
                        success: false,
                        message: "Database insertion failed",
                    });
                }   
            }

            return res.status(201).json({
                success: true,
                message: "Booking Completed",
            });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message,
        });
    }
}

function modify_ticket(name, price, limit, ticket_id){
    try {
        const updateResult = db_operations(
            'update',
            `
                UPDATE ticket_type
                SET
                    ticket_type_name = ?,
                    ticket_type_price = ?,
                    ticket_limit = ?
                WHERE ticket_type_id = ?
            `,
            [name, price, limit, ticket_id]
        );

        if (!updateResult.success) {
            return {
                success: false,
                message: "Database update failed",
            };
        }

        return {
            success: true,
            message: "Booking Completed",
        };

    } catch (error) {
        return {
            success: false,
            message: "Server error",
            error: error.message,
        };
    }
}

module.exports = update_ticket_type;