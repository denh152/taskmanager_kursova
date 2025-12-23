# GoF Design Patterns Demo - Task Manager

A complete web application demonstrating three Gang of Four (GoF) Design Patterns using a Task Manager implementation.

## 🎯 Design Patterns Implemented

### 1. **Factory Method** (Creational)
- **Location**: `patterns/factory.js`
- **Usage**: Creating tasks via `POST /api/tasks`
- **Implementation**: `TaskFactory` creates different task types (Simple, Recurring, Deadline) based on the `type` parameter

### 2. **Decorator** (Structural)
- **Location**: `patterns/decorators.js`
- **Usage**: Viewing tasks via `GET /api/tasks`
- **Implementation**: 
  - `PriorityDecorator` adds visual priority styling
  - `TagDecorator` adds tag badges
  - Decorators modify the `getDisplayHTML()` method to enhance task display

### 3. **Observer** (Behavioral)
- **Location**: `patterns/observer.js`
- **Usage**: Completing tasks via `POST /api/tasks/:id/complete`
- **Implementation**:
  - `TaskManager` acts as the Subject
  - `NotificationService` logs mock email notifications to console
  - All observers are notified when a task is completed

## 📁 Project Structure

```
gof-design-patterns-demo/
├── server.js                 # Express server & API routes
├── database.js               # SQLite database layer
├── package.json              # Dependencies
├── patterns/
│   ├── factory.js           # Factory Method pattern
│   ├── decorators.js        # Decorator pattern
│   └── observer.js          # Observer pattern
└── public/
    └── index.html           # Frontend UI
```

## 🚀 Setup & Run

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

1. **Install dependencies**:
```bash
npm install
```

2. **Start the server**:
```bash
npm start
```

3. **Open in browser**:
```
http://localhost:3000
```

## 🎮 How to Use

### Creating Tasks (Factory Pattern)
1. Enter a task title
2. Select task type (Simple/Recurring/Deadline)
3. Click "Create Task"
4. The Factory Method creates the appropriate task instance

### Viewing Tasks (Decorator Pattern)
- Tasks are automatically decorated based on their properties:
  - **Priority**: Red "⚠️ HIGH PRIORITY" badge
  - **Tags**: Blue tag badges
  - Different task types show different icons (📝, 🔄, ⏰)

### Actions on Tasks
- **Mark Important**: Applies PriorityDecorator (red styling)
- **Add Tag**: Applies TagDecorator (blue tag badges)
- **Complete**: Triggers Observer pattern

### Completing Tasks (Observer Pattern)
1. Click "✓ Complete" on any task
2. **Check the server console** to see:
   - 📧 Mock email notification
3. The task becomes completed and observers are notified

## 🔍 Pattern Demonstrations

### Factory Method in Action
```javascript
// server.js - POST /api/tasks
const task = TaskFactory.createTask(type, { title });
// Creates SimpleTask, RecurringTask, or DeadlineTask
```

### Decorator in Action
```javascript
// server.js - GET /api/tasks
let task = TaskFactory.createTask(taskData.type, taskData);

if (taskData.is_priority) {
  task = new PriorityDecorator(task); // Wraps task
}

if (taskData.tags) {
  task = new TagDecorator(task, taskData.tags); // Adds another layer
}

return task.getDisplayHTML(); // Returns decorated HTML
```

### Observer in Action
```javascript
// server.js - POST /api/tasks/:id/complete
taskManager.notifyObservers({
  taskId, title, type, completedAt
});
// NotificationService receives updates
```

## 🗄️ Database Schema

### Tasks Table
```sql
CREATE TABLE tasks (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT NOT NULL,
  completed INTEGER DEFAULT 0,
  is_priority INTEGER DEFAULT 0,
  tags TEXT,
  created_at DATETIME
)
```

### Logs Table
```sql
CREATE TABLE logs (
  id INTEGER PRIMARY KEY,
  task_id INTEGER,
  action TEXT NOT NULL,
  details TEXT,
  created_at DATETIME
)
```

## 🎨 Frontend Features

- Clean, modern UI with gradient background
- Real-time task updates
- Toast notifications
- Inline tag input
- Responsive design
- Visual feedback for all actions

## 📝 API Endpoints

| Method | Endpoint | Description | Pattern |
|--------|----------|-------------|---------|
| GET | `/api/tasks` | Get all tasks (decorated) | Decorator |
| POST | `/api/tasks` | Create new task | Factory |
| POST | `/api/tasks/:id/priority` | Mark as priority | Decorator |
| POST | `/api/tasks/:id/tag` | Add tag | Decorator |
| POST | `/api/tasks/:id/complete` | Complete task | Observer |

## 🧪 Testing the Patterns

1. **Test Factory**: Create tasks of different types and observe different icons
2. **Test Decorator**: 
   - Add tags to a task (blue badges appear)
   - Mark task as important (red priority badge appears)
3. **Test Observer**: 
   - Complete a task
   - Check server console for notifications

## 💡 Key Learnings

- **Factory Method** decouples task creation from the client code
- **Decorator** adds responsibilities dynamically without modifying base classes
- **Observer** enables loose coupling between task completion and notifications
- All patterns work together seamlessly in a real application

## 🔧 Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: SQLite (better-sqlite3)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Architecture**: REST API

## 📖 Resources

- [Design Patterns: Elements of Reusable Object-Oriented Software](https://en.wikipedia.org/wiki/Design_Patterns)
- [Refactoring Guru - Design Patterns](https://refactoring.guru/design-patterns)

---

**Note**: When you complete a task, make sure to check the **server console** to see the Observer pattern in action with real-time notifications!