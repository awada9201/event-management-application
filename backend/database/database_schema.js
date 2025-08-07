const Database = require('better-sqlite3');
const dotenv = require("dotenv");
dotenv.config();

// Connect to the SQLite database (creates it if it doesn't exist)
const db = new Database(process.env.DATABASE_PATH);

function create_schema(){
    try {
        // Enable foreign key constraints
        db.pragma('foreign_keys = ON');
        
        // Drop tables if they exist (in reverse order due to foreign key constraints)
        db.exec(`
            DROP TABLE IF EXISTS booking;
            DROP TABLE IF EXISTS ticket_type;
            DROP TABLE IF EXISTS org_event;
            DROP TABLE IF EXISTS attendee;
            DROP TABLE IF EXISTS organisor;
            DROP TABLE IF EXISTS user_table;
        `);
        
        // Create tables
        db.exec(`
            CREATE TABLE user_table (
                username TEXT PRIMARY KEY,
                user_password TEXT NOT NULL,
                user_role TEXT NOT NULL
            );
            
            CREATE TABLE attendee (
                attendee_id INTEGER PRIMARY KEY AUTOINCREMENT,
                attendee_name TEXT NOT NULL,
                username TEXT NOT NULL,
                FOREIGN KEY (username) REFERENCES user_table(username) ON DELETE CASCADE
            );
            
            CREATE TABLE organisor (
                organisor_id INTEGER PRIMARY KEY AUTOINCREMENT,
                organisor_name TEXT NOT NULL,
                organisor_email TEXT NOT NULL,
                organisor_phone TEXT NOT NULL,
                organisor_description TEXT NOT NULL,
                username TEXT NOT NULL,
                FOREIGN KEY (username) REFERENCES user_table(username) ON DELETE CASCADE
            );
            
            CREATE TABLE org_event (
                event_id INTEGER PRIMARY KEY AUTOINCREMENT,
                event_title TEXT NOT NULL,
                event_short_description TEXT NOT NULL,
                event_description TEXT NOT NULL,
                event_type TEXT NOT NULL,
                event_location TEXT NOT NULL,
                event_date TEXT NOT NULL,  -- SQLite doesn't have a DATE type
                event_time TEXT NOT NULL,     -- SQLite doesn't have a TIME type
                event_status TEXT NOT NULL
            );
            
            CREATE TABLE ticket_type (
                ticket_type_id INTEGER PRIMARY KEY AUTOINCREMENT,
                ticket_type_name TEXT NOT NULL,
                ticket_type_price REAL NOT NULL,
                ticket_limit INTEGER NOT NULL,
                event_id INTEGER NOT NULL,
                FOREIGN KEY (event_id) REFERENCES org_event(event_id) ON DELETE CASCADE
            );
            
            CREATE TABLE booking (
                booking_id INTEGER PRIMARY KEY AUTOINCREMENT,
                booking_date TEXT NOT NULL,
                booking_quantity INTEGER NOT NULL,
                price REAL NOT NULL,
                attendee_id INTEGER NOT NULL,
                ticket_type_id INTEGER NOT NULL,
                FOREIGN KEY (attendee_id) REFERENCES attendee(attendee_id) ON DELETE CASCADE,
                FOREIGN KEY (ticket_type_id) REFERENCES ticket_type(ticket_type_id) ON DELETE CASCADE
            );
        `);
        
        console.log('Database and tables created successfully!');
    } catch (error) {
        console.error('Error setting up database:', error);
    } finally {
        // Close the database connection
        db.close();
    }
}

// create_schema();