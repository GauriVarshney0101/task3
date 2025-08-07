const express = require("express");
const path = require("path");
const app = express();

// Middleware
app.use(express.json());
app.use(express.static("public")); // Serve static files from /public

// In-memory book list
let books = [
  { id: 1, title: "The Hobbit", author: "J.R.R. Tolkien" },
  { id: 2, title: "1984", author: "George Orwell" },
];

// Routes
app.get("/books", (req, res) => {
  res.json(books);
});

app.post("/books", (req, res) => {
  const { id, title, author } = req.body;
  books.push({ id, title, author });
  res.status(201).json({ message: "Book added successfully" });
});

app.put("/books/:id", (req, res) => {
  const bookId = parseInt(req.params.id);
  const { title, author } = req.body;
  const book = books.find((b) => b.id === bookId);

  if (book) {
    book.title = title || book.title;
    book.author = author || book.author;
    res.json({ message: "Book updated successfully" });
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

app.delete("/books/:id", (req, res) => {
  const bookId = parseInt(req.params.id);
  books = books.filter((b) => b.id !== bookId);
  res.json({ message: "Book deleted successfully" });
});

// Start server
app.listen(8080, () => {
  console.log("Server running at http://localhost:8080");
});
