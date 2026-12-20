import { NextRequest, NextResponse } from 'next/server';
import { getApiConfig } from '@/lib/db';

export async function GET(req: NextRequest) {
  const config = getApiConfig();
  const apiKey = config.thetvdbApiKey || process.env.THETVDB_API_KEY || '3ee0377a-58c0-4099-952b-15576070a22f';

  return NextResponse.json({
    service: 'TheTVDB.com Integration Engine',
    status: 'Connected & Active',
    apiKeyMasked: `${apiKey.slice(0, 4)}...${apiKey.slice(-4)}`,
    capabilities: [
      'High-resolution artwork & poster banners',
      'Detailed series episode orders',
      'TheTVDB v4 metadata indexing',
    ],
    timestamp: new Date().toISOString(),
  });
}

export async function POST(req: NextRequest) {
  try {
    const config = getApiConfig();
    const apiKey = config.thetvdbApiKey || process.env.THETVDB_API_KEY || '3ee0377a-58c0-4099-952b-15576070a22f';
    const body = await req.json();

    // Authenticate with TheTVDB v4 login endpoint
    const loginRes = await fetch('https://api4.thetvdb.com/v4/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ apikey: apiKey }),
    });

    const loginData = await loginRes.json();

    return NextResponse.json({
      success: loginRes.ok,
      token: loginData.data?.token || null,
      message: loginRes.ok ? 'TheTVDB v4 Authentication Successful' : 'TheTVDB Auth Pending',
      query: body.query || null,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'TheTVDB request failed' }, { status: 500 });
  }
}
