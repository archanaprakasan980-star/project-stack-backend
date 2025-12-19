const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Rent = require("../models/Rent");

/* 🔹 RENT A BOOK */
router.post("/rent", async (req, res) => {
  try {
    const { userId, bookId } = req.body;

    if (!userId || !bookId) {
      return res.status(400).json({ message: "Missing userId or bookId" });
    }

    // 🔴 Convert to ObjectId (IMPORTANT)
    const uId = new mongoose.Types.ObjectId(userId);
    const bId = new mongoose.Types.ObjectId(bookId);

    const alreadyRented = await Rent.findOne({
      userId: uId,
      bookId: bId
    });

    if (alreadyRented) {
      return res.status(400).json({ message: "Book already rented" });
    }

    const rent = new Rent({
      userId: uId,
      bookId: bId
    });

    await rent.save();

    res.status(201).json({
      message: "Book rented successfully",
      rent
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* 🔹 GET RENTED BOOKS BY USER */
router.get("/user/:userId", async (req, res) => {
  try {
    const rents = await Rent.find({
      userId: req.params.userId
    }).populate("bookId", "_id");

    res.json(rents);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/* 🔹 GET ALL RENTED BOOKS (ADMIN) */
router.get("/all", async (req, res) => {
  try {
    const rents = await Rent.find()
      .populate("userId", "name email")
      .populate("bookId", "title author image price");

    res.json(rents);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
