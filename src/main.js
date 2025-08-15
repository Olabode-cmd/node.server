import express from 'express';
import userRouter from './routes/userRoutes.js';
import morgan from 'morgan';
import dbConn from './database.js';

export const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(morgan('combined'));

// Routes
app.use('/users', userRouter);
app.get('/', (req, res) => {
  res.send('The server works!');
});

// Start server after DB connection
(async () => {
  try {
    await dbConn(); // Connect to MongoDB here
    console.log('✅ Database connected');
    
    app.listen(port, () => {
      console.log(`🚀 Server listening on port ${port}`);
    });
  } catch (err) {
    console.error('❌ Failed to connect to database', err);
    process.exit(1);
  }
})();
