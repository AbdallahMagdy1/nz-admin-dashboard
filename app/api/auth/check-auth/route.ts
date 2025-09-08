import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
  const userDataCookie = cookies().get('userData');

  if (userDataCookie) {
    try {
      const userData = JSON.parse(userDataCookie.value);
      return NextResponse.json(userData);
    } catch (error) {
      console.error('Error parsing user data from cookie:', error);
      return NextResponse.json({ message: 'Unauthorized', error: 'Invalid user data' }, { status: 401 });
    }
  }

  return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
}

