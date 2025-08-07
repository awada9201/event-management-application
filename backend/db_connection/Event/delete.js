const {db_operations} = require('../connection');

async function delete_event(req, res) {
    const {
        event_id
    } = req.query;

    try{
        const deleteResult = db_operations(
            'delete',
            `
                DELETE FROM org_event WHERE event_id = ?
            `,
            [event_id]
        );

        if (!deleteResult.success) {
            return res.status(201).json({
                success: false,
                message: "Database insertion failed",
                error: deleteResult.message,
            });
        }

        console.log(event_id)
        return res.status(201).json({
            success: true,
            message: `Event "${event_id}" deleted successfully`,
        });

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message,
        })
    }
}

module.exports = delete_event;