document.addEventListener('DOMContentLoaded', () => {
    // Initialize charts
    initVisitorChart();
    initProjectChart();

    // Sidebar toggle for mobile
    const sidebar = document.querySelector('.sidebar');
    const menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '☰';
    document.querySelector('.dashboard-header').prepend(menuToggle);

    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 1024 && 
            !sidebar.contains(e.target) && 
            !menuToggle.contains(e.target) && 
            sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
        }
    });

    // Theme toggle
    const themeToggle = document.querySelector('.theme-toggle');
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        themeToggle.innerHTML = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
    });

    // Notification system
    const notificationBtn = document.querySelector('.notification-btn');
    notificationBtn.addEventListener('click', () => {
        showNotifications();
    });

    // Logout functionality
    const logoutBtn = document.querySelector('.logout-btn');
    logoutBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to logout?')) {
            window.location.href = 'login.html';
        }
    });

    // Initialize visitor chart
    function initVisitorChart() {
        const ctx = document.getElementById('visitorChart').getContext('2d');
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Visitors',
                    data: [650, 590, 800, 810, 960, 1000],
                    borderColor: '#4a90e2',
                    backgroundColor: 'rgba(74, 144, 226, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#fff'
                        }
                    },
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#fff'
                        }
                    }
                }
            }
        });
    }

    // Initialize project chart
    function initProjectChart() {
        const ctx = document.getElementById('projectChart').getContext('2d');
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Web Development', 'Mobile Apps', 'UI/UX Design', '3D Projects'],
                datasets: [{
                    data: [30, 25, 25, 20],
                    backgroundColor: [
                        '#4a90e2',
                        '#2ed573',
                        '#ffa502',
                        '#ff4757'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#fff',
                            padding: 20
                        }
                    }
                }
            }
        });
    }

    // Show notifications
    function showNotifications() {
        const notifications = [
            {
                title: 'New Message',
                message: 'You have a new message from John Doe',
                time: '2 minutes ago'
            },
            {
                title: 'Project Update',
                message: 'Project "3D Portfolio" has been updated',
                time: '1 hour ago'
            },
            {
                title: 'System Alert',
                message: 'System maintenance scheduled for tomorrow',
                time: '3 hours ago'
            }
        ];

        const notificationPanel = document.createElement('div');
        notificationPanel.className = 'notification-panel';
        notificationPanel.innerHTML = `
            <div class="notification-header">
                <h3>Notifications</h3>
                <button class="close-notifications">×</button>
            </div>
            <div class="notification-list">
                ${notifications.map(notification => `
                    <div class="notification-item">
                        <div class="notification-content">
                            <h4>${notification.title}</h4>
                            <p>${notification.message}</p>
                            <span class="notification-time">${notification.time}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        // Add styles
        const style = document.createElement('style');
        style.textContent = `
            .notification-panel {
                position: fixed;
                top: 80px;
                right: 20px;
                width: 300px;
                background: rgba(255, 255, 255, 0.1);
                backdrop-filter: blur(10px);
                border-radius: 10px;
                z-index: 1000;
                animation: slideIn 0.3s ease-out;
            }

            .notification-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1rem;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            }

            .notification-header h3 {
                margin: 0;
                color: var(--text-color);
            }

            .close-notifications {
                background: none;
                border: none;
                color: var(--text-color);
                font-size: 1.5rem;
                cursor: pointer;
                padding: 0;
            }

            .notification-list {
                max-height: 400px;
                overflow-y: auto;
            }

            .notification-item {
                padding: 1rem;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                transition: background 0.3s ease;
            }

            .notification-item:hover {
                background: rgba(255, 255, 255, 0.05);
            }

            .notification-item h4 {
                margin: 0 0 0.5rem 0;
                color: var(--text-color);
            }

            .notification-item p {
                margin: 0;
                color: var(--text-color);
                opacity: 0.8;
                font-size: 0.9rem;
            }

            .notification-time {
                display: block;
                margin-top: 0.5rem;
                font-size: 0.8rem;
                color: var(--text-color);
                opacity: 0.6;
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

        document.body.appendChild(notificationPanel);

        // Close notifications
        const closeBtn = notificationPanel.querySelector('.close-notifications');
        closeBtn.addEventListener('click', () => {
            notificationPanel.style.animation = 'slideOut 0.3s ease-out forwards';
            setTimeout(() => {
                notificationPanel.remove();
                style.remove();
            }, 300);
        });

        // Close notifications when clicking outside
        document.addEventListener('click', (e) => {
            if (!notificationPanel.contains(e.target) && 
                !notificationBtn.contains(e.target) && 
                notificationPanel.parentElement) {
                notificationPanel.style.animation = 'slideOut 0.3s ease-out forwards';
                setTimeout(() => {
                    notificationPanel.remove();
                    style.remove();
                }, 300);
            }
        });
    }

    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const notificationPanel = document.querySelector('.notification-panel');
            if (notificationPanel) {
                notificationPanel.style.animation = 'slideOut 0.3s ease-out forwards';
                setTimeout(() => {
                    notificationPanel.remove();
                }, 300);
            }
        }
    });
}); 