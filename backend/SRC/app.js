const express = require('express');
const cors = require('cors');
// const userRoutes = require('./routes/userRoutes');
// const rolRoutes = require('./routes/rolRoutes');

const app = express();

// app.use(express.json());
// app.use(cors());

// // Rutas
// app.use('/api/users', userRoutes);
// app.use('/api/roles', rolRoutes);

app.get('/', (req, res) => {
  res.send('API funcionando con MongoDB Atlas');
});

module.exports = app;