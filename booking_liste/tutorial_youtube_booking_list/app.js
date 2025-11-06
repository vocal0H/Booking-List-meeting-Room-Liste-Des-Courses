

//! Class: Represents a Book

class Book {
    constructor(title, author, isbn) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
    }
}



//! UI Class: Handle UI Tasks

class UI {
  // displayBooks method 
  // static: appelée sans créer une instance (mais peut être héritée)

  //! method displayBooks
  static displayBooks() {

    // ------------------------------------------------------------------------------------
    // const storedBooks = [                             // tableau d'objet , array object
    //   {
    //     title: 'Book One',
    //     author: 'Vocal OH',
    //     isbn: '3434434'
    //   },

    //   {
    //     title: 'Book Two',
    //     author: 'Jane Smith',
    //     isbn: '5555555'
    //   }
    // ];
    // const books = storedBooks;
   // --------------------------------------------------------------------------------------

     const books = Store.getBooks();

    // for each loop add a book
    books.forEach((book) => UI.addBookToList(book));   // take this book and put it on the list”
   } 
   
   //! method addBook
   static addBookToList(book){
    const list = document.querySelector('#book-list');
    const row = document.createElement('tr');
    row.innerHTML = `
    <td>${book.title}</td>
    <td>${book.author}</td>
    <td>${book.isbn}</td>
    <td><a href="#" class="btn btn-danger btn-sm delete">X</a></td>
    `;
    console.log(row);
    list.appendChild(row);

   }


   //! method deleteBook()
   static deleteBook(el){

    if(el.classList.contains('delete')) {
      el.parentElement.parentElement.remove();            // parents element of a is td and tr
    }
}

   //! alert method
   static showAlert(message, className) {
    const div = document.createElement('div');           // <div class="alert alert-success">Whaever the message is :) </div>
    div.className = `alert alert-${className}`;
    div.appendChild(document.createTextNode(message));

    // grab contaiver element wich is the parent
    const container = document.querySelector('.container');
    const form = document.querySelector('#book-form');
    container.insertBefore(div, form);                    // container is the parent, insert befor the form
    
    //! setTimeout method
    // vanish alert message after  3 seconds (so the alrt message doesn't appear without vanishing each time i click on add book button)
    setTimeout(() => 
      document.querySelector('.alert').remove(), 3000);
  }


   //! method resets fields()
   static ClearFields() {
      document.querySelector('#title').value = '';                // getting ridd of the input texte
            document.querySelector('#author').value = '';         // getting ridd of the input texte
                  document.querySelector('#isbn').value = '';     // getting ridd of the input texte

   }
}


  //! Store Class with 3 methods: Handles Storage. It stores strings (stringify then parse) not objects
  //! method getBooks()
class Store {
  static getBooks() {
    let books;                                    // initialmise
    if(localStorage.getItem('books') === null){   // if there is no Item of Books
    books = [];                                   // empty array
    } else {
      books = JSON.parse(localStorage.getItem('books'));       // parse = string to array of objects
    }
    return books;

  }
  //! method addBook()
  static addBook(book){
    const books = Store.getBooks()                            // get the books from local Storage

    books.push(book);

    localStorage.setItem('books', JSON.stringify(books));     // books is array of object converts to string

  }

   //! method removeBook()   isbn is used like an id, unique key
  static removeBook(isbn) {
        const books = Store.getBooks();                       // get the books

        books.forEach((book, index) => {                      // loop throught each book
          if(book.isbn === isbn) {                            // checks if the current book that is being iterated throught, if the isbn matches
            //!splice method
            books.splice(index, 1);
          }
        });

        localStorage.setItem('books', JSON.stringify(books)); // reset the locaStorage with that book removed

  }
}



  //! Event: Display Books

document.addEventListener('DOMContentLoaded', UI.displayBooks);


  //! Event: Add a Book

document.querySelector("#book-form").addEventListener('submit', (e) => {
  // prevent Default actual submit  (prevents charging then disapearing :) )
  e.preventDefault();

  // get form values
  const title = document.querySelector('#title').value;
    const author = document.querySelector('#author').value;
      const isbn = document.querySelector('#isbn').value;


  //! validate condition, is to fill all the inputs of the form
 

  if(title === '' || author === '' || isbn === '') {
    UI.showAlert("Please fill in all fields", "danger")       // danger is the bootsrap red color, success is the green color
  

  } else {

  // instatiate book
  const book = new Book(title, author, isbn);
  console.log(book)

  // add book to UI
  UI.addBookToList(book);     // method :now we can add a new book to the list, but if u reload the page thje new book disapears thas why we have to use the local storage

  // Add Book to Store
  Store.addBook(book);

  // show sucess message displayed, it apprears green
  UI.showAlert("Book Added :) ", "success");
 

  // clear fields
  UI.ClearFields();          // clear field method, we want to clear the fields of the input onces a book is added
  
}

});

  

  //! Event: Remove a book

// (deleate button) target elemnt inside the actual liste
                        
document.querySelector('#book-list').addEventListener('click', (e) => {

  // console.log(e.target)

  // remove book from UI
  UI.deleteBook(e.target);

  // remove book from store , when refreshed the page the deletaed bokk is definatly deleated from UI and local storage value = []
  Store.removeBook
  (e.target.parentElement.previousElementSibling.textContent); // gives the isbn
  
  // show success message
  UI.showAlert("Book Removed", "success");
})



