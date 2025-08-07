const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const axios = require('axios');

const app = express();

// Configure EJS with layouts
app.set('view engine', 'ejs');
app.set('views', './views');
app.use(expressLayouts);
app.set('layout', 'layouts/main');
app.use(express.static('public'));

// Middleware for parsing form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// -------------------- Frontend Routes --------------------
// Main Page or Login Page
app.get('/', (req, res) => res.render('login', { 
  title: 'Event Manager Home',
}));

app.get('/login', (req, res) => res.render('login', {
  title: 'Login',
}));

app.post('/login', (req, res) => {
  // Handle login logic here
  res.redirect('/');
});

// Signup Page
app.get('/signup', (req, res) => res.render('attendee/signup', {
  title: 'Sign Up',
}));

app.post('/signup', (req, res) => {
  // Handle signup logic here
  res.redirect('/login');
});

// Need fixing
app.get('/attendee/home', (req, res) => res.render('attendee/home', {
  title: 'Home',
}));

// Attendee routes
app.get('/attendee', (req, res) => res.render('attendee/home', {
  title: 'Attendee Dashboard',
}));

// In your routes file (e.g., routes/events.js)
app.get('/attendee/events/:id', async (req, res) => {
  try {
    const {id} = req.params;
    const response = await axios.get(`http://localhost:8080/api/event?event_id=${id}`);
    const fetched_tickets = response.data.event;
    let event = {};
    if(fetched_tickets.length != 0){
      event = fetched_tickets[0];
    }
    res.render('attendee/event', { title: event.title, event: event, tickets: fetched_tickets });
  } catch (err) {
    console.log(err);
    res.send('Server error');
  }
});

// Organizer routes
app.get('/organizer', (req, res) => res.render('organizer/home', {
  title: 'Organizer Dashboard',
}));

app.get('/organizer/home', (req, res) => res.render('organizer/home', {
  title: 'Organizer Dashboard',
}));

app.get('/organizer/event/add', (req, res) => res.render('organizer/add_event', {
  title: 'Organizer Dashboard',
}));

app.get('/organizer/event/edit/:id', async (req, res) => {
  try {
    const {id} = req.params;
    const response = await axios.get(`http://localhost:8080/api/event?event_id=${id}`);
    const fetched_tickets = response.data.event;
    let event = {};
    if(fetched_tickets.length != 0){
      event = fetched_tickets[0];
    }
    res.render('organizer/edit_event', { title: event.title, event: event, tickets: fetched_tickets });
  } catch (err) {
    console.log(err);
    res.send('Server error');
  }
});

app.post('/organizer/event/edit/:id', (req, res) => {
  // Handle event update logic here
  res.redirect('/organizer');
});

app.get('/organizer/settings', async (req, res) => {
  const response = await axios.get(`http://localhost:8080/api/organisor`);
  const user = response.data.user;
  res.render('organizer/site-settings', {title: 'Site Settings',  user: user})

});

app.post('/organizer/settings', (req, res) => {
  // Handle settings update logic here
  res.redirect('/organizer/settings');
});


// -------------------- Backend Routes --------------------


// Start server
app.listen(3000, () => 
    console.log('Server running on http://localhost:3000')
);