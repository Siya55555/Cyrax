import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

app.get('/api/status', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() })
})

app.post('/api/login', (req, res) => {
  const { adminId, password } = req.body || {}
  if (adminId && password) {
    return res.json({ ok: true, next: '/mfa' })
  }
  return res.status(400).json({ ok: false, message: 'Missing credentials' })
})

app.post('/api/mfa/verify', (req, res) => {
  const { otp } = req.body || {}
  // Simulate verification delay
  setTimeout(() => {
    if (otp) {
      return res.json({ ok: true, next: '/token-generation' })
    }
    return res.status(400).json({ ok: false, message: 'Missing otp' })
  }, 500)
})

app.get('/api/token', (req, res) => {
  res.json({ token: 'SIMULATED_TOKEN_ABC123', encryption: 'AES-256', expiresIn: 21600 })
})

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`)
})
