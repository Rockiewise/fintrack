// navigation.js

// Auth check: redirect to auth.html if not logged in
if (!localStorage.getItem('currentUser')) {
    window.location.href = 'auth.html';
}

// Logout function to remove user and redirect to index.html
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Optionally, you can add code here to handle sidebar navigation highlighting, etc.