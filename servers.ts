import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import shortUrlRouter from './routs/shortnerrouts';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/url_shortener';

app.use(express.json());
app.use(cors());

mongoose.connect(mongoUri)
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch(error => {
    console.error('MongoDB connection error:', error);
  });

app.use('/', shortUrlRouter);

app.listen(port, () => {
  console.log(`Server started at http://localhost:${port}`);
});