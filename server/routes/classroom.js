const express = require('express')
const router = express.Router()

// 模拟教室数据
const mockClassrooms = [
  { id: 1, name: 'A101', building: 'A栋', capacity: 60, hasProjector: true, hasAC: true, status: 'free' },
  { id: 2, name: 'A102', building: 'A栋', capacity: 80, hasProjector: true, hasAC: true, status: 'occupied' },
  { id: 3, name: 'B203', building: 'B栋', capacity: 45, hasProjector: true, hasAC: false, status: 'free' },
  { id: 4, name: 'C305', building: 'C栋', capacity: 100, hasProjector: true, hasAC: true, status: 'free' },
  { id: 5, name: 'D401', building: 'D栋', capacity: 30, hasProjector: false, hasAC: true, status: 'occupied' },
]

router.get('/', (req, res) => {
  const { status, minCapacity } = req.query
  let filtered = [...mockClassrooms]

  if (status) {
    filtered = filtered.filter(r => r.status === status)
  }
  if (minCapacity) {
    filtered = filtered.filter(r => r.capacity >= parseInt(minCapacity))
  }

  res.json({ code: 0, data: filtered })
})

router.get('/free', (req, res) => {
  const free = mockClassrooms.filter(r => r.status === 'free')
  res.json({ code: 0, data: free })
})

module.exports = router
