const doctors = [
  { id: 1, name: "Dr. John Smith", specialty: "Cardiology", experience: 10, contact: "john.smith@hospital.com" },
  { id: 2, name: "Dr. Emily Johnson", specialty: "Neurology", experience: 8, contact: "emily.johnson@hospital.com" },
  { id: 3, name: "Dr. Michael Brown", specialty: "Pediatrics", experience: 12, contact: "michael.brown@hospital.com" },
  { id: 4, name: "Dr. Sarah Davis", specialty: "Orthopedics", experience: 15, contact: "sarah.davis@hospital.com" }
];

// Initialize doctors in localStorage if not already present
if (!localStorage.getItem('doctors')) {
  localStorage.setItem('doctors', JSON.stringify(doctors));
}

// Theme Toggle Function
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);

  // Update the icon
  const themeIcon = document.getElementById('themeIcon');
  themeIcon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// Load Theme Preference
function loadTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  // Set the initial icon
  const themeIcon = document.getElementById('themeIcon');
  if (themeIcon) {
    themeIcon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
}

// Register function
function register() {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  if (!name || !email || !password) {
    alert('Please fill in all fields!');
    return;
  }

  let users = JSON.parse(localStorage.getItem('users')) || [];
  if (users.find(user => user.email === email)) {
    alert('Email already registered!');
    return;
  }

  const user = {
    name,
    email,
    password,
    isAdmin: email === 'admin@hospital.com' // Default admin user
  };

  users.push(user);
  localStorage.setItem('users', JSON.stringify(users));
  alert('Registration successful! Please log in.');
  window.location.href = 'login.html';
}

// Login function
function login() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const isAdmin = document.getElementById('isAdmin').checked;

  if (!email || !password) {
    alert('Please fill in all fields!');
    return;
  }

  let users = JSON.parse(localStorage.getItem('users')) || [];
  const user = users.find(user => user.email === email && user.password === password);

  if (!user) {
    alert('Invalid email or password!');
    return;
  }

  // Check if user wants to login as admin
  if (isAdmin && !user.isAdmin) {
    alert('This account is not an admin account! Please uncheck "Login as Admin" or use an admin account.');
    return;
  }

  localStorage.setItem('loggedInUser', email);
  localStorage.setItem('isAdminLoggedIn', isAdmin && user.isAdmin ? 'true' : 'false');
  alert(`Login successful! Welcome, ${user.name}${isAdmin && user.isAdmin ? ' (Admin)' : ''}!`);
  window.location.href = 'index.html';
}

// Logout function
function logout() {
  const userEmail = localStorage.getItem('loggedInUser');
  let users = JSON.parse(localStorage.getItem('users')) || [];
  const user = users.find(u => u.email === userEmail);
  const isAdmin = localStorage.getItem('isAdminLoggedIn') === 'true';

  localStorage.removeItem('loggedInUser');
  localStorage.removeItem('isAdminLoggedIn');
  alert(`Logout successful! Goodbye, ${user ? user.name : 'User'}${isAdmin ? ' (Admin)' : ''}!`);
  window.location.href = 'login.html';
}

// Show welcome message and update Navbar
function showWelcomeMessage() {
  const loggedInUser = localStorage.getItem('loggedInUser');
  const isAdmin = localStorage.getItem('isAdminLoggedIn') === 'true';
  const loginLink = document.getElementById('loginLink');
  const registerLink = document.getElementById('registerLink');
  const logoutLink = document.getElementById('logoutLink');
  const welcomeMessage = document.getElementById('welcomeMessage');
  const welcomeUserName = document.getElementById('welcomeUserName');
  const adminIndicator = document.getElementById('adminIndicator');

  if (loggedInUser) {
    let users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === loggedInUser);
    if (user) {
      // Update welcome message
      welcomeUserName.textContent = `${user.name}${isAdmin ? ' (Admin)' : ''}`;
      welcomeMessage.style.display = 'block';

      // Update Navbar
      loginLink.style.display = 'none';
      registerLink.style.display = 'none';
      logoutLink.style.display = 'inline-flex';

      // Show admin indicator in Navbar
      if (adminIndicator) {
        adminIndicator.style.display = isAdmin ? 'inline-block' : 'none';
      }
    }
  } else {
    loginLink.style.display = 'inline-flex';
    registerLink.style.display = 'inline-flex';
    logoutLink.style.display = 'none';
    welcomeMessage.style.display = 'none';
    if (adminIndicator) {
      adminIndicator.style.display = 'none';
    }
  }
}

// Initialize welcome message and theme on every page
document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  showWelcomeMessage();
});