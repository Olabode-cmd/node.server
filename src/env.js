import dotenv from 'dotenv';
import path from 'path';

// Load from project root
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export const dbHook = process.env.MONGO_URI || 'mongodb://localhost:27017/';
export const salt = Number(process.env.passwordSalt) || 10;
export const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;
export const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET;


