const express = require('express')
const cors = require('cors')
const { Pool } = require('pg')
require('dotenv').config()

const app = express()
const PORT = 3001

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
})

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

app.get('/api/membros', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM membros ORDER BY created_at DESC')
    res.json(result.rows)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.post('/api/membros', async (req, res) => {
  try {
    const { nome, cargo, telefone, email } = req.body
    const result = await pool.query(
      'INSERT INTO membros (nome, cargo, telefone, email) VALUES ($1, $2, $3, $4) RETURNING *',
      [nome, cargo, telefone, email]
    )
    res.status(201).json(result.rows[0])
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.put('/api/membros/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const { nome, cargo, telefone, email } = req.body
    const result = await pool.query(
      'UPDATE membros SET nome=$1, cargo=$2, telefone=$3, email=$4 WHERE id=$5 RETURNING *',
      [nome, cargo, telefone, email, id]
    )
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Membro não encontrado' })
    }
    res.json(result.rows[0])
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.delete('/api/membros/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const result = await pool.query('DELETE FROM membros WHERE id=$1 RETURNING *', [id])
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Membro não encontrado' })
    }
    res.status(204).send()
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.listen(PORT, () => {
  console.log(`🚀 Backend PostgreSQL: http://localhost:${PORT}/api/membros`)
})
