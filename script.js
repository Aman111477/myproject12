// script.js
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const loginBtn = document.querySelector('.login-btn');
  const navbarCollapse = document.getElementById('navbarNav');
  const dashboard = document.getElementById('dashboard');
  const userDisplay = document.getElementById('userDisplay');
  const logoutBtn = document.getElementById('logoutBtn');
  const counterBtn = document.getElementById('counterBtn');
  const counter = document.getElementById('counter');
  const toggleThemeBtn = document.getElementById('toggleThemeBtn');

  // Login functionality
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;

      if (username === 'admin' && password === 'pass') {
        const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
        modal.hide();

        loginBtn.classList.add('d-none');

        const userSpan = document.createElement('span');
        userSpan.className = 'navbar-text text-white me-2 animate_animated animate_fadeIn';
        userSpan.textContent = `Welcome, ${username}`;
        navbarCollapse.appendChild(userSpan);

        const navLogoutBtn = document.createElement('button');
        navLogoutBtn.className = 'btn btn-outline-warning animate_animated animate_fadeIn';
        navLogoutBtn.textContent = 'Logout';
        navbarCollapse.appendChild(navLogoutBtn);

        if (dashboard && userDisplay) {
          userDisplay.textContent = username;
          dashboard.classList.remove('d-none');
          dashboard.classList.add('animate_animated', 'animate_fadeInUp');
        }

        const logoutHandler = () => {
          userSpan.classList.add('animate_animated', 'animate_fadeOut');
          navLogoutBtn.classList.add('animate_animated', 'animate_fadeOut');
          setTimeout(() => {
            userSpan.remove();
            navLogoutBtn.remove();
            loginBtn.classList.remove('d-none');
            loginBtn.classList.add('animate_animated', 'animate_fadeIn');
            if (dashboard) {
              dashboard.classList.add('d-none');
            }
            loginForm.reset();
            if (counter) {
              counter.textContent = '0';
            }
          }, 500);
        };

        navLogoutBtn.addEventListener('click', logoutHandler);
        if (logoutBtn) {
          logoutBtn.addEventListener('click', logoutHandler);
        }
      } else {
        alert('Invalid credentials! Use username: admin, password: pass');
      }
    });
  }

  // Counter functionality
  if (counterBtn && counter) {
    let count = 0;
    counterBtn.addEventListener('click', () => {
      count++;
      counter.textContent = count;
      counter.classList.add('animate_animated', 'animate_tada');
      counter.style.color = count % 2 === 0 ? '#55ff55' : '#00f7ff';
      setTimeout(() => counter.classList.remove('animate__tada'), 500);
    });
  }

  // Theme toggle functionality
  if (toggleThemeBtn) {
    toggleThemeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      toggleThemeBtn.textContent = document.body.classList.contains('dark-mode') ? 'Light Theme' : 'Dark Theme';
      document.body.classList.add('animate_animated', 'animate_fadeIn');
      setTimeout(() => document.body.classList.remove('animate__fadeIn'), 500);
    });
  }
});