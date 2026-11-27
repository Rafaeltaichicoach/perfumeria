const express = require('express')
const cors = require('cors')
require('dotenv').config()

const { serverLog } = require('./middlewares/serverLog.middleware.js')
const { usuariosRouter, productosRouter, errors } = require('./routers/index.js')
const db = require('./database/db_connect.js')

const app = express()
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173'

app.use(cors({
  origin: [CLIENT_URL, 'http://127.0.0.1:5173'],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: [
    'Content-Type',
    'Authorization'
  ]
}))

app.use(express.json())

app.use(serverLog)

app.get('/health', async (req, res) => {
  try {
    await db('SELECT 1')
    res.status(200).json({ status: true, database: 'connected' })
  } catch (error) {
    console.error('Error al comprobar la conexión con PostgreSQL:', error.message)
    res.status(503).json({ status: false, database: 'disconnected' })
  }
})

app.use(productosRouter)
app.use(usuariosRouter)
app.use(errors)

module.exports = app
