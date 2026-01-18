// Test file to verify the register function is accessible
import { useAuth } from '@/lib/authProvider';

// This is just a test to verify the function exists
export function testRegisterFunction() {
  // Get the auth context
  const authContext = useAuth();

  // Check if register function exists
  if (typeof authContext.register === 'function') {
    console.log('Register function is available');
    return true;
  } else {
    console.log('Register function is NOT available');
    return false;
  }
}