// Authentication utility functions

/**
 * Store JWT token in localStorage
 */
export function setAuthToken(token: string, expiresIn?: number): void {
  if (typeof window === 'undefined') return;
  
  localStorage.setItem('authToken', token);
  
  if (expiresIn) {
    const expiryTime = Date.now() + expiresIn * 1000;
    localStorage.setItem('authTokenExpiry', expiryTime.toString());
  }
}

/**
 * Get JWT token from localStorage
 */
export function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null;
  
  const token = localStorage.getItem('authToken');
  
  // Check if token is expired
  if (token && isTokenExpired()) {
    clearAuthToken();
    return null;
  }
  
  return token;
}

/**
 * Remove JWT token from localStorage
 */
export function clearAuthToken(): void {
  if (typeof window === 'undefined') return;
  
  localStorage.removeItem('authToken');
  localStorage.removeItem('authTokenExpiry');
}

/**
 * Check if token is expired
 */
export function isTokenExpired(): boolean {
  if (typeof window === 'undefined') return true;
  
  const expiryTime = localStorage.getItem('authTokenExpiry');
  
  if (!expiryTime) return false;
  
  return Date.now() > parseInt(expiryTime);
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return getAuthToken() !== null;
}

/**
 * Get authorization header for API requests
 */
export function getAuthHeader(): { Authorization: string } | {} {
  const token = getAuthToken();
  
  if (!token) return {};
  
  return {
    Authorization: `Bearer ${token}`
  };
}

/**
 * Decode JWT token (basic decode, no verification)
 * For verification, use a proper JWT library on the server
 */
export function decodeToken(token: string): any {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error('Failed to decode token:', error);
    return null;
  }
}

/**
 * Get user info from token
 */
export function getUserFromToken(): any {
  const token = getAuthToken();
  
  if (!token) return null;
  
  return decodeToken(token);
}
