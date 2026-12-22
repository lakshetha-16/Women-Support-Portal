import 'dotenv/config';
import dns from 'node:dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import auth from './routes/auth.js';
import resources from './routes/resources.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }), express.json());
app.use('/api/auth', auth);
app.use('/api/resources', resources);
// Express 5 sends errors from async routes here
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError') return res.status(400).json({ message: err.message });
  if (err.name === 'CastError') return res.status(404).json({ message: 'Resource not found' });
  console.error(err);
  res.status(err.status || 500).json({ message: 'Request failed' });
});

await mongoose.connect(process.env.MONGO_URI);
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API running on port ${port}`));
