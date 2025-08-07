const {db_operations} = require('../connection');

async function get_all_non_active_events (req, res) {
    
    try {
        const getResult = db_operations(
            'select',
            `
            SELECT
                event_id AS _id,
                event_title AS title,
                event_short_description AS description,
                event_type AS type,
                event_location AS location,
                event_date AS date,
                event_time AS time
            FROM org_event
            WHERE
                event_status = 'Draft'
            ORDER BY 
                substr(event_date, 7, 4) || substr(event_date, 1, 2) || substr(event_date, 4, 2)
            `,
            []
        );

        return res.status(201).json({
            success: true,
            events: getResult,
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

module.exports = get_all_non_active_events;