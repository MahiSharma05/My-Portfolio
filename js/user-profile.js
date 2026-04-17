document.addEventListener('DOMContentLoaded', () => {
    const personalInfoForm = document.getElementById('personalInfoForm');
    const accountSettingsForm = document.getElementById('accountSettingsForm');
    const avatarInput = document.getElementById('avatarInput');
    const profileImage = document.getElementById('profileImage');
    const formGroups = document.querySelectorAll('.form-group');

    // Add animation to form groups
    formGroups.forEach((group, index) => {
        group.style.opacity = '0';
        group.style.transform = 'translateY(20px)';
        group.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            group.style.opacity = '1';
            group.style.transform = 'translateY(0)';
        }, 100 * index);
    });

    // Handle avatar image upload
    avatarInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                profileImage.src = e.target.result;
                showNotification('Profile picture updated successfully!', 'success');
            };
            reader.readAsDataURL(file);
        }
    });

    // Handle personal information form submission
    personalInfoForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(personalInfoForm);
        const submitBtn = personalInfoForm.querySelector('.save-btn');
        const originalBtnText = submitBtn.textContent;

        try {
            submitBtn.textContent = 'Saving...';
            submitBtn.disabled = true;

            // Here you would typically send the form data to your backend
            // For now, we'll simulate a successful submission
            await new Promise(resolve => setTimeout(resolve, 1500));

            showNotification('Personal information updated successfully!', 'success');

        } catch (error) {
            console.error('Error updating personal information:', error);
            showNotification('Failed to update personal information. Please try again.', 'error');
        } finally {
            submitBtn.textContent = originalBtnText;
            submitBtn.disabled = false;
        }
    });

    // Handle account settings form submission
    accountSettingsForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const newPassword = document.getElementById('newPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (newPassword !== confirmPassword) {
            showNotification('Passwords do not match!', 'error');
            return;
        }

        const submitBtn = accountSettingsForm.querySelector('.save-btn');
        const originalBtnText = submitBtn.textContent;

        try {
            submitBtn.textContent = 'Updating...';
            submitBtn.disabled = true;

            // Here you would typically send the form data to your backend
            // For now, we'll simulate a successful submission
            await new Promise(resolve => setTimeout(resolve, 1500));

            showNotification('Password updated successfully!', 'success');
            accountSettingsForm.reset();

        } catch (error) {
            console.error('Error updating password:', error);
            showNotification('Failed to update password. Please try again.', 'error');
        } finally {
            submitBtn.textContent = originalBtnText;
            submitBtn.disabled = false;
        }
    });

    // Handle preference toggles
    const preferences = document.querySelectorAll('.preference-item input[type="checkbox"]');
    preferences.forEach(preference => {
        preference.addEventListener('change', async (e) => {
            const preferenceName = e.target.id;
            const isEnabled = e.target.checked;

            try {
                // Here you would typically send the preference update to your backend
                // For now, we'll simulate a successful update
                await new Promise(resolve => setTimeout(resolve, 500));

                showNotification(`${preferenceName} ${isEnabled ? 'enabled' : 'disabled'} successfully!`, 'success');

            } catch (error) {
                console.error('Error updating preference:', error);
                showNotification('Failed to update preference. Please try again.', 'error');
                e.target.checked = !isEnabled; // Revert the toggle
            }
        });
    });

    // Add floating label effect
    formGroups.forEach(group => {
        const input = group.querySelector('input, textarea');
        const label = group.querySelector('label');

        input.addEventListener('focus', () => {
            label.style.top = '-20px';
            label.style.fontSize = '0.8rem';
            label.style.color = 'var(--secondary-color)';
        });

        input.addEventListener('blur', () => {
            if (!input.value) {
                label.style.top = '10px';
                label.style.fontSize = '1rem';
                label.style.color = 'var(--text-color)';
            }
        });

        // Check initial value
        if (input.value) {
            label.style.top = '-20px';
            label.style.fontSize = '0.8rem';
        }
    });
});

// Notification system
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 2rem;
        border-radius: 5px;
        color: white;
        background: ${type === 'success' ? 'var(--secondary-color)' : '#ff4444'};
        animation: slideIn 0.5s ease;
        z-index: 1000;
    `;

    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Add keyframes for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style); 