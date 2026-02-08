'use client';

import React, { useState, useEffect } from 'react';
import { withAuth } from '@/lib/authProvider';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/Select';
import { TaskList } from '@/components/features/TaskList';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/Dialog';
import { todoApi } from '@/lib/api';
import { useToast } from '@/hooks/useToast';
import { Spinner } from '@/components/ui/Spinner';
import { ChatSidebar } from '@/components/features/ChatSidebar';

interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  created_at: string;
  updated_at: string;
}

function DashboardPage() {
  const [isCreateTaskDialogOpen, setIsCreateTaskDialogOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDescription, setNewTaskDescription] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'low' | 'medium' | 'high'>('all');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, active: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const { showToast } = useToast();

  // Fetch tasks from API
  useEffect(() => {
    const fetchTasks = async () => {
      setIsLoading(true);
      try {
        const response = await todoApi.getAllTodos();
        if (response.data) {
          setTasks(response.data);
        } else {
          console.error('Failed to fetch tasks:', response.error);
          showToast('Failed to load tasks', 'error');
        }
      } catch (error) {
        console.error('Error fetching tasks:', error);
        showToast('An error occurred while loading tasks', 'error');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTasks();
  }, []);

  // Calculate stats whenever tasks change
  useEffect(() => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const active = total - completed;

    setStats({ total, completed, active });
  }, [tasks]);

  // Filter tasks based on search term, status, and priority
  useEffect(() => {
    const filtered = tasks.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesStatus = filter === 'all' ||
                           (filter === 'active' && !task.completed) ||
                           (filter === 'completed' && task.completed);
      const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });

    setFilteredTasks(filtered);
  }, [tasks, searchTerm, filter, priorityFilter]);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validation
    if (!newTaskTitle.trim()) {
      showToast('Task title is required', 'error');
      return;
    }

    if (newTaskTitle.trim().length > 100) {
      showToast('Task title is too long (maximum 100 characters)', 'error');
      return;
    }

    if (newTaskDescription && newTaskDescription.length > 500) {
      showToast('Task description is too long (maximum 500 characters)', 'error');
      return;
    }

    try {
      console.log('Creating task with data:', {
        title: newTaskTitle,
        description: newTaskDescription,
        priority: newTaskPriority
      });

      const response = await todoApi.createTodo(newTaskTitle, newTaskDescription, newTaskPriority);
      console.log('Create task response:', response);

      if (response.error) {
        console.error('Failed to create task:', response.error);
        showToast(`Failed to create task: ${response.error}`, 'error');
        return;
      }

      if (response.data) {
        // Reset form
        setNewTaskTitle('');
        setNewTaskDescription('');
        setNewTaskPriority('medium');
        setIsCreateTaskDialogOpen(false);

        // Show success notification
        showToast(`Task "${response.data.title}" created successfully!`, 'success');

        // Force a complete refresh of tasks to ensure UI updates
        await refreshTasks(); // Refresh tasks after creation
      } else {
        console.error('Failed to create task: No data returned');
        showToast('Failed to create task: Unexpected response', 'error');
      }
    } catch (error) {
      console.error('Error creating task:', error);
      showToast('An unexpected error occurred while creating the task', 'error');
    }
  };

  const refreshTasks = async () => {
    try {
      const response = await todoApi.getAllTodos();
      if (response.data) {
        // Update tasks state
        setTasks(response.data);

        // Recalculate stats
        const total = response.data.length;
        const completed = response.data.filter((task: any) => task.completed).length;
        const active = total - completed;
        setStats({ total, completed, active });

        // Note: We're not resetting filters here anymore to preserve user's filtering preferences
        // The filteredTasks effect will automatically update based on the new tasks data
      } else {
        console.error('Failed to refresh tasks:', response.error);
        showToast('Failed to refresh tasks', 'error');
      }
    } catch (error) {
      console.error('Error refreshing tasks:', error);
      showToast('An error occurred while refreshing tasks', 'error');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex justify-center items-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-rose-50 via-white to-sky-50 p-4 md:p-8 font-sans">
      <div className="flex-grow max-w-7xl mx-auto">
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-rose-600 to-sky-500 bg-clip-text text-transparent tracking-tight">Your Tasks</h1>
          <p className="text-gray-600 mt-3 text-lg">Manage your tasks efficiently and stay organized</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-gradient-to-r from-white to-rose-50 rounded-2xl shadow-lg border border-rose-100 p-6 transition-all duration-300 hover:shadow-xl">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-rose-100 text-rose-600 mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-600 tracking-wide">Total Tasks</h3>
                <p className="text-4xl font-bold text-gray-800 mt-1">{stats.total}</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-white to-emerald-50 rounded-2xl shadow-lg border border-emerald-100 p-6 transition-all duration-300 hover:shadow-xl">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-emerald-100 text-emerald-600 mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-600 tracking-wide">Completed</h3>
                <p className="text-4xl font-bold text-emerald-600 mt-1">{stats.completed}</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-white to-sky-50 rounded-2xl shadow-lg border border-sky-100 p-6 transition-all duration-300 hover:shadow-xl">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-sky-100 text-sky-600 mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-600 tracking-wide">Active</h3>
                <p className="text-4xl font-bold text-sky-600 mt-1">{stats.active}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search Input */}
              <div className="md:col-span-2">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <Input
                    placeholder="Search tasks..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-full py-3 text-base"
                  />
                </div>
              </div>

              {/* Status Filter */}
              <div>
                <Select value={filter} onValueChange={(value: 'all' | 'active' | 'completed') => setFilter(value)}>
                  <SelectTrigger className="w-full py-3">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Tasks</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Dialog open={isCreateTaskDialogOpen} onOpenChange={setIsCreateTaskDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-rose-600 to-sky-500 hover:from-rose-700 hover:to-sky-600 text-white px-6 py-5 font-bold text-base transition-all duration-300 transform hover:scale-105 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Create New Task
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-gray-800">Create New Task</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleCreateTask} className="space-y-4 py-2">
                  <Input
                    id="taskTitle"
                    placeholder="Task title"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    required
                    className="py-3 text-base"
                  />
                  <Input
                    id="taskDescription"
                    placeholder="Task description (optional)"
                    value={newTaskDescription}
                    onChange={(e) => setNewTaskDescription(e.target.value)}
                    className="py-3 text-base"
                  />
                  <Select value={newTaskPriority} onValueChange={(value: 'low' | 'medium' | 'high') => setNewTaskPriority(value)}>
                    <SelectTrigger className="py-3">
                      <SelectValue placeholder="Priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                  <DialogFooter>
                    <Button type="submit" className="w-full bg-gradient-to-r from-rose-600 to-sky-500 hover:from-rose-700 hover:to-sky-600 text-white">
                      Add Task
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Priority Filter Row */}
          <div className="mt-4 flex justify-end">
            <div className="w-full md:w-48">
              <Select value={priorityFilter} onValueChange={(value: 'all' | 'low' | 'medium' | 'high') => setPriorityFilter(value)}>
                <SelectTrigger className="py-3">
                  <SelectValue placeholder="Filter by priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Task List</h2>
            <span className="text-base text-gray-500 font-medium">{filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}</span>
          </div>
          <TaskList key={`task-list-${tasks.length}`} tasks={filteredTasks} onTasksUpdate={refreshTasks} />
        </div>
      </div>
      <ChatSidebar tasks={tasks} onTasksUpdate={refreshTasks} />
    </div>
  );
}

export default withAuth(DashboardPage);