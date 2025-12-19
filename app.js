// 🔹 Load environment variables first
require('dotenv').config(); 

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 2000;

// 🔹 Test if .env is loaded correctly
console.log('MONGODB_URI:', process.env.MONGODB_URI);

// 🔹 Middleware
app.use(cors());
app.use(express.json());

// 🔹 MongoDB connection
mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// 🔹 API routes
app.use('/api', authRoutes);

// 🔹 Serve frontend
app.use('/login', express.static(path.join(__dirname, 'frontend/login')));
app.use('/signup', express.static(path.join(__dirname, 'frontend/signup')));

// 🔹 Default route
app.get('/', (req, res) => {
  res.redirect('/login/');
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
