document.getElementById('bookButton').addEventListener('click', async function(event) {
    event.preventDefault();
    
    let ticketInputs = document.querySelectorAll('.ticket-quantity');
    let ticketQuantities = [];
    let totalTickets = 0;
    let isAboveQuantity = false;

    ticketInputs.forEach(input => {
        let quantity = parseInt(input.value);
        if (quantity > 0){
            if (quantity > parseInt(input.max)){
                isAboveQuantity = true;
                return;
            }
            ticketQuantities.push({
                ticket_id: input.dataset.ticketId,
                limit: (parseInt(input.dataset.limit) - quantity),
                quantity: quantity,
                price: parseFloat(input.dataset.price)
            });
        }else{
            quantity = 0; // Prevent from being NaN
        }
        totalTickets += quantity;
    });

    if (isAboveQuantity){
        const messageDiv = document.getElementById('bookingMessage');
        messageDiv.textContent = 'Ticket quantity is above limit';
        messageDiv.className = 'mt-4 p-4 bg-red-100 text-red-700 rounded';
        messageDiv.classList.remove('hidden');
        return;
    }

    if (totalTickets === 0){
        const messageDiv = document.getElementById('bookingMessage');
        messageDiv.textContent = 'Please select at least one ticket to book';
        messageDiv.className = 'mt-4 p-4 bg-red-100 text-red-700 rounded';
        messageDiv.classList.remove('hidden');
        return;
    }
    
    
    try {
        const messageDiv = document.getElementById('bookingMessage');
        const username = localStorage.getItem("username");
        const response = await axios.post(
            'http://localhost:8080/api/booking',
            { 
                username: username,
                tickets: ticketQuantities  
            },
            {
                headers: {
                    'Content-Type': 'application/json',
                },
                withCredentials: true, // Required if using cookies/auth
            }
        );
        
        if (response.data.success) {
            messageDiv.textContent = 'Booking successful! ' + (response.data.message || '');
            messageDiv.className = 'mt-4 p-4 bg-green-100 text-green-700 rounded';
            
            // reset the form
            ticketInputs.forEach(input => {
                input.value = '0';
            });
            
            // Redirect after 2 seconds
            setTimeout(() => {
                window.location.href = '/attendee/home'; // or your events page URL
            }, 2000); // 2000 milliseconds = 2 seconds
        }else{
            messageDiv.textContent = 'Booking failed: ' + (response.data.message || 'Please try again.');
            messageDiv.className = 'mt-4 p-4 bg-red-100 text-red-700 rounded';            
        }
        messageDiv.classList.remove('hidden');
    } catch (error) {
        console.error('Error:', error);
        const messageDiv = document.getElementById('bookingMessage');
        messageDiv.textContent = 'An error occurred during booking. Please try again.';
        if (error.response && error.response.data && error.response.data.message) {
            messageDiv.textContent += ' Error: ' + error.response.data.message;
        }
        messageDiv.className = 'mt-4 p-4 bg-red-100 text-red-700 rounded';
        messageDiv.classList.remove('hidden');
    }
});