import { Salon } from '@/features/salons-list/interfaces/salon.interface';
import { salons } from '@/features/salons-list/utils/salons.db';

import { NextResponse } from 'next/server';

export async function GET(request: Request): Promise<NextResponse<Salon[]>> {
  const { searchParams } = new URL(request.url);

  const page = parseInt(searchParams.get('page') ?? '1', 10);
  const limit = parseInt(searchParams.get('limit') ?? '9', 10);
  
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  
  if (startIndex >= salons.length) {
    return NextResponse.json([]);
  }
  
  const paginatedSalons = salons.slice(startIndex, endIndex);

  return NextResponse.json(paginatedSalons);
}