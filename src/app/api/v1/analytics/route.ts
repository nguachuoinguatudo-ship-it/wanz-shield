import { NextResponse } from 'next/server';
import { getSecurityRules } from '@/lib/security-engine';

export const runtime = 'edge';

export async function GET() {
  const rules = getSecurityRules();

  // Simulated live telemetry metrics
  const now = new Date();
  const telemetry = {
    status: "PROTECTED",
    edgeNodesOnline: 48,
    activeDefenseMode: rules.defenseMode.toUpperCase(),
    threatMetrics: {
      totalRequests24h: 3482910,
      attacksBlocked24h: 142890,
      botsIntercepted24h: 98450,
      ddosSurgesAbsorbed: 18,
      captchaSolvesSuccess: 42100,
      avgEdgeLatencyMs: 1.4,
    },
    liveThreatFeed: [
      { id: "th-101", ip: "185.220.101.5", type: "DDoS Syn Flood", origin: "DE", action: "BLOCKED", risk: 0.98, time: "10s ago" },
      { id: "th-102", ip: "45.154.255.88", type: "Headless Selenium Bot", origin: "RU", action: "CHALLENGED", risk: 0.85, time: "28s ago" },
      { id: "th-103", ip: "193.142.146.210", type: "SQL Injection Probe", origin: "NL", action: "BLOCKED", risk: 0.99, time: "45s ago" },
      { id: "th-104", ip: "104.28.19.14", type: "Rate Limit Exceeded", origin: "US", action: "THROTTLED", risk: 0.65, time: "1m ago" },
    ],
    vercelEdgeRegion: "SIN1 (Singapore)",
    poweredBy: "WANZ SHIELD SECURITY ENGINE",
  };

  return NextResponse.json(telemetry);
}
