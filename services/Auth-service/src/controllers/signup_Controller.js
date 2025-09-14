import { body, validationResult } from "express-validator";
import User from "../models/User.js";
import Url from "../models/Url.js";

// Validation middleware for signup
export const validatesignup = [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
];

export async function signup(req, res) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password, name } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already registered. Please login instead.",
      });
    }

    let user;
    
    if (req.user && req.user.role === "guest") {
      user = await User.findById(req.user._id);
      user.email = email;
      user.name = name;
      user.password = password;
      user.role = "user";
      await user.save();
    } else {
      user = new User({ email, password, name, role: "user" });
      await user.save();
    }

    const history = await Url.find({ createdBy: user._id });
    return res.status(201).json({
      success: true,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
        history,
      },
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Email already registered. Please login instead.",
      });
    }
    console.error("signup error:", err);
    return res.status(500).json({ error: "Server error" });
  }
}
