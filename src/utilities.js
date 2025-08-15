import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";
import { ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET } from './env.js';
import { salt } from './env.js';


export async function hashPassword(password) {
    const hashedPassword = await bcrypt.hash(password, salt);
    return hashedPassword;
}

export async function checkPassword(password, hashedPassword) {
    const match = await bcrypt.compare(password, hashedPassword);
    return match;
}


export function generateAccessToken(user) {
  return jwt.sign(
    { id: user._id },
    ACCESS_TOKEN_SECRET,
    { expiresIn: "15m" } 
  );
}

export function generateRefreshToken(user) {
  return jwt.sign(
    { id: user._id },
    REFRESH_TOKEN_SECRET,
    { expiresIn: "7d" } 
  );
}

export async function getUser(token) {
  try {
    const data = jwt.verify(token, ACCESS_TOKEN_SECRET);
    return data.id;
  } catch (err) {
    console.error("Invalid or expired token:", err.message);
    return null;
  }
}

export async function refreshToken(token) {
  try {

    const payload = jwt.verify(token, REFRESH_TOKEN_SECRET);
    const newAccessToken = jwt.sign(
      { id: payload.id },
      ACCESS_TOKEN_SECRET,
      { expiresIn: "15m" }
    );

    return { accessToken: newAccessToken };
  } catch (err) {
    console.error("Error refreshing token:", err.message);
    return null; 
  }
}
