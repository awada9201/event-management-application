const {db_operations} = require('../connection');

async function publish_event(req, res) {
    const {
        event_id
    } = req.body;

    try{
        const updateResult = db_operations(
            'update',
            `
                UPDATE org_event
                SET
                    event_status = 'Published'
                WHERE event_id = ?
            `,
            [event_id]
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
            message: `Event "${event_id}" updated successfully`,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message,
        })
    }
}

module.exports = publish_event;