'use client';

import React, { useState, useCallback } from 'react';
import { TaskItem } from './TaskItem';
import { Card, CardContent } from '@/components/ui/Card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/Dialog';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { todoApi } from '@/lib/api';
import { useToast } from '@/hooks/useToast';

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  created_at: string;
  updated_at: string;
}

interface TaskListProps {
  tasks: Task[];
  onTasksUpdate: () => void; // Callback to notify parent when tasks change
}

export function TaskList({ tasks, onTasksUpdate }: TaskListProps) {
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editedTaskTitle, setEditedTaskTitle] = useState('');
  const { showToast } = useToast();

  const handleToggleComplete = useCallback(async (id: string) => {
    // Instead of searching in the local tasks array, fetch the task directly from the API
    // This ensures we always work with the most current task data
    try {
      console.log('Toggling task with ID:', id);
      const response = await todoApi.toggleTodo(id);
      console.log('Toggle task response:', response);

      if (response.error) {
        console.error('Failed to toggle task:', response.error);
        showToast(`Failed to update task status: ${response.error}`, 'error');
        return;
      }

      if (response.data) {
        // Show success notification
        const taskTitle = tasks.find(t => t.id === id)?.title || 'Unknown Task';
        const action = response.data.completed ? 'marked as complete' : 'marked as incomplete';
        showToast(`Task "${taskTitle}" ${action}`, 'success');
        onTasksUpdate(); // Notify parent to refetch tasks and force UI refresh
      } else {
        console.error('Failed to toggle task: No data returned');
        showToast('Failed to update task status: Unexpected response', 'error');
      }
    } catch (error) {
      console.error('Error toggling task:', error);
      showToast('An unexpected error occurred while updating the task status', 'error');
    }
  }, [tasks, showToast, onTasksUpdate]);

  const handleEdit = useCallback(async (id: string) => {
    // Find the task in the current tasks array
    const taskToEdit = tasks.find(task => task.id === id);

    if (taskToEdit) {
      setEditingTask(taskToEdit);
      setEditedTaskTitle(taskToEdit.title);
    } else {
      // If not found in the current view (due to filters), fetch the task directly from the API
      try {
        console.log(`Task with ID ${id} not in current view, fetching directly from API`);
        const response = await todoApi.getTodoById(id);

        if (response.error) {
          console.error(`Failed to fetch task with ID ${id}:`, response.error);
          showToast(`Failed to fetch task: ${response.error}`, 'error');
          return;
        }

        if (response.data) {
          setEditingTask(response.data);
          setEditedTaskTitle(response.data.title);
        } else {
          console.error(`Failed to fetch task with ID ${id}: No data returned`);
          showToast(`Failed to fetch task with ID ${id}`, 'error');
        }
      } catch (error) {
        console.error(`Error fetching task with ID ${id}:`, error);
        showToast(`Failed to fetch task with ID ${id}`, 'error');
      }
    }
  }, [tasks, showToast, onTasksUpdate]);

  const handleDelete = useCallback(async (id: string) => {
    // Try to get the title from the current tasks array, or fetch it separately if needed
    let taskTitle = tasks.find(t => t.id === id)?.title;

    if (!taskTitle) {
      // If the task is not in the current view, fetch it directly from the API to get its title
      try {
        const response = await todoApi.getTodoById(id);
        if (response.data) {
          taskTitle = response.data.title;
        }
      } catch (error) {
        console.error(`Error fetching task title for deletion:`, error);
        // Use a generic title if we can't fetch the actual title
        taskTitle = 'Unknown Task';
      }
    }

    // Custom confirmation dialog with better UX
    const confirmed = window.confirm(`Are you sure you want to delete the task "${taskTitle}"?\n\nThis action cannot be undone.`);
    if (!confirmed) {
      return; // User cancelled
    }

    try {
      console.log('Deleting task with ID:', id);
      const response = await todoApi.deleteTodo(id);
      console.log('Delete task response:', response);

      if (response.error) {
        console.error('Failed to delete task:', response.error);
        showToast(`Failed to delete task: ${response.error}`, 'error');
        return;
      }

      if (response.data || response.error === undefined) {
        // Show success notification with more details
        showToast(`Task "${taskTitle}" has been deleted`, 'success');
        onTasksUpdate(); // Notify parent to refetch tasks and force UI refresh
      } else {
        console.error('Failed to delete task: Unexpected response');
        showToast('Failed to delete task: Unexpected response', 'error');
      }
    } catch (error) {
      console.error('Error deleting task:', error);
      showToast('An unexpected error occurred while deleting the task', 'error');
    }
  }, [tasks, showToast, onTasksUpdate]);

  const handleSaveEdit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editedTaskTitle.trim()) {
      showToast('Task title is required', 'error');
      return;
    }

    if (!editingTask) {
      showToast('No task selected for editing', 'error');
      return;
    }

    try {
      console.log('Updating task with ID:', editingTask.id, 'and data:', { title: editedTaskTitle });
      const response = await todoApi.updateTodo(editingTask.id, {
        title: editedTaskTitle
      });
      console.log('Update task response:', response);

      if (response.error) {
        console.error('Failed to update task:', response.error);
        showToast(`Failed to update task: ${response.error}`, 'error');
        return;
      }

      if (response.data) {
        setEditingTask(null);
        setEditedTaskTitle('');

        // Show success notification
        showToast('Task updated successfully', 'success');
        onTasksUpdate(); // Notify parent to refetch tasks and force UI refresh
      } else {
        console.error('Failed to update task: No data returned');
        showToast('Failed to update task: Unexpected response', 'error');
      }
    } catch (error) {
      console.error('Error updating task:', error);
      showToast('An unexpected error occurred while updating the task', 'error');
    }
  }, [editedTaskTitle, editingTask, showToast, onTasksUpdate]);

  if (tasks.length === 0) {
    return (
      <Card className="p-4 text-center text-secondary-600">
        <CardContent>
          <p className="text-lg font-medium">No tasks found!</p>
          <p className="text-sm">Time to create a new one.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-4">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleComplete={handleToggleComplete}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {editingTask && (
        <Dialog open={!!editingTask} onOpenChange={() => setEditingTask(null)}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-gray-800">Edit Task</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSaveEdit} className="space-y-4 py-2">
              <Input
                id="editTaskTitle"
                placeholder="Task title"
                value={editedTaskTitle}
                onChange={(e) => setEditedTaskTitle(e.target.value)}
                required
                className="py-3"
                autoFocus
              />
              <DialogFooter>
                <Button type="submit" className="w-full bg-gradient-to-r from-rose-600 to-sky-500 hover:from-rose-700 hover:to-sky-600 text-white">
                  Save Changes
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}