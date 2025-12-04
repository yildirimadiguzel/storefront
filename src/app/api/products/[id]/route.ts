import { NextResponse } from 'next/server';
import { productsData } from '@/lib/products-data';

// GET /api/products/[id] - Get single product by ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  // Simulate network delay for realistic testing
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const { id } = await params;
  const productId = parseInt(id);
  const product = productsData.find(p => p.id === productId);
  
  if (!product) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Product not found' 
      },
      { status: 404 }
    );
  }
  
  return NextResponse.json({
    success: true,
    data: product
  });
}
