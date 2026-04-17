document.addEventListener('DOMContentLoaded', () => {
    // Check authentication
    if (!localStorage.getItem('adminLoggedIn') && !sessionStorage.getItem('adminLoggedIn')) {
        window.location.href = 'login.html';
        return;
    }

    // Initialize dashboard
    initDashboard();
});

function initDashboard() {
    // Navigation
    const navLinks = document.querySelectorAll('.nav-menu a');
    const sections = document.querySelectorAll('.dashboard-section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            
            // Update active state
            navLinks.forEach(l => l.parentElement.classList.remove('active'));
            link.parentElement.classList.add('active');

            // Show target section
            sections.forEach(section => {
                section.style.display = section.id === targetId ? 'block' : 'none';
            });
        });
    });

    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('adminLoggedIn');
        sessionStorage.removeItem('adminLoggedIn');
        window.location.href = 'login.html';
    });

    // Settings form
    const settingsForm = document.getElementById('settingsForm');
    settingsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const siteTitle = document.getElementById('siteTitle').value;
        const siteDescription = document.getElementById('siteDescription').value;

        // Save settings (in a real app, this would be an API call)
        localStorage.setItem('siteTitle', siteTitle);
        localStorage.setItem('siteDescription', siteDescription);

        showNotification('Settings saved successfully!', 'success');
    });

    // Load sample projects
    loadProjects();

    // Load sample messages
    loadMessages();
}

function loadProjects() {
    const projectsGrid = document.querySelector('.projects-grid');
    const sampleProjects = [
        {
            title: 'E-commerce Website',
            description: 'A modern e-commerce platform built with React',
            status: 'Completed'
        },
        {
            title: 'Portfolio Website',
            description: 'Personal portfolio with 3D effects',
            status: 'In Progress'
        },
        {
            title: 'Task Manager',
            description: 'A full-stack task management application',
            status: 'Planning'
        }
    ];

    projectsGrid.innerHTML = sampleProjects.map(project => `
        <div class="project-card">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <span class="status ${project.status.toLowerCase().replace(' ', '-')}">${project.status}</span>
        </div>
    `).join('');
}

function loadMessages() {
    const messagesList = document.querySelector('.messages-list');
    const sampleMessages = [
        {
            name: 'Rahul Verma',
            email: 'Rahul12@gmail.com',
            message: 'Interested in your web development services',
            date: '2024-03-15'
        },
        {
            name: 'Rajesh Kumar',
            email: 'Rajesh24@gmail.com',
            message: 'Great portfolio! Would love to discuss a project',
            date: '2024-03-14'
        }
    ];

    messagesList.innerHTML = sampleMessages.map(message => `
        <div class="message-item">
            <div class="message-header">
                <h4>${message.name}</h4>
                <span class="message-date">${message.date}</span>
            </div>
            <p class="message-email">${message.email}</p>
            <p class="message-content">${message.message}</p>
        </div>
    `).join('');
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✓' : '✕'}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;

    document.body.appendChild(notification);

    // Add styles for notification
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            border-radius: 5px;
            background: ${type === 'success' ? 'rgba(46, 213, 115, 0.9)' : 'rgba(255, 71, 87, 0.9)'};
            color: white;
            font-size: 0.9rem;
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
        }

        .notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .notification-icon {
            font-size: 1.2rem;
        }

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

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out forwards';
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 300);
    }, 3000);
} 