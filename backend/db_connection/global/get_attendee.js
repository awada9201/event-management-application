const {db_operations} = require('../connection');

function get_attendee(username){
        try {
        const getResult = db_operations(
            'get',
            `
            SELECT
                a.attendee_id
            FROM attendee a
            INNER JOIN user_table ut ON ut.username = a.username
            WHERE ut.username = ?
            `,
            [username]
        );

        return {
            success: true,
            attendee: getResult,
        };

    } catch (error) {
        return {
            success: false,
            error: getResult.message,
        };
    }
}

module.exports = get_attendee;