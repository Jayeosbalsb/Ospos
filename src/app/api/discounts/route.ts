
import { NextResponse } from 'next/server';
import { discounts } from '@/lib/data';

// Note: This is a temporary in-memory store.
// In a real application, connect to your database here.

export async function GET(request: Request) {
  // In a real app, you would fetch from your MySQL database.
  return NextResponse.json(discounts);
}
