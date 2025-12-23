// Base Decorator
class TaskDecorator {
  constructor(task) {
    this.task = task;
  }
  
  getDisplayHTML() {
    return this.task.getDisplayHTML();
  }
}

// Priority Decorator - Adds visual priority styling
class PriorityDecorator extends TaskDecorator {
  getDisplayHTML() {
    const baseHTML = this.task.getDisplayHTML();
    return `<span style="color: #dc3545; font-weight: bold;">⚠️ [HIGH PRIORITY]</span> ${baseHTML}`;
  }
}

// Tag Decorator - Adds a single tag to the task display
class TagDecorator extends TaskDecorator {
  constructor(task, tag) {
    super(task);
    this.tag = tag && typeof tag === 'string' ? tag.trim() : '';
  }
  
  getDisplayHTML() {
    const baseHTML = this.task.getDisplayHTML();
    
    if (!this.tag || this.tag === '') {
      return baseHTML;
    }
    
    const tagHTML = `<span class="tag" style="background: #17a2b8; color: white; padding: 2px 8px; border-radius: 12px; font-size: 0.85em; margin-left: 5px;">${this.tag}</span>`;
    
    return `${baseHTML} ${tagHTML}`;
  }
}

module.exports = {
  TaskDecorator,
  PriorityDecorator,
  TagDecorator
};