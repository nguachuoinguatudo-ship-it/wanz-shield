import { NextResponse } from 'next/server';
import { evaluateRequest, getSecurityRules } from '@/lib/security-engine';

export const runtime = 'edge';

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const clientIP = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 
                     req.headers.get('x-real-ip') || 
                     body.ip || 
                     '127.0.0.1';

    const userAgent = req.headers.get('user-agent') || body.userAgent || '';
    const apiKey = req.headers.get('x-wanz-key') || body.apiKey || '';

    // Convert headers for scanner analysis
    const headersObj: Record<string, string> = {};
    req.headers.forEach((value, key) => {
      headersObj[key.toLowerCase()] = value;
    });

    const evaluation = evaluateRequest({
      ip: clientIP,
      userAgent,
      headers: headersObj,
      apiKey,
      path: body.path || '/api/verify'
    });

    const status = evaluation.allowed ? 200 : (evaluation.action === 'RATE_LIMIT' ? 429 : 403);

    return NextResponse.json(
      {
        success: evaluation.allowed,
        timestamp: new Date().toISOString(),
        engine: "Wanz Shield Security Edge v1.0",
        evaluation,
      },
      {
        status,
        headers: {
          'X-Wanz-Defense-Mode': getSecurityRules().defenseMode,
          'X-Wanz-Risk-Score': evaluation.riskScore.toString(),
          'X-Wanz-Action': evaluation.action,
          'X-RateLimit-Limit': evaluation.rateLimit.limit.toString(),
          'X-RateLimit-Remaining': evaluation.rateLimit.remaining.toString(),
          'X-RateLimit-Reset': evaluation.rateLimit.resetInSeconds.toString(),
          'Access-Control-Allow-Origin': '*',
        }
      }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Internal Security Edge Error', details: error.message },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const targetIp = url.searchParams.get('ip') || '127.0.0.1';
  const ua = url.searchParams.get('ua') || req.headers.get('user-agent') || '';

  const evaluation = evaluateRequest({
    ip: targetIp,
    userAgent: ua,
  });

  return NextResponse.json({
    status: "Operational",
    message: "Wanz Shield Security Edge API is Active",
    poweredBy: "WANZ",
    targetIp,
    evaluation
  });
}
