function setActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('.sidebar-link');
    
    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Call this when the DOM is loaded
document.addEventListener('DOMContentLoaded', setActiveLink);

// Redirect if already logged in
if (localStorage.getItem('currentUser')) {
    window.location.href = 'dashboard.html';
}