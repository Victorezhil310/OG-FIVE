import { NextRequest, NextResponse } from 'next/server';
import { getApiConfig, updateApiConfig, getAppSettings, updateAppSettings } from '@/lib/db';
import { testTmdbConnection } from '@/lib/tmdb';

export async function GET() {
  const config = getApiConfig();
  const settings = getAppSettings();

  // Mask API key for security response
  const maskedKey = config.tmdbApiKey
    ? `${config.tmdbApiKey.slice(0, 4)}...${config.tmdbApiKey.slice(-4)}`
    : '';

  return NextResponse.json({
    config: {
      hasKey: Boolean(config.tmdbApiKey),
      maskedKey,
      isConnected: config.isConnected,
      lastTestedAt: config.lastTestedAt,
      errorMsg: config.errorMsg,
    },
    settings,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (body.action === 'save_tmdb') {
      const { apiKey } = body;
      if (!apiKey || typeof apiKey !== 'string') {
        return NextResponse.json({ error: 'Valid TMDB API Key is required' }, { status: 400 });
      }

      // Test key first
      const testResult = await testTmdbConnection(apiKey.trim());
      const updatedConfig = updateApiConfig({
        tmdbApiKey: apiKey.trim(),
        isConnected: testResult.success,
        lastTestedAt: new Date().toISOString(),
        errorMsg: testResult.success ? undefined : testResult.message,
      });

      return NextResponse.json({
        success: testResult.success,
        message: testResult.message,
        config: {
          hasKey: true,
          isConnected: updatedConfig.isConnected,
          lastTestedAt: updatedConfig.lastTestedAt,
        },
      });
    }

    if (body.action === 'disconnect_tmdb') {
      updateApiConfig({
        tmdbApiKey: '',
        isConnected: false,
        lastTestedAt: new Date().toISOString(),
        errorMsg: 'Disconnected by Administrator',
      });
      return NextResponse.json({ success: true, message: 'TMDB API key disconnected.' });
    }

    if (body.action === 'update_settings') {
      const { settings } = body;
      if (!settings) {
        return NextResponse.json({ error: 'Settings object required' }, { status: 400 });
      }
      const newSettings = updateAppSettings(settings);
      return NextResponse.json({ success: true, settings: newSettings });
    }

    return NextResponse.json({ error: 'Invalid action requested' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Failed to update admin config' }, { status: 500 });
  }
}
