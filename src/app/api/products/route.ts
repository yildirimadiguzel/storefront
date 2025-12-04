import { NextResponse } from 'next/server';
import { productsData } from '@/lib/products-data';

// GET /api/products - Get all products
export async function GET() {
  // Simulate network delay for realistic testing
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return NextResponse.json({
    success: true,
    data: productsData,
    count: productsData.length
  });
}
