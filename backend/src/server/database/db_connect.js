const pg = require('pg')

const { Pool } = pg

const connectionString = process.env.DATABASE_URL
const requiredVariables = ['DB_USER', 'DB_PASSWORD', 'DB_HOST', 'DB_DATABASE']
const missingVariables = requiredVariables.filter((variable) => !process.env[variable])

if (!connectionString && missingVariables.length > 0) {
  throw new Error(
    `Configura DATABASE_URL o las variables ${requiredVariables.join(', ')} en backend/.env`
  )
}

const pool = new Pool({
  ...(connectionString
    ? { connectionString }
    : {
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 5432),
      database: process.env.DB_DATABASE
    }),
  ...(process.env.DB_SSL === 'true' ? { ssl: true } : {}),
  allowExitOnIdle: true
})

pool.on('error', (error) => {
  console.error('Error inesperado en el pool de PostgreSQL:', error.message)
})

const db = async (query, values) => {
  const { rows } = await pool.query(query, values)
  return rows
}

module.exports = db
module.exports.pool = pool
