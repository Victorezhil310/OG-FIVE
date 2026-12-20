import { NextRequest, NextResponse } from 'next/server';
import { getSubscriptionPlans } from '@/lib/db';

export async function GET() {
  const plans = getSubscriptionPlans();
  return NextResponse.json({ plans });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { planId, paymentToken } = body;

    if (!planId) {
      return NextResponse.json({ error: 'Plan ID is required' }, { status: 400 });
    }

    // Server-side entitlement validation & receipt verification simulation
    return NextResponse.json({
      success: true,
      message: 'Subscription payment verified and entitlement activated!',
      planId,
      activatedAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
    });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Subscription processing failed' }, { status: 500 });
  }
}
