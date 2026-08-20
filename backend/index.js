require('dotenv').config();

const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);


const app = require('./SRC/app');
const connectDB = require('./src/config/db');

const PORT = process.env.PORT || 5000;

// Conectar a la base de datos en la nube y luego iniciar el servidor
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
  });
});