document.addEventListener('DOMContentLoaded', function () {
    // 1. Revenue vs Expenditure Chart (Line/Bar Hybrid)
    const ctxRevenue = document.getElementById('revenueChart').getContext('2d');
    const revenueChart = new Chart(ctxRevenue, {
        type: 'line',
        data: {
            labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [
                {
                    label: 'Revenue',
                    data: [450000, 520000, 480000, 610000, 590000, 680000, 750000],
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    fill: true,
                    tension: 0.4,
                    borderWidth: 3,
                    pointRadius: 4,
                    pointBackgroundColor: '#2563eb'
                },
                {
                    label: 'Expenditure',
                    data: [320000, 380000, 310000, 420000, 400000, 450000, 490000],
                    borderColor: '#94a3b8',
                    backgroundColor: 'transparent',
                    fill: false,
                    tension: 0.4,
                    borderWidth: 2,
                    borderDash: [5, 5],
                    pointRadius: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        font: {
                            family: 'Outfit',
                            size: 12
                        }
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    padding: 12,
                    backgroundColor: 'rgba(30, 41, 59, 0.9)',
                    titleFont: { family: 'Outfit', size: 14 },
                    bodyFont: { family: 'Outfit', size: 13 }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        font: { family: 'Outfit' },
                        callback: function (value) {
                            return '$' + value / 1000 + 'k';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: { family: 'Outfit' }
                    }
                }
            }
        }
    });

    // 2. Project Distribution (Doughnut Chart)
    const ctxProject = document.getElementById('projectDistribution').getContext('2d');
    const projectChart = new Chart(ctxProject, {
        type: 'doughnut',
        data: {
            labels: ['Construction', 'Logistics', 'Planning', 'Completed'],
            datasets: [{
                data: [35, 25, 20, 20],
                backgroundColor: [
                    '#2563eb',
                    '#3b82f6',
                    '#9333ea',
                    '#10b981'
                ],
                hoverOffset: 10,
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
                legend: {
                    position: 'right', // Moved to right to save vertical space
                    labels: {
                        usePointStyle: true,
                        padding: 10, // Reduced padding
                        font: {
                            family: 'Outfit',
                            size: 11 // Slightly smaller font
                        }
                    }
                }
            },
            layout: {
                padding: 0
            }
        }
    });

    // Handle Mobile Sidebar Toggle (Interaction) & View Switching
    const menuLinks = document.querySelectorAll('.menu-link');
    const sections = document.querySelectorAll('.view-section');
    const pageTitle = document.getElementById('page-title');
    const pageDesc = document.getElementById('page-desc');
    const sidebar = document.querySelector('.sidebar');
    const sidebarOverlay = document.querySelector('.sidebar-overlay');
    const menuToggle = document.getElementById('menu-toggle');

    // Mobile Menu Toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
            sidebarOverlay.classList.toggle('active');
        });
    }

    // Close Sidebar on Overlay Click
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', () => {
            sidebar.classList.remove('open');
            sidebarOverlay.classList.remove('active');
        });
    }

    const viewDetails = {
        'view-overview': { title: 'Dashboard Overview', desc: "Welcome back, here's what's happening today." },
        'view-user-access': { title: 'User Access & Roles', desc: 'Manage system users, roles, and permissions.' },
        'view-finance': { title: 'Financial Management', desc: 'Monitor cash flow, expenses, and invoices.' },
        'view-materials': { title: 'Material Management', desc: 'Track inventory stock and material requests.' },
        'view-labour': { title: 'Labour Management', desc: 'Worker attendance, payroll, and site allocation.' },
        'view-projects': { title: 'Project Monitoring', desc: 'Track construction sites and milestones.' },
        'view-client-reports': { title: 'Client Reports', desc: 'Access and share project progress reports.' }
    };

    menuLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            // Mobile: Close sidebar on link click
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('open');
                sidebarOverlay.classList.remove('active');
            }

            // Remove active class from all links
            menuLinks.forEach(l => l.classList.remove('active'));

            // Add active class to clicked link
            this.classList.add('active');

            // Handle View Switching
            const targetId = this.getAttribute('data-target');
            if (targetId) {
                // Hide all sections
                sections.forEach(section => {
                    section.style.display = 'none';
                    section.classList.remove('active');
                });

                // Show target section
                const targetSection = document.getElementById(targetId);
                if (targetSection) {
                    targetSection.style.display = 'block';
                    setTimeout(() => targetSection.classList.add('active'), 10);

                    // Update Header
                    if (viewDetails[targetId]) {
                        pageTitle.textContent = viewDetails[targetId].title;
                        pageDesc.textContent = viewDetails[targetId].desc;
                    }

                    // Re-render Lucide icons just in case
                    lucide.createIcons();
                }
            }
        });
    });
});
