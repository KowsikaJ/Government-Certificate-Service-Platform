require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./config/db');
const requestRoutes = require('./routes/requestRoutes');

const app = express();
connectDB();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'OK', platform: 'PrajaDoot Civic Desk API', year: 2026 });
});

app.use('/api/requests', requestRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`[PrajaDoot Server] Running on port ${PORT}`));