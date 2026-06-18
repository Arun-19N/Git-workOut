# Simple Web App - Login & Signup

A simple web application built with HTML, CSS, and JavaScript that includes a home page, login, signup, and main dashboard.

## Features

- **Home Page**: Landing page with login and signup options
- **Signup Page**: Create a new account with email and password
- **Login Page**: Login with registered credentials
- **Main Dashboard**: Protected page showing user profile and stats
- **LocalStorage**: User data stored in browser's localStorage (no backend required)
- **Responsive Design**: Works on desktop and mobile devices

## File Structure

```
├── index.html      - Home page
├── login.html      - Login page
├── signup.html     - Signup page
├── main.html       - Dashboard page (protected)
├── style.css       - Styling for all pages
├── script.js       - JavaScript functionality
└── README.md       - This file
```

## How to Use

1. **Open the Application**:
   - Open `index.html` in your web browser

2. **Create an Account**:
   - Click "Sign Up" on the home page
   - Fill in your name, email, and password
   - Confirm your password
   - Click "Sign Up" to create your account

3. **Login**:
   - Click "Login" on the home page
   - Enter your email and password
   - Click "Login" to access the dashboard

4. **Dashboard**:
   - View your profile information
   - See quick statistics
   - View recent activity
   - Click "Logout" to log out

## Sample Test User (Optional)

Uncomment the last line in `script.js` to enable sample users on first load:

```javascript
initializeSampleUsers();
```

Then use:
- **Email**: john@example.com
- **Password**: password123

## Password Requirements

- Minimum 6 characters
- Must confirm password during signup

## Data Storage

All user data is stored in the browser's localStorage:
- Users are stored in `users` key
- Current logged-in user is stored in `currentUser` key

**Note**: Data will be lost if you clear browser history/cache.

## Security Note

⚠️ **This is for educational purposes only**. In a real application:
- Never store passwords in plain text
- Use password hashing (bcrypt, argon2, etc.)
- Implement server-side authentication
- Use secure session management
- Implement HTTPS
- Add CSRF protection

## Browser Compatibility

Works in all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## License

Free to use and modify for educational purposes.
