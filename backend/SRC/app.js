const express = require('express');
const cors = require('cors');
const app = express();
const rolRoutes = require('./routes/rolRoutes');
const authRoutes = require('./routes/authRoutes');

app.use(express.json());
app.use(cors());

// // Rutas
app.use('/api/rol', rolRoutes);
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('API funcionando con MongoDB');
});

module.exports = app;