// Estrutura de um livro: { titulo, autor, lido }
const bookForm = document.getElementById('book-form');
const bookList = document.getElementById('book-list');

function getBooks() {
    return JSON.parse(localStorage.getItem('books')) || [];
}

function saveBooks(books) {
    localStorage.setItem('books', JSON.stringify(books));
}

function renderBooks() {
    const books = getBooks();
    bookList.innerHTML = '';
    books.forEach((book, index) => {
        const li = document.createElement('li');
        const info = document.createElement('span');
        info.className = 'book-info';
        info.textContent = `${book.titulo} - ${book.autor}`;
        li.appendChild(info);

        if (book.lido) {
            const status = document.createElement('span');
            status.className = 'status';
            status.textContent = 'Lido';
            li.appendChild(status);
        }

        const readBtn = document.createElement('button');
        readBtn.textContent = book.lido ? 'Desmarcar como lido' : 'Marcar como lido';
        readBtn.className = 'action-btn read';
        readBtn.onclick = () => {
            books[index].lido = !books[index].lido;
            saveBooks(books);
            renderBooks();
        };
        li.appendChild(readBtn);

        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remover';
        removeBtn.className = 'action-btn';
        removeBtn.onclick = () => {
            books.splice(index, 1);
            saveBooks(books);
            renderBooks();
        };
        li.appendChild(removeBtn);

        bookList.appendChild(li);
    });
}

bookForm.onsubmit = function(e) {
    e.preventDefault();
    const titulo = document.getElementById('title').value.trim();
    const autor = document.getElementById('author').value.trim();
    if (titulo && autor) {
        const books = getBooks();
        books.push({ titulo, autor, lido: false });
        saveBooks(books);
        renderBooks();
        bookForm.reset();
    }
};

// Inicializa a lista ao carregar
renderBooks();
