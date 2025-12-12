const express = require('express')
const cors = require('cors')
const path = require('path')

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

// 路由
app.use('/api/schedule', require('./routes/schedule'))
app.use('/api/weather', require('./routes/weather'))
app.use('/api/classroom', require('./routes/classroom'))

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() })
})

app.listen(PORT, () => {
  console.log(`[SERVER] 服务启动: http://localhost:${PORT}`)
})
