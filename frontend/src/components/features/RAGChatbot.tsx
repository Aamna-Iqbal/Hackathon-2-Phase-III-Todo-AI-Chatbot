'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { todoApi } from '@/lib/api';
import { useToast } from '@/hooks/useToast';
import { Task } from './TaskList';

interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

interface RAGChatbotProps {
  tasks: Task[];
  onTasksUpdate: () => void;
}

export function RAGChatbot({ tasks, onTasksUpdate }: RAGChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Hello! I\'m your AI assistant. You can ask me to add, update, or delete tasks.',
      role: 'assistant',
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { showToast } = useToast();

  // Scroll to bottom of messages
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Process user input and determine intent
  const processUserInput = async (input: string): Promise<string> => {
    setIsLoading(true);
    
    try {
      // Convert to lowercase for easier parsing
      const lowerInput = input.toLowerCase().trim();
      
      // Determine intent based on keywords
      if (lowerInput.includes('add') || lowerInput.includes('create') || lowerInput.includes('new')) {
        return await handleAddTask(input);
      } else if (lowerInput.includes('delete') || lowerInput.includes('remove')) {
        return await handleDeleteTask(input);
      } else if (lowerInput.includes('complete') || lowerInput.includes('finish') || lowerInput.includes('done')) {
        return await handleCompleteTask(input);
      } else if (lowerInput.includes('update') || lowerInput.includes('change') || lowerInput.includes('edit')) {
        return await handleUpdateTask(input);
      } else if (lowerInput.includes('list') || lowerInput.includes('show') || lowerInput.includes('view')) {
        return await handleListTasks();
      } else {
        // Default response for unrecognized commands
        return "I'm not sure how to help with that. You can ask me to add, update, delete, mark as complete, or list tasks.";
      }
    } catch (error) {
      console.error('Error processing user input:', error);
      return "Sorry, I encountered an error processing your request. Please try again.";
    } finally {
      setIsLoading(false);
    }
  };

  // Handle adding a new task
  const handleAddTask = async (input: string): Promise<string> => {
    // Extract task title and potential description/priority from input
    let title = '';
    let description = '';
    let priority: 'low' | 'medium' | 'high' = 'medium';
    
    // Look for task title after keywords
    const addKeywords = ['add', 'create', 'new'];
    
    for (const keyword of addKeywords) {
      if (input.toLowerCase().includes(keyword)) {
        const startIndex = input.toLowerCase().indexOf(keyword) + keyword.length;
        let extractedText = input.substring(startIndex).trim();
        
        // Remove common phrases like "task" or "a task"
        extractedText = extractedText.replace(/^(a |the |an )?(task |item )?/, '').trim();
        
        // Try to extract title and description
        if (extractedText) {
          // Look for common separators like "with description" or "and description"
          if (extractedText.includes('with description') || extractedText.includes('and description')) {
            const parts = extractedText.split(/with description|and description/);
            title = parts[0].trim();
            description = parts[1]?.trim() || '';
          } else {
            title = extractedText;
          }
          
          // Look for priority indicators
          if (input.toLowerCase().includes('high priority') || input.toLowerCase().includes('urgent')) {
            priority = 'high';
          } else if (input.toLowerCase().includes('low priority')) {
            priority = 'low';
          }
          
          if (title) break;
        }
      }
    }
    
    if (!title) {
      return "I couldn't identify the task title. Please specify what task you'd like to add.";
    }

    try {
      const response = await todoApi.createTodo(title, description, priority);
      
      if (response.error) {
        console.error('Failed to create task:', response.error);
        return `Failed to create task: ${response.error}`;
      }
      
      if (response.data) {
        onTasksUpdate(); // Refresh tasks
        return `Task "${response.data.title}" has been added successfully with ${priority} priority!`;
      } else {
        return 'Failed to create task: Unexpected response';
      }
    } catch (error) {
      console.error('Error creating task:', error);
      return 'An unexpected error occurred while creating the task';
    }
  };

  // Handle deleting a task
  const handleDeleteTask = async (input: string): Promise<string> => {
    // Extract task title from input
    let title = '';
    const deleteKeywords = ['delete', 'remove', 'complete', 'finish'];
    
    for (const keyword of deleteKeywords) {
      if (input.toLowerCase().includes(keyword)) {
        const startIndex = input.toLowerCase().indexOf(keyword) + keyword.length;
        title = input.substring(startIndex).trim();
        
        // Remove common phrases like "task" or "the task"
        title = title.replace(/^(a |the |an )?(task |item )?/, '').trim();
        
        if (title) break;
      }
    }
    
    if (!title) {
      return "I couldn't identify the task title. Please specify which task you'd like to delete.";
    }

    // Find the task by title (case insensitive, partial match)
    let taskToDelete = tasks.find(task => 
      task.title.toLowerCase().includes(title.toLowerCase())
    );

    // If not found with partial match, try to find by closest match
    if (!taskToDelete) {
      // Normalize the search term by removing common words
      const normalizedTitle = title.toLowerCase().replace(/\b(the|a|an|my|your|our)\b/g, '').trim();
      
      // Look for tasks that have the most matching words
      const titleWords = normalizedTitle.split(/\s+/).filter(word => word.length > 2);
      
      if (titleWords.length > 0) {
        let bestMatch = null;
        let bestScore = 0;
        
        for (const task of tasks) {
          let score = 0;
          const taskTitleLower = task.title.toLowerCase();
          
          for (const word of titleWords) {
            if (taskTitleLower.includes(word)) {
              score++;
            }
          }
          
          if (score > bestScore) {
            bestScore = score;
            bestMatch = task;
          }
        }
        
        if (bestMatch && bestScore >= Math.max(1, Math.ceil(titleWords.length * 0.5))) {
          taskToDelete = bestMatch;
        }
      }
    }

    if (!taskToDelete) {
      return `I couldn't find a task matching "${title}". Here are your current tasks: ${tasks.map(t => `"${t.title}"`).join(', ')}`;
    }

    try {
      const response = await todoApi.deleteTodo(taskToDelete.id);
      
      if (response.error) {
        console.error('Failed to delete task:', response.error);
        return `Failed to delete task: ${response.error}`;
      }
      
      onTasksUpdate(); // Refresh tasks
      return `Task "${taskToDelete.title}" has been deleted successfully!`;
    } catch (error) {
      console.error('Error deleting task:', error);
      return 'An unexpected error occurred while deleting the task';
    }
  };

  // Handle updating a task
  const handleUpdateTask = async (input: string): Promise<string> => {
    // Look for patterns like "update X to Y" or "change X to Y"
    const updatePattern = /(update|change|modify|edit)\s+(.+?)\s+(to|with)\s+(.+)/i;
    const match = input.match(updatePattern);
    
    if (match) {
      const [, , oldTitle, , newTitle] = match;
      
      // Find the task by title (case insensitive, partial match)
      let taskToUpdate = tasks.find(task => 
        task.title.toLowerCase().includes(oldTitle.toLowerCase().trim())
      );
      
      // If not found with partial match, try to find by closest match
      if (!taskToUpdate) {
        // Normalize the search term by removing common words
        const normalizedTitle = oldTitle.toLowerCase().replace(/\b(the|a|an|my|your|our)\b/g, '').trim();
        
        // Look for tasks that have the most matching words
        const titleWords = normalizedTitle.split(/\s+/).filter(word => word.length > 2);
        
        if (titleWords.length > 0) {
          let bestMatch = null;
          let bestScore = 0;
          
          for (const task of tasks) {
            let score = 0;
            const taskTitleLower = task.title.toLowerCase();
            
            for (const word of titleWords) {
              if (taskTitleLower.includes(word)) {
                score++;
              }
            }
            
            if (score > bestScore) {
              bestScore = score;
              bestMatch = task;
            }
          }
          
          if (bestMatch && bestScore >= Math.max(1, Math.ceil(titleWords.length * 0.5))) {
            taskToUpdate = bestMatch;
          }
        }
      }
      
      if (!taskToUpdate) {
        return `I couldn't find a task matching "${oldTitle}". Here are your current tasks: ${tasks.map(t => `"${t.title}"`).join(', ')}`;
      }
      
      try {
        const response = await todoApi.updateTodo(taskToUpdate.id, { title: newTitle.trim() });
        
        if (response.error) {
          console.error('Failed to update task:', response.error);
          return `Failed to update task: ${response.error}`;
        }
        
        if (response.data) {
          onTasksUpdate(); // Refresh tasks
          return `Task "${taskToUpdate.title}" has been updated to "${response.data.title}"!`;
        } else {
          return 'Failed to update task: Unexpected response';
        }
      } catch (error) {
        console.error('Error updating task:', error);
        return 'An unexpected error occurred while updating the task';
      }
    } else {
      // Fallback to simpler update pattern
      const updateKeywords = ['update', 'change', 'edit'];
      let title = '';
      
      for (const keyword of updateKeywords) {
        if (input.toLowerCase().includes(keyword)) {
          const startIndex = input.toLowerCase().indexOf(keyword) + keyword.length;
          title = input.substring(startIndex).trim();
          
          // Remove common phrases like "task" or "the task"
          title = title.replace(/^(a |the |an )?(task )?/, '').trim();
          
          if (title) break;
        }
      }
      
      if (!title) {
        return "I couldn't identify what you'd like to update. Please specify which task and what changes you'd like to make (e.g., 'update grocery shopping to buy milk').";
      }

      // For simplicity, we'll just pick the first task to update
      const taskToUpdate = tasks.length > 0 ? tasks[0] : null;
      
      if (!taskToUpdate) {
        return "You don't have any tasks to update. Try adding a task first!";
      }

      try {
        // Extract new title from the input (this is a simplified approach)
        const newTitle = title;
        
        const response = await todoApi.updateTodo(taskToUpdate.id, { title: newTitle });
        
        if (response.error) {
          console.error('Failed to update task:', response.error);
          return `Failed to update task: ${response.error}`;
        }
        
        if (response.data) {
          onTasksUpdate(); // Refresh tasks
          return `Task "${taskToUpdate.title}" has been updated to "${response.data.title}"!`;
        } else {
          return 'Failed to update task: Unexpected response';
        }
      } catch (error) {
        console.error('Error updating task:', error);
        return 'An unexpected error occurred while updating the task';
      }
    }
  };

  // Handle marking a task as complete/incomplete
  const handleCompleteTask = async (input: string): Promise<string> => {
    // Extract task title from input
    let title = '';
    const completeKeywords = ['complete', 'finish', 'done', 'mark as complete', 'mark as done'];
    
    for (const keyword of completeKeywords) {
      if (input.toLowerCase().includes(keyword)) {
        const startIndex = input.toLowerCase().indexOf(keyword) + keyword.length;
        title = input.substring(startIndex).trim();
        
        // Remove common phrases like "task" or "the task"
        title = title.replace(/^(a |the |an )?(task |item )?/, '').trim();
        
        if (title) break;
      }
    }
    
    if (!title) {
      return "I couldn't identify the task title. Please specify which task you'd like to mark as complete.";
    }

    // Find the task by title (case insensitive, partial match)
    let taskToComplete = tasks.find(task => 
      task.title.toLowerCase().includes(title.toLowerCase())
    );

    // If not found with partial match, try to find by closest match
    if (!taskToComplete) {
      // Normalize the search term by removing common words
      const normalizedTitle = title.toLowerCase().replace(/\b(the|a|an|my|your|our)\b/g, '').trim();
      
      // Look for tasks that have the most matching words
      const titleWords = normalizedTitle.split(/\s+/).filter(word => word.length > 2);
      
      if (titleWords.length > 0) {
        let bestMatch = null;
        let bestScore = 0;
        
        for (const task of tasks) {
          let score = 0;
          const taskTitleLower = task.title.toLowerCase();
          
          for (const word of titleWords) {
            if (taskTitleLower.includes(word)) {
              score++;
            }
          }
          
          if (score > bestScore) {
            bestScore = score;
            bestMatch = task;
          }
        }
        
        if (bestMatch && bestScore >= Math.max(1, Math.ceil(titleWords.length * 0.5))) {
          taskToComplete = bestMatch;
        }
      }
    }

    if (!taskToComplete) {
      return `I couldn't find a task matching "${title}". Here are your current tasks: ${tasks.map(t => `"${t.title}"`).join(', ')}`;
    }

    try {
      const response = await todoApi.toggleTodo(taskToComplete.id);
      
      if (response.error) {
        console.error('Failed to update task completion:', response.error);
        return `Failed to update task: ${response.error}`;
      }
      
      onTasksUpdate(); // Refresh tasks
      const action = response.data?.completed ? 'completed' : 'marked as incomplete';
      return `Task "${taskToComplete.title}" has been ${action}!`;
    } catch (error) {
      console.error('Error updating task completion:', error);
      return 'An unexpected error occurred while updating the task';
    }
  };

  // Handle listing tasks
  const handleListTasks = async (): Promise<string> => {
    if (tasks.length === 0) {
      return "You don't have any tasks yet. Try adding a new task!";
    }
    
    const taskTitles = tasks.map(task => `- ${task.title}`).join('\n');
    return `Here are your tasks:\n${taskTitles}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputValue.trim() || isLoading) return;
    
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      role: 'user',
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    
    // Process the input and get AI response
    const aiResponse = await processUserInput(inputValue);
    
    // Add AI response
    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      content: aiResponse,
      role: 'assistant',
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, aiMessage]);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-lg border border-gray-200 flex-grow">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-bold text-gray-800">AI Task Assistant</h3>
        <p className="text-sm text-gray-500">Ask me to add, update, or delete tasks</p>
      </div>
      
      <div className="flex-grow overflow-y-auto p-4 space-y-4 max-h-[calc(100vh-250px)]">
        {messages.map((message) => (
          <div 
            key={message.id} 
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                message.role === 'user' 
                  ? 'bg-rose-500 text-white rounded-br-none' 
                  : 'bg-gray-100 text-gray-800 rounded-bl-none'
              }`}
            >
              <div className="whitespace-pre-wrap">{message.content}</div>
              <div className={`text-xs mt-1 ${message.role === 'user' ? 'text-rose-200' : 'text-gray-500'}`}>
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 text-gray-800 rounded-2xl rounded-bl-none px-4 py-2">
              <div>Thinking...</div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <form onSubmit={handleSubmit} className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask me to add, update, or delete tasks..."
            className="flex-grow py-3"
            disabled={isLoading}
          />
          <Button 
            type="submit" 
            className="bg-gradient-to-r from-rose-600 to-sky-500 hover:from-rose-700 hover:to-sky-600 text-white px-4"
            disabled={!inputValue.trim() || isLoading}
          >
            Send
          </Button>
        </div>
        <div className="mt-2 text-xs text-gray-500">
          Examples: "Add a task to buy groceries", "Delete the meeting task", "Update my workout task to yoga"
        </div>
      </form>
    </div>
  );
}