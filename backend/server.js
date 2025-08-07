const express = require('express');
const cors = require('cors');
const dotenv = require("dotenv");
dotenv.config();

// Authenticate User
const authenticate_user = require('./db_connection/User/authenticate_user');

// Event Entity
const add_event = require('./db_connection/Event/add');
const update_event = require('./db_connection/Event/update');
const delete_event = require('./db_connection/Event/delete');
const get_all_active_events = require('./db_connection/Event/get_all_active_events');
const get_single_event = require('./db_connection/Event/get_single_event');
const get_non_active_events = require('./db_connection/Event/get_all_non_active_events');
const publish_event = require('./db_connection/Event/publish_event');

// Attendee Entity
const add_attendee = require('./db_connection/Attendee/add');

// Ticket Type Entity
const add_ticket_type = require('./db_connection/Ticket Type/add');
const update_ticket_type = require('./db_connection/Ticket Type/update');

// Booking Entity
const add_booking = require('./db_connection/Booking/add');

// Organisor Entity
const add_organisor = require('./db_connection/Organisor/add');
const update_organisor = require('./db_connection/Organisor/update');
const get_organisor = require('./db_connection/Organisor/get');

const app = express();
// app.use(cors());
app.use(
  cors({
    origin: 'http://localhost:3000', // Allow only your frontend
    methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allowed HTTP methods
    credentials: true, // Allow cookies (if needed)
  })
);
app.use(express.json()); // Parse JSON bodies

// Authentication
app.post('/api/authentication', authenticate_user);

// Add Attendee - User
app.post('/api/attendee', add_attendee);

// Event Routes
app.post('/api/event', add_event);
app.put('/api/event', update_event);
app.put('/api/event/publish', publish_event);
app.get('/api/active_events', get_all_active_events);
app.get('/api/non_active_events', get_non_active_events);
app.get('/api/event', get_single_event);
app.delete('/api/event', delete_event);

// Ticket Type Routes
app.post('/api/tickets', add_ticket_type);
app.put('/api/tickets', update_ticket_type);
// app.get('/api/ticket_types', get_ticket_type);

// Organisor Routes
app.post('/api/organisor', add_organisor);
app.put('/api/organisor', update_organisor);
app.get('/api/organisor', get_organisor);
// app.get('/api/ticket_types', get_ticket_type);

// // Booking Routes
app.post('/api/booking', add_booking);
// app.put('/api/booking', update_booking);
// app.get('/api/all_bookings', get_all_bookings);
// app.get('/api/booking', get_booking);

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server listening on port: ${PORT}...`);
});