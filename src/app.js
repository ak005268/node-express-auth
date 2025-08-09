import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';

// Connect DB
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API is running...');
});



export default app;
