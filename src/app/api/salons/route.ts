import { Salon } from '@/features/salons-list/interfaces/salon.interface';
import { salons } from '@/features/salons-list/utils/salons.db';

import { NextResponse } from 'next/server';

export interface GetSalonsReturn {
  salons: Salon[];
  total: number;
  totalPages: number;
}

export async function GET(request: Request): Promise<NextResponse<GetSalonsReturn>> {
  const { searchParams } = new URL(request.url);

  const page = parseInt(searchParams.get('page') ?? '1', 10);
  const limit = parseInt(searchParams.get('limit') ?? '9', 10);
  const name = searchParams.get('name') ?? '';
  const location = searchParams.get('location') ?? '';
  const service = searchParams.getAll('service') ?? [];

  const filteredSalons = salons.filter(salon => {
    const nameMatch = name === '' || salon.name.toLowerCase().includes(name.toLowerCase());
    const locationMatch = location === '' || salon.location.address.toLowerCase().includes(location.toLowerCase()) || salon.location.city.toLowerCase().includes(location.toLowerCase()) || salon.location.hood.toLowerCase().includes(location.toLowerCase()) || salon.location.state.toLowerCase().includes(location.toLowerCase());
    const serviceMatch = service.length === 0 || salon.service.some(s => service.includes(s.type));
    return nameMatch && locationMatch && serviceMatch;
  });
  
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  
  if (startIndex >= salons.length) {
    return NextResponse.json({
      salons: [],
      total: 0,
      totalPages: 0
    });
  }
  
  const paginatedSalons = filteredSalons.slice(startIndex, endIndex);

  return NextResponse.json({
    salons: paginatedSalons,
    total: filteredSalons.length,
    totalPages: Math.ceil(filteredSalons.length / limit)
  });
}