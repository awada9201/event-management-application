const ticket_type_schema = require('./schema');
const {db_operations} = require('../connection');

async function add_ticket_type (req, res) {
    const {
        tickets,
        event_id
    } = req.body;
    

    try {
        for (let i = 0; i<tickets.length; i++){
            if(!insert_ticket_db(
                tickets[i].name,
                tickets[i].price,
                tickets[i].price,
                event_id
            ).success){
                return res.status(201).json({
                    success: false,
                    message: "Database insertion failed",
                });
            }  
        }

        return res.status(201).json({
            success: true,
            message: "Ticket creation completed",
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: err.message,
        });
    }
    
}

function insert_ticket_db (name, price, limit, event_id){
    try{
        const insertResult = db_operations(
            'insert',
            `
                INSERT INTO ticket_type(
                    ticket_type_name,
                    ticket_type_price,
                    ticket_limit,
                    event_id
                )
                VALUES (?, ?, ?, ?)
            `,
            [name, price, limit, event_id]
        );
        

        if (!insertResult.success) {
            return {
                success: false,
                message: "Database insertion failed",
                error: insertResult.message,
            };
        }

        return {
            success: true,
            message: "Ticket creation completed",
        };

    } catch (error) {
        return {
            success: false,
            message: "Server error",
            error: error.message,
        };
    }
}

module.exports = add_ticket_type;