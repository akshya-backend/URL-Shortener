import User from "../models/User.js";
import Url from "../models/Url.js";
import {
  setAccessCookie,
  signAccessToken,
  verifyAccessToken,
} from "../utils/tokens.js";

// ✅ Verify route
export async function verify(req, res) {
  try {
    const userId = req.user?._id; 
    if (!userId) {
      return res.status(401).json({ success: false, error: "Unauthorized" });
    }

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    const history = await Url.find({ createdBy: userId })
      .sort({ createdAt: -1 })
      .limit(20);

    return res.status(200).json({
      success: true,
      user: { ...user.toObject(), history },
    });
  } catch (err) {
    console.error("Verify error:", err);
    return res
      .status(500)
      .json({ success: false, error: "Internal server error" });
  }
}

// ✅ Refresh route
export async function refresh(req, res) {
  try {
    const { refresh_token } = req.cookies;
    if (!refresh_token) {
      return res.status(401).json({ success: false, error: "No refresh token provided" });
    }

    let decoded;
    try {
      decoded = verifyAccessToken(refresh_token); // ⚠️ should ideally be verifyRefreshToken
    } catch (err) {
      return res
        .status(403) // forbidden because token is invalid/expired
        .json({ success: false, error: "Invalid or expired refresh token" });
    }

    const user = await User.findById(decoded._id);
    if (!user) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    // Issue new access token
    const access_token = signAccessToken({
      _id: user._id,
      role: user.role,
    });
    setAccessCookie(res, access_token);
    return res.status(200).json({
      success: true,
      user: { id: user._id, email: user.email, name: user.name },
    });
  } catch (err) {
    console.error("Refresh error:", err);
    return res
      .status(500)
      .json({ success: false, error: "Internal server error" });
  }
}

// ✅ Logout route
export async function logout(req, res) {
  try {
    res.clearCookie("access_token");
    res.clearCookie("refresh_token");

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (err) {
    console.error("Logout error:", err);
    return res
      .status(500)
      .json({ success: false, error: "Internal server error" });
  }
}
