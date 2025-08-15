import mongoose from 'mongoose';
import { dbHook } from './env.js';

//dbConn().catch(err => console.log(err));

export default async function dbConn() {
  const database = await mongoose.connect(dbHook);
  console.log('Database connected:', database.connection.name);

}