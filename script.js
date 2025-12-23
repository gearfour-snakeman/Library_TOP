const myLibrary = [];

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.author = author;
    this.title = title;
    this.pages = pages;
    this.read = read;
}

Book.prototype.toggleRead = function() {
    this.read = !this.read;
}
function toggleStatus(bookId) {
    const book = myLibrary.find(book => book.id === bookId);
    book.toggleRead();
    updateDisplay(myLibrary);
}
function removeBook(bookId) {
    const bookIndex = myLibrary.findIndex(book => book.id === bookId);
    myLibrary.splice(bookIndex, 1);
    updateDisplay(myLibrary);
}
function addBook(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book);
}
function updateDisplay(library) {
    main.replaceChildren();
    library.forEach(book => {
        const bookDiv = document.createElement("div");
        bookDiv.dataset.id = book.id;
        const title = document.createElement("h3");
        const author = document.createElement("p");
        const pages = document.createElement("p");
        const readStatus = document.createElement("p");
        readStatus.className = "read-status";
        const readButton = document.createElement("button");
        readButton.className = "toggle-read";
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-book";
        bookDiv.className = "card";
        title.textContent = book.title;
        author.textContent = "Author: " + book.author;
        pages.textContent = "Pages: " + book.pages;
        readStatus.textContent = "Status: " +  (book.read ? "Read" : "Not Read");
        readButton.textContent = "Toggle Read";
        deleteButton.textContent = "Remove from List";
        bookDiv.append(title, author, pages, readStatus, readButton, deleteButton);
        main.appendChild(bookDiv);
    });
}

addBook("Mastery", "Robert Greene", 295, false);
addBook("Influence", "Cialdini", 213, true);
addBook("Alchemist", "Paulo Coelho", 295, false);
addBook("Getting Things Done", "David Allen", 213, true);
addBook("The Art of Seduction", "Robert Greene", 295, false);
addBook("Persuasion", "Cialdini", 213, true);

const main = document.querySelector("#main");
updateDisplay(myLibrary);

main.addEventListener('click', function(e) {
    const parent = e.target.parentElement;
    if (e.target.className == "toggle-read") {
        const bookId = parent.dataset.id;
        toggleStatus(bookId);
    }
    if (e.target.className == "delete-book") {
        const bookId = parent.dataset.id;
        removeBook(bookId);
    }
})

const dialog = document.querySelector("dialog");
const showButton = document.getElementById("formbutton");
const form = document.getElementById('myform');
const closeButton = document.getElementById("resetbutton");
const submitButton = document.getElementById("submitbutton");

// "Show the dialog" button opens the dialog modally
showButton.addEventListener("click", () => {
  dialog.showModal();
});

// "Close" button closes the dialog
submitButton.addEventListener("click", (e) => {
    e.preventDefault(); // stops page reload

    const titleInput = document.getElementById("title").value;
    const authorInput = document.getElementById("author").value
    const pagesInput = document.getElementById("pages").value;
    const readInput = document.getElementById("read").checked;

    addBook(titleInput, authorInput, pagesInput, readInput);
    updateDisplay(myLibrary);

    form.reset(); // clears form    
    dialog.close();
});