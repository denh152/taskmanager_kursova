// Observer Interface
class IObserver {
  update(data) {
    throw new Error('Method update() must be implemented');
  }
}

// Subject (Observable)
class TaskManager {
  constructor() {
    this.observers = [];
  }
  
  attach(observer) {
    if (!this.observers.includes(observer)) {
      this.observers.push(observer);
      console.log(`Observer attached: ${observer.constructor.name}`);
    }
  }
  
  detach(observer) {
    const index = this.observers.indexOf(observer);
    if (index > -1) {
      this.observers.splice(index, 1);
      console.log(`Observer detached: ${observer.constructor.name}`);
    }
  }
  
  notifyObservers(data) {
    console.log(`\n Notifying ${this.observers.length} observer(s)...`);
    this.observers.forEach(observer => {
      observer.update(data);
    });
  }
}

// Concrete Observer 1: Notification Service
class NotificationService extends IObserver {
  update(data) {
    console.log(`MOCK EMAIL: Task "${data.title}" (ID: ${data.taskId}) completed at ${data.completedAt}`);
  }
}

module.exports = {
  IObserver,
  TaskManager,
  NotificationService
};