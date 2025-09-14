import jwt from 'jsonwebtoken';
import config from '../config/index.js';


export function signAccessToken(user) {
  return jwt.sign({ _id: user._id.toString(), role: user.role }, config.jwtAccessSecret, { expiresIn: "15m" });
}

export function signRefreshToken(user) {
  return jwt.sign({ _id: user._id.toString(), role: user.role }, config.jwtRefreshSecret, { expiresIn: "7d" });
}

export function verifyAccessToken(token) {
  return jwt.verify(token, config.jwtAccessSecret);
}

export function verifyRefreshToken(token) {
  const decoded = jwt.verify(token, config.jwtRefreshSecret);
  console.log(decoded);
  
  return  decoded;
}


export function setAccessCookie(res, token) {
  const cookieOptions = {
    httpOnly: true,
    secure: config.cookieSecure,
    sameSite: 'lax',

  };
  res.cookie('access_token', token, { ...cookieOptions, maxAge: 1000 * 60 * 15 });
}
export function setRefreshCookie(res, token) {
  const cookieOptions = {
    httpOnly: true,
    secure: config.cookieSecure,
    sameSite: 'lax',
  
  };
  res.cookie('refresh_token', token, { ...cookieOptions, maxAge: 1000 * 60 * 60 * 24 * 30 });
}
