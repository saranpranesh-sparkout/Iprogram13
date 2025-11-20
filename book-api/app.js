import express from "express";
const app = express();
app.use(express.json()); 
let books = [
  { id: 1, title: "Man in wonder", author: "abc" },
  { id: 2, title: "Dry-bulk", author: "xyz" },
];
app.post("/api/books", (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({
      success: false,
      message: "Title and Author are required",
    });
  }
const newBook = {
    id: books.length + 1,
    title,
    author,
  };

  books.push(newBook);

  res.status(201).json({
    success: true,
    message: "Book added successfully",
    data: newBook,
  });
});
app.get("/api/books", (req, res) => {
  res.status(200).json({
    success: true,
    message: "All books fetched successfully",
    data: books,
  });
});
app.get("/api/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({
      success: false,
      message: "Book not found",
    });
  }
 res.status(200).json({
    success: true,
    message: "Book fetched successfully",
    data: book,
  });
});
app.put("/api/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({
      success: false,
      message: "Book not found",
    });
  }

  const { title, author } = req.body;
  if (title) book.title = title;
  if (author) book.author = author;

  res.status(200).json({
    success: true,
    message: "Book updated successfully",
    data: book,
  });
});

app.delete("/api/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Book not found",
    });
  }

  books.splice(index, 1);

  res.status(200).json({
    success: true,
    message: "Book deleted successfully",
  });
});
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
