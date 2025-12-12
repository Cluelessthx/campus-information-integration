const Database = require('better-sqlite3')
const path = require('path')

const db = new Database(path.join(__dirname, 'campus.db'))

db.exec(`
  CREATE TABLE IF NOT EXISTS schedule (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    teacher TEXT,
    room TEXT,
    day INTEGER NOT NULL,
    start INTEGER NOT NULL,
    end INTEGER NOT NULL,
    weeks TEXT DEFAULT '1-16',
    color TEXT DEFAULT '#409eff',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`)

const count = db.prepare('SELECT COUNT(*) as c FROM schedule').get()
if (count.c === 0) {
  const insert = db.prepare(`
    INSERT INTO schedule (name, teacher, room, day, start, end, color) VALUES (?, ?, ?, ?, ?, ?, ?)
  `)
  const courses = [
    ['高等数学', '张教授', 'A101', 1, 1, 2, '#409eff'],
    ['大学英语', '李老师', 'B203', 1, 3, 4, '#67c23a'],
    ['数据结构', '王教授', 'C305', 2, 1, 2, '#e6a23c'],
    ['计算机网络', '赵老师', 'D401', 3, 5, 6, '#f56c6c'],
    ['操作系统', '刘教授', 'A102', 4, 3, 4, '#909399'],
    ['软件工程', '陈老师', 'B204', 5, 1, 2, '#409eff'],
    ['线性代数', '孙教授', 'A103', 2, 3, 4, '#67c23a'],
    ['概率论', '周老师', 'C201', 3, 1, 2, '#e6a23c'],
    ['数据库原理', '吴教授', 'D302', 4, 5, 6, '#f56c6c'],
    ['编译原理', '郑老师', 'B105', 5, 3, 4, '#909399'],
  ]
  for (const c of courses) {
    insert.run(...c)
  }
}

module.exports = db
