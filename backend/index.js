const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { initDb } = require('./db');
const authRoutes = require('./routes/auth');
const petsRoutes = require('./routes/pets');

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API Huellitas funcionando');
});

app.use('/auth', authRoutes);
app.use('/pets', petsRoutes);

const PORT = process.env.PORT || 4000;
console.log("DB URL:", process.env.DATABASE_URL);
app.listen(PORT, async () => {
  await initDb();
  console.log(`Backend escuchando en http://localhost:${PORT}`);
});
