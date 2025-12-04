# Authentication Setup Guide

This project includes a complete JWT authentication system with automatic token management.

## How It Works

### 1. Authentication Callback Flow

When a user authenticates with your external auth service, they should be redirected to:

```
http://localhost:3000/auth/callback?token=YOUR_JWT_TOKEN&returnPage=/products/1
```

**Query Parameters:**
- `token` (required) - The JWT token from your auth service
- `returnPage` (optional) - Where to redirect after authentication (defaults to `/`)
- `expiresIn` (optional) - Token expiry time in seconds

### 2. What Happens on Callback

The callback page (`/auth/callback`) will:
1. Extract the JWT token from the query string
2. Store it in localStorage as `authToken`
3. Optionally store expiry time if provided
4. Show a success message
5. Redirect to the `returnPage` URL

### 3. Automatic Authorization Headers

All API requests automatically include the JWT token in the Authorization header:

```typescript
Authorization: Bearer YOUR_JWT_TOKEN
```

This is handled automatically by the `api-service.ts` module.

## Usage Examples

### Example 1: Basic Authentication Flow

```typescript
// Your external auth service redirects to:
window.location.href = 'http://localhost:3000/auth/callback?token=eyJhbGc...&returnPage=/';
```

### Example 2: With Token Expiry

```typescript
// Redirect with 1-hour expiry (3600 seconds)
window.location.href = 'http://localhost:3000/auth/callback?token=eyJhbGc...&returnPage=/&expiresIn=3600';
```

### Example 3: Using Auth Utilities

```typescript
import { 
  getAuthToken, 
  isAuthenticated, 
  clearAuthToken,
  getUserFromToken 
} from '@/lib/auth';

// Check if user is logged in
if (isAuthenticated()) {
  console.log('User is authenticated');
}

// Get the current token
const token = getAuthToken();

// Get user info from token
const user = getUserFromToken();
console.log(user); // { userId: 123, email: 'user@example.com', ... }

// Logout
clearAuthToken();
```

### Example 4: Protected API Calls

API calls automatically include the auth token:

```typescript
import { fetchProducts, fetchProductById } from '@/lib/api-service';

// These will automatically include: Authorization: Bearer <token>
const products = await fetchProducts();
const product = await fetchProductById(1);
```

## Available Auth Functions

### `setAuthToken(token: string, expiresIn?: number)`
Store JWT token in localStorage

### `getAuthToken(): string | null`
Get current JWT token (returns null if expired or not found)

### `clearAuthToken(): void`
Remove token from localStorage (logout)

### `isAuthenticated(): boolean`
Check if user has a valid token

### `isTokenExpired(): boolean`
Check if current token is expired

### `getAuthHeader(): object`
Get Authorization header object for API requests

### `decodeToken(token: string): any`
Decode JWT token payload (client-side only, no verification)

### `getUserFromToken(): any`
Get user info from current token

## File Structure

```
src/
├── app/
│   └── auth/
│       └── callback/
│           └── page.tsx          # Authentication callback handler
├── lib/
│   ├── auth.ts                   # Auth utility functions
│   └── api-service.ts            # API client with auto auth headers
```

## Security Notes

1. **Token Storage**: Tokens are stored in localStorage. For higher security requirements, consider using httpOnly cookies.

2. **Token Expiry**: The system checks token expiry before each use. Expired tokens are automatically cleared.

3. **HTTPS**: Always use HTTPS in production to protect tokens in transit.

4. **Token Verification**: Client-side token decoding is for convenience only. Always verify tokens on the server.

## Testing the Callback

### Test URL Format:
```
http://localhost:3000/auth/callback?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEyMywiZW1haWwiOiJ0ZXN0QGV4YW1wbGUuY29tIn0.xyz&returnPage=/products/1
```

### Steps to Test:
1. Generate a test JWT token from your auth service
2. Navigate to the callback URL with the token
3. You should see a success message
4. You'll be redirected to the returnPage
5. Check browser localStorage to verify token is stored
6. Check browser console for deduplication logs showing auth headers

## Integration with External Auth Service

Your external authentication service should:

1. **Authenticate the user** (login form, OAuth, etc.)
2. **Generate a JWT token** with user information
3. **Redirect to callback URL** with token and returnPage:
   ```
   https://your-app.com/auth/callback?token=JWT_TOKEN&returnPage=ORIGINAL_PAGE
   ```

## Example: Creating a Login Button

```typescript
'use client';

export default function LoginButton() {
  const handleLogin = () => {
    // Save current page to return to after login
    const returnPage = window.location.pathname;
    
    // Redirect to your auth service
    window.location.href = `https://your-auth-service.com/login?returnUrl=${encodeURIComponent(
      `${window.location.origin}/auth/callback?returnPage=${returnPage}`
    )}`;
  };

  return (
    <button onClick={handleLogin}>
      Login
    </button>
  );
}
```

## Logout Implementation

```typescript
'use client';

import { clearAuthToken } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export default function LogoutButton() {
  const router = useRouter();
  
  const handleLogout = () => {
    clearAuthToken();
    router.push('/');
  };

  return (
    <button onClick={handleLogout}>
      Logout
    </button>
  );
}
```
