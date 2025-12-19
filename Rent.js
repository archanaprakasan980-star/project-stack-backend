const mongoose = require("mongoose");

const rentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  bookId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book",
    required: true
  },
  rentDate: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Rent", rentSchema);
