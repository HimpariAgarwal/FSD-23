
const bookForm = document.getElementById('bookForm');
const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');
const categoryInput = document.getElementById('category');

const bookList = document.getElementById('bookList');
const totalBooks = document.getElementById('totalBooks');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');

let editId = null;

// GET - Load all books
async function loadBooks() {
    try {
        const response = await fetch('/books');
        const books = await response.json();

        totalBooks.textContent = books.length;
        bookList.innerHTML = '';

        if (books.length === 0) {
            bookList.innerHTML = '<p class="empty">No books available.</p>';
            return;
        }

        books.forEach(book => {
            const card = document.createElement('div');
            card.className = 'book-card';

            const heading = document.createElement('h3');
            heading.textContent = book.title;

            const author = document.createElement('p');
            author.textContent = 'Author: ' + book.author;

            const category = document.createElement('p');
            category.textContent = 'Category: ' + book.category;

            const actions = document.createElement('div');
            actions.className = 'actions';

            const editButton = document.createElement('button');
            editButton.textContent = 'Edit';
            editButton.className = 'edit-btn';
            editButton.addEventListener('click', () => editBook(book));

            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Delete';
            deleteButton.className = 'delete-btn';
            deleteButton.addEventListener('click', () => deleteBook(book.id));

            actions.append(editButton, deleteButton);
            card.append(heading, author, category, actions);
            bookList.appendChild(card);
        });

    } catch (error) {
        alert('Unable to load books');
    }
}

// POST - Add book and PUT - Update book
bookForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const book = {
        title: titleInput.value.trim(),
        author: authorInput.value.trim(),
        category: categoryInput.value.trim()
    };

    if (!book.title || !book.author || !book.category) {
        alert('Please fill all fields');
        return;
    }

    try {
        const url = editId === null ? '/books' : `/books/${editId}`;
        const method = editId === null ? 'POST' : 'PUT';

        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(book)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        alert(result.message);
        resetForm();
        loadBooks();

    } catch (error) {
        alert(error.message || 'Something went wrong');
    }
});

// Edit book
function editBook(book) {
    editId = book.id;

    titleInput.value = book.title;
    authorInput.value = book.author;
    categoryInput.value = book.category;

    formTitle.textContent = 'Update Book Details';
    submitBtn.textContent = 'Update Book';
    cancelBtn.hidden = false;

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// DELETE - Delete book
async function deleteBook(id) {
    if (!confirm('Are you sure you want to delete this book?')) {
        return;
    }

    try {
        const response = await fetch(`/books/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        alert(result.message);
        loadBooks();

    } catch (error) {
        alert(error.message || 'Unable to delete book');
    }
}

// Reset form
function resetForm() {
    bookForm.reset();
    editId = null;

    formTitle.textContent = 'Add New Book';
    submitBtn.textContent = 'Add Book';
    cancelBtn.hidden = true;
}

cancelBtn.addEventListener('click', resetForm);

// Load books when page opens
loadBooks();
