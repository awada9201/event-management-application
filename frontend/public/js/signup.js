document.getElementById('signupForm').addEventListener('submit', async function(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');
    
    try {
        const response = await axios.post(
            'http://localhost:8080/api/attendee',
            { name, username, password },
            {
                headers: {
                    'Content-Type': 'application/json',
                },
                withCredentials: true, // Required if using cookies/auth
            }
        );
        
        console.log(response.data.message)
        if (response.status === 201) {
            window.alert(`${response.data.message}`);
            // Optional: Redirect to login page
            // window.location.href = '/login';
        }

    } catch (error) {
        console.log('Error:', error);
        window.alert(`Error`);
        // console.error('Error:', error);
    }
});