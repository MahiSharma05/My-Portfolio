document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.contact-form');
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

    // Form submission handling
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const submitBtn = form.querySelector('.submit-btn');
        const originalBtnText = submitBtn.textContent;

        try {
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Here you would typically send the form data to your backend
            // For now, we'll simulate a successful submission
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Show success message
            const successMessage = document.createElement('div');
            successMessage.className = 'success-message';
            successMessage.textContent = 'Message sent successfully!';
            successMessage.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: var(--secondary-color);
                color: white;
                padding: 1rem 2rem;
                border-radius: 5px;
                animation: slideIn 0.5s ease;
            `;

            document.body.appendChild(successMessage);

            // Remove success message after 3 seconds
            setTimeout(() => {
                successMessage.style.animation = 'slideOut 0.5s ease';
                setTimeout(() => successMessage.remove(), 500);
            }, 3000);

            // Reset form
            form.reset();
            formGroups.forEach(group => {
                const label = group.querySelector('label');
                label.style.top = '10px';
                label.style.fontSize = '1rem';
            });

        } catch (error) {
            console.error('Error sending message:', error);
            
            // Show error message
            const errorMessage = document.createElement('div');
            errorMessage.className = 'error-message';
            errorMessage.textContent = 'Failed to send message. Please try again.';
            errorMessage.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: #ff4444;
                color: white;
                padding: 1rem 2rem;
                border-radius: 5px;
                animation: slideIn 0.5s ease;
            `;

            document.body.appendChild(errorMessage);

            // Remove error message after 3 seconds
            setTimeout(() => {
                errorMessage.style.animation = 'slideOut 0.5s ease';
                setTimeout(() => errorMessage.remove(), 500);
            }, 3000);

        } finally {
            submitBtn.textContent = originalBtnText;
            submitBtn.disabled = false;
        }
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