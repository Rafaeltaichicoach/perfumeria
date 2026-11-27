require('dotenv/config')

const app = require('./src/server/app.js')
const { pool } = require('./src/server/database/db_connect.js')
const PORT = process.env.PORT || 3000

const startServer = async () => {
  try {
    await pool.query('SELECT 1')
    app.listen(PORT, () => {
      console.log(`Servidor activo en el puerto ${PORT}; PostgreSQL conectado`)
    })
  } catch (error) {
    console.error('No se pudo conectar con PostgreSQL:', error.message)
    await pool.end()
    process.exitCode = 1
  }
}

startServer()
