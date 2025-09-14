 import jwt from 'jsonwebtoken';
import { JWT_REFRESH_SECRET } from '../config.js';

 const Auth=(req,res,next)=>{
  try {
     const token = req.cookies?.refresh_token;
      if (!token) {
        return res.status(401).json({ success: false, error: "No access token provided" });
      }
      let decoded= jwt.verify(token, JWT_REFRESH_SECRET);
      
      if (!decoded) {
         return res.status(403).json({ success: false, error: "Invalid or expired access token" });

      }
      req.user = decoded;
      return next();
      
  } catch (error) {
     return res.status(500).json({ success: false, error: "Internal server error" });
  }
 }
 export default Auth;