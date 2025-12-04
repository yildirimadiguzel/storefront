"use client";

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import AuthStatus from '@/components/AuthStatus';

export default function AuthTestPage() {
  const [testToken, setTestToken] = useState('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEyMywiZW1haWwiOiJ0ZXN0QGV4YW1wbGUuY29tIiwibmFtZSI6IlRlc3QgVXNlciJ9.xyz');
  const [returnPage, setReturnPage] = useState('/');

  const handleTestAuth = () => {
    const callbackUrl = `/auth/callback?token=${encodeURIComponent(testToken)}&returnPage=${encodeURIComponent(returnPage)}`;
    window.location.href = callbackUrl;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Authentication Test Page</h1>

        {/* Current Auth Status */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Current Authentication Status</h2>
          <AuthStatus />
        </div>

        {/* Test Authentication Flow */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Test Authentication Flow</h2>
          <p className="text-gray-600 mb-6">
            Simulate the authentication callback by providing a JWT token and return page.
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                JWT Token (Test)
              </label>
              <textarea
                value={testToken}
                onChange={(e) => setTestToken(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
                rows={3}
                placeholder="Enter JWT token..."
              />
              <p className="text-xs text-gray-500 mt-1">
                This is a test token. In production, this would come from your auth service.
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Return Page URL
              </label>
              <input
                type="text"
                value={returnPage}
                onChange={(e) => setReturnPage(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
                placeholder="/products/1"
              />
              <p className="text-xs text-gray-500 mt-1">
                Where to redirect after successful authentication
              </p>
            </div>

            <button
              onClick={handleTestAuth}
              className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
            >
              Test Authentication Callback
            </button>
          </div>
        </div>

        {/* Documentation */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">How It Works</h2>
          
          <div className="space-y-4 text-gray-600">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">1. Authentication Callback URL</h3>
              <p>Your external auth service should redirect to:</p>
              <code className="block bg-gray-100 p-3 rounded mt-2 text-sm overflow-x-auto">
                /auth/callback?token=JWT_TOKEN&returnPage=/desired/page
              </code>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">2. Token Storage</h3>
              <p>The JWT token is automatically stored in localStorage and included in all API requests.</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">3. Authorization Header</h3>
              <p>All API calls automatically include:</p>
              <code className="block bg-gray-100 p-3 rounded mt-2 text-sm">
                Authorization: Bearer YOUR_JWT_TOKEN
              </code>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">4. Token Expiry</h3>
              <p>Tokens are automatically checked for expiry. Expired tokens are cleared from storage.</p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> Check the browser console to see the Authorization header being added to API requests.
              Also check localStorage to see the stored token.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
