// Auth & Student Portal State Management Simulator

document.addEventListener('DOMContentLoaded', () => {
  // 1. Manage Navbar Session State on Page Load
  updateNavbarSession();

  // 2. Handle Login Form Validation & Simulation
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = document.getElementById('login-email').value.trim();
      const pass = document.getElementById('login-password').value;
      const errorMsg = document.getElementById('auth-error');

      if (errorMsg) errorMsg.style.display = 'none';

      if (!validateEmail(email)) {
        showError('Please enter a valid school email address.');
        return;
      }
      if (pass.length < 6) {
        showError('Password must be at least 6 characters.');
        return;
      }

      // Simulate Authentication Success
      const simulatedName = email.split('@')[0];
      const displayName = simulatedName.charAt(0).toUpperCase() + simulatedName.slice(1);
      
      localStorage.setItem('school_user', displayName);
      alert(`Welcome back, ${displayName}! Redirecting to student portal...`);
      window.location.href = 'index.html';
    });
  }

  // 3. Handle Registration / Enrollment Form Validation & Simulation
  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('reg-name').value.trim();
      const email = document.getElementById('reg-email').value.trim();
      const grade = document.getElementById('reg-grade').value;
      const pass = document.getElementById('reg-password').value;
      const passConfirm = document.getElementById('reg-password-confirm').value;
      const terms = document.getElementById('reg-terms').checked;
      const errorMsg = document.getElementById('auth-error');

      if (errorMsg) errorMsg.style.display = 'none';

      if (name.length < 2) {
        showError('Please enter your full name.');
        return;
      }
      if (!validateEmail(email)) {
        showError('Please enter a valid school or personal email.');
        return;
      }
      if (!grade) {
        showError('Please select a grade/level.');
        return;
      }
      if (pass.length < 8) {
        showError('Password must be at least 8 characters and include a number.');
        return;
      }
      if (pass !== passConfirm) {
        showError('Passwords do not match.');
        return;
      }
      if (!terms) {
        showError('You must agree to the academic terms & student guidelines.');
        return;
      }

      // Simulate Account Creation
      localStorage.setItem('school_user', name);
      alert(`Account successfully created for ${name}! Welcome to Stackly Academy.`);
      window.location.href = 'index.html';
    });
  }
});

// Helper: Email Validation
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Helper: Show Error Alert
function showError(message) {
  const errorMsg = document.getElementById('auth-error');
  if (errorMsg) {
    errorMsg.textContent = message;
    errorMsg.style.display = 'block';
  } else {
    alert(message);
  }
}

// Helper: Update Navbar based on simulated session state
function updateNavbarSession() {
  const user = localStorage.getItem('school_user');
  const desktopActions = document.querySelector('.nav-actions');
  const mobileActions = document.querySelector('.nav-mobile-actions');
  
  const loggedInHtmlDesktop = `
    <span style="font-family: var(--font-heading); font-size: 0.85rem; font-weight: 700; color: var(--primary); margin-right: 0.5rem;" id="nav-user-greet">HI, ${user ? user.toUpperCase() : 'STUDENT'}</span>
    <button class="btn btn-outline btn-sm btn-shimmer" onclick="logoutSession()">Logout</button>
  `;

  const loggedInHtmlMobile = `
    <span style="font-family: var(--font-heading); font-size: 1rem; font-weight: 700; color: var(--white); text-align: center; margin-bottom: 0.5rem;">HI, ${user ? user.toUpperCase() : 'STUDENT'}</span>
    <button class="btn btn-outline btn-sm btn-shimmer" onclick="logoutSession()" style="color: var(--white); border-color: var(--white);">Logout</button>
  `;

  if (user) {
    if (desktopActions) {
      desktopActions.innerHTML = loggedInHtmlDesktop;
      // Adjust text colors if navbar is scrolled
      const header = document.querySelector('header');
      if (header && header.classList.contains('scrolled')) {
        const greet = document.getElementById('nav-user-greet');
        if (greet) greet.style.color = 'var(--white)';
      }
      
      // Let's add a scroll listener specifically to update user greeting color on scroll
      window.addEventListener('scroll', () => {
        const greet = document.getElementById('nav-user-greet');
        if (greet) {
          if (header && header.classList.contains('scrolled')) {
            greet.style.color = 'var(--white)';
          } else {
            greet.style.color = 'var(--primary)';
          }
        }
      });
    }
    if (mobileActions) {
      mobileActions.innerHTML = loggedInHtmlMobile;
      mobileActions.style.display = 'flex';
    }
  }
}

// Helper: Log out
window.logoutSession = function() {
  localStorage.removeItem('school_user');
  alert('You have logged out of the portal.');
  window.location.reload();
};
