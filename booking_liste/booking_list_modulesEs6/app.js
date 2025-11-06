// app.js (module) — corrected to avoid duplicating rows on reload
export function initBookApp() {
  const bookForm = document.getElementById('book-form');
  const bookList = document.getElementById('book-list');

  // Affiche les livres existants au chargement (render only)
  displayStoredBooks();

  // Ajouter un livre via le formulaire
  bookForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value.trim();
    const author = document.getElementById('author').value.trim();
    const isbn = document.getElementById('isbn').value.trim();

    if (!title || !author || !isbn) {
      alert(' ❌ Please fill all fields');
      return;
    }

    const book = { title, author, isbn };
    addBookFromForm(book); // stores + renders
    bookForm.reset();
  });

  // Supprimer un livre
  bookList.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete')) {
      const row = e.target.closest('tr');
      const isbn = row.children[2].textContent;
      row.remove();
      removeBookFromStorage(isbn);
    }
  });
}

/* ---------- storage helpers ---------- */

function getBooksFromStorage() {
  return JSON.parse(localStorage.getItem('books') || '[]');
}

function saveBooksToStorage(books) {
  localStorage.setItem('books', JSON.stringify(books));
}

function addBookToStorage(book) {
  const books = getBooksFromStorage();
  books.push(book);
  saveBooksToStorage(books);
}

function removeBookFromStorage(isbn) {
  const books = getBooksFromStorage().filter(b => b.isbn !== isbn);
  saveBooksToStorage(books);
}

/* ---------- rendering helpers ---------- */

// Render a single <tr> for a book (does NOT touch storage)
function renderBookRow(book) {
  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${escapeHtml(book.title)}</td>
    <td>${escapeHtml(book.author)}</td>
    <td>${escapeHtml(book.isbn)}</td>
    <td><button class="btn btn-danger btn-sm delete">X</button></td>
  `;
  document.getElementById('book-list').appendChild(row);
}

// Called when user submits the form: store the book then render it
function addBookFromForm(book) {
  addBookToStorage(book);
  renderBookRow(book);
}

// Display all stored books (render only)
function displayStoredBooks() {
  const list = document.getElementById('book-list');
  list.innerHTML = ''; // clear previous rows
  const books = getBooksFromStorage();
  books.forEach(book => renderBookRow(book));
}

/* ---------- small util ---------- */

// simple HTML-escape to avoid accidental markup injection
function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
