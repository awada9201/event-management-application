const booking_schema = require('./schema');
const {db_operations} = require('../connection');
const getFormattedDate = require('../global/getFormattedDate');
const get_attendee = require('../global/get_attendee');

async function add_booking (req, res) {
    const {
        username,
        tickets
    } = req.body;

    const attendee_id = get_attendee(username).attendee.attendee_id;
    
    // Call add user helper function
    try {
        for (let i = 0; i<tickets.length; i++){
            if(!insert_booking_db(
                tickets[i].quantity,
                tickets[i].price,
                tickets[i].limit,
                attendee_id,
                tickets[i].ticket_id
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
            error: err.message,
        });
    }
    
}

function insert_booking_db (quantity, price, limit, attendee_id, ticket_type_id){
    // Helper function to capture current date
    const date = getFormattedDate();

    try{
        const insertResult = db_operations(
            'insert',
            `
                INSERT INTO booking(
                    booking_date,
                    booking_quantity,
                    price,
                    attendee_id,
                    ticket_type_id
                )
                VALUES (?, ?, ?, ?, ?)
            `,
            [date, quantity, price, attendee_id, ticket_type_id]
        );
        
        const updateResult = db_operations(
            'update',
            `
                UPDATE ticket_type
                SET
                    ticket_limit = ?
                WHERE ticket_type_id = ?
            `,
            [limit, ticket_type_id]
        );


        if (!insertResult.success && !updateResult.success) {
            return {
                success: false,
                message: "Database insertion failed",
                error: insertResult.message,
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

module.exports = add_booking;