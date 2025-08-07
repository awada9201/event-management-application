document.getElementById('loginForm').addEventListener('submit', async function(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    try {
        const response = await axios.post(
            'http://localhost:8080/api/authentication',
            { username, password },
            {
                headers: {
                    'Content-Type': 'application/json',
                },
                withCredentials: true, // Required if using cookies/auth
            }
        );
        
        if (response.data.success) {
            if (response.data.message.role === 'Attendee'){
                window.location.href = '/attendee/home';
                localStorage.setItem('username', username);
                localStorage.setItem('userRole', response.data.message.role);
            } else if (response.data.message.role === 'Organisor') {
                window.location.href = '/organizer/home';
                localStorage.setItem('username', username);
                localStorage.setItem('userRole', response.data.message.role);
            } else {
                window.alert("Incorrect username or password");
            }
        }else{
            window.alert("Incorrect username or password");
        }

    } catch (error) {
        console.log('Error:', error);
        window.alert(`Error`);
        // console.error('Error:', error);
    }
});