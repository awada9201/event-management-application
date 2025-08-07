const database = require("better-sqlite3");
const dotenv = require("dotenv");
dotenv.config();

const db = new database(process.env.DATABASE_PATH);

function db_operations (type, query, params = []) {
    try {
        const stmt = db.prepare(query);

        switch(type.toLowerCase()) {
            case 'insert':
            case 'update':
            case 'delete':
                const result = stmt.run(...params);
                return {success: true, changes: result.changes, lastInsertRowid: result.lastInsertRowid};           
            case 'select':
                if (params.length > 0) {
                    return stmt.all(...params);
                }
                return stmt.all();
            case 'get': // for single row queries
                if (params.length > 0){
                    return stmt.get(...params);
                }
                return stmt.get();
            default:
                throw new Error('Invalid operation type');
        }
    } catch (error) {
        console.log("Error: ", error);
        return { success: false, error: error.message };
    }
}

// Graceful shutdown handler
function shutdown () {
    try {
        db.close();
        console.log("Database connection close gracefully");
    }catch (error) {
        console.log("Error closing database: ", error);
    }
}

// Handle process termination
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

module.exports = {db_operations};
