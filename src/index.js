require('dotenv').config();

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const taskRoutes = require('./routes/tasks');
const authRoutes = require('./routes/auth');

// ให้ Express สามารถรับข้อมูล JSON ได้
app.use(express.json());
app.use(express.static('public'));
app.use('/auth', authRoutes);
app.use('/tasks', taskRoutes);
// Route แรก - ทดสอบว่า server ทำงาน
app.get('/', (req, res) => {
  res. json({ message: 'Task Manager API is running! 🪐' });
});

//เปิด server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
