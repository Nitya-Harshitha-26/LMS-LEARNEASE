//server.js
const express = require('express');
const dotenv = require('dotenv').config();
const connectDB = require('./config/db');
const cors = require('cors');

const userRoutes = require('./routes/userRoutes');
const courseRoutes = require('./routes/courseRoutes'); // <-- You did this ✅
const progressRoutes = require('./routes/progressRoutes');
const quizRoutes = require('./routes/quizRoutes');
const uploadRoutes=require('./routes/uploadRoutes');

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use('/uploads', express.static('uploads'));
app.use('/api/users', userRoutes);
app.use('/api/courses', courseRoutes); // <-- 🔥 THIS IS MISSING
app.use('/api/progress', progressRoutes);
app.use('/api/quizzes', quizRoutes);
app.use('/api/upload', uploadRoutes);

app.post('/api/test', (req, res) => {
  console.log('BODY:', req.body);
  res.send(req.body);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

