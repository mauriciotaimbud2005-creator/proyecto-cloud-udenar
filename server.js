 const express = require('express');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000; 

app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

app.get('/', (req, res) => {
  res.json({ 
    mensaje: "¡API corriendo de forma nativa desde el contenedor! 🚀", 
    entorno: process.env.NODE_ENV || "desarrollo" 
  });
});

app.get('/db-test', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ 
      status: "Conexión exitosa a PostgreSQL en la nube 🐘", 
      server_time: result.rows[0].now 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error de infraestructura al conectar la DB", detalle: err.message });
  }
});

app.listen(port, () => {
  console.log(`Servidor activo localmente en http://localhost:${port}`);
});
