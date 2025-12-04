"use client";

import { useState, useEffect } from 'react';
import { isAuthenticated, getUserFromToken, clearAuthToken } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export default function AuthStatus() {
  const [authenticated, setAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    // Check authentication status
    const checkAuth = () => {
      const isAuth = isAuthenticated();
      setAuthenticated(isAuth);
      
      if (isAuth) {
        const userData = getUserFromToken();
        setUser(userData);
      }
    };

    checkAuth();

    // Optional: Check periodically for token expiry
    const interval = setInterval(checkAuth, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    clearAuthToken();
    setAuthenticated(false);
    setUser(null);
    router.push('/');
  };

  if (!authenticated) {
    return (
      <div className="flex items-center space-x-4">
        <span className="text-gray-600">Not logged in</span>
        <button
          onClick={() => {
            // Example: Redirect to your auth service
            // In production, replace with your actual auth service URL
            const returnPage = window.location.pathname;
            alert(`Would redirect to auth service with returnPage: ${returnPage}`);
          }}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Login
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-4">
      <div className="text-sm">
        <p className="text-gray-900 font-semibold">
          {user?.email || user?.name || 'User'}
        </p>
        <p className="text-gray-500 text-xs">Authenticated</p>
      </div>
      <button
        onClick={handleLogout}
        className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors"
      >
        Logout
      </button>
    </div>
  );
}
