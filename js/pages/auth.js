// Authentication page logic (Login & Registration)

document.addEventListener('DOMContentLoaded', () => {
  // --- Password visibility toggle ---
  const toggleButtons = document.querySelectorAll('.password-toggle-btn');
  toggleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.parentElement.querySelector('input');
      if (input) {
        const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
        input.setAttribute('type', type);
        
        // Update SVG icon opacity/look to indicate state
        const svg = btn.querySelector('svg');
        if (svg) {
          svg.style.fill = type === 'text' ? 'var(--secondary)' : 'var(--slate-400)';
        }
      }
    });
  });

  // --- Login Form Validation & Redirection ---
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const roleSelect = document.getElementById('login-role');
      const emailInput = document.getElementById('login-email');
      const passwordInput = document.getElementById('login-password');
      const rememberCheckbox = document.getElementById('login-remember');
      const warningMessage = document.getElementById('remember-warning');
      
      let isValid = true;
      
      // Email validation
      if (!emailInput.value || !emailInput.value.includes('@')) {
        emailInput.parentElement.classList.add('invalid');
        isValid = false;
      } else {
        emailInput.parentElement.classList.remove('invalid');
      }
      
      // Password validation
      if (!passwordInput.value || passwordInput.value.length < 8) {
        passwordInput.parentElement.parentElement.classList.add('invalid');
        isValid = false;
      } else {
        passwordInput.parentElement.parentElement.classList.remove('invalid');
      }

      // Check if "Remember Me" checkbox is selected (we can enforce or make it optional. In the original, the user screenshot shows "⚠️ Please check 'Remember Me' to proceed.")
      // Let's check: if warningMessage exists and rememberCheckbox is NOT checked, let's show the warning and block submission!
      if (warningMessage) {
        if (!rememberCheckbox.checked) {
          warningMessage.style.display = 'block';
          isValid = false;
        } else {
          warningMessage.style.display = 'none';
        }
      }
      
      if (isValid) {
        const selectedRole = roleSelect.value;
        if (selectedRole === 'admin') {
          // Redirect to admin dashboard
          window.location.href = 'admin-dashboard.html';
        } else {
          // Redirect to user dashboard
          window.location.href = 'user-dashboard.html';
        }
      }
    });

    // Clean warnings on checkbox change
    const rememberCheckbox = document.getElementById('login-remember');
    const warningMessage = document.getElementById('remember-warning');
    if (rememberCheckbox && warningMessage) {
      rememberCheckbox.addEventListener('change', () => {
        if (rememberCheckbox.checked) {
          warningMessage.style.display = 'none';
        }
      });
    }
  }

  // --- Registration Form Validation ---
  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    const nameInput = document.getElementById('reg-name');
    const emailInput = document.getElementById('reg-email');
    const mobileInput = document.getElementById('reg-mobile');
    const passwordInput = document.getElementById('reg-password');
    const confirmInput = document.getElementById('reg-confirm');
    const termsCheck = document.getElementById('reg-terms');
    const strengthBar = document.getElementById('strength-bar');

    // Restrict name input: letters and spaces only, max 16 characters
    if (nameInput) {
      nameInput.addEventListener('input', () => {
        nameInput.value = nameInput.value.replace(/[^a-zA-Z\s]/g, '');
        if (nameInput.value.length > 16) {
          nameInput.value = nameInput.value.slice(0, 16);
        }
      });
    }

    // Restrict mobile input: numbers only, max 10 digits
    if (mobileInput) {
      mobileInput.addEventListener('input', () => {
        mobileInput.value = mobileInput.value.replace(/[^0-9]/g, '');
        if (mobileInput.value.length > 10) {
          mobileInput.value = mobileInput.value.slice(0, 10);
        }
      });
    }

    // Password strength visualizer
    if (passwordInput && strengthBar) {
      passwordInput.addEventListener('input', () => {
        const val = passwordInput.value;
        let score = 0;
        
        if (val.length >= 8) score++;
        if (/[A-Z]/.test(val)) score++;
        if (/[0-9]/.test(val)) score++;
        if (/[^A-Za-z0-9]/.test(val)) score++;
        
        // Update bar width & color
        strengthBar.style.width = `${(score / 4) * 100}%`;
        if (score <= 1) {
          strengthBar.style.backgroundColor = '#EF4444'; // Red
        } else if (score <= 3) {
          strengthBar.style.backgroundColor = '#F59E0B'; // Amber
        } else {
          strengthBar.style.backgroundColor = '#10B981'; // Green
        }
      });
    }

    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValid = true;
      
      // Name validation
      if (!nameInput.value || nameInput.value.trim().length < 2) {
        nameInput.parentElement.classList.add('invalid');
        isValid = false;
      } else {
        nameInput.parentElement.classList.remove('invalid');
      }

      // Email validation (Strict email format check)
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value || !emailRegex.test(emailInput.value)) {
        emailInput.parentElement.classList.add('invalid');
        isValid = false;
      } else {
        emailInput.parentElement.classList.remove('invalid');
      }

      // Mobile validation (exactly 10 digits required)
      if (!mobileInput.value || mobileInput.value.length !== 10) {
        mobileInput.parentElement.classList.add('invalid');
        isValid = false;
      } else {
        mobileInput.parentElement.classList.remove('invalid');
      }
      
      // Password validation (Strong password only)
      const passVal = passwordInput.value;
      const hasUpper = /[A-Z]/.test(passVal);
      const hasLower = /[a-z]/.test(passVal);
      const hasNumber = /[0-9]/.test(passVal);
      const hasSpecial = /[^A-Za-z0-9]/.test(passVal);
      
      const isStrongPassword = passVal.length >= 8 && hasUpper && hasLower && hasNumber && hasSpecial;
      if (!isStrongPassword) {
        passwordInput.parentElement.parentElement.classList.add('invalid');
        isValid = false;
      } else {
        passwordInput.parentElement.parentElement.classList.remove('invalid');
      }
      
      // Confirm validation
      if (confirmInput.value !== passVal || !confirmInput.value) {
        confirmInput.parentElement.parentElement.classList.add('invalid');
        isValid = false;
      } else {
        confirmInput.parentElement.parentElement.classList.remove('invalid');
      }
      
      // Checkbox validation
      if (isValid) {
        if (termsCheck && !termsCheck.checked) {
          alert("⚠️ Please accept the Terms of Service and Privacy Policy to create your account.");
          return;
        }
        
        alert("Account created successfully! Redirecting to login portal.");
        window.location.href = 'login.html';
      }
    });
  }
});
