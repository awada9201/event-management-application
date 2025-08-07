const {db_operations} = require('../connection');
const event_schema = require('./schema');

async function add_event(req, res) {
    const {
        title, 
        description, 
        short_description, 
        type, 
        location, 
        date, 
        time,
        status,
    } = req.body;

    const {error, value} = event_schema.validate(
        {
            title: title,
            date: date,
            long_description: description,
            short_description: short_description,
            time: time,
            status: status
        }
    );

    if (error) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            error: error.details,
        });
    }

    try{
        const insertResult = db_operations(
            'insert',
            `
                INSERT INTO org_event (
                    event_title,
                    event_description,
                    event_short_description,
                    event_type,
                    event_location,
                    event_date,
                    event_time,
                    event_status
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `,
            [title, description, short_description, type, location, date, time, status]
        );

        if (!insertResult.success) {
                return res.status(201).json({
                    success: false,
                    message: "Database insertion failed",
                    error: insertResult.message,
                });
        }

        console.log(insertResult)
        return res.status(201).json({
            success: true,
            message: `Event "${title}" added successfully`,
            event_id: insertResult.lastInsertRowid
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: err.message,
        })
    }
}

module.exports = add_event;