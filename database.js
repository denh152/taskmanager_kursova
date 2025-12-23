const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'tasks.db'));

// Initialize database tables
function initDatabase() {
  // Tasks table - changed 'tags' to 'tag' (singular, TEXT not JSON)
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      type TEXT NOT NULL,
      completed INTEGER DEFAULT 0,
      is_priority INTEGER DEFAULT 0,
      tag TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  
  // Logs table for Observer pattern
  db.exec(`
    CREATE TABLE IF NOT EXISTS logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      task_id INTEGER,
      action TEXT NOT NULL,
      details TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  
  console.log('Database initialized');
}

// Get all tasks
function getTasks() {
  const stmt = db.prepare('SELECT * FROM tasks ORDER BY created_at DESC');
  return stmt.all();
}

// Get task by ID
function getTaskById(id) {
  const stmt = db.prepare('SELECT * FROM tasks WHERE id = ?');
  const task = stmt.get(id);
  
  return task;
}

// Insert new task
function insertTask(task) {
  const stmt = db.prepare(`
    INSERT INTO tasks (title, type, completed, is_priority, tag)
    VALUES (?, ?, ?, ?, ?)
  `);
  
  const result = stmt.run(
    task.title,
    task.type,
    task.completed,
    task.is_priority,
    task.tag
  );
  
  return result.lastInsertRowid;
}

// Update task priority
function updateTaskPriority(id, isPriority) {
  const stmt = db.prepare('UPDATE tasks SET is_priority = ? WHERE id = ?');
  stmt.run(isPriority, id);
}

// Add/Replace tag to task (ONE TAG ONLY)
function addTaskTag(id, tag) {
  const stmt = db.prepare('UPDATE tasks SET tag = ? WHERE id = ?');
  stmt.run(tag, id);
}

// Complete task
function completeTask(id) {
  const stmt = db.prepare('UPDATE tasks SET completed = 1 WHERE id = ?');
  stmt.run(id);
}

// Insert log entry
function insertLog(taskId, action, details) {
  const stmt = db.prepare(`
    INSERT INTO logs (task_id, action, details)
    VALUES (?, ?, ?)
  `);
  
  stmt.run(taskId, action, details);
}

// Get logs
function getLogs() {
  const stmt = db.prepare('SELECT * FROM logs ORDER BY created_at DESC LIMIT 50');
  return stmt.all();
}

module.exports = {
  initDatabase,
  getTasks,
  getTaskById,
  insertTask,
  updateTaskPriority,
  addTaskTag,
  completeTask,
  insertLog,
  getLogs
};