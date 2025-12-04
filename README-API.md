# API Configuration Guide

This project uses a flexible API architecture that supports both mock (development) and external (production) APIs.

## Current Setup

The application is currently configured to use **mock API** for development.

### Mock API (Development)
- **Location**: `/src/app/api/products/`
- **Endpoints**:
  - `GET /api/products` - Get all products
  - `GET /api/products/[id]` - Get single product by ID
- **Data Source**: `/src/lib/products-data.ts`

## Switching to External API (Production)

When you're ready to go live with an external API:

### Step 1: Update Configuration

Edit `/src/lib/api-service.ts`:

```typescript
const API_CONFIG = {
  useMockAPI: false, // Change to false
  mockBaseURL: '/api',
  externalBaseURL: process.env.NEXT_PUBLIC_API_URL || 'https://your-external-api.com/api',
};
```

### Step 2: Set Environment Variable

Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_API_URL=https://your-external-api.com/api
```

### Step 3: External API Requirements

Your external API should match these endpoints:

#### GET /products
Returns all products:
```json
{
  "success": true,
  "data": [...],
  "count": 8
}
```

#### GET /products/:id
Returns single product:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Product Name",
    "price": 99.99,
    "image": "url",
    "category": "Category",
    "description": "Description",
    "features": ["feature1", "feature2"],
    "rating": 4.5,
    "reviews": 128,
    "inStock": true,
    "images": ["url1", "url2", "url3"]
  }
}
```

#### Error Response (404)
```json
{
  "success": false,
  "error": "Product not found"
}
```

## Files Overview

- **`/src/lib/api-service.ts`** - API client with configuration
- **`/src/lib/products-data.ts`** - Mock product data and TypeScript types
- **`/src/app/api/products/route.ts`** - Mock API endpoint for all products
- **`/src/app/api/products/[id]/route.ts`** - Mock API endpoint for single product

## Testing

The mock API includes a 100ms delay to simulate network latency for realistic testing.

## Benefits of This Architecture

1. **Development**: Work offline with mock data
2. **Testing**: Consistent data for testing
3. **Production**: Easy switch to external API
4. **Type Safety**: Shared TypeScript types across mock and real APIs
