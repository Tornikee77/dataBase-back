const express = require("express");
const Book = require("../models/Book");
const { default: mongoose } = require("mongoose");

const bookRouter = express.Router();

// !Routes
// Create book
bookRouter.post("/", async (req, res) => {
  try {
    const { title, author, isAvailable, publishedYear, genre } = req.body;

    // check for dublicate
    const existingBook = await Book.findOne({ title, author });

    if (existingBook) {
      return res.status(409).json({ error: "Book already exist" });
    }

    // Save new book

    const book = await Book.create({
      title,
      author,
      genre,
      publishedYear,
      isAvailable,
    });

    res.status(201).json(book);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Fetch all books
bookRouter.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// get one book by id
bookRouter.get("/:bookId", async (req, res) => {
  try {
    const book = await Book.findById(req.params.bookId);
    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete book
bookRouter.delete("/:bookId", async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.bookId);

    res.status(200).json({ message: "Book deleted successfully" });
  } catch (error) {}
});

// Update
bookRouter.put("/:bookId", async (req, res) => {
  try {
    const bookUpdated = await Book.findByIdAndUpdate(
      req.params.bookId,
      req.body,
      { new: true }
    );
    res.status(200).json(bookUpdated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// Borrow a book
bookRouter.post("/:bookId/borrow/:userId", async (req, res) => {
  const { bookId, userId } = req.params;
  try {
    if (
      !mongoose.isValidObjectId(bookId) ||
      !mongoose.isValidObjectId(userId)
    ) {
      return res.status(404).json({ error: "Invalid BookId or userId" });
    }
    const borrowedCount = await Book.countDocuments({ borrowedBy: userId });
    if (borrowedCount >= 3) {
      return res
        .status(409)
        .json({ error: "User has reached max borrorw limit(3 book" });
    }
    const updated = await Book.findOneAndUpdate(
      {
        _id: bookId,
        isAvailable: true,
        borrowedBynull,
      },

      { $set: { isAvailable: false, borrowedBy: userId } },
      { new: true }
    );
    if (!updated) {
      const exists = await Book.findById(bookId).lean();
      if (!exists) return res.status(404).json({ error: "book not found" });
      return res.status(409).json({ error: "Book is already borrowed" });
    }
    await updated.populate("borrowedBy", "name email");
    res.status(200).json({
      message: `book borrowerd by ${updated.borrowedBy.name}`,
      data: updated,
    });
    // Return a book
    bookRouter.post("/:bookId/return", async (req, res) => {
      try {
        const { bookId } = req.params;

        if (!mongoose.isValidObjectId(bookId)) {
          return res.status(400).json({ error: "Invalid BookId" });
        }

        const updated = await Book.findOneAndUpdate(
          {
            _id: bookId,
            isAvailable: false,
          },
          { $set: { isAvailable: true, borrowedBy: null } },
          { new: true }
        );

        res.status(200).json({ message: "Book returned", data: updated });
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    });
  } catch (error) {
    res.status(500).json({ error: "Invalid BookId or userId" });
  }
});
module.exports = bookRouter;
