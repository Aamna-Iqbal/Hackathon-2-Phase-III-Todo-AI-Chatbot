'use client';

import React, { useState } from 'react';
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

  const handleToggleComplete = async (id: string) => {
    const response = await todoApi.toggleTodo(id);
    if (response.data) {
      const updatedTask = tasks.find(task => task.id === id);

      // Show success notification
      const action = response.data.completed ? 'marked as complete' : 'marked as incomplete';
      showToast(`Task "${updatedTask?.title}" ${action}`, 'success');
      onTasksUpdate(); // Notify parent to refetch tasks
    } else {
      console.error('Failed to toggle task:', response.error);
      showToast('Failed to update task status', 'error');
    }
  };

  const handleEdit = (id: string) => {
    const taskToEdit = tasks.find(task => task.id === id);
    if (taskToEdit) {
      setEditingTask(taskToEdit);
      setEditedTaskTitle(taskToEdit.title);
    }
  };

  const handleDelete = async (id: string) => {
    const taskToDelete = tasks.find(task => task.id === id);
    if (window.confirm('Are you sure you want to delete this task?')) {
      const response = await todoApi.deleteTodo(id);
      if (response.data || response.error === undefined) {
        // Show success notification
        showToast(`Task "${taskToDelete?.title}" deleted successfully`, 'success');
        onTasksUpdate(); // Notify parent to refetch tasks
      } else {
        console.error('Failed to delete task:', response.error);
        showToast('Failed to delete task', 'error');
      }
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editedTaskTitle.trim() || !editingTask) return;

    const response = await todoApi.updateTodo(editingTask.id, {
      title: editedTaskTitle
    });

    if (response.data) {
      setEditingTask(null);
      setEditedTaskTitle('');

      // Show success notification
      showToast('Task updated successfully', 'success');
      onTasksUpdate(); // Notify parent to refetch tasks
    } else {
      console.error('Failed to update task:', response.error);
      showToast('Failed to update task', 'error');
    }
  };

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
      {tasks.length === 0 ? (
        <div className="text-center py-12">
          <div className="mx-auto w-24 h-24 rounded-full bg-indigo-50 flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-1">No tasks found</h3>
          <p className="text-gray-500">Get started by creating a new task.</p>
        </div>
      ) : (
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
      )}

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