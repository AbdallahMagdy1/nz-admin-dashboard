import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(request: NextRequest) {
  // Clear the 'userData' cookie
  cookies().delete('userData');

  return NextResponse.json({ message: 'Logout successful' });
}

