const { Pool } = require('pg')
require('dotenv').config()

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'igreja_db',
  password: '123456',
  port: 5432,
})

pool.query('SELECT NOW() as agora')
  .then(res => {
    console.log('✅ PostgreSQL + igreja_db CONECTADO!')
    console.log('Data/Hora:', res.rows[0].agora)
    pool.end()
  })
  .catch(err => console.error('❌ Erro DB:', err.message))
  .finally(() => process.exit())
