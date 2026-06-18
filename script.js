// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in on main page
    if (window.location.pathname.includes('main.html')) {
        checkLogin();
        loadUserProfile();
    }

    // Login Form Handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Signup Form Handler
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }

    // Logout Button Handler
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
});

// Handle Login
function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const errorDiv = document.getElementById('loginError');

    // Get all users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if user exists and password matches
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // Store current logged-in user
        localStorage.setItem('currentUser', JSON.stringify(user));
        errorDiv.classList.remove('show');
        
        // Redirect to main page
        setTimeout(() => {
            window.location.href = 'main.html';
        }, 500);
    } else {
        // Show error
        errorDiv.textContent = 'Invalid email or password!';
        errorDiv.classList.add('show');
    }
}

// Handle Signup
function handleSignup(e) {
    e.preventDefault();

    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;

    const errorDiv = document.getElementById('signupError');
    const successDiv = document.getElementById('signupSuccess');

    // Clear previous messages
    errorDiv.classList.remove('show');
    successDiv.classList.remove('show');

    // Validation
    if (password !== confirmPassword) {
        errorDiv.textContent = 'Passwords do not match!';
        errorDiv.classList.add('show');
        return;
    }

    if (password.length < 6) {
        errorDiv.textContent = 'Password must be at least 6 characters long!';
        errorDiv.classList.add('show');
        return;
    }

    // Get all users from localStorage
    let users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if email already exists
    if (users.some(u => u.email === email)) {
        errorDiv.textContent = 'Email already registered!';
        errorDiv.classList.add('show');
        return;
    }

    // Create new user object
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        createdAt: new Date().toLocaleDateString()
    };

    // Add user to list
    users.push(newUser);

    // Save to localStorage
    localStorage.setItem('users', JSON.stringify(users));

    // Show success message
    successDiv.textContent = 'Account created successfully! Redirecting to login...';
    successDiv.classList.add('show');

    // Clear form
    document.getElementById('signupForm').reset();

    // Redirect to login page
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 2000);
}

// Check if user is logged in
function checkLogin() {
    const currentUser = localStorage.getItem('currentUser');

    if (!currentUser) {
        // Redirect to login if not authenticated
        window.location.href = 'login.html';
    }
}

// Load User Profile
function loadUserProfile() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    if (currentUser) {
        // Display user greeting
        const userGreeting = document.getElementById('userGreeting');
        if (userGreeting) {
            userGreeting.textContent = `Welcome, ${currentUser.name}!`;
        }

        // Display profile information
        const profileName = document.getElementById('profileName');
        const profileEmail = document.getElementById('profileEmail');
        const memberSince = document.getElementById('memberSince');

        if (profileName) profileName.textContent = currentUser.name;
        if (profileEmail) profileEmail.textContent = currentUser.email;
        if (memberSince) memberSince.textContent = currentUser.createdAt;
    }
}

// Handle Logout
function handleLogout() {
    // Clear current user from localStorage
    localStorage.removeItem('currentUser');

    // Redirect to home page
    window.location.href = 'index.html';
}

// Initialize with sample user (optional - for testing)
function initializeSampleUsers() {
    const existingUsers = localStorage.getItem('users');
    if (!existingUsers) {
        const sampleUsers = [
            {
                id: 1,
                name: 'John Doe',
                email: 'john@example.com',
                password: 'password123',
                createdAt: '01/01/2024'
            }
        ];
        localStorage.setItem('users', JSON.stringify(sampleUsers));
    }
}

// Uncomment the line below to initialize with sample users on first load
// initializeSampleUsers();
