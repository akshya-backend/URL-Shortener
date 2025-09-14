import { setAccessCookie, setRefreshCookie, signAccessToken, signRefreshToken, verifyAccessToken, verifyRefreshToken } from '../utils/tokens.js';
import User from '../models/User.js';
import login from '../controllers/login_Controller.js';

export default async function authMiddleware(req, res, next) {
  const token = req.cookies?.refresh_token 
  if (!token) {
    // create guest user
    const newUser = await User.create({
      role: 'guest',
     });
      const access_token = signAccessToken(newUser);
      const refresh_token = signRefreshToken(newUser);
      setRefreshCookie(res, refresh_token); 
      setAccessCookie(res, access_token);
      req.user = newUser;
    return next();
  }
  try {
    const payload = verifyAccessToken(token);
    req.user = payload;
    return next();
  } catch (err) {
    req.user = null;
    return next();
  }
  
}

 export  function auth(req,res,next) {
   try {
    
     const token = req.cookies?.refresh_token;
      if (!token) {
        return res.json({ success: false, error: "No refresh token provided" });
      }
      let decoded= verifyRefreshToken(token);
      console.log("decode token",decoded);
      
      if(!decoded){
        return res.json({ success: false, error: "Invalid or expired refresh token" });
      }
      req.user = decoded;
      return next();
    } catch (error) {
      return res.status(500).json({ success: false, error: "Internal server error" });
   }
 }


