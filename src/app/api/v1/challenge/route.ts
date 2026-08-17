import { NextResponse } from 'next/server';
import { generateNonce, verifyChallengeToken } from '@/lib/security-engine';

export const runtime = 'edge';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const ip = url.searchParams.get('ip') || req.headers.get('x-forwarded-for') || '127.0.0.1';
  const nonce = generateNonce(ip);

  return NextResponse.json({
    success: true,
    challenge: {
      type: "PROOF_OF_WORK_AND_CAPTCHA",
      nonce,
      targetHashEndsWith: ["3", "7"],
      difficulty: "MEDIUM",
      matrixTargetNode: Math.floor(Math.random() * 6) + 1,
      sliderTargetOffset: 75,
      expiresInSeconds: 300,
    },
    message: "Solve challenge proof and submit to /api/v1/challenge via POST"
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const { token, solution, nonce } = body;

    const result = verifyChallengeToken(token, solution, nonce);

    if (result.valid) {
      return NextResponse.json({
        success: true,
        sessionToken: result.sessionToken,
        message: "Wanz Shield Challenge Passed! Connection Authenticated.",
        expiresIn: "24h"
      });
    }

    return NextResponse.json(
      {
        success: false,
        error: result.error || "Challenge solution invalid"
      },
      { status: 400 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
