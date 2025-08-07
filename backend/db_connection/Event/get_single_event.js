const {db_operations} = require('../connection');

async function get_single_event (req, res) {
    const {
        event_id
    } = req.query;
    
    try {
        const getResult = db_operations(
            'select',
            `
                SELECT
                    org_ev.event_id AS _id,
                    org_ev.event_title AS title,
                    org_ev.event_description AS description,
                    org_ev.event_short_description AS short_description,
                    org_ev.event_type AS type,
                    org_ev.event_location AS location,
                    org_ev.event_date AS date,
                    org_ev.event_time AS time,
                    org_ev.event_status AS status, 
                    tick_typ.ticket_type_id AS ticket_id,
                    tick_typ.ticket_type_name AS ticket_name,
                    tick_typ.ticket_type_price AS ticket_price,
                    tick_typ.ticket_limit
                FROM 
                    org_event org_ev
                INNER JOIN ticket_type tick_typ 
                    ON org_ev.event_id = tick_typ.event_id
                WHERE org_ev.event_id = ?
            `,
            [event_id]
        );

        return res.status(201).json({
            success: true,
            event: getResult,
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

module.exports = get_single_event;