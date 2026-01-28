// Mock todo service for testing purposes
// This simulates backend API responses for todo operations

// In-memory storage for tasks
let tasks: Array<{
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  created_at: string;
  updated_at: string;
}> = [];

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockTodoService = {
  async getAllTodos() {
    await delay(300); // Simulate network delay
    return {
      data: [...tasks] // Return a copy to prevent direct mutation
    };
  },

  async getTodoById(id: string) {
    await delay(300); // Simulate network delay

    const task = tasks.find(task => task.id === id);
    if (!task) {
      return {
        error: 'Task not found'
      };
    }

    return {
      data: { ...task }
    };
  },

  async createTodo(title: string, description?: string, priority: 'low' | 'medium' | 'high' = 'medium') {
    await delay(500); // Simulate network delay

    // Validate inputs
    if (!title || title.trim().length === 0) {
      return {
        error: 'Title is required'
      };
    }

    // Create new task
    const newTask = {
      id: Math.random().toString(36).substring(2, 10) + Date.now().toString(36),
      title: title.trim(),
      description: description?.trim(),
      completed: false,
      priority,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    tasks.push(newTask);

    return {
      data: { ...newTask }
    };
  },

  async updateTodo(id: string, updates: Partial<{ title: string; description: string; priority: string; completed: boolean }>) {
    await delay(500); // Simulate network delay

    const taskIndex = tasks.findIndex(task => task.id === id);
    if (taskIndex === -1) {
      return {
        error: 'Task not found'
      };
    }

    // Update the task
    const updatedTask = {
      ...tasks[taskIndex],
      ...updates,
      updated_at: new Date().toISOString()
    };

    tasks[taskIndex] = updatedTask;

    return {
      data: { ...updatedTask }
    };
  },

  async deleteTodo(id: string) {
    await delay(500); // Simulate network delay

    const initialLength = tasks.length;
    tasks = tasks.filter(task => task.id !== id);
    
    if (tasks.length === initialLength) {
      // Task was not found and not deleted
      return {
        error: 'Task not found'
      };
    }

    return {
      data: undefined // Successful deletion returns no data
    };
  },

  async toggleTodo(id: string) {
    await delay(500); // Simulate network delay

    const taskIndex = tasks.findIndex(task => task.id === id);
    if (taskIndex === -1) {
      return {
        error: 'Task not found'
      };
    }

    // Toggle the completed status
    const updatedTask = {
      ...tasks[taskIndex],
      completed: !tasks[taskIndex].completed,
      updated_at: new Date().toISOString()
    };

    tasks[taskIndex] = updatedTask;

    return {
      data: { ...updatedTask }
    };
  }
};