const express = require('express')
const router = express.Router()
const db = require('../db')

router.get('/', (req, res) => {
  const rows = db.prepare('SELECT * FROM schedule ORDER BY day, start').all()
  res.json({ code: 0, data: rows })
})

router.get('/:day', (req, res) => {
  const day = parseInt(req.params.day)
  const rows = db.prepare('SELECT * FROM schedule WHERE day = ? ORDER BY start').all(day)
  res.json({ code: 0, data: rows })
})

router.post('/', (req, res) => {
  const { name, teacher, room, day, start, end, weeks, color } = req.body
  if (!name || !day || !start || !end) {
    return res.json({ code: 1, msg: '缺少必填字段' })
  }
  const result = db.prepare(`
    INSERT INTO schedule (name, teacher, room, day, start, end, weeks, color) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(name, teacher || '', room || '', day, start, end, weeks || '1-16', color || '#409eff')
  
  res.json({ code: 0, data: { id: result.lastInsertRowid } })
})

router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const { name, teacher, room, day, start, end, weeks, color } = req.body
  
  db.prepare(`
    UPDATE schedule SET name=?, teacher=?, room=?, day=?, start=?, end=?, weeks=?, color=?
    WHERE id=?
  `).run(name, teacher, room, day, start, end, weeks, color, id)
  
  res.json({ code: 0 })
})

router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id)
  db.prepare('DELETE FROM schedule WHERE id = ?').run(id)
  res.json({ code: 0 })
})

module.exports = router
