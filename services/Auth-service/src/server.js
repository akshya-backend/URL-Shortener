import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import config from './config/index.js';
import authRoutes from './routes/auth.js';
import rateLimiter from './middleware/rateLimiter.js';

const app = express();
app.set("trust proxy", 1); 
 
app.use(express.json());
app.use(cookieParser());
app.use(rateLimiter);


// routes
app.use('/api/auth', authRoutes);



async function start() {
  await mongoose.connect(config.mongoUri, { useNewUrlParser: true, useUnifiedTopology: true });
  app.listen(config.port, () => {
    console.log(`Auth service listening on ${config.port}`);
  });
}

start().catch(err => {
  console.error('Failed to start', err);
  process.exit(1);
});
