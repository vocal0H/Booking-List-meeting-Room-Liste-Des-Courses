document.addEventListener('DOMContentLoaded', () => {
  checkLogin();

  const loginForm = document.getElementById('login-form');
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (username === 'admin' && password === '1234') {
      localStorage.setItem('loggedIn', 'true');
      showApp();
    } else {
      alert('❌ Invalid username or password');
    }
  });

  const bookForm = document.getElementById('book-form');
  bookForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value.trim();
    const author = document.getElementById('author').value.trim();
    const isbn = document.getElementById('isbn').value.trim();

    if (title === '' || author === '' || isbn === '') {
      alert('Please fill all fields');
      return;
    }

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${title}</td>
      <td>${author}</td>
      <td>${isbn}</td>
      <td><button class="btn btn-danger btn-sm delete">X</button></td>
    `;
    document.getElementById('book-list').appendChild(row);

    // Reset fields
    bookForm.reset();

    // Save in localStorage
    addBookToStorage({ title, author, isbn });
  });

  document.getElementById('book-list').addEventListener('click', (e) => {
    if (e.target.classList.contains('delete')) {
      e.target.closest('tr').remove();
      removeBookFromStorage(
        e.target.closest('tr').children[2].textContent
      );
    }
  });
});

// 🔁 Vérifie l’état de connexion au démarrage
function checkLogin() {
  const loggedIn = localStorage.getItem('loggedIn');
  if (loggedIn === 'true') {
    showApp();
  } else {
    showLogin();
  }
}

// 👁️‍🗨️ Fonctions d’affichage
function showApp() {
  document.getElementById('login-container').style.display = 'none';
  document.getElementById('app-container').style.display = 'block';
  displayStoredBooks();
}

function showLogin() {
  document.getElementById('login-container').style.display = 'block';
  document.getElementById('app-container').style.display = 'none';
}

// 🚪 Déconnexion
function logout() {
  localStorage.removeItem('loggedIn');
  showLogin();
}

// 💾 Stockage
function getBooksFromStorage() {
  return JSON.parse(localStorage.getItem('books') || '[]');
}

function addBookToStorage(book) {
  const books = getBooksFromStorage();
  books.push(book);
  localStorage.setItem('books', JSON.stringify(books));
}

function removeBookFromStorage(isbn) {
  const books = getBooksFromStorage().filter(b => b.isbn !== isbn);
  localStorage.setItem('books', JSON.stringify(books));
}

function displayStoredBooks() {
  const list = document.getElementById('book-list');
  list.innerHTML = '';
  const books = getBooksFromStorage();
  books.forEach(book => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.isbn}</td>
      <td><button class="btn btn-danger btn-sm delete">X</button></td>
    `;
    list.appendChild(row);
  });
}
