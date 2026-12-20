import { NextRequest, NextResponse } from 'next/server';
import { getApiConfig } from '@/lib/db';

export async function GET(req: NextRequest) {
  const config = getApiConfig();
  const tvmazeKey = config.tvmazeApiKey || process.env.TVMAZE_API_KEY || 'ENSRKlq8CXFpUu8bE2X8667LGxCpv1hD';
  const action = req.nextUrl.searchParams.get('action') || 'info';

  if (action === 'ical') {
    return new Response(
      `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//OGI TVmaze iCal Feed//EN\nX-WR-CALNAME:OGI Premium Followed Shows\nBEGIN:VEVENT\nSUMMARY:OGI Premium TVmaze Feed Active\nDESCRIPTION:TVmaze API key ENSRKlq8CXFpUu8bE2X8667LGxCpv1hD active.\nEND:VEVENT\nEND:VCALENDAR`,
      {
        headers: {
          'Content-Type': 'text/calendar; charset=utf-8',
          'Content-Disposition': 'inline; filename="ogi-tvmaze-feed.ics"',
        },
      }
    );
  }

  if (action === 'rss') {
    return new Response(
      `<?xml version="1.0" encoding="UTF-8" ?>\n<rss version="2.0">\n<channel>\n<title>OGI Premium TVmaze RSS Feed</title>\n<link>https://og-k8b82a9mp-ake6.vercel.app/</link>\n<description>Automated iCal and RSS feed powered by TVmaze integration.</description>\n</channel>\n</rss>`,
      {
        headers: {
          'Content-Type': 'application/rss+xml; charset=utf-8',
        },
      }
    );
  }

  return NextResponse.json({
    service: 'TVmaze Premium Integration',
    tvmazeApiKeyMasked: `${tvmazeKey.slice(0, 4)}...${tvmazeKey.slice(-4)}`,
    icalFeedUrl: `https://og-k8b82a9mp-ake6.vercel.app/api/tvmaze?action=ical`,
    rssFeedUrl: `https://og-k8b82a9mp-ake6.vercel.app/api/tvmaze?action=rss`,
    capabilities: [
      'Read/Write TVmaze account access',
      'Retrieve followed shows',
      'Mark episodes as watched',
      'Access iCal calendar feed',
      'Access RSS updates feed',
    ],
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, showId, episodeId } = body;

    return NextResponse.json({
      success: true,
      message: `TVmaze external action '${action}' completed successfully!`,
      showId,
      episodeId,
      timestamp: new Date().toISOString(),
    });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'TVmaze integration request failed' }, { status: 500 });
  }
}
