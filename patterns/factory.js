// Base Task class
class Task {
    constructor(data) {
      this.id = data.id || null;
      this.title = data.title;
      this.type = 'simple';
      this.completed = data.completed || false;
    }
    
    getDisplayHTML() {
      return `<span class="task-title">${this.title}</span>`;
    }
  }
  
  // Simple Task
  class SimpleTask extends Task {
    constructor(data) {
      super(data);
      this.type = 'simple';
    }
    
    getDisplayHTML() {
      return `<span class="task-icon">📝</span> <span class="task-title">${this.title}</span>`;
    }
  }
  
  // Recurring Task
  class RecurringTask extends Task {
    constructor(data) {
      super(data);
      this.type = 'recurring';
      this.frequency = data.frequency || 'daily';
    }
    
    getDisplayHTML() {
      return `<span class="task-icon">🔄</span> <span class="task-title">${this.title}</span> <span class="task-meta">(${this.frequency})</span>`;
    }
  }
  
  // Deadline Task
  class DeadlineTask extends Task {
    constructor(data) {
      super(data);
      this.type = 'deadline';
      this.deadline = data.deadline || 'No deadline set';
    }
    
    getDisplayHTML() {
      return `<span class="task-icon">⏰</span> <span class="task-title">${this.title}</span> <span class="task-meta">[Deadline Task]</span>`;
    }
  }
  
  // Factory Method Pattern Implementation
  class TaskFactory {
    static createTask(type, data) {
      switch (type.toLowerCase()) {
        case 'simple':
          return new SimpleTask(data);
        case 'recurring':
          return new RecurringTask(data);
        case 'deadline':
          return new DeadlineTask(data);
        default:
          throw new Error(`Unknown task type: ${type}`);
      }
    }
  }
  
  module.exports = {
    Task,
    SimpleTask,
    RecurringTask,
    DeadlineTask,
    TaskFactory
  };