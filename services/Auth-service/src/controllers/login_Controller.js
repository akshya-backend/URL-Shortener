import Url from "../models/Url.js";
import User from "../models/User.js";
import {
  setAccessCookie,
  setRefreshCookie,
  signAccessToken,
  signRefreshToken,
} from "../utils/tokens.js";

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required" });
    }

    // Find user
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Verify password
    const verifiedPassword = await existingUser.comparePassword(password);
    if (!verifiedPassword) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Create tokens
    const accessToken = signAccessToken({ _id: existingUser._id, role: existingUser.role });
    const refreshToken = signRefreshToken({ _id: existingUser._id, role: existingUser.role });

    // Set cookies
    setAccessCookie(res, accessToken);
    setRefreshCookie(res, refreshToken);
    const history = await Url.find({ createdBy: existingUser._id });
    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: existingUser,
      history,
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({
      success: false,
      message: "Something went wrong, please try again later",
    });
  }
};

export default login;
