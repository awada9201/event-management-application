// organiser-events.js
document.addEventListener('DOMContentLoaded', function() {
    // Load events from API
    loadEvents();
});

function loadEvents() {
    // Load published events
    axios.get('http://localhost:8080/api/active_events')
        .then(response => {
            const events = response.data.events;
            renderEvents(events, 'publishedEventsList', true);
        })
        .catch(error => {
            console.log('Error fetching published events:', error);
            showErrorMessage('publishedEventsList');
        });
    
    // Load draft events
    axios.get('http://localhost:8080/api/non_active_events')
        .then(response => {
            const events = response.data.events;
            renderEvents(events, 'draftEventsList', false);
            console.log(events)
        })
        .catch(error => {
            console.log('Error fetching draft events:', error);
            showErrorMessage('draftEventsList');
        });
}

function renderEvents(events, containerId, isPublished) {
    const eventsList = document.getElementById(containerId);
    
    if (!events || events.length === 0) {
        eventsList.innerHTML = `
            <div class="text-center py-8">
                <p class="text-gray-500 text-lg">No ${isPublished ? 'published' : 'draft'} events found.</p>
            </div>
        `;
        return;
    }
    
    eventsList.innerHTML = events.map(event => createEventCard(event, isPublished)).join('');
}

function createEventCard(event, isPublished) {
    const ticketTypes = event.ticketTypes || [];
    const ticketInfo = ticketTypes.map(t => `${t.name}: ${t.quantity}`).join(', ');
    
    return `
        <div class="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-all duration-200">
            <div class="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                <div class="flex-1">
                    <h3 class="text-xl font-semibold text-gray-800">${event.title}</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-3">
                        <div class="flex items-center text-gray-500">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span>${event.date || 'Date not set'}</span>
                        </div>
                        <div class="flex items-center text-gray-500">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Time: ${(event.time)}</span>
                        </div>
                        <div class="flex items-center text-gray-500">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                            </svg>
                            <span>Location: ${event.location}</span>
                        </div>
                        <div class="flex items-center text-gray-500">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            <span>${event.description}</span>
                        </div>
                    </div>
                </div>
                <div class="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-2">
                    ${isPublished ? `
                    ` : `
                    <button onclick="publishEvent('${event._id}')" class="px-3 py-1.5 bg-green-100 text-green-700 rounded-md hover:bg-green-200 transition-colors duration-200 inline-flex items-center justify-center text-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                        </svg>
                        Publish
                    </button>
                    `}
                    <a href="/organizer/event/edit/${event._id}" class="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors duration-200 inline-flex items-center justify-center text-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Edit
                    </a>
                    <button onclick="deleteEvent('${event._id}')" class="px-3 py-1.5 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors duration-200 inline-flex items-center justify-center text-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Delete
                    </button>
                </div>
            </div>
        </div>
    `;
}

function formatDate(dateString) {
    if (!dateString) return 'Not set';
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
}

function publishEvent(eventId) {
    axios.put(`http://localhost:8080/api/event/publish`, { event_id: eventId })
        .then(() => {
            loadEvents(); // Reload both lists
        })
        .catch(error => {
            console.log('Error publishing event:', error);
            alert('Failed to publish event. Please try again.');
        });
}

function deleteEvent(eventId) {
    console.log(eventId)
    if (!confirm('Are you sure you want to delete this event? This cannot be undone.')) return;
    
    axios.delete('http://localhost:8080/api/event', {
        params: { event_id: eventId}
        })
        .then(() => {
            loadEvents(); // Reload both lists
        })
        .catch(error => {
            console.error('Error deleting event:', error);
            alert('Failed to delete event. Please try again.');
        });
}

function showErrorMessage(containerId) {
    document.getElementById(containerId).innerHTML = `
        <div class="text-center py-8">
            <p class="text-red-500 text-lg">Failed to load events. Please try again later.</p>
        </div>
    `;
}