import mongoose from "mongoose";

const urlSchema = new mongoose.Schema(
  {
    short: { type: String, required: true, unique: true, length: 7 },
    long: { type: String, required: true },
    custom: { type: Boolean, default: false },
    click: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now },
    expireAt: {
      type: Date,
      default: () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
    }
  },
  { timestamps: true }
);

export default mongoose.model("Url", urlSchema);
