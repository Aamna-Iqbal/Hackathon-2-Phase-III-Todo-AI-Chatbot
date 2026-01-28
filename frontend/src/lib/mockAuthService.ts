// Mock authentication service for testing purposes
// This simulates backend API responses

// In-memory storage for users (only for mock purposes)
let users: Array<{id: number, email: string, password: string, created_at: string}> = [
  { id: 1, email: 'admin@example.com', password: 'Admin123!', created_at: new Date().toISOString() }
];

let nextUserId = 2;

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockAuthService = {
  async register(email: string, password: string) {
    await delay(500); // Simulate network delay
    
    // Check if user already exists
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
      return {
        error: 'User with this email already exists'
      };
    }
    
    // Validate password strength to match frontend validation
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(password)) {
      return {
        error: 'Password must contain at least 8 characters with uppercase, lowercase, and number. Special characters are optional.'
      };
    }
    
    // Create new user
    const newUser = {
      id: nextUserId++,
      email,
      password, // In a real app, this would be hashed
      created_at: new Date().toISOString()
    };
    
    users.push(newUser);
    
    // Return success response (without password)
    const { password: _, ...userWithoutPassword } = newUser;
    return {
      data: userWithoutPassword
    };
  },

  async login(email: string, password: string) {
    await delay(500); // Simulate network delay
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      return {
        error: 'Invalid email or password'
      };
    }
    
    // Generate a mock JWT token (this is just for simulation)
    const tokenPayload = {
      userId: user.id,
      email: user.email,
      exp: Math.floor(Date.now() / 1000) + (60 * 60) // 1 hour expiration
    };
    
    // Base64 encode the payload (simplified - not a real JWT)
    const token = btoa(JSON.stringify(tokenPayload));
    
    return {
      data: {
        access_token: token,
        token_type: 'bearer'
      }
    };
  },

  async getMe(token: string) {
    await delay(300); // Simulate network delay
    
    try {
      // Decode the mock token
      const tokenPayload = JSON.parse(atob(token));
      
      // Find user by ID from token
      const user = users.find(u => u.id === tokenPayload.userId);
      
      if (!user) {
        return {
          error: 'User not found'
        };
      }
      
      // Return user data without password
      const { password: _, ...userWithoutPassword } = user;
      return {
        data: userWithoutPassword
      };
    } catch (error) {
      return {
        error: 'Invalid token'
      };
    }
  }
};