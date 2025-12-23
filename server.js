const express = require('express');
const path = require('path');
const { initDatabase, getTasks, getTaskById, insertTask, updateTaskPriority, addTaskTag, completeTask } = require('./database');
const { TaskFactory } = require('./patterns/factory');
const { PriorityDecorator, TagDecorator } = require('./patterns/decorators');
const { TaskManager, NotificationService } = require('./patterns/observer');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Initialize database
initDatabase();

// Initialize Observer pattern components
const taskManager = new TaskManager();
const notificationService = new NotificationService();

taskManager.attach(notificationService);

// API Routes

// GET /api/tasks - Retrieve all tasks with Decorator pattern applied
app.get('/api/tasks', (req, res) => {
  try {
    const tasks = getTasks();
    
    // Apply Decorator pattern to each task
    const decoratedTasks = tasks.map(taskData => {
      // Debug logging
      console.log('Task:', taskData.id, 'Tag:', taskData.tag, 'Type:', typeof taskData.tag);
      
      // Create base task object from factory
      let task = TaskFactory.createTask(taskData.type, taskData);
      
      // Apply decorators based on flags
      if (taskData.is_priority) {
        task = new PriorityDecorator(task);
      }
      
      // Apply tag decorator if tag exists and is not empty
      if (taskData.tag && taskData.tag.trim() !== '') {
        console.log('Applying TagDecorator with tag:', taskData.tag);
        task = new TagDecorator(task, taskData.tag);
      }
      
      const result = {
        id: taskData.id,
        title: taskData.title,
        type: taskData.type,
        completed: taskData.completed,
        is_priority: taskData.is_priority,
        tag: taskData.tag,
        decoratedHtml: task.getDisplayHTML()
      };
      
      console.log('Decorated HTML:', result.decoratedHtml);
      
      return result;
    });
    
    res.json(decoratedTasks);
  } catch (error) {
    console.error('Error in GET /api/tasks:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST /api/tasks - Create new task using Factory pattern
app.post('/api/tasks', (req, res) => {
  try {
    const { title, type } = req.body;
    
    if (!title || !type) {
      return res.status(400).json({ error: 'Title and type are required' });
    }
    
    // Use Factory Method pattern to create task
    const task = TaskFactory.createTask(type, { title });
    
    // Save to database
    const taskId = insertTask({
      title: task.title,
      type: task.type,
      completed: 0,
      is_priority: 0,
      tag: null
    });
    
    res.status(201).json({ 
      id: taskId, 
      message: 'Task created successfully',
      task: { ...task, id: taskId }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/tasks/:id/priority - Mark task as priority
app.post('/api/tasks/:id/priority', (req, res) => {
  try {
    const taskId = parseInt(req.params.id);
    const task = getTaskById(taskId);
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    
    updateTaskPriority(taskId, 1);
    res.json({ message: 'Task marked as priority' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/tasks/:id/tag - Add/Replace tag on task (ONE TAG ONLY)
app.post('/api/tasks/:id/tag', (req, res) => {
  try {
    const taskId = parseInt(req.params.id);
    const { tag } = req.body;
    
    if (!tag) {
      return res.status(400).json({ error: 'Tag is required' });
    }
    
    const task = getTaskById(taskId);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    
    // Only one tag allowed - this will replace any existing tag
    addTaskTag(taskId, tag);
    res.json({ message: 'Tag added successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/tasks/:id/complete - Complete task using Observer pattern
app.post('/api/tasks/:id/complete', (req, res) => {
  try {
    const taskId = parseInt(req.params.id);
    const task = getTaskById(taskId);
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    
    if (task.completed) {
      return res.status(400).json({ error: 'Task already completed' });
    }
    
    // Mark as complete in database
    completeTask(taskId);
    
    // Notify all observers using Observer pattern
    taskManager.notifyObservers({
      taskId,
      title: task.title,
      type: task.type,
      completedAt: new Date().toISOString()
    });
    
    res.json({ message: 'Task completed successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});