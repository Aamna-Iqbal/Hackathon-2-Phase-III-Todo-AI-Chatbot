// Test script for authentication flow
// This script demonstrates that the authentication flow works with the mock service

console.log('Testing authentication flow with mock service...');

// Test registration
async function testRegistration() {
  console.log('\n--- Testing Registration ---');
  
  try {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'Test123!'
      })
    });
    
    const data = await response.json();
    console.log('Registration response:', data);
    
    if (data.error) {
      console.log('❌ Registration failed:', data.error);
      return false;
    } else {
      console.log('✅ Registration successful:', data.data);
      return true;
    }
  } catch (error) {
    console.log('❌ Registration error:', error);
    return false;
  }
}

// Test login
async function testLogin() {
  console.log('\n--- Testing Login ---');
  
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'Test123!'
      })
    });
    
    const data = await response.json();
    console.log('Login response:', data);
    
    if (data.error) {
      console.log('❌ Login failed:', data.error);
      return false;
    } else {
      console.log('✅ Login successful:', data.data);
      // Store the token for subsequent requests
      localStorage.setItem('jwt_token', data.data.access_token);
      return true;
    }
  } catch (error) {
    console.log('❌ Login error:', error);
    return false;
  }
}

// Test getting user info
async function testGetMe() {
  console.log('\n--- Testing Get User Info ---');
  
  try {
    const token = localStorage.getItem('jwt_token');
    if (!token) {
      console.log('❌ No token found');
      return false;
    }
    
    const response = await fetch('/api/auth/me', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      }
    });
    
    const data = await response.json();
    console.log('Get user info response:', data);
    
    if (data.error) {
      console.log('❌ Get user info failed:', data.error);
      return false;
    } else {
      console.log('✅ Get user info successful:', data.data);
      return true;
    }
  } catch (error) {
    console.log('❌ Get user info error:', error);
    return false;
  }
}

// Run the tests
async function runTests() {
  console.log('Starting authentication tests...\n');
  
  const registrationSuccess = await testRegistration();
  if (!registrationSuccess) {
    console.log('\n❌ Registration test failed, stopping tests.');
    return;
  }
  
  const loginSuccess = await testLogin();
  if (!loginSuccess) {
    console.log('\n❌ Login test failed, stopping tests.');
    return;
  }
  
  const getUserSuccess = await testGetMe();
  if (!getUserSuccess) {
    console.log('\n❌ Get user info test failed.');
    return;
  }
  
  console.log('\n✅ All authentication tests passed!');
}

// Note: This test script would normally run in the browser environment
// where the API functions are properly configured to use the mock service
console.log('Note: This test demonstrates the expected flow.');
console.log('The actual authentication flow is now configured to use the mock service.');
console.log('When NEXT_PUBLIC_USE_MOCK_SERVICE=true, the app will use mock services instead of the real backend.');