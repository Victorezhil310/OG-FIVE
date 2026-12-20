import { NextRequest, NextResponse } from 'next/server';
import { fetchFromTmdb } from '@/lib/tmdb';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path } = await params;
    const endpoint = `/${path.join('/')}`;
    const searchParams = req.nextUrl.searchParams;

    const queryParams: Record<string, string> = {};
    searchParams.forEach((val, key) => {
      if (key !== 'api_key') {
        queryParams[key] = val;
      }
    });

    const data = await fetchFromTmdb(endpoint, queryParams);

    if (!data) {
      return NextResponse.json(
        { error: 'Failed to retrieve metadata from TMDB or API unconfigured.' },
        { status: 502 }
      );
    }

    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Server error proxying TMDB request' }, { status: 500 });
  }
}
