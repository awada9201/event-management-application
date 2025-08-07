const {db_operations} = require('../connection');
const event_schema = require('./schema');

async function update_event(req, res) {
    const {
        title, 
        description, 
        short_description, 
        type, 
        location, 
        date, 
        time,
        event_id,
        status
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
            message: error.details.at(0).message,
            error: error.details,
        });
    }

    try{
        const updateResult = db_operations(
            'update',
            `
                UPDATE org_event
                SET
                    event_title = ?,
                    event_description = ?,
                    event_short_description = ?,
                    event_type = ?,
                    event_location = ?,
                    event_date = ?,
                    event_time = ?,
                    event_status = ?
                WHERE event_id = ?
            `,
            [title, description, short_description, type, location, date, time, status, event_id]
        );

        if (!updateResult.success) {
            return res.status(201).json({
                success: false,
                message: "Database insertion failed",
                error: updateResult.message,
            });
        }

        return res.status(201).json({
            success: true,
            message: `Event "${title}" updated successfully`,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: err.message,
        })
    }
}

module.exports = update_event;