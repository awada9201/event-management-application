document.getElementById('userSettingsForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const formData = {
        name: document.getElementById('userName').value,
        email: document.getElementById('userEmail').value,
        phone: document.getElementById('userPhone').value,
        description: document.getElementById('userDescription').value
    };

    try {
        const username = localStorage.getItem('username');
        const response = await axios.put(`http://localhost:8080/api/organisor`, 
        {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            description: formData.description,
            username: username
        });
        
        if (response.data.success) {
            const messageElement = document.getElementById('settingsMessage');
            messageElement.textContent = 'Settings saved successfully!';
            messageElement.classList.remove('hidden');
            setTimeout(() => 
                window.location.href = "/organizer/home"
            , 2000);
        } else {
            throw new Error('Failed to save settings');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred while saving settings');
    }
});