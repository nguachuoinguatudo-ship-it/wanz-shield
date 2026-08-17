import { NextResponse } from 'next/server';
import { getSecurityRules, setSecurityRules } from '@/lib/security-engine';

export const runtime = 'edge';

export async function GET() {
  return NextResponse.json({
    success: true,
    rules: getSecurityRules(),
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const updated = setSecurityRules(body);
    return NextResponse.json({
      success: true,
      message: "Wanz Shield Security Rules updated successfully",
      rules: updated,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 400 }
    );
  }
}
