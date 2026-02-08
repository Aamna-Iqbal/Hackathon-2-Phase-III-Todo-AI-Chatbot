// api.ts
import { mockAuthService } from './mockAuthService';
import { mockTodoService } from './mockTodoService';

// Check if we should use mock service (based on environment variable)
const USE_MOCK_SERVICE = process.env.NEXT_PUBLIC_USE_MOCK_SERVICE === 'true';
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

interface ApiResponse<T> {
  data?: T;
  error?: string;
}

// Generic API request function
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
  includeToken = true
): Promise<ApiResponse<T>> {
  // Use mock service if enabled
  if (USE_MOCK_SERVICE) {
    console.log("Using mock service for:", endpoint);

    if (endpoint === '/api/auth/register' && options.method === 'POST') {
      const body = JSON.parse(options.body as string);
      return mockAuthService.register(body.email, body.password) as Promise<ApiResponse<T>>;
    } else if (endpoint === '/api/auth/login' && options.method === 'POST') {
      const body = JSON.parse(options.body as string);
      return mockAuthService.login(body.email, body.password) as Promise<ApiResponse<T>>;
    } else if (endpoint === '/api/auth/me' && options.method === 'GET') {
      const token = localStorage.getItem('jwt_token');
      if (token) {
        return mockAuthService.getMe(token) as Promise<ApiResponse<T>>;
      } else {
        return { error: 'No token found' };
      }
    } else if (endpoint === '/api/todos' && options.method === 'GET') {
      return mockTodoService.getAllTodos() as Promise<ApiResponse<T>>;
    } else if (endpoint.startsWith('/api/todos/') && !endpoint.includes('/toggle') && options.method === 'GET') {
      // Extract ID from endpoint like /api/todos/{id}
      const id = endpoint.split('/')[2];
      return mockTodoService.getTodoById(id) as Promise<ApiResponse<T>>;
    } else if (endpoint === '/api/todos' && options.method === 'POST') {
      const body = JSON.parse(options.body as string);
      return mockTodoService.createTodo(
        body.title,
        body.description,
        body.priority
      ) as Promise<ApiResponse<T>>;
    } else if (endpoint.startsWith('/api/todos/') && endpoint.includes('/toggle') && options.method === 'PATCH') {
      // Extract ID from endpoint like /api/todos/{id}/toggle
      const id = endpoint.split('/')[2];
      return mockTodoService.toggleTodo(id) as Promise<ApiResponse<T>>;
    } else if (endpoint.startsWith('/api/todos/') && options.method === 'PUT') {
      // Extract ID from endpoint like /api/todos/{id}
      const id = endpoint.split('/')[2];
      const body = JSON.parse(options.body as string);
      return mockTodoService.updateTodo(id, body) as Promise<ApiResponse<T>>;
    } else if (endpoint.startsWith('/api/todos/') && options.method === 'DELETE') {
      // Extract ID from endpoint like /api/todos/{id}
      const id = endpoint.split('/')[2];
      return mockTodoService.deleteTodo(id) as Promise<ApiResponse<T>>;
    }
  }

  // Otherwise, use real API
  console.log(`Making API request to: ${API_BASE_URL}${endpoint}`);
  console.log(`Request options:`, options);

  try {
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(includeToken && { Authorization: `Bearer ${localStorage.getItem('jwt_token')}` }),
        ...options.headers,
      },
      ...options,
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    console.log(`API response status: ${response.status} for endpoint: ${endpoint}`);

    if (!response.ok) {
      let errorData;
      try {
        errorData = await response.json();
      } catch (parseError) {
        // If response is not JSON, create a generic error
        errorData = { detail: `HTTP error! status: ${response.status}` };
      }
      
      console.log(`API error response:`, errorData);
      throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log(`API response data for ${endpoint}:`, data);
    return { data };
  } catch (error: any) {
    console.error(`API request error for ${endpoint}:`, error);

    // Check if it's a network error (backend not accessible)
    if (error instanceof TypeError && error.message.includes('fetch')) {
      return {
        error: `Unable to connect to the server. Please make sure the backend service is running at ${API_BASE_URL}. ${error.message}`
      };
    }

    return { error: error.message || 'An unexpected error occurred' };
  }
}

// Authentication API functions
export const authApi = {
  async register(email: string, password: string) {
    console.log('Making registration request with data:', { email, password });
    return apiRequest<{ id: number; email: string; created_at: string }>(
      '/api/auth/register',
      {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      },
      false // Don't include token for registration
    );
  },

  async login(email: string, password: string) {
    return apiRequest<{ access_token: string; token_type: string }>(
      '/api/auth/login',
      {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      },
      false // Don't include token for login
    );
  },

  async logout() {
    // In a JWT-based system, logout is typically just removing the token from storage
    localStorage.removeItem('jwt_token');
    return { data: { message: 'Logged out successfully' } };
  },

  async getMe() {
    return apiRequest<{ id: number; email: string; created_at: string }>(
      '/api/auth/me',
      {
        method: 'GET',
      },
      true // Include token for protected route
    );
  },
};

// Todo API functions
export const todoApi = {
  async getAllTodos() {
    return apiRequest<any[]>('/api/todos', { method: 'GET' }, true);
  },

  async getTodoById(id: string) {
    return apiRequest<any>(`/api/todos/${id}`, { method: 'GET' }, true);
  },

  async createTodo(title: string, description?: string, priority?: 'low' | 'medium' | 'high') {
    return apiRequest<any>('/api/todos', {
      method: 'POST',
      body: JSON.stringify({
        title,
        description: description || '',
        priority: priority || 'medium',
        completed: false,
      }),
    }, true);
  },

  async updateTodo(id: string, updates: Partial<{ title: string; description: string; priority: string; completed: boolean }>) {
    return apiRequest<any>(`/api/todos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    }, true);
  },

  async deleteTodo(id: string) {
    return apiRequest<void>(`/api/todos/${id}`, { method: 'DELETE' }, true);
  },

  async toggleTodo(id: string) {
    return apiRequest<any>(`/api/todos/${id}/toggle`, { method: 'PATCH' }, true);
  },
};