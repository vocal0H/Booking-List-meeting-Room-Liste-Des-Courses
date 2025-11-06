export function initLogin() {
  const loginContainer = document.getElementById('login-container');
  const appContainer = document.getElementById('app-container');
  const loginForm = document.getElementById('login-form');

  // Vérifie l'état de connexion au chargement
  if (localStorage.getItem('loggedIn') === 'true') {
    loginContainer.style.display = 'none';
    appContainer.style.display = 'block';
  }

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (username === 'admin' && password === '1234') {
      localStorage.setItem('loggedIn', 'true');
      loginContainer.style.display = 'none';
      appContainer.style.display = 'block';
    } else {
      alert('❌ Invalid username or password');
    }
  });

  // Logout
  document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem('loggedIn');
    loginContainer.style.display = 'block';
    appContainer.style.display = 'none';
  });
}
