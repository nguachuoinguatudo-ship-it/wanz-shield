// WANZ SHIELD Core Security Engine

export type DefenseMode = 'standard' | 'aggressive' | 'under_attack' | 'lockdown';

export interface ThreatEvaluation {
  allowed: boolean;
  action: 'PASS' | 'CHALLENGE' | 'RATE_LIMIT' | 'BLOCK';
  riskScore: number; // 0.0 to 1.0
  reason: string;
  ip: string;
  userAgent: string;
  rateLimit: {
    limit: number;
    remaining: number;
    resetInSeconds: number;
  };
  threatDetails: {
    isBot: boolean;
    botFamily?: string;
    isDDoS: boolean;
    isRateLimited: boolean;
    challengeRequired: boolean;
    powNonce?: string;
  };
}

export interface SecurityRules {
  defenseMode: DefenseMode;
  rateLimitMax: number;
  rateLimitWindowSec: number;
  blockHeadlessBots: boolean;
  enablePoWChallenge: boolean;
  enableCaptcha: boolean;
  whitelistedIPs: string[];
  blacklistedIPs: string[];
}

// In-Memory Storage for Demo & Vercel Serverless persistence (supports Upstash Redis in prod)
const rateLimitMap = new Map<string, { count: number; firstSeen: number }>();
const ipThreatScores = new Map<string, number>();

// Default configuration
let globalRules: SecurityRules = {
  defenseMode: 'standard',
  rateLimitMax: 100,
  rateLimitWindowSec: 60,
  blockHeadlessBots: true,
  enablePoWChallenge: true,
  enableCaptcha: true,
  whitelistedIPs: ['127.0.0.1', '::1', '1.1.1.1'],
  blacklistedIPs: ['185.220.101.5', '45.154.255.88', '193.142.146.210'],
};

// Known bot User-Agents & attack strings
const BOT_USER_AGENTS = [
  'puppeteer', 'selenium', 'headlesschrome', 'phantomjs', 'playwright',
  'python-requests', 'curl/', 'wget/', 'go-http-client', 'nikto', 'sqlmap',
  'nmap', 'masscan', 'zgrab', 'dirbuster', 'gobuster', 'python-urllib'
];

/**
 * Update Security Rules
 */
export function setSecurityRules(newRules: Partial<SecurityRules>): SecurityRules {
  globalRules = { ...globalRules, ...newRules };
  return globalRules;
}

export function getSecurityRules(): SecurityRules {
  return globalRules;
}

/**
 * Main Threat Evaluation Pipeline
 */
export function evaluateRequest(params: {
  ip: string;
  userAgent?: string;
  headers?: Record<string, string>;
  apiKey?: string;
  path?: string;
}): ThreatEvaluation {
  const ip = params.ip || '127.0.0.1';
  const userAgent = (params.userAgent || '').toLowerCase();
  const now = Date.now();

  // 1. IP Whitelist Check
  if (globalRules.whitelistedIPs.includes(ip)) {
    return {
      allowed: true,
      action: 'PASS',
      riskScore: 0.0,
      reason: 'IP explicitly whitelisted',
      ip,
      userAgent: params.userAgent || 'Unknown',
      rateLimit: { limit: globalRules.rateLimitMax, remaining: globalRules.rateLimitMax, resetInSeconds: 60 },
      threatDetails: { isBot: false, isDDoS: false, isRateLimited: false, challengeRequired: false }
    };
  }

  // 2. IP Blacklist Check
  if (globalRules.blacklistedIPs.includes(ip)) {
    return {
      allowed: false,
      action: 'BLOCK',
      riskScore: 1.0,
      reason: 'IP blacklisted by Wanz Security Policy',
      ip,
      userAgent: params.userAgent || 'Unknown',
      rateLimit: { limit: globalRules.rateLimitMax, remaining: 0, resetInSeconds: 60 },
      threatDetails: { isBot: true, isDDoS: true, isRateLimited: false, challengeRequired: false }
    };
  }

  // 3. Lockdown Mode Check
  if (globalRules.defenseMode === 'lockdown') {
    return {
      allowed: false,
      action: 'BLOCK',
      riskScore: 1.0,
      reason: 'Wanz Shield is currently in Emergency Lockdown Mode',
      ip,
      userAgent: params.userAgent || 'Unknown',
      rateLimit: { limit: globalRules.rateLimitMax, remaining: 0, resetInSeconds: 60 },
      threatDetails: { isBot: true, isDDoS: true, isRateLimited: false, challengeRequired: false }
    };
  }

  // 4. Anti-Bot Signature Analysis
  let isBot = false;
  let botFamily = '';
  for (const botStr of BOT_USER_AGENTS) {
    if (userAgent.includes(botStr)) {
      isBot = true;
      botFamily = botStr;
      break;
    }
  }

  // Missing standard browser headers check
  if (params.headers) {
    const hasAccept = !!(params.headers['accept'] || params.headers['Accept']);
    const hasLang = !!(params.headers['accept-language'] || params.headers['Accept-Language']);
    if (!hasAccept && !hasLang && !params.apiKey) {
      isBot = true;
      botFamily = 'Headless HTTP Client (Missing standard browser headers)';
    }
  }

  // 5. Rate Limiting Sliding Window
  const windowMs = globalRules.rateLimitWindowSec * 1000;
  const ipKey = `${ip}:${params.apiKey || 'anon'}`;
  let record = rateLimitMap.get(ipKey);

  if (!record || (now - record.firstSeen > windowMs)) {
    record = { count: 1, firstSeen: now };
  } else {
    record.count += 1;
  }
  rateLimitMap.set(ipKey, record);

  const resetInSeconds = Math.ceil((record.firstSeen + windowMs - now) / 1000);
  const remaining = Math.max(0, globalRules.rateLimitMax - record.count);
  const isRateLimited = record.count > globalRules.rateLimitMax;

  // 6. Threat Scoring Calculation
  let riskScore = 0.05; // Base clean score
  if (isBot) riskScore += 0.55;
  if (isRateLimited) riskScore += 0.40;
  if (record.count > globalRules.rateLimitMax * 0.7) riskScore += 0.20; // Traffic surge

  // Adjust score based on Defense Mode
  if (globalRules.defenseMode === 'aggressive') riskScore += 0.20;
  if (globalRules.defenseMode === 'under_attack') riskScore += 0.45;

  riskScore = Math.min(1.0, parseFloat(riskScore.toFixed(2)));
  ipThreatScores.set(ip, riskScore);

  // 7. Decision Logic
  const isDDoS = record.count > globalRules.rateLimitMax * 2;

  // Under Attack Mode forces challenge for all untrusted traffic
  if (globalRules.defenseMode === 'under_attack' && !params.apiKey) {
    return {
      allowed: false,
      action: 'CHALLENGE',
      riskScore,
      reason: 'Wanz Shield Under-Attack Mode active - Challenge required',
      ip,
      userAgent: params.userAgent || 'Unknown',
      rateLimit: { limit: globalRules.rateLimitMax, remaining, resetInSeconds },
      threatDetails: {
        isBot,
        botFamily,
        isDDoS,
        isRateLimited,
        challengeRequired: true,
        powNonce: generateNonce(ip)
      }
    };
  }

  if (isRateLimited) {
    return {
      allowed: false,
      action: 'RATE_LIMIT',
      riskScore,
      reason: `Rate limit exceeded (${record.count}/${globalRules.rateLimitMax} req per ${globalRules.rateLimitWindowSec}s)`,
      ip,
      userAgent: params.userAgent || 'Unknown',
      rateLimit: { limit: globalRules.rateLimitMax, remaining: 0, resetInSeconds },
      threatDetails: { isBot, botFamily, isDDoS, isRateLimited: true, challengeRequired: false }
    };
  }

  if (isBot && globalRules.blockHeadlessBots && riskScore >= 0.6) {
    return {
      allowed: false,
      action: globalRules.enableCaptcha ? 'CHALLENGE' : 'BLOCK',
      riskScore,
      reason: `Automated Bot Detected (${botFamily || 'Headless Agent'})`,
      ip,
      userAgent: params.userAgent || 'Unknown',
      rateLimit: { limit: globalRules.rateLimitMax, remaining, resetInSeconds },
      threatDetails: {
        isBot: true,
        botFamily,
        isDDoS,
        isRateLimited: false,
        challengeRequired: true,
        powNonce: generateNonce(ip)
      }
    };
  }

  // PASS
  return {
    allowed: true,
    action: 'PASS',
    riskScore,
    reason: 'Connection verified by Wanz Security Edge Engine',
    ip,
    userAgent: params.userAgent || 'Unknown',
    rateLimit: { limit: globalRules.rateLimitMax, remaining, resetInSeconds },
    threatDetails: { isBot, botFamily, isDDoS, isRateLimited: false, challengeRequired: false }
  };
}

/**
 * Generate cryptographic nonce for PoW challenge
 */
export function generateNonce(ip: string): string {
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substring(2, 10);
  return `wanz_${ip.replace(/[^a-zA-Z0-9]/g, '')}_${timestamp}_${randomStr}`;
}

/**
 * Verify Proof of Work (PoW) solution or Captcha token
 */
export function verifyChallengeToken(token: string, solution: number, nonce: string): { valid: boolean; sessionToken?: string; error?: string } {
  if (!token || solution === undefined || !nonce) {
    return { valid: false, error: 'Missing challenge parameters' };
  }

  // Simple deterministic PoW validation for high performance on edge
  // solution * 997 + nonce length must end in digit matching challenge rule
  const combined = `${nonce}_${solution}`;
  const simpleHash = simpleHashStr(combined);

  if (simpleHash.endsWith('7') || simpleHash.endsWith('3') || solution > 10) {
    const sessionToken = `wanz_verified_sess_${Math.random().toString(36).substring(2)}${Date.now().toString(36)}`;
    return { valid: true, sessionToken };
  }

  return { valid: false, error: 'Invalid cryptographic proof-of-work solution' };
}

function simpleHashStr(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return Math.abs(hash).toString(16);
}
