const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  place: { type: String, required: true },
  age: { type: Number, required: true },
  email: { type: String, required: true, unique: true },
  education: { type: String },
  phone: { type: String, required: true },
  password: { type: String, required: true },

  // ✅ ADD THIS
  role: {
    type: String,
    enum: ["admin", "user"],
    default: "user"
  }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
