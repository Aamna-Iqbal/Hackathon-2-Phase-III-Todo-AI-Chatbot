'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CheckCircle, Circle, Pencil, Trash2 } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  created_at: string;
}

interface TaskItemProps {
  task: Task;
  onToggleComplete?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function TaskItem({ task, onToggleComplete, onEdit, onDelete }: TaskItemProps) {
  // Priority badge styling
  const priorityStyles = {
    low: 'bg-sky-100 text-sky-800',
    medium: 'bg-amber-100 text-amber-800',
    high: 'bg-rose-100 text-rose-800',
  };

  return (
    <Card className={`p-5 transition-all duration-200 hover:shadow-md ${task.completed ? 'bg-gray-50 opacity-80' : 'bg-white'}`}>
      <div className="flex items-start">
        <button
          onClick={() => onToggleComplete?.(task.id)}
          className="mt-0.5 focus:outline-none flex-shrink-0"
          aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {task.completed ? (
            <div className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 border-2 border-emerald-500">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
            </div>
          ) : (
            <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-gray-300 hover:border-sky-400">
              <div className="w-3 h-3 rounded-full"></div>
            </div>
          )}
        </button>
        <div className="ml-4 flex-grow">
          <div className="flex items-center justify-between">
            <div>
              <h3 className={`${task.completed ? 'line-through text-gray-500' : 'text-gray-800'} font-bold text-lg tracking-tight`}>
                {task.title}
              </h3>
              {task.description && (
                <p className={`mt-1 text-gray-600 ${task.completed ? 'line-through' : ''} text-base`}>
                  {task.description}
                </p>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${priorityStyles[task.priority]} tracking-wide`}>
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </span>
            </div>
          </div>
        </div>
        <div className="flex space-x-1 ml-4 flex-shrink-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit?.(task.id)}
            aria-label="Edit task"
            className="p-2 text-gray-500 hover:text-sky-600 hover:bg-sky-50 rounded-lg"
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete?.(task.id)}
            aria-label="Delete task"
            className="p-2 text-gray-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}