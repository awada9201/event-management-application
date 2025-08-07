document.addEventListener('DOMContentLoaded', function() {
    // Load events from API
    loadEvents();
});

function loadEvents() {
    axios.get('http://localhost:8080/api/active_events') // Replace with your actual API endpoint
        .then(response => {
            const events = response.data.events;
            console.log(events)
            renderEvents(events);
        })
        .catch(error => {
            console.error('Error fetching events:', error);
            showErrorMessage();
        });
}

function renderEvents(events) {
    const eventsList = document.getElementById('eventsList');
    
    if (!events || events.length === 0) {
        eventsList.innerHTML = `
            <div class="text-center py-8">
                <p class="text-gray-500 text-lg">No upcoming events found.</p>
            </div>
        `;
        return;
    }
    
    eventsList.innerHTML = events.map(event => createEventCard(event)).join('');
}

function createEventCard(event) {    
    return `
        <div class="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-all duration-200">
            <div class="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                <div class="flex-1">
                    <h3 class="text-xl font-semibold text-gray-800">${event.title}</h3>
                    <div class="flex items-center text-gray-500 mt-1 space-x-2">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>${event.date}</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>${event.time}</span>
                    </div>
                    <div class="flex items-center text-gray-500 mt-1 space-x-2">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        <span>${event.type || 'Event'}</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>${event.location || 'Location not specified'}</span>
                    </div>
                    <p class="mt-3 text-gray-600">${event.description}...</p>
                </div>
                <a href="/attendee/events/${event._id}" class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200 inline-flex items-center justify-center whitespace-nowrap">
                    View Event
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                </a>
            </div>
        </div>
    `;
}

function showErrorMessage() {
    document.getElementById('eventsList').innerHTML = `
        <div class="text-center py-8">
            <p class="text-red-500 text-lg">Failed to load events. Please try again later.</p>
        </div>
    `;
}