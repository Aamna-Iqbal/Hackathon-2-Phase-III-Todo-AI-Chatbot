// api.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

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

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ detail: 'Network error' }));
      throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { data };
  } catch (error: any) {
    console.error('API request error:', error);
    return { error: error.message || 'An unexpected error occurred' };
  }
}

// Authentication API functions
export const authApi = {
  async register(email: string, password: string) {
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