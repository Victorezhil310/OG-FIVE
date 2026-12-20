import { NextRequest, NextResponse } from 'next/server';
import { testTvmazeConnection } from '@/lib/tvmaze';

export async function GET() {
  const result = await testTvmazeConnection();

  return NextResponse.json({
    service: 'TVmaze Public API Connection Test',
    success: result.success,
    statusCode: result.statusCode,
    message: result.message,
    endpointTested: 'https://api.tvmaze.com/shows/1',
    testedAt: new Date().toISOString(),
  });
}
