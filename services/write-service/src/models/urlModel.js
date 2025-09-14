import mongoose from "mongoose";

const UrlSchema = new mongoose.Schema({
  originalUrl: {
    type: String,
    required: true,
    trim: true,
    validate: {
      validator: function(v) {
        try { new URL(v); return true; }
        catch { return false; }
      },
      message: "Invalid URL"
    }
  },
  shortId: { type: String, unique: true, index: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  clicks: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

// Index for analytics queries
UrlSchema.index({ createdBy: 1, createdAt: -1 });

const Url= mongoose.model("Url", UrlSchema);
export default  Url
