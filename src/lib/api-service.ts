import { Product } from './products-data';
import { getAuthHeader } from './auth';

// Configuration - change this to switch between mock and external API
const API_CONFIG = {
  useMockAPI: true, // Set to false when going live
  mockBaseURL: '/api', // Local Next.js API routes
  externalBaseURL: process.env.NEXT_PUBLIC_API_URL || 'https://your-external-api.com/api', // External API URL
};

// Get the appropriate base URL based on configuration
const getBaseURL = () => {
  return API_CONFIG.useMockAPI ? API_CONFIG.mockBaseURL : API_CONFIG.externalBaseURL;
};

// Get default headers including auth
const getHeaders = (): HeadersInit => {
  return {
    'Content-Type': 'application/json',
    ...getAuthHeader(),
  };
};

// API Response types
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  count?: number;
}

// Request deduplication cache
const pendingRequests = new Map<string, Promise<any>>();

// Helper to deduplicate simultaneous requests
function deduplicate<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
  // If there's already a pending request for this key, return it
  if (pendingRequests.has(key)) {
    console.log(`[DEDUP] Reusing existing request for: ${key}`);
    return pendingRequests.get(key)!;
  }

  console.log(`[DEDUP] Creating new request for: ${key}`);
  // Create new request and cache it
  const promise = fetcher().finally(() => {
    // Clean up after request completes
    console.log(`[DEDUP] Cleaning up request for: ${key}`);
    pendingRequests.delete(key);
  });

  pendingRequests.set(key, promise);
  return promise;
}

// Fetch all products
export async function fetchProducts(): Promise<Product[]> {
  try {
    const response = await fetch(`${getBaseURL()}/products`, {
      headers: getHeaders(),
      cache: 'no-store', // Disable caching for development
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result: ApiResponse<Product[]> = await response.json();
    
    if (!result.success || !result.data) {
      throw new Error(result.error || 'Failed to fetch products');
    }

    return result.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
}

// Fetch single product by ID
export async function fetchProductById(id: number): Promise<Product | null> {
  // Use deduplication to prevent multiple simultaneous requests for the same product
  return deduplicate(`product-${id}`, async () => {
    try {
      const response = await fetch(`${getBaseURL()}/products/${id}`, {
        headers: getHeaders(),
        cache: 'no-store', // Disable caching for development
      });

      if (response.status === 404) {
        return null;
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: ApiResponse<Product> = await response.json();
      
      if (!result.success || !result.data) {
        throw new Error(result.error || 'Failed to fetch product');
      }

      return result.data;
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      throw error;
    }
  });
}

// Helper function to check if using mock API
export function isUsingMockAPI(): boolean {
  return API_CONFIG.useMockAPI;
}
