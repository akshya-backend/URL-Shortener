import mongoose from "mongoose";
import bcrypt from "bcrypt";

const UserSchema = new mongoose.Schema({
  name: { type: String, trim: true, minlength: 3 },

  email: {
    type: String,
    unique: true,
    sparse: true,
    trim: true,
    lowercase: true,
    validate: {
      validator: function (v) {
        return !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      },
      message: "Invalid email format",
    },
  },

  password: { type: String, },

  role: {
    type: String,
    enum: ["guest", "user"],
    default: "guest",
    immutable: function () {
      return this.role === "user"; // once user, can't go back to guest
    },
  },

  urlQuota: {
    type: Number,
    default: 5,
    required: function () {
      return this.role === "guest";
    },
  },

  createdAt: { type: Date, default: Date.now },
});

// ✅ Hash password before save
UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// ✅ Compare raw password with hashed password
UserSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.password);
};

const User = mongoose.model("User", UserSchema);
export default User;
   