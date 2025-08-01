import { Salon } from '@/features/salons-list/interfaces/salon.interface';
import { salons } from '@/features/salons-list/utils/salons.db';

import { NextResponse } from 'next/server';

export async function GET(): Promise<NextResponse<Salon[]>> {
  return NextResponse.json(salons);
}