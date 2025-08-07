document.getElementById('eventForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Get form elements
    const title = document.getElementById('title').value;
    const shortDescription = document.getElementById('shortDescription').value;
    const description = document.getElementById('description').value;
    const eventType = document.getElementById('eventType').value;
    const location = document.getElementById('location').value;
    const dateInput = document.getElementById('date').value;
    const timeInput = document.getElementById('time').value;
    const publish = document.getElementById('publish').checked;
    
    // Format date to MM/DD/YYYY
    const dateObj = new Date(dateInput);
    const formattedDate = `${(dateObj.getMonth() + 1).toString().padStart(2, '0')}/${dateObj.getDate().toString().padStart(2, '0')}/${dateObj.getFullYear()}`;
    
    // Prepare data for API
    const eventData = {
        title: title,
        description: description,
        short_description: shortDescription,
        type: eventType,
        location: location,
        date: formattedDate,
        time: timeInput,
        status: publish ? 'Published' : 'Draft'
    };
    
    // Collect all ticket data
    const ticketItems = document.querySelectorAll('.ticket-item');
    const tickets = Array.from(ticketItems).map(item => {
        return {
        name: item.querySelector('[name="ticketName"]').value,
        price: parseFloat(item.querySelector('[name="ticketPrice"]').value),
        limit: item.querySelector('[name="ticketLimit"]').value 
                ? parseInt(item.querySelector('[name="ticketLimit"]').value) 
                : null
        };
    });

    const messageDiv = document.getElementById('eventMessage');
    messageDiv.classList.add('hidden');
    
    try {
        // Make API call
        const add_event_response = await axios.post('http://localhost:8080/api/event', eventData);
        if(add_event_response.data.success){
            const add_tickets_response = await axios.post('http://localhost:8080/api/tickets',
                {
                    tickets: tickets,
                    event_id: add_event_response.data.event_id
                }
            )

            console.log(add_tickets_response)
            if (add_tickets_response.data.success){
                // Show success message
                messageDiv.textContent = 'Event created successfully!';
                messageDiv.classList.remove('hidden', 'bg-red-100', 'text-red-700');
                messageDiv.classList.add('bg-green-100', 'text-green-700');

                // Redirect after 2 seconds
                setTimeout(() => {
                    window.location.href = '/organizer/home'; // or your events page URL
                }, 2000); // 2000 milliseconds = 2 seconds
            }

        }else{
            const errorMsg = error.add_event_response?.data?.message || 'Failed to create event. Please try again.';
            messageDiv.textContent = errorMsg;
            messageDiv.classList.remove('hidden', 'bg-green-100', 'text-green-700');
            messageDiv.classList.add('bg-red-100', 'text-red-700');
        }
      
    } catch (error) {
        // Show error message
        const errorMsg = error.response?.data?.message || 'Failed to create event. Please try again.';
        messageDiv.textContent = errorMsg;
        messageDiv.classList.remove('hidden', 'bg-green-100', 'text-green-700');
        messageDiv.classList.add('bg-red-100', 'text-red-700');
    }
});

document.addEventListener('DOMContentLoaded', function() {
  const ticketsContainer = document.getElementById('ticketsContainer');
  const addTicketBtn = document.getElementById('addTicketBtn');
  const ticketTemplate = document.getElementById('ticketTemplate');
  let ticketCount = 0;

  // Add a new ticket
  addTicketBtn.addEventListener('click', function() {
    const clone = ticketTemplate.content.cloneNode(true);
    ticketCount++;
    clone.querySelector('.ticket-number').textContent = ticketCount;
    
    const removeBtn = clone.querySelector('.remove-ticket');
    removeBtn.addEventListener('click', function() {
      ticketsContainer.removeChild(removeBtn.closest('.ticket-item'));
      updateTicketNumbers();
    });
    
    ticketsContainer.appendChild(clone);
  });

  // Update ticket numbers when one is removed
  function updateTicketNumbers() {
    const ticketItems = ticketsContainer.querySelectorAll('.ticket-item');
    ticketCount = ticketItems.length;
    ticketItems.forEach((item, index) => {
      item.querySelector('.ticket-number').textContent = index + 1;
    });
  }

  // Add one ticket by default when page loads
  addTicketBtn.click();
});