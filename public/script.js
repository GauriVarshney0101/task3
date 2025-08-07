const bookList = document.getElementById("book-list");

function loadBooks() {
  fetch("/books")
    .then((res) => res.json())
    .then((data) => {
      bookList.innerHTML = "";
      data.forEach((book) => {
        const li = document.createElement("li");
        li.innerHTML = `
          <strong>${book.title}</strong> by ${book.author} 
          <button onclick="deleteBook(${book.id})">❌</button>
        `;
        bookList.appendChild(li);
      });
    });
}

function addBook() {
  const id = parseInt(document.getElementById("id").value);
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;

  fetch("/books", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, title, author }),
  })
    .then((res) => res.json())
    .then(() => {
      loadBooks();
      document.getElementById("id").value = "";
      document.getElementById("title").value = "";
      document.getElementById("author").value = "";
    });
}

function deleteBook(id) {
  fetch(`/books/${id}`, {
    method: "DELETE",
  })
    .then((res) => res.json())
    .then(() => loadBooks());
}

// Load books initially
loadBooks();
