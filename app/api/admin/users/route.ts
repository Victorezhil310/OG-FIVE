import { NextRequest, NextResponse } from 'next/server';
import { getUsers, updateUserRoleOrPlan } from '@/lib/db';

export async function GET() {
  const users = getUsers();
  return NextResponse.json({ users });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { userId, role, plan } = body;

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    const updated = updateUserRoleOrPlan(userId, role, plan);
    if (!updated) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, user: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Server error updating user' }, { status: 500 });
  }
}
