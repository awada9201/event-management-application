document.addEventListener('DOMContentLoaded', function() {
  const ticketsContainer = document.getElementById('ticketsContainer');
  // const addTicketBtn = document.getElementById('addTicketBtn');
  const ticketTemplate = document.getElementById('ticketTemplate');
  let ticketCount = 0;

  // Function to add a new ticket with optional data
  function addTicket(ticketData = {}) {
    const clone = ticketTemplate.content.cloneNode(true);
    ticketCount++;
    clone.querySelector('.ticket-number').textContent = ticketCount;
    
    // Fill in ticket data if provided
    if (ticketData) {
      clone.querySelector('[name="ticketName"]').value = ticketData.name || '';
      clone.querySelector('[name="ticketPrice"]').value = ticketData.price || '';
      clone.querySelector('[name="ticketLimit"]').value = ticketData.limit || '';
      if (ticketData.id) {
        clone.querySelector('[name="ticketId"]').value = ticketData.id;
      }
    }
    
    // const removeBtn = clone.querySelector('.remove-ticket');
    // removeBtn.addEventListener('click', function() {
    //   ticketsContainer.removeChild(removeBtn.closest('.ticket-item'));
    //   updateTicketNumbers();
    // });
    
    ticketsContainer.appendChild(clone);
  }

  // Update ticket numbers when one is removed
  function updateTicketNumbers() {
    const ticketItems = ticketsContainer.querySelectorAll('.ticket-item');
    ticketCount = ticketItems.length;
    ticketItems.forEach((item, index) => {
      item.querySelector('.ticket-number').textContent = index + 1;
    });
  }

  // In edit_event.js, replace the tickets initialization code with:
  let ticketsData = [];
  try {
    const ticketsJson = ticketsContainer.dataset.tickets;
    if (ticketsJson) {
      ticketsData = JSON.parse(ticketsJson);
    }
  } catch (e) {
    console.error('Error parsing tickets data:', e);
  }

  if (ticketsData && ticketsData.length > 0) {
    ticketsData.forEach(ticket => {
      addTicket({
        id: ticket.ticket_id,
        name: ticket.ticket_name,
        price: ticket.ticket_price,
        limit: ticket.ticket_limit
      });
    });
  } else {
    // Add one empty ticket by default if no tickets exist
    addTicket();
  }

  // Add ticket button event listener
  // addTicketBtn.addEventListener('click', function() {
  //   addTicket();
  // });

  // Form submission handler
  document.getElementById('eventForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Get form elements
    const eventId = document.getElementById('eventId').value;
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
        event_id: eventId,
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
        id: item.querySelector('[name="ticketId"]').value || null,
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
      // Update event
      const updateEventResponse = await axios.put(`http://localhost:8080/api/event`, eventData);
      console.log(updateEventResponse.data)
      
      if (updateEventResponse.data.success) {
        // Update tickets
        const updateTicketsResponse = await axios.put(`http://localhost:8080/api/tickets`, {
          tickets: tickets
        });

        if (updateTicketsResponse.data.success) {
          // Show success message
          messageDiv.textContent = 'Event updated successfully!';
          messageDiv.classList.remove('hidden', 'bg-red-100', 'text-red-700');
          messageDiv.classList.add('bg-green-100', 'text-green-700');

          // Redirect after 2 seconds
          setTimeout(() => {
            window.location.href = '/organizer';
          }, 2000);
        } else {
          throw new Error('Failed to update tickets');
        }
      } else {
        throw new Error('Failed to update event');
      }
    } catch (error) {
      // Show error message
      const errorMsg = error.response?.data?.message || 'Failed to update event. Please try again.';
      messageDiv.textContent = errorMsg;
      messageDiv.classList.remove('hidden', 'bg-green-100', 'text-green-700');
      messageDiv.classList.add('bg-red-100', 'text-red-700');
    }
  });
});