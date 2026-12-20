import { NextRequest, NextResponse } from 'next/server';
import { getApiConfig } from '@/lib/db';
import { testTmdbConnection } from '@/lib/tmdb';

export async function GET() {
  const config = getApiConfig();
  const apiKey = config.tmdbApiKey || process.env.TMDB_API_KEY || '73beeed6a786560d443dca4430d0105c';
  const readToken = config.tmdbReadToken || process.env.TMDB_READ_TOKEN;

  const result = await testTmdbConnection(apiKey, readToken);

  return NextResponse.json({
    service: 'TMDB API Connection Test',
    success: result.success,
    statusCode: result.statusCode,
    message: result.message,
    authTypeUsed: readToken ? 'Bearer Read Access Token + API Key' : 'API Key v3',
    apiKeyMasked: apiKey ? `${apiKey.slice(0, 4)}...${apiKey.slice(-4)}` : 'None',
    testedAt: new Date().toISOString(),
  });
}
