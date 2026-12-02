import mongoose from "mongoose";

const concertSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "El nombre es obligatorio"],
    trim: true,
    minlength: 3,
    maxlength: 128,
  },
  date: {
    type: Date,
    required: [true, "La fecha es obligatoria"],
  },
  city: {
    type: String,
    required: [true, "La ciudad es obligatoria"],
    trim: true,
  },
  venue: {
    type: String,
    required: [true, "El lugar es obligatorio"],
    trim: true,
  },
  price: {
    type: Number,
    min: 0,
    default: 0,
  },
  band: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "band",
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Concert = mongoose.model("concert", concertSchema);
export default Concert;
